import type { Metadata } from 'next';
import { ContentPage, type ChildCardLink } from '@/components/site/content-page';
import { getPageByRoute } from '@/content/pages';

const page = getPageByRoute('/products');

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: page.keywords,
};

const CHILD_CARDS: ChildCardLink[] = [
  {
    meta: 'Telemetry',
    title: 'Analytics Hub',
    description:
      'Unified product retention, Stripe revenue, and search telemetry with weekly digests.',
    href: '/products/analytics-hub',
  },
  {
    meta: 'Customer Operations',
    title: 'Review Assistant',
    description:
      'Automated feedback tagging and policy-aligned reply drafts with one-click sign-off.',
    href: '/products/review-assistant',
  },
  {
    meta: 'Real Estate Ops',
    title: 'Property Manager',
    description:
      'Lease renewal tracking, contractor dispatch, and monthly owner statements.',
    href: '/products/property-manager',
  },
];

export default function ProductsPage() {
  return (
    <ContentPage
      page={page}
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Products', href: '/products' },
      ]}
      childCards={CHILD_CARDS}
    />
  );
}
