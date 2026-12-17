import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { PAGES } from '../src/content/pages';
import {
  IntentsFileSchema,
  SearchDocSchema,
  SearchIndexSchema,
  SearchOverridesSchema,
} from '../src/lib/search/schema';
import type {
  PageSearchDoc,
  SearchDoc,
  SectionSearchDoc,
} from '../src/lib/search/types';

const MAX_CHUNK_CHARS = 600;
const MIN_CHUNK_CHARS = 20;
const MAX_RAW_SIZE_BYTES = 300 * 1024;
const DEDUPE_PAGE_THRESHOLD = 2;

function collapseWhitespace(input: string): string {
  return input.replace(/\s+/g, ' ').trim();
}

function splitLongParagraph(paragraph: string, maxLen: number): string[] {
  if (paragraph.length <= maxLen) {
    return [paragraph];
  }
  const sentences = paragraph
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const chunks: string[] = [];
  let current = '';

  for (const sentence of sentences) {
    if (sentence.length > maxLen) {
      if (current) {
        chunks.push(current);
        current = '';
      }
      // Hard wrap at word boundaries if a single sentence exceeds maxLen
      const words = sentence.split(/\s+/);
      let line = '';
      for (const word of words) {
        const candidate = line ? `${line} ${word}` : word;
        if (candidate.length > maxLen && line) {
          chunks.push(line);
          line = word;
        } else {
          line = candidate;
        }
      }
      if (line) {
        chunks.push(line);
      }
      continue;
    }

    const candidate = current ? `${current} ${sentence}` : sentence;
    if (candidate.length > maxLen && current) {
      chunks.push(current);
      current = sentence;
    } else {
      current = candidate;
    }
  }

  if (current) {
    chunks.push(current);
  }
  return chunks;
}

function chunkParagraphs(paragraphs: string[], maxLen = MAX_CHUNK_CHARS): string[] {
  const cleanedParagraphs = paragraphs
    .map(collapseWhitespace)
    .filter(Boolean)
    .flatMap((p) => splitLongParagraph(p, maxLen));

  const chunks: string[] = [];
  let buffer = '';

  for (const para of cleanedParagraphs) {
    const candidate = buffer ? `${buffer} ${para}` : para;
    if (candidate.length > maxLen && buffer) {
      chunks.push(buffer);
      buffer = para;
    } else {
      buffer = candidate;
    }
  }

  if (buffer) {
    chunks.push(buffer);
  }

  return chunks.filter((chunk) => chunk.length >= MIN_CHUNK_CHARS);
}

function normalizeForDedupe(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ').trim();
}

function resolveCategory(
  route: string,
  fallbackCategory: string,
  categoryByPrefix: Record<string, string>,
  overrideCategory?: string
): string {
  if (overrideCategory) {
    return overrideCategory;
  }
  const firstSegment = route.replace(/^\/+/, '').split('/')[0];
  if (firstSegment && categoryByPrefix[firstSegment]) {
    return categoryByPrefix[firstSegment];
  }
  return fallbackCategory;
}

