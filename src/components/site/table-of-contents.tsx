import Link from 'next/link';
import type { PageSection } from '@/content/pages';

interface TableOfContentsProps {
  route: string;
  sections: PageSection[];
}

export function TableOfContents({ route, sections }: TableOfContentsProps) {
  if (sections.length === 0) {
    return null;
  }

  return (
    <aside
      aria-label="On this page"
      data-search-ignore
      className="rounded-xl border border-neutral-200 bg-white p-5"
    >
      <p className="text-xs font-semibold text-neutral-900">On this page</p>
      <ol className="mt-3 space-y-2">
        {sections.map((section, index) => (
          <li key={section.id}>
            <Link
              href={`${route}#${section.id}`}
              className="group flex items-baseline gap-2 text-xs leading-snug text-neutral-600 transition-colors hover:text-neutral-950"
            >
              <span className="font-mono text-[11px] text-neutral-400 tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="group-hover:underline underline-offset-4">
                {section.heading}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </aside>
  );
}
