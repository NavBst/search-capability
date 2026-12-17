'use client';

import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { track } from '@/lib/analytics';
import { logSearchEvent } from '@/lib/log-client';
import { search, type SearchEngine } from '@/lib/search/engine';
import {
  loadSearchIndex,
  MissingIndexError,
  resetSearchIndexCache,
} from '@/lib/search/load-index';
import type { SearchResponse } from '@/lib/search/types';

export interface UseSearchReturn {
  query: string;
  setQuery: (next: string) => void;
  results: SearchResponse | null;
  loading: boolean;
  error: string | null;
  retry: () => void;
}

export function useSearch(open: boolean): UseSearchReturn {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const [engine, setEngine] = useState<SearchEngine | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const lastLoggedQueryRef = useRef<string>('');

  useEffect(() => {
    if (!open || engine) {
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    loadSearchIndex()
      .then((loadedEngine) => {
        if (!cancelled) {
          setEngine(loadedEngine);
          setLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (cancelled) {
          return;
        }
        if (err instanceof MissingIndexError && process.env.NODE_ENV === 'development') {
          setError('Search index is missing. Run npm run build first.');
        } else {
          setError('Search is unavailable');
        }
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [open, engine, attempt]);

  const retry = useCallback(() => {
    resetSearchIndexCache();
    setEngine(null);
    setError(null);
    setAttempt((prev) => prev + 1);
  }, []);

  const results = useMemo(() => {
    if (!engine) {
      return null;
    }
    return search(engine, deferredQuery);
  }, [engine, deferredQuery]);

  // 600ms after typing stops, log search_query (and search_no_results if 0)
  useEffect(() => {
    if (!open || !results || results.isEmptyQuery) {
      return;
    }
    const trimmed = results.query.trim();
    if (trimmed.length < 2) {
      return;
    }

    const timer = window.setTimeout(() => {
      if (results.normalizedQuery === lastLoggedQueryRef.current) {
        return;
      }
      lastLoggedQueryRef.current = results.normalizedQuery;

      const resultsCount = results.pages.length;

      track('search_query', {
        query: trimmed,
        results_count: resultsCount,
        latency_ms: results.latencyMs,
        intent_ids: results.intentIds,
      });

      logSearchEvent({
        type: 'search_query',
        query: trimmed,
        resultCount: resultsCount,
        intents: results.intentIds,
        latencyMs: results.latencyMs,
      });

      if (resultsCount === 0) {
        track('search_no_results', {
          query: trimmed,
        });
        logSearchEvent({
          type: 'search_no_results',
          query: trimmed,
          resultCount: 0,
        });
      }
    }, 600);

    return () => {
      window.clearTimeout(timer);
    };
  }, [open, results]);

  return {
    query,
    setQuery,
    results,
    loading,
    error,
    retry,
  };
}
