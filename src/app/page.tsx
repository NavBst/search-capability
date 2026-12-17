import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { TableOfContents } from '@/components/site/table-of-contents';
import { getPageByRoute } from '@/content/pages';

const page = getPageByRoute('/');

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: page.keywords,
};

const SERVICE_CARDS = [
  {
    number: '01',
    title: 'SaaS Web Applications',
    description:
      'Multi-tenant subscription platforms and customer portals engineered in TypeScript and Next.js.',
    href: '/services/saas-web-apps',
    span: 'md:col-span-2',
  },
  {
    number: '02',
    title: 'AI Workflow Automation',
    description:
      'Schema-validated AI agents and deterministic pipelines with human review checkpoints.',
    href: '/services/ai-automation',
    span: 'md:col-span-1',
  },
  {
    number: '03',
    title: 'Technical SEO',
    description:
      'Crawl architecture, Core Web Vitals optimization, and structured data for organic growth.',
    href: '/services/technical-seo',
    span: 'md:col-span-1',
  },
  {
    number: '04',
    title: 'Mobile App Development',
    description:
      'Offline-ready iOS and Android applications sharing TypeScript logic with your web stack.',
    href: '/services/mobile-apps',
    span: 'md:col-span-2',
  },
];

const FEATURED_WORK = [
  {
    kicker: 'Case Study · Logistics',
    title: 'Freight Dispatch & Logistics Dashboard',
    summary:
      'Replaced conflicting morning spreadsheets with an Nginx-cached Next.js fleet portal, cutting dispatch prep from 130 to 19 minutes.',
    href: '/case-studies/logistics-dashboard',
  },
  {
    kicker: 'Case Study · Retail',
    title: 'Omnichannel Retail Support Assistant',
    summary:
      'Grounded order-lookup assistant that deflected 54% of repetitive support tickets while lifting satisfaction to 4.7/5.',
    href: '/case-studies/retail-chatbot',
  },
  {
    kicker: 'Product · Telemetry',
    title: 'Analytics Hub',
    summary:
      'Unified product retention, Stripe revenue, and website search logs with automated Monday executive digests.',
    href: '/products/analytics-hub',
  },
  {
    kicker: 'Program · 12 Weeks',
    title: 'Brightlane Engineering Fellowship',
    summary:
      'Paid apprenticeship mentoring early-career developers on production TypeScript codebases and code reviews.',
    href: '/program',
  },
];

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
      {/* Hero */}
      <section className="border-b border-neutral-200 pb-14">
        <p className="text-xs font-medium text-neutral-500">
          {page.eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-neutral-950 sm:text-5xl leading-[1.12] [text-wrap:balance]">
          Software engineering and automation built for operational clarity.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-600 sm:text-lg">
          {page.description}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/contact"
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-neutral-900 px-5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 whitespace-nowrap shrink-0"
          >
            <span>Start a project scope</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/services"
            className="inline-flex h-11 items-center rounded-lg border border-neutral-200 bg-white px-5 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-50 hover:border-neutral-300 whitespace-nowrap shrink-0"
          >
            Explore services
          </Link>
        </div>

        {/* Measured KPI Strip */}
        <div
          data-search-ignore
          className="mt-12 grid grid-cols-2 gap-6 border-t border-neutral-200 pt-8 sm:grid-cols-4"
        >
          <div>
            <p className="font-mono text-2xl font-semibold text-neutral-950 tabular-nums">
              14 hrs/wk
            </p>
            <p className="mt-1 text-xs text-neutral-500">
              Saved per operations lead on reporting
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-neutral-950 tabular-nums">
              &lt; 180 ms
            </p>
            <p className="mt-1 text-xs text-neutral-500">
              Median dispatch view load time
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-neutral-950 tabular-nums">
              54%
            </p>
            <p className="mt-1 text-xs text-neutral-500">
              Routine retail tickets resolved automatically
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-neutral-950 tabular-nums">
              8–12 wks
            </p>
            <p className="mt-1 text-xs text-neutral-500">
              Typical SaaS MVP launch timeline
            </p>
          </div>
        </div>
      </section>

      {/* Services Bento Grid */}
      <section className="py-14 border-b border-neutral-200">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-neutral-500">Capabilities</p>
            <h2
              id="services-overview"
              className="mt-1 text-2xl font-semibold tracking-tight text-neutral-950 scroll-mt-24"
            >
              Engineering services tailored to production teams
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            <span>View all services</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {SERVICE_CARDS.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className={`group flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-6 transition-colors hover:border-neutral-400 ${card.span}`}
            >
              <div>
                <span className="font-mono text-xs text-neutral-400 tabular-nums">
                  {card.number}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-neutral-950 group-hover:underline underline-offset-4">
                  {card.title}
                </h3>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-neutral-600">
                  {card.description}
                </p>
              </div>
              <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-neutral-900">
                <span>Explore practice</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Proof, Products & Fellowship */}
      <section className="py-14 border-b border-neutral-200">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-neutral-500">
              Products, Case Studies &amp; Fellowship
            </p>
            <h2
              id="featured-work"
              className="mt-1 text-2xl font-semibold tracking-tight text-neutral-950 scroll-mt-24"
            >
              Selected systems, tools, and engineering programs
            </h2>
          </div>
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            <span>Browse case studies</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {FEATURED_WORK.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-6 transition-colors hover:border-neutral-400"
            >
              <div>
                <p className="text-xs text-neutral-500">{item.kicker}</p>
                <h3 className="mt-2 text-lg font-semibold text-neutral-950 group-hover:underline underline-offset-4">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  {item.summary}
                </p>
              </div>
              <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-neutral-900">
                <span>Open details</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Editorial Sections from src/content/pages.ts + Table of Contents */}
      <section className="py-14">
        <div className="grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <TableOfContents route="/" sections={page.sections} />
          </div>

          <div className="space-y-10 max-w-3xl">
            {page.sections.map((section, index) => (
              <div key={section.id} className="space-y-3">
                <h2
                  id={section.id}
                  className="text-xl font-semibold tracking-tight text-neutral-950 scroll-mt-24"
                >
                  <span className="mr-2 font-mono text-sm font-normal text-neutral-400 tabular-nums">
                    {String(index + 1).padStart(2, '0')}.
                  </span>
                  {section.heading}
                </h2>
                <div className="space-y-3">
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-[15px] leading-7 text-neutral-700"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            ))}

            {/* Bottom CTA */}
            <div
              data-search-ignore
              className="rounded-xl border border-neutral-200 bg-white p-6 sm:p-8"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                  <p className="text-base font-semibold text-neutral-950">
                    Planning a new software build or workflow audit?
                  </p>
                  <p className="text-sm text-neutral-600">
                    Read our engineering journal or send a short project brief.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <Link
                    href="/blog"
                    className="inline-flex h-10 items-center rounded-lg border border-neutral-200 bg-white px-4 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-50 whitespace-nowrap shrink-0"
                  >
                    Read journal
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-neutral-900 px-4 text-sm font-medium text-white transition-colors hover:bg-neutral-800 whitespace-nowrap shrink-0"
                  >
                    <span>Contact Brightlane</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
