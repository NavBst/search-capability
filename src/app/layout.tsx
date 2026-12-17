import type { Metadata } from 'next';
import { GoogleTagManager } from '@next/third-parties/google';
import { JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Brightlane Labs — Product Engineering & Automation Studio',
    template: '%s | Brightlane Labs',
  },
  description:
    'Brightlane Labs designs and ships SaaS web applications, workflow automation systems, mobile products, and technical search architecture.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

  return (
    <html lang="en" className={`${plusJakarta.variable} ${jetbrainsMono.variable}`} data-scroll-behavior="smooth" >
      <body className="min-h-screen flex flex-col bg-[#FAFAFA] text-neutral-900">
        {gtmId ? <GoogleTagManager gtmId={gtmId} /> : null}
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
