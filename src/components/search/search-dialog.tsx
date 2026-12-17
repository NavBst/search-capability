'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Clock, RotateCcw } from 'lucide-react';
import {
  Command,
  CommandDialog,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { Button } from '@/components/ui/button';
import { PageResultRow, SectionResultRow } from '@/components/search/result-row';
import { useSearch } from '@/hooks/use-search';
import { track } from '@/lib/analytics';
import { logSearchEvent } from '@/lib/log-client';

const RECENT_SEARCHES_KEY = 'brightlane_recent_searches';
const MAX_RECENT_SEARCHES = 5;

function readRecentSearches(): string[] {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return [];
    }
    const raw = window.localStorage.getItem(RECENT_SEARCHES_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed
      .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
      .slice(0, MAX_RECENT_SEARCHES);
  } catch {
    return [];
  }
}

function saveRecentSearch(term: string): string[] {
  const cleaned = term.trim().slice(0, 80);
  if (!cleaned) {
    return readRecentSearches();
  }
  try {
    const existing = readRecentSearches().filter(
      (item) => item.toLowerCase() !== cleaned.toLowerCase()
    );
    const updated = [cleaned, ...existing].slice(0, MAX_RECENT_SEARCHES);
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updated));
    }
    return updated;
  } catch {
    return [];
  }
}

interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const router = useRouter();
  const { query, setQuery, results, loading, error, retry } = useSearch(open);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  useEffect(() => {
    if (open) {
      setRecentSearches(readRecentSearches());
    }
  }, [open]);

  const handleSelectResult = useCallback(
    (url: string, route: string, kind: 'page' | 'section', position: number) => {
      const trimmed = query.trim();
      if (trimmed) {
        setRecentSearches(saveRecentSearch(trimmed));
      }

      track('search_result_click', {
        query: trimmed || '(featured)',
        route,
        position,
        kind,
      });

      logSearchEvent({
        type: 'search_result_click',
        query: trimmed || undefined,
        route,
        position,
        kind,
      });

      onOpenChange(false);
      router.push(url);
    },
    [onOpenChange, query, router]
  );

  const featuredPages = results?.featuredPages ?? [];

  const statusAnnouncement = (() => {
    if (loading) return 'Loading search index';
    if (error) return error;
    if (!results) return '';
    if (results.isEmptyQuery) {
      return `Showing ${results.pages.length} featured pages`;
    }
    if (results.pages.length === 0) {
      return `No results for ${results.query}`;
    }
    return `${results.pages.length} matching pages found`;
  })();

  let rowPosition = 0;

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Search Brightlane Labs"
      description="Search across services, products, case studies, fellowship program, and journal articles."
    >
      <Command shouldFilter={false} className="h-[60vh] max-h-[540px]">
        <CommandInput
          value={query}
          onValueChange={setQuery}
          placeholder="Search services, products, nginx, ai agents, pricing..."
          aria-label="Search site content"
        />

        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {statusAnnouncement}
        </div>

        <CommandList>
          {loading && (
            <div className="space-y-3 p-4">
              <div className="h-4 w-36 animate-pulse rounded bg-neutral-100" />
              <div className="h-12 w-full animate-pulse rounded-lg bg-neutral-100" />
              <div className="h-12 w-full animate-pulse rounded-lg bg-neutral-100" />
              <div className="h-12 w-full animate-pulse rounded-lg bg-neutral-100" />
            </div>
          )}

          {!loading && error && (
            <div className="flex flex-col items-center justify-center gap-3 px-6 py-12 text-center">
              <p className="text-sm font-medium text-neutral-900">
                Search is unavailable
              </p>
              {error !== 'Search is unavailable' && (
                <p className="text-xs text-neutral-500">{error}</p>
              )}
              <Button variant="outline" size="sm" onClick={retry}>
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Retry
              </Button>
            </div>
          )}

          {!loading && !error && results && results.isEmptyQuery && (
            <>
              {recentSearches.length > 0 && (
                <CommandGroup heading="Recent searches">
                  {recentSearches.map((term) => (
                    <CommandItem
                      key={`recent:${term}`}
                      value={`recent:${term}`}
                      onSelect={() => setQuery(term)}
                    >
                      <Clock
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-neutral-400"
                        aria-hidden="true"
                      />
                      <span className="text-sm text-neutral-800">{term}</span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              )}

              {featuredPages.length > 0 && (
                <CommandGroup heading="Featured pages">
                  {featuredPages.map((page) => {
                    const pos = rowPosition++;
                    return (
                      <PageResultRow
                        key={page.id}
                        id={`featured:${page.id}`}
                        url={page.url}
                        title={page.title}
                        description={page.description}
                        category={page.category}
                        bestMatch={false}
                        onSelect={() =>
                          handleSelectResult(page.url, page.route, 'page', pos)
                        }
                      />
                    );
                  })}
                </CommandGroup>
              )}
            </>
          )}

          {!loading && !error && results && !results.isEmptyQuery && results.pages.length === 0 && (
            <>
              <div className="px-4 py-4">
                <p className="text-sm text-neutral-600">
                  No results for{' '}
                  <span className="font-medium text-neutral-900">
                    “{results.query.trim()}”
                  </span>
                  . Explore featured pages below.
                </p>
              </div>
              {featuredPages.length > 0 && (
                <CommandGroup heading="Featured pages">
                  {featuredPages.map((page) => {
                    const pos = rowPosition++;
                    return (
                      <PageResultRow
                        key={page.id}
                        id={`nores-featured:${page.id}`}
                        url={page.url}
                        title={page.title}
                        description={page.description}
                        category={page.category}
                        bestMatch={false}
                        onSelect={() =>
                          handleSelectResult(page.url, page.route, 'page', pos)
                        }
                      />
                    );
                  })}
                </CommandGroup>
              )}
            </>
          )}

          {!loading && !error && results && !results.isEmptyQuery && results.pages.length > 0 && (
            <>
              {results.pages.map((page) => {
                const pagePos = rowPosition++;
                const groupHeading = page.bestMatch
                  ? `${page.title} — Best match`
                  : page.title;

                return (
                  <CommandGroup key={page.id} heading={groupHeading}>
                    <PageResultRow
                      id={page.id}
                      url={page.url}
                      title={page.title}
                      description={page.description}
                      category={page.category}
                      bestMatch={page.bestMatch}
                      onSelect={() =>
                        handleSelectResult(page.url, page.route, 'page', pagePos)
                      }
                    />
                    {page.sections.map((section) => {
                      const secPos = rowPosition++;
                      return (
                        <SectionResultRow
                          key={section.id}
                          id={section.id}
                          url={section.url}
                          heading={section.heading}
                          snippet={section.snippet}
                          onSelect={() =>
                            handleSelectResult(
                              section.url,
                              page.route,
                              'section',
                              secPos
                            )
                          }
                        />
                      );
                    })}
                  </CommandGroup>
                );
              })}
            </>
          )}
        </CommandList>

        <div className="flex items-center justify-between border-t border-neutral-200 bg-neutral-50 px-4 py-2 text-xs text-neutral-500">
          <span>Use arrow keys to navigate, Enter to open</span>
          <span className="font-mono">ESC to close</span>
        </div>
      </Command>
    </CommandDialog>
  );
}
