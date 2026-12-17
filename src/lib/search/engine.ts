import MiniSearch, { type SearchOptions } from 'minisearch';
import { compileIntents, detectIntents, type CompiledIntent } from './intents';
import { normalize, processTerm, rawTokens } from './normalize';
import { buildSnippet } from './snippet';
import type {
  GroupedPageResult,
  GroupedSectionResult,
  PageSearchDoc,
  SearchDoc,
  SearchIndex,
  SearchResponse,
  SectionSearchDoc,
} from './types';

const FIELD_BOOSTS = {
  title: 4,
  keywords: 3,
  heading: 3,
  description: 2,
  pageTitle: 1.5,
  text: 1,
};

const MAX_PAGES = 6;
const MAX_SECTIONS_PER_PAGE = 2;

export interface SearchEngine {
  miniSearch: MiniSearch<SearchDoc>;
  docsById: Map<string, SearchDoc>;
  pagesByRoute: Map<string, PageSearchDoc>;
  featuredPages: PageSearchDoc[];
  compiledIntents: CompiledIntent[];
}

const BASE_SEARCH_OPTIONS: SearchOptions = {
  boost: FIELD_BOOSTS,
  fuzzy: (term: string) => (term.length <= 3 ? false : 0.2),
  maxFuzzy: 2,
  prefix: (_term: string, index: number, terms: string[]) =>
    index === terms.length - 1 && _term.length >= 2,
  boostDocument: (_id, _term, storedFields) =>
    storedFields?.kind === 'page' ? 1.3 : 1,
};

export function createSearchEngine(index: SearchIndex): SearchEngine {
  const docsById = new Map<string, SearchDoc>();
  const pagesByRoute = new Map<string, PageSearchDoc>();
  const featuredPages: PageSearchDoc[] = [];

  for (const doc of index.docs) {
    docsById.set(doc.id, doc);
    if (doc.kind === 'page') {
      pagesByRoute.set(doc.route, doc);
      if (doc.featured) {
        featuredPages.push(doc);
      }
    }
  }

  const miniSearch = new MiniSearch<SearchDoc>({
    fields: ['title', 'heading', 'keywords', 'description', 'pageTitle', 'text'],
    storeFields: ['kind'],
    extractField: (doc, fieldName) => {
      const value = (doc as unknown as Record<string, unknown>)[fieldName];
      if (Array.isArray(value)) {
        return value.join(' ');
      }
      return typeof value === 'string' ? value : '';
    },
    tokenize: rawTokens,
    processTerm,
    searchOptions: BASE_SEARCH_OPTIONS,
  });

  miniSearch.addAll(index.docs);

  return {
    miniSearch,
    docsById,
    pagesByRoute,
    featuredPages,
    compiledIntents: compileIntents(index.intents),
  };
}

function toFeaturedResults(pages: PageSearchDoc[]): GroupedPageResult[] {
  return pages.slice(0, MAX_PAGES).map((page) => ({
    id: page.id,
    route: page.route,
    url: page.url,
    title: page.title,
    description: page.description,
    category: page.category,
    featured: page.featured,
    bestMatch: false,
    score: 0,
    sections: [],
  }));
}

