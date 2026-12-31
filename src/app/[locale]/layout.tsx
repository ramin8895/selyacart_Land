import type { ReactNode } from 'react';

const supportedLocales = ['en', 'fa', 'ar', 'ku'] as const;

export function generateStaticParams() {
  return supportedLocales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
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
    <div lang={locale} dir={direction} className={direction === 'rtl' ? 'locale-shell rtl' : 'locale-shell'}>
      {children}
    </div>
  );
}