function main() {
  const rootDir = process.cwd();
  const overridesPath = path.join(rootDir, 'content', 'search-overrides.json');
  const intentsPath = path.join(rootDir, 'content', 'intents.json');
  const outputPath = path.join(rootDir, 'public', 'search-index.json');

  const rawOverrides = JSON.parse(fs.readFileSync(overridesPath, 'utf8'));
  const overrides = SearchOverridesSchema.parse(rawOverrides);

  const rawIntents = JSON.parse(fs.readFileSync(intentsPath, 'utf8'));
  const intents = IntentsFileSchema.parse(rawIntents);

  const excludedSet = new Set(overrides.excludeRoutes);
  const pageDocs: PageSearchDoc[] = [];
  const candidateSections: Array<SectionSearchDoc & { dedupeKey: string }> = [];
  const indexedRoutes = new Set<string>();

  for (const page of PAGES) {
    if (excludedSet.has(page.route)) {
      continue;
    }
    if (!page.sections || page.sections.length === 0) {
      throw new Error(`Page ${page.route} has no sections in src/content/pages.ts.`);
    }

    indexedRoutes.add(page.route);
    const pageOverride = overrides.pages[page.route];
    const mergedKeywords = Array.from(
      new Set([...page.keywords, ...(pageOverride?.keywords ?? [])])
    );

    const pageDoc: PageSearchDoc = {
      id: page.route,
      kind: 'page',
      route: page.route,
      url: page.route,
      title: page.title,
      pageTitle: page.title,
      description: collapseWhitespace(page.description),
      keywords: mergedKeywords,
      category: resolveCategory(
        page.route,
        page.category,
        overrides.categoryByPrefix,
        pageOverride?.category
      ),
      featured: pageOverride?.featured ?? page.featured,
    };

    SearchDocSchema.parse(pageDoc);
    pageDocs.push(pageDoc);

    const seenSectionIds = new Set<string>();
    for (const section of page.sections) {
      if (!section.id || !section.id.trim()) {
        console.warn(
          `[build-search-index] Warning: section "${section.heading}" on route ${page.route} is missing an id.`
        );
        continue;
      }
      if (seenSectionIds.has(section.id)) {
        throw new Error(
          `Duplicate section id "${section.id}" on route ${page.route}.`
        );
      }
      seenSectionIds.add(section.id);

      const chunks = chunkParagraphs(section.paragraphs);
      chunks.forEach((chunkText, idx) => {
        const suffix = idx === 0 ? '' : `~${idx + 1}`;
        const url = `${page.route}#${section.id}`;
        const doc: SectionSearchDoc & { dedupeKey: string } = {
          id: `${url}${suffix}`,
          kind: 'section',
          route: page.route,
          url,
          pageTitle: page.title,
          heading: collapseWhitespace(section.heading),
          text: chunkText,
          dedupeKey: normalizeForDedupe(chunkText),
        };
        candidateSections.push(doc);
      });
    }
  }

  // Dedupe: drop any chunk whose normalized text appears on more than 2 distinct pages
  const routeCountByChunk = new Map<string, Set<string>>();
  for (const section of candidateSections) {
    let routes = routeCountByChunk.get(section.dedupeKey);
    if (!routes) {
      routes = new Set<string>();
      routeCountByChunk.set(section.dedupeKey, routes);
    }
    routes.add(section.route);
  }

  const dedupedSectionDocs: SectionSearchDoc[] = [];
  let droppedDuplicates = 0;

  for (const section of candidateSections) {
    const pageCount = routeCountByChunk.get(section.dedupeKey)?.size ?? 0;
    if (pageCount > DEDUPE_PAGE_THRESHOLD) {
      droppedDuplicates += 1;
      continue;
    }
    const cleanDoc: SectionSearchDoc = {
      id: section.id,
      kind: section.kind,
      route: section.route,
      url: section.url,
      pageTitle: section.pageTitle,
      heading: section.heading,
      text: section.text,
    };
    SearchDocSchema.parse(cleanDoc);
    dedupedSectionDocs.push(cleanDoc);
  }

  // Fail if any intent's pin route does not exist
  for (const intent of intents) {
    for (const pinRoute of intent.pin) {
      if (!indexedRoutes.has(pinRoute)) {
        throw new Error(
          `Intent "${intent.id}" pins route "${pinRoute}", which does not exist in indexed routes.`
        );
      }
    }
  }

  const docs: SearchDoc[] = [...pageDocs, ...dedupedSectionDocs];
  const indexPayload = {
    version: 1,
    generatedAt: new Date().toISOString(),
    docs,
    intents,
  };

  SearchIndexSchema.parse(indexPayload);

  const jsonString = JSON.stringify(indexPayload);
  const rawBuffer = Buffer.from(jsonString, 'utf8');
  if (rawBuffer.byteLength > MAX_RAW_SIZE_BYTES) {
    throw new Error(
      `Search index raw size (${(rawBuffer.byteLength / 1024).toFixed(2)} KB) exceeds 300 KB limit.`
    );
  }

  const gzipBuffer = zlib.gzipSync(rawBuffer);
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, rawBuffer);

  console.log(
    `[build-search-index] Generated ${outputPath}\n` +
      `  Docs: ${docs.length} (${pageDocs.length} pages, ${dedupedSectionDocs.length} sections, ${droppedDuplicates} deduped)\n` +
      `  Intents: ${intents.length}\n` +
      `  Raw size: ${(rawBuffer.byteLength / 1024).toFixed(2)} KB\n` +
      `  Gzip size: ${(gzipBuffer.byteLength / 1024).toFixed(2)} KB`
  );
}

main();
