import { rawTokens } from './normalize';
import { STOP_WORDS } from './stopwords';
import type { SnippetPart } from './types';

const CONTEXT_RADIUS = 70;
const FALLBACK_LENGTH = 140;

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function getQueryTerms(rawQuery: string): string[] {
  const tokens = rawTokens(rawQuery);
  const meaningful = tokens.filter((token) => !STOP_WORDS.has(token) && token.length >= 2);
  if (meaningful.length > 0) {
    return Array.from(new Set(meaningful));
  }
  return Array.from(new Set(tokens.filter((token) => token.length > 0)));
}

export function buildSnippet(text: string, rawQuery: string): SnippetPart[] {
  const cleanSource = text.replace(/\s+/g, ' ').trim();
  if (!cleanSource) {
    return [];
  }

  const terms = getQueryTerms(rawQuery);
  if (terms.length === 0) {
    const truncated =
      cleanSource.length > FALLBACK_LENGTH
        ? `${cleanSource.slice(0, FALLBACK_LENGTH).trimEnd()}...`
        : cleanSource;
    return [{ text: truncated, matched: false }];
  }

  const pattern = new RegExp(`\\b(${terms.map(escapeRegex).join('|')})[a-z0-9]*`, 'gi');
  const firstMatch = pattern.exec(cleanSource);

  if (!firstMatch) {
    const truncated =
      cleanSource.length > FALLBACK_LENGTH
        ? `${cleanSource.slice(0, FALLBACK_LENGTH).trimEnd()}...`
        : cleanSource;
    return [{ text: truncated, matched: false }];
  }

  const matchStart = firstMatch.index;
  const matchEnd = matchStart + firstMatch[0].length;

  let windowStart = Math.max(0, matchStart - CONTEXT_RADIUS);
  let windowEnd = Math.min(cleanSource.length, matchEnd + CONTEXT_RADIUS);

  if (windowStart > 0) {
    const spaceAfter = cleanSource.indexOf(' ', windowStart);
    if (spaceAfter !== -1 && spaceAfter < matchStart) {
      windowStart = spaceAfter + 1;
    }
  }

  if (windowEnd < cleanSource.length) {
    const spaceBefore = cleanSource.lastIndexOf(' ', windowEnd);
    if (spaceBefore > matchEnd) {
      windowEnd = spaceBefore;
    }
  }

  let windowText = cleanSource.slice(windowStart, windowEnd);
  if (windowStart > 0) {
    windowText = `...${windowText}`;
  }
  if (windowEnd < cleanSource.length) {
    windowText = `${windowText}...`;
  }

  const parts: SnippetPart[] = [];
  const highlightRegex = new RegExp(`\\b(${terms.map(escapeRegex).join('|')})[a-z0-9]*`, 'gi');
  let cursor = 0;
  let match: RegExpExecArray | null;

  while ((match = highlightRegex.exec(windowText)) !== null) {
    if (match.index > cursor) {
      parts.push({
        text: windowText.slice(cursor, match.index),
        matched: false,
      });
    }
    parts.push({
      text: match[0],
      matched: true,
    });
    cursor = match.index + match[0].length;
  }

  if (cursor < windowText.length) {
    parts.push({
      text: windowText.slice(cursor),
      matched: false,
    });
  }

  return parts;
}
