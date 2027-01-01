import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '../globals.css';

const supportedLocales = ['en', 'fa', 'ar', 'ku'] as const;
const baseUrl = 'https://selyacart.com';

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'SelyaCart',
  url: baseUrl,
  description:
    'SelyaCart is an online commerce platform being developed to help businesses create and manage online stores.',
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'SelyaCart',
  url: baseUrl,
  inLanguage: ['en', 'fa', 'ar', 'ku'],
  publisher: {
    '@type': 'Organization',
    name: 'SelyaCart',
    url: baseUrl,
  },
};

const seo = {
  en: {
    title: 'Build Your Online Store with SelyaCart',
    description: 'Create and manage your online store with SelyaCart. Bring products, orders, and everyday commerce workflows together in one place.',
  },
  fa: {
    title: 'ساخت و مدیریت فروشگاه اینترنتی با سلیاکارت',
    description: 'با سلیاکارت فروشگاه اینترنتی خود را بسازید و مدیریت کنید؛ محصولات، سفارش‌ها و فرایندهای روزمره فروش آنلاین را در یک فضای یکپارچه سامان دهید.',
  },
  ar: {
    title: 'أنشئ وأدر متجرك الإلكتروني مع SelyaCart',
    description: 'أنشئ متجرك الإلكتروني وأدره مع SelyaCart. اجمع المنتجات والطلبات وعمليات التجارة اليومية في مساحة واحدة.',
  },
  ku: {
    title: 'دروستکردن و بەڕێوەبردنی فرۆشگای ئۆنلاین بە سلیاکارت',
    description: 'بە سلیاکارت فرۆشگای ئۆنلاین دروست بکە و بەڕێوەی ببە؛ بەرهەم و داواکاری و کارە ڕۆژانەکانی بازرگانی لە یەک شوێن ڕێکبخە.',
  },
} as const;

const languageAlternates = {
  en: `${baseUrl}/en`,
  fa: `${baseUrl}/fa`,
  ar: `${baseUrl}/ar`,
  ku: `${baseUrl}/ku`,
  'x-default': `${baseUrl}/en`,
};

export function generateStaticParams() {
  return supportedLocales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: requestedLocale } = await params;
  const locale = supportedLocales.includes(requestedLocale as (typeof supportedLocales)[number])
    ? requestedLocale as keyof typeof seo
    : 'en';
  const content = seo[locale];

  return {
    metadataBase: new URL(baseUrl),
    applicationName: 'SelyaCart',
    title: content.title,
    description: content.description,
    alternates: {
      canonical: `${baseUrl}/${locale}`,
      languages: languageAlternates,
    },
    openGraph: {
      type: 'website',
      url: `${baseUrl}/${locale}`,
      siteName: 'SelyaCart',
      title: content.title,
      description: content.description,
      locale: locale === 'fa' ? 'fa_IR' : locale === 'ar' ? 'ar' : locale === 'ku' ? 'ku' : 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: content.title,
      description: content.description,
    },
  };
}

export default async function LocaleRootLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: requestedLocale } = await params;
  const locale = supportedLocales.includes(requestedLocale as (typeof supportedLocales)[number])
    ? requestedLocale
    : 'en';
  const direction = ['fa', 'ar', 'ku'].includes(locale) ? 'rtl' : 'ltr';

  return (
    <html lang={locale} dir={direction}>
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
