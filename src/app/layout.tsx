import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'SelyaCart',
  url: 'https://selyacart.com',
  description:
    'SelyaCart is an online commerce platform being developed to help businesses create and manage online stores.',
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'SelyaCart',
  url: 'https://selyacart.com',
  inLanguage: ['en', 'fa', 'ar', 'ku'],
  publisher: {
    '@type': 'Organization',
    name: 'SelyaCart',
    url: 'https://selyacart.com',
  },
};

export const metadata: Metadata = {
  metadataBase: new URL('https://selyacart.com'),
  title: {
    default: 'SelyaCart — Build your online store',
    template: '%s | SelyaCart',
  },
  description:
    'Create and manage your online store with SelyaCart. Bring your products, orders, and everyday commerce workflow together in one place.',
  applicationName: 'SelyaCart',
  openGraph: {
    title: 'SelyaCart — Build your online store',
    description:
      'A clearer way to create and manage your online store. Explore the SelyaCart commerce platform.',
    url: 'https://selyacart.com',
    siteName: 'SelyaCart',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SelyaCart — Build your online store',
    description: 'Create and manage your online store with SelyaCart.',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
