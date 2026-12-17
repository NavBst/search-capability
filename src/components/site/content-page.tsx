import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { PageContent } from '@/content/pages';
import { Breadcrumbs, type BreadcrumbItem } from '@/components/site/breadcrumbs';
import { TableOfContents } from '@/components/site/table-of-contents';

export interface ChildCardLink {
  title: string;
  description: string;
  href: string;
  meta: string;
}

interface ContentPageProps {
  page: PageContent;
  breadcrumbs: BreadcrumbItem[];
  childCards?: ChildCardLink[];
  children?: React.ReactNode;
}

export function ContentPage({
  page,
  breadcrumbs,
  childCards,
  children,
}: ContentPageProps) {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <Breadcrumbs items={breadcrumbs} />

      <header className="max-w-3xl border-b border-neutral-200 pb-10">
        {page.eyebrow && (
          <p className="mb-3 text-xs font-medium text-neutral-500">{page.eyebrow}</p>
        )}
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl [text-wrap:balance]">
          {page.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-neutral-600">
          {page.description}
        </p>
      </header>

      {childCards && childCards.length > 0 && (
        <section
          aria-label="Related pages"
          data-search-ignore
          className="mt-10 grid gap-4 sm:grid-cols-2"
        >
          {childCards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-6 transition-colors hover:border-neutral-400"
            >
              <div>
                <p className="text-xs text-neutral-500">{card.meta}</p>
                <h3 className="mt-2 text-lg font-semibold text-neutral-950 group-hover:underline underline-offset-4">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  {card.description}
                </p>
              </div>
              <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-neutral-900">
                <span>Read details</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </section>
      )}

      <div className="mt-12 grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:items-start">
        <div className="lg:sticky lg:top-24">
          <TableOfContents route={page.route} sections={page.sections} />
        </div>

        <div className="space-y-12 max-w-3xl">
          {page.sections.map((section, index) => (
            <section key={section.id} className="space-y-4">
              <h2
                id={section.id}
                className="text-xl font-semibold tracking-tight text-neutral-950 sm:text-2xl scroll-mt-24"
              >
                <span className="mr-2 font-mono text-sm font-normal text-neutral-400 tabular-nums">
                  {String(index + 1).padStart(2, '0')}.
                </span>
                {section.heading}
              </h2>
              <div className="space-y-4">
                {section.paragraphs.map((paragraph, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-[15px] leading-7 text-neutral-700"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}

          {children}

          {page.ctaHref && page.ctaLabel && (
            <div
              data-search-ignore
              className="rounded-xl border border-neutral-200 bg-white p-6 sm:p-8"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                  <p className="text-base font-semibold text-neutral-950">
                    Ready to discuss your technical roadmap?
                  </p>
                  <p className="text-sm text-neutral-600">
                    Speak directly with a Brightlane Labs engineering partner.
                  </p>
                </div>
                <Link
                  href={page.ctaHref}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-neutral-900 px-5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 whitespace-nowrap shrink-0"
                >
                  <span>{page.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
