'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { SearchTrigger } from '@/components/search/search-trigger';

interface NavChild {
  label: string;
  href: string;
  description: string;
}

interface NavGroup {
  id: string;
  label: string;
  href: string;
  children?: NavChild[];
}

const NAV_ITEMS: NavGroup[] = [
  {
    id: 'services',
    label: 'Services',
    href: '/services',
    children: [
      {
        label: 'All Services',
        href: '/services',
        description: 'Engineering practices and delivery model',
      },
      {
        label: 'SaaS Web Apps',
        href: '/services/saas-web-apps',
        description: 'Multi-tenant Next.js and TypeScript platforms',
      },
      {
        label: 'AI Automation',
        href: '/services/ai-automation',
        description: 'Deterministic pipelines and grounded AI agents',
      },
      {
        label: 'Technical SEO',
        href: '/services/technical-seo',
        description: 'Crawl architecture, Core Web Vitals, and schema',
      },
      {
        label: 'Mobile Apps',
        href: '/services/mobile-apps',
        description: 'Cross-platform iOS and Android apps',
      },
    ],
  },
  {
    id: 'products',
    label: 'Products',
    href: '/products',
    children: [
      {
        label: 'All Products',
        href: '/products',
        description: 'Focused software tools for operations teams',
      },
      {
        label: 'Analytics Hub',
        href: '/products/analytics-hub',
        description: 'Unified product and revenue telemetry',
      },
      {
        label: 'Review Assistant',
        href: '/products/review-assistant',
        description: 'Customer feedback tagging and reply drafts',
      },
      {
        label: 'Property Manager',
        href: '/products/property-manager',
        description: 'Leases, maintenance dispatch, and statements',
      },
    ],
  },
  {
    id: 'work',
    label: 'Work',
    href: '/case-studies',
    children: [
      {
        label: 'Case Studies',
        href: '/case-studies',
        description: 'Documented launches and measurable outcomes',
      },
      {
        label: 'Logistics Dashboard',
        href: '/case-studies/logistics-dashboard',
        description: 'Regional fleet dispatch portal with Nginx',
      },
      {
        label: 'Retail Chatbot',
        href: '/case-studies/retail-chatbot',
        description: 'Grounded order-lookup support assistant',
      },
      {
        label: 'Fellowship Program',
        href: '/program',
        description: '12-week paid engineering apprenticeship',
      },
      {
        label: 'Journal & Blog',
        href: '/blog',
        description: 'Technical essays on stack, AI, and SEO',
      },
    ],
  },
  {
    id: 'about',
    label: 'About',
    href: '/about',
  },
  {
    id: 'contact',
    label: 'Contact',
    href: '/contact',
  },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
        <Link
          href="/"
          className="text-base font-semibold tracking-tight text-neutral-950 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 rounded-sm"
        >
          Brightlane Labs
        </Link>

        <nav
          ref={navRef}
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === pathname ||
              (item.href !== '/' && pathname.startsWith(`${item.href}/`));

            if (!item.children) {
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 rounded-sm ${
                    isActive ? 'text-neutral-950 underline underline-offset-4' : 'text-neutral-600'
                  }`}
                >
                  {item.label}
                </Link>
              );
            }

            const isOpen = openDropdown === item.id;
            return (
              <div
                key={item.id}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.id)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  onClick={() =>
                    setOpenDropdown((prev) => (prev === item.id ? null : item.id))
                  }
                  className={`inline-flex items-center gap-1 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 rounded-sm cursor-pointer ${
                    isActive ? 'text-neutral-950' : 'text-neutral-600'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-neutral-400 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="absolute left-0 top-full pt-1 w-72 z-50">
                    <div className="rounded-xl border border-neutral-200 bg-white p-2 shadow-lg">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setOpenDropdown(null)}
                          className="block rounded-lg px-3 py-2 transition-colors hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
                        >
                          <div className="text-sm font-medium text-neutral-900">
                            {child.label}
                          </div>
                          <div className="text-xs text-neutral-500">
                            {child.description}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <SearchTrigger />
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50 md:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-neutral-200 bg-white px-4 py-4 md:hidden max-h-[80vh] overflow-y-auto">
          <nav aria-label="Mobile navigation" className="space-y-4">
            {NAV_ITEMS.map((item) => (
              <div key={item.id} className="space-y-1.5">
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-sm font-semibold text-neutral-950 py-1"
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="space-y-1 border-l border-neutral-200 pl-3">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setMobileOpen(false)}
                        className="block py-1 text-sm text-neutral-600 hover:text-neutral-950"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
