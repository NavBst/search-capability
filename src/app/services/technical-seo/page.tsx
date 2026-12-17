import type { Metadata } from 'next';
import { ContentPage } from '@/components/site/content-page';
import { getPageByRoute } from '@/content/pages';

const page = getPageByRoute('/services/technical-seo');

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: page.keywords,
};

export default function TechnicalSeoPage() {
  return (
    <ContentPage
      page={page}
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Services', href: '/services' },
        { label: 'Technical SEO', href: '/services/technical-seo' },
      ]}
    />
  );
}
