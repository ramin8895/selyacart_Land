import PricingPage from './PricingPage';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: requestedLocale } = await params;
  const locale = ['en', 'fa', 'ar', 'ku'].includes(requestedLocale) ? requestedLocale : 'en';
  return <PricingPage locale={locale as 'en' | 'fa' | 'ar' | 'ku'} />;
}
