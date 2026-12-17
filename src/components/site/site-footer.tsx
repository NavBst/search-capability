import Link from 'next/link';

const FOOTER_COLUMNS = [
  {
    heading: 'Services',
    links: [
      { label: 'Services Overview', href: '/services' },
      { label: 'SaaS Web Apps', href: '/services/saas-web-apps' },
      { label: 'AI Automation', href: '/services/ai-automation' },
      { label: 'Technical SEO', href: '/services/technical-seo' },
      { label: 'Mobile Apps', href: '/services/mobile-apps' },
    ],
  },
  {
    heading: 'Products',
    links: [
      { label: 'Products Overview', href: '/products' },
      { label: 'Analytics Hub', href: '/products/analytics-hub' },
      { label: 'Review Assistant', href: '/products/review-assistant' },
      { label: 'Property Manager', href: '/products/property-manager' },
    ],
  },
  {
    heading: 'Case Studies & Program',
    links: [
      { label: 'Case Studies', href: '/case-studies' },
      { label: 'Logistics Dashboard', href: '/case-studies/logistics-dashboard' },
      { label: 'Retail Chatbot', href: '/case-studies/retail-chatbot' },
      { label: 'Fellowship Program', href: '/program' },
    ],
  },
  {
    heading: 'Journal & Company',
    links: [
      { label: 'Home', href: '/' },
      { label: 'Blog Index', href: '/blog' },
      { label: 'Choosing a Tech Stack', href: '/blog/choosing-a-tech-stack' },
      { label: 'What Is AI Automation', href: '/blog/what-is-ai-automation' },
      { label: 'SEO Basics for Startups', href: '/blog/seo-basics-for-startups' },
      { label: 'About Brightlane Labs', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-5">
          <div className="space-y-3 md:col-span-1">
            <Link
              href="/"
              className="text-sm font-semibold tracking-tight text-neutral-950"
            >
              Brightlane Labs
            </Link>
            <p className="text-xs leading-relaxed text-neutral-500">
              Independent software engineering studio building SaaS products,
              workflow automation, and fast search architecture.
            </p>
            <p className="text-xs text-neutral-400">Portland · Toronto</p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 md:col-span-4">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.heading} className="space-y-3">
                <h2 className="text-xs font-semibold text-neutral-900">
                  {column.heading}
                </h2>
                <ul className="space-y-2">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-xs text-neutral-600 transition-colors hover:text-neutral-950"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-neutral-200 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Brightlane Labs. All rights reserved.</p>
          <p>Press Ctrl+K or Cmd+K anywhere to open global search.</p>
        </div>
      </div>
    </footer>
  );
}
