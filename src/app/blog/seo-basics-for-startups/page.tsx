import type { Metadata } from 'next';
import { ContentPage } from '@/components/site/content-page';
import { getPageByRoute } from '@/content/pages';

const page = getPageByRoute('/blog/seo-basics-for-startups');

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: page.keywords,
};

export default function SeoBasicsForStartupsPage() {
  return (
    <ContentPage
      page={page}
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Blog', href: '/blog' },
        { label: 'SEO Basics for Startups', href: '/blog/seo-basics-for-startups' },
      ]}
    />
  );
}