export function search(engine: SearchEngine, rawQuery: string): SearchResponse {
  const startTime = typeof performance !== 'undefined' ? performance.now() : Date.now();

  // 1. Normalize. If empty, return featured pages.
  const featuredList = toFeaturedResults(engine.featuredPages);
  const normalizedQuery = normalize(rawQuery);
  if (!normalizedQuery) {
    const endTime = typeof performance !== 'undefined' ? performance.now() : Date.now();
    return {
      query: rawQuery,
      normalizedQuery: '',
      intentIds: [],
      pages: featuredList,
      featuredPages: featuredList,
      totalMatches: featuredList.length,
      latencyMs: Math.round((endTime - startTime) * 100) / 100,
      isEmptyQuery: true,
    };
  }

  // 2. Detect intents (maximum 2).
  const matchedIntents = detectIntents(engine.compiledIntents, normalizedQuery);
  const intentIds = matchedIntents.map((intent) => intent.id);

  // 3. Run the main search (AND first; if 0 results, repeat with OR).
  let mainHits = engine.miniSearch.search(normalizedQuery, {
    ...BASE_SEARCH_OPTIONS,
    combineWith: 'AND',
  });

  if (mainHits.length === 0) {
    mainHits = engine.miniSearch.search(normalizedQuery, {
      ...BASE_SEARCH_OPTIONS,
      combineWith: 'OR',
    });
  }

  // 4 & 5. Merge scores by doc id, adding 0.5x score from intent expand queries.
  const mergedScores = new Map<string, number>();
  for (const hit of mainHits) {
    const id = String(hit.id);
    mergedScores.set(id, (mergedScores.get(id) ?? 0) + hit.score);
  }

  for (const intent of matchedIntents) {
    if (intent.expand.length === 0) {
      continue;
    }
    const expandHits = engine.miniSearch.search(intent.expand.join(' '), {
      ...BASE_SEARCH_OPTIONS,
      combineWith: 'OR',
    });
    for (const hit of expandHits) {
      const id = String(hit.id);
      mergedScores.set(id, (mergedScores.get(id) ?? 0) + 0.5 * hit.score);
    }
  }

  // 6. Group by route. Page score = best hit. Keep top 6 pages, top 2 sections per page.
  const groupedByRoute = new Map<
    string,
    {
      page: PageSearchDoc;
      bestScore: number;
      sections: Map<string, { doc: SectionSearchDoc; score: number }>;
    }
  >();

  for (const [docId, score] of mergedScores.entries()) {
    const doc = engine.docsById.get(docId);
    if (!doc) {
      continue;
    }
    const page = engine.pagesByRoute.get(doc.route);
    if (!page) {
      continue;
    }

    let bucket = groupedByRoute.get(doc.route);
    if (!bucket) {
      bucket = {
        page,
        bestScore: score,
        sections: new Map(),
      };
      groupedByRoute.set(doc.route, bucket);
    } else if (score > bucket.bestScore) {
      bucket.bestScore = score;
    }

    if (doc.kind === 'section') {
      const existingSection = bucket.sections.get(doc.url);
      if (!existingSection || score > existingSection.score) {
        bucket.sections.set(doc.url, { doc, score });
      }
    }
  }

  const buildGroupedPage = (
    route: string,
    bestMatch: boolean
  ): GroupedPageResult | null => {
    const page = engine.pagesByRoute.get(route);
    if (!page) {
      return null;
    }
    const bucket = groupedByRoute.get(route);
    const sections: GroupedSectionResult[] = bucket
      ? Array.from(bucket.sections.values())
          .sort((a, b) => b.score - a.score)
          .slice(0, MAX_SECTIONS_PER_PAGE)
          .map(({ doc, score }) => ({
            id: doc.id,
            url: doc.url,
            heading: doc.heading,
            snippet: buildSnippet(doc.text, rawQuery),
            score,
          }))
      : [];

    return {
      id: page.id,
      route: page.route,
      url: page.url,
      title: page.title,
      description: page.description,
      category: page.category,
      featured: page.featured,
      bestMatch,
      score: bucket?.bestScore ?? 0,
      sections,
    };
  };

  // 7. Put pinned pages first (marked Best match), ahead of the rest; never repeat lower down.
  const pinnedRoutes: string[] = [];
  const seenRoutes = new Set<string>();

  for (const intent of matchedIntents) {
    for (const pinRoute of intent.pin) {
      if (!seenRoutes.has(pinRoute) && engine.pagesByRoute.has(pinRoute)) {
        seenRoutes.add(pinRoute);
        pinnedRoutes.push(pinRoute);
      }
    }
  }

  const finalPages: GroupedPageResult[] = [];
  for (const pinRoute of pinnedRoutes) {
    const item = buildGroupedPage(pinRoute, true);
    if (item) {
      finalPages.push(item);
    }
  }

  const remainingSorted = Array.from(groupedByRoute.values())
    .filter((bucket) => !seenRoutes.has(bucket.page.route))
    .sort((a, b) => b.bestScore - a.bestScore);

  for (const bucket of remainingSorted) {
    if (finalPages.length >= MAX_PAGES) {
      break;
    }
    const item = buildGroupedPage(bucket.page.route, false);
    if (item) {
      finalPages.push(item);
    }
  }

  const endTime = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const totalMatches = finalPages.reduce(
    (sum, page) => sum + 1 + page.sections.length,
    0
  );

  // 8. Return structured response for the UI.
  return {
    query: rawQuery,
    normalizedQuery,
    intentIds,
    pages: finalPages,
    featuredPages: featuredList,
    totalMatches,
    latencyMs: Math.round((endTime - startTime) * 100) / 100,
    isEmptyQuery: false,
  };
}
