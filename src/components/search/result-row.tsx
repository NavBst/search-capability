'use client';

import Link from 'next/link';
import { CornerDownRight, FileText, Hash } from 'lucide-react';
import { CommandItem } from '@/components/ui/command';
import { Highlight } from '@/components/search/highlight';
import type { SnippetPart } from '@/lib/search/types';

interface PageResultRowProps {
  id: string;
  url: string;
  title: string;
  description: string;
  category: string;
  bestMatch: boolean;
  onSelect: () => void;
}

export function PageResultRow({
  id,
  url,
  title,
  description,
  category,
  bestMatch,
  onSelect,
}: PageResultRowProps) {
  return (
    <CommandItem asChild value={id} onSelect={onSelect}>
      <Link
        href={url}
        onClick={(event) => {
          if (
            !event.metaKey &&
            !event.ctrlKey &&
            !event.shiftKey &&
            !event.altKey &&
            event.button === 0
          ) {
            event.preventDefault();
          }
        }}
        className="flex w-full items-start justify-between gap-3"
      >
        <div className="flex min-w-0 items-start gap-2.5">
          <FileText
            className="mt-0.5 h-4 w-4 shrink-0 text-neutral-500"
            aria-hidden="true"
          />
          <div className="min-w-0 space-y-0.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-medium text-neutral-900">{title}</span>
              <span className="text-xs text-neutral-400">·</span>
              <span className="text-xs text-neutral-500">{category}</span>
              {bestMatch && (
                <>
                  <span className="text-xs text-neutral-400">·</span>
                  <span className="text-xs font-medium text-neutral-900">
                    Best match
                  </span>
                </>
              )}
            </div>
            <p className="line-clamp-1 text-xs text-neutral-600">{description}</p>
          </div>
        </div>
        <span className="mt-0.5 shrink-0 font-mono text-[11px] text-neutral-400">
          {url}
        </span>
      </Link>
    </CommandItem>
  );
}

interface SectionResultRowProps {
  id: string;
  url: string;
  heading: string;
  snippet: SnippetPart[];
  onSelect: () => void;
}

export function SectionResultRow({
  id,
  url,
  heading,
  snippet,
  onSelect,
}: SectionResultRowProps) {
  return (
    <CommandItem asChild value={id} onSelect={onSelect} className="pl-7">
      <Link
        href={url}
        onClick={(event) => {
          if (
            !event.metaKey &&
            !event.ctrlKey &&
            !event.shiftKey &&
            !event.altKey &&
            event.button === 0
          ) {
            event.preventDefault();
          }
        }}
        className="flex w-full items-start justify-between gap-3"
      >
        <div className="flex min-w-0 items-start gap-2">
          <CornerDownRight
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-neutral-400"
            aria-hidden="true"
          />
          <div className="min-w-0 space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-800">
              <Hash className="h-3 w-3 shrink-0 text-neutral-400" aria-hidden="true" />
              <span>{heading}</span>
            </div>
            {snippet.length > 0 && (
              <p className="text-xs leading-relaxed text-neutral-600">
                <Highlight parts={snippet} />
              </p>
            )}
          </div>
        </div>
      </Link>
    </CommandItem>
  );
}
