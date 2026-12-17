import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
      <p className="font-mono text-xs text-neutral-500 tabular-nums">404</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-neutral-950">
        Page not found
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-neutral-600">
        The route you requested does not exist on Brightlane Labs. Return to the
        home page or press Ctrl+K / Cmd+K to search all pages and sections.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link
          href="/"
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-neutral-900 px-4 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to home</span>
        </Link>
        <Link
          href="/services"
          className="inline-flex h-10 items-center rounded-lg border border-neutral-200 bg-white px-4 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-50"
        >
          Browse services
        </Link>
        <Link
          href="/contact"
          className="inline-flex h-10 items-center rounded-lg border border-neutral-200 bg-white px-4 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-50"
        >
          Contact us
        </Link>
      </div>
    </main>
  );
}
