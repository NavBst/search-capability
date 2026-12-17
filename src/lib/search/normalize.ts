import { stemmer } from 'stemmer';
import { STOP_WORDS } from './stopwords';

const MAX_QUERY_LENGTH = 80;

export function cleanText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function normalize(input: string): string {
  const cleaned = cleanText(input);
  if (cleaned.length <= MAX_QUERY_LENGTH) {
    return cleaned;
  }
  return cleaned.slice(0, MAX_QUERY_LENGTH).trim();
}

export function rawTokens(input: string): string[] {
  const cleaned = cleanText(input);
  if (!cleaned) {
    return [];
  }
  return cleaned.split(' ');
}

export function processTerm(term: string): string | false {
  const cleaned = cleanText(term);
  if (!cleaned || STOP_WORDS.has(cleaned)) {
    return false;
  }
  return stemmer(cleaned);
}

export function tokenize(input: string): string[] {
  const tokens = rawTokens(input);
  const stemmed: string[] = [];
  for (const token of tokens) {
    const processed = processTerm(token);
    if (processed) {
      stemmed.push(processed);
    }
  }
  return stemmed;
}
