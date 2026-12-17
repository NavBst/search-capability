import type { SnippetPart } from '@/lib/search/types';

interface HighlightProps {
  parts: SnippetPart[];
}

export function Highlight({ parts }: HighlightProps) {
  return (
    <>
      {parts.map((part, index) =>
        part.matched ? (
          <mark
            key={index}
            className="rounded-xs bg-neutral-200 px-0.5 font-semibold text-neutral-950"
          >
            {part.text}
          </mark>
        ) : (
          <span key={index}>{part.text}</span>
        )
      )}
    </>
  );
}
