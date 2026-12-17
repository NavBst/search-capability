import { tokenize } from './normalize';
import type { SearchIntent } from './types';

export interface CompiledIntent {
  intent: SearchIntent;
  stemmedPhrases: string[][];
}

const MAX_MATCHED_INTENTS = 2;

export function compileIntents(intents: SearchIntent[]): CompiledIntent[] {
  return intents.map((intent) => ({
    intent,
    stemmedPhrases: intent.phrases
      .map((phrase) => tokenize(phrase))
      .filter((tokens) => tokens.length > 0),
  }));
}

function hasContiguousSubarray(haystack: string[], needle: string[]): boolean {
  if (needle.length === 0 || needle.length > haystack.length) {
    return false;
  }
  for (let i = 0; i <= haystack.length - needle.length; i++) {
    let matches = true;
    for (let j = 0; j < needle.length; j++) {
      if (haystack[i + j] !== needle[j]) {
        matches = false;
        break;
      }
    }
    if (matches) {
      return true;
    }
  }
  return false;
}

export function detectIntents(
  compiledIntents: CompiledIntent[],
  normalizedQuery: string
): SearchIntent[] {
  const queryTokens = tokenize(normalizedQuery);
  if (queryTokens.length === 0) {
    return [];
  }

  const matched: SearchIntent[] = [];
  for (const compiled of compiledIntents) {
    const hit = compiled.stemmedPhrases.some((phraseTokens) =>
      hasContiguousSubarray(queryTokens, phraseTokens)
    );
    if (hit) {
      matched.push(compiled.intent);
      if (matched.length >= MAX_MATCHED_INTENTS) {
        break;
      }
    }
  }
  return matched;
}
