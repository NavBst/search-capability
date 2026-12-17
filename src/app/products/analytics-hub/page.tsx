import type { Metadata } from 'next';
import { ContentPage } from '@/components/site/content-page';
import { getPageByRoute } from '@/content/pages';

const page = getPageByRoute('/products/analytics-hub');

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: page.keywords,
};

export default function AnalyticsHubPage() {
  return (
    <ContentPage
      page={page}
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Products', href: '/products' },
        { label: 'Analytics Hub', href: '/products/analytics-hub' },
      ]}
    />
  );
}
