import type { Metadata } from 'next';
import { ContentPage, type ChildCardLink } from '@/components/site/content-page';
import { getPageByRoute } from '@/content/pages';

const page = getPageByRoute('/blog');

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: page.keywords,
};

const CHILD_CARDS: ChildCardLink[] = [
  {
    meta: 'Architecture',
    title: 'Choosing a Boring, Durable Web Stack in 2026',
    description:
      'Why TypeScript, Next.js, and modular monoliths outperform premature microservices.',
    href: '/blog/choosing-a-tech-stack',
  },
  {
    meta: 'Automation',
    title: 'What AI Automation Actually Looks Like in Operations',
    description:
      'Separating dependable workflow automation from brittle demos using schema guardrails.',
    href: '/blog/what-is-ai-automation',
  },
  {
    meta: 'Search',
    title: 'Technical SEO Basics Every SaaS Startup Should Ship First',
    description:
      'Static rendering, clean heading hierarchy, internal links, and fast site search.',
    href: '/blog/seo-basics-for-startups',
  },
];

export default function BlogPage() {
  return (
    <ContentPage
      page={page}
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Blog', href: '/blog' },
      ]}
      childCards={CHILD_CARDS}
    />
  );
}
