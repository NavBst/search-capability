import type { Metadata } from 'next';
import { ContentPage } from '@/components/site/content-page';
import { getPageByRoute } from '@/content/pages';

const page = getPageByRoute('/case-studies/logistics-dashboard');

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: page.keywords,
};

export default function LogisticsDashboardPage() {
  return (
    <ContentPage
      page={page}
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Case Studies', href: '/case-studies' },
        { label: 'Logistics Dashboard', href: '/case-studies/logistics-dashboard' },
      ]}
    />
  );
}
