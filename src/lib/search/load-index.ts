import { createSearchEngine, type SearchEngine } from './engine';
import type { SearchIndex } from './types';

let cachedEnginePromise: Promise<SearchEngine> | null = null;

export class MissingIndexError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'MissingIndexError';
  }
}

export function loadSearchIndex(): Promise<SearchEngine> {
  if (!cachedEnginePromise) {
    cachedEnginePromise = fetch('/search-index.json')
      .then(async (response) => {
        if (!response.ok) {
          if (response.status === 404) {
            throw new MissingIndexError('Search index missing (404).');
          }
          throw new Error(`Failed to fetch search index (${response.status}).`);
        }
        const data = (await response.json()) as SearchIndex;
        return createSearchEngine(data);
      })
      .catch((error) => {
        cachedEnginePromise = null;
        throw error;
      });
  }

  return cachedEnginePromise;
}

export function resetSearchIndexCache(): void {
  cachedEnginePromise = null;
}
