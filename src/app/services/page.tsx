import type { Metadata } from 'next';
import { ContentPage, type ChildCardLink } from '@/components/site/content-page';
import { getPageByRoute } from '@/content/pages';

const page = getPageByRoute('/services');

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: page.keywords,
};

const CHILD_CARDS: ChildCardLink[] = [
  {
    meta: 'Web Engineering',
    title: 'SaaS Web Applications',
    description:
      'Multi-tenant TypeScript and Next.js platforms with billing, roles, and clean APIs.',
    href: '/services/saas-web-apps',
  },
  {
    meta: 'Automation',
    title: 'AI Workflow Automation',
    description:
      'Deterministic pipelines and schema-validated AI agents with human review steps.',
    href: '/services/ai-automation',
  },
  {
    meta: 'Search & Performance',
    title: 'Technical SEO & Web Performance',
    description:
      'Crawl efficiency, Core Web Vitals optimization, and structured JSON-LD markup.',
    href: '/services/technical-seo',
  },
  {
    meta: 'Mobile',
    title: 'Mobile App Development',
    description:
      'Cross-platform iOS and Android apps with offline mutation queues and shared logic.',
    href: '/services/mobile-apps',
  },
];

export default function ServicesPage() {
  return (
    <ContentPage
      page={page}
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Services', href: '/services' },
      ]}
      childCards={CHILD_CARDS}
    />
  );
}
