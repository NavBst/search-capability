'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { track } from '@/lib/analytics';
import { logSearchEvent } from '@/lib/log-client';
import { loadSearchIndex } from '@/lib/search/load-index';

const SearchDialog = dynamic(() => import('./search-dialog'), {
  ssr: false,
});

function prefetchDialogAndIndex(): void {
  void import('./search-dialog');
  void loadSearchIndex().catch(() => {
    // Retry will handle errors when dialog opens
  });
}

export function SearchTrigger() {
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [shortcutLabel, setShortcutLabel] = useState<string>('');

  useEffect(() => {
    const isMac =
      typeof navigator !== 'undefined' &&
      /Mac|iPod|iPhone|iPad/i.test(navigator.platform || navigator.userAgent);
    setShortcutLabel(isMac ? '⌘ K' : 'Ctrl K');
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    if (typeof window.requestIdleCallback === 'function') {
      const idleId = window.requestIdleCallback(() => {
        prefetchDialogAndIndex();
      });
      return () => {
        window.cancelIdleCallback(idleId);
      };
    }

    const timer = globalThis.setTimeout(prefetchDialogAndIndex, 1500);
    return () => globalThis.clearTimeout(timer);
  }, []);

  const openWithMethod = useCallback((method: 'keyboard' | 'button') => {
    setHasOpened(true);
    setOpen((prev) => {
      const next = !prev;
      if (next) {
        track('search_open', { method });
        logSearchEvent({ type: 'search_open', method });
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        openWithMethod('keyboard');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [openWithMethod]);

  return (
    <>
      <button
        type="button"
        onClick={() => openWithMethod('button')}
        onPointerEnter={prefetchDialogAndIndex}
        onFocus={prefetchDialogAndIndex}
        aria-label="Open global search"
        className="inline-flex h-9 items-center gap-2.5 rounded-lg border border-neutral-200 bg-white px-3 text-sm text-neutral-600 transition-colors hover:border-neutral-300 hover:bg-neutral-50 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Search className="h-3.5 w-3.5 text-neutral-500" aria-hidden="true" />
        <span className="text-xs font-medium text-neutral-700">Search</span>
        <kbd
          aria-hidden="true"
          className="hidden sm:inline-flex min-w-[3.25rem] justify-center rounded border border-neutral-200 bg-neutral-50 px-1.5 py-0.5 font-mono text-[11px] font-medium text-neutral-500"
        >
          {shortcutLabel || '\u00A0'}
        </kbd>
      </button>

      {hasOpened && <SearchDialog open={open} onOpenChange={setOpen} />}
    </>
  );
}
