import type { Metadata } from 'next';
import { ContentPage, type ChildCardLink } from '@/components/site/content-page';
import { getPageByRoute } from '@/content/pages';

const page = getPageByRoute('/case-studies');

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: page.keywords,
};

const CHILD_CARDS: ChildCardLink[] = [
  {
    meta: 'Case Study · Logistics',
    title: 'Freight Dispatch & Logistics Dashboard',
    description:
      'Replacing morning CSV conflicts with an Nginx-cached Next.js fleet dispatch portal.',
    href: '/case-studies/logistics-dashboard',
  },
  {
    meta: 'Case Study · Retail',
    title: 'Omnichannel Retail Support Assistant',
    description:
      'Grounded order-lookup chatbot and seamless escalation for seasonal retail peaks.',
    href: '/case-studies/retail-chatbot',
  },
];

export default function CaseStudiesPage() {
  return (
    <ContentPage
      page={page}
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Case Studies', href: '/case-studies' },
      ]}
      childCards={CHILD_CARDS}
    />
  );
}
