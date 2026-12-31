import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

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
      <body>{children}</body>
    </html>
  );
}
