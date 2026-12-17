import type { Metadata } from 'next';
import { ContentPage } from '@/components/site/content-page';
import { getPageByRoute } from '@/content/pages';

const page = getPageByRoute('/about');

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: page.keywords,
};

export default function AboutPage() {
  return (
    <ContentPage
      page={page}
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'About', href: '/about' },
      ]}
    />
  );
}
