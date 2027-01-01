import type { Metadata } from 'next';
import PricingPage from './PricingPage';

const baseUrl = 'https://selyacart.com';
const locales = ['en', 'fa', 'ar', 'ku'] as const;

const seo = {
  en: {
    title: 'Pricing and Plans for Your Online Store',
    description: 'Explore SelyaCart pricing. Compare online store plans, product limits, and transaction fees to find the right option for your business.',
  },
  fa: {
    title: 'تعرفه و پلن‌های سلیاکارت برای فروشگاه اینترنتی',
    description: 'پلن‌های سلیاکارت را مقایسه کنید؛ امکانات فروشگاه آنلاین، محدودیت محصولات و کارمزد تراکنش هر پلن را ببینید.',
  },
  ar: {
    title: 'أسعار وخطط SelyaCart للمتاجر الإلكترونية',
    description: 'تعرّف على أسعار SelyaCart وقارن بين خطط المتاجر الإلكترونية وحدود المنتجات ورسوم المعاملات لاختيار ما يناسب عملك.',
  },
  ku: {
    title: 'نرخ و پلانەکانی سلیاکارت بۆ فرۆشگای ئۆنلاین',
    description: 'پلانەکانی سلیاکارت بەراورد بکە؛ تایبەتمەندییەکان، سنووری بەرهەم و کرێی مامەڵەکان ببینە و پلانی گونجاو هەڵبژێرە.',
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: requestedLocale } = await params;
  const locale = locales.includes(requestedLocale as (typeof locales)[number])
    ? requestedLocale as keyof typeof seo
    : 'en';
  const content = seo[locale];
  const languages = Object.fromEntries([
    ...locales.map((language) => [language, `${baseUrl}/${language}/pricing`]),
    ['x-default', `${baseUrl}/en/pricing`],
  ]);

  return {
    title: content.title,
    description: content.description,
    alternates: {
      canonical: `${baseUrl}/${locale}/pricing`,
      languages,
    },
    openGraph: {
      type: 'website',
      url: `${baseUrl}/${locale}/pricing`,
      siteName: 'SelyaCart',
      title: content.title,
      description: content.description,
    },
    twitter: {
      card: 'summary_large_image',
      title: content.title,
      description: content.description,
    },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: requestedLocale } = await params;
  const locale = locales.includes(requestedLocale as (typeof locales)[number]) ? requestedLocale : 'en';
  return <PricingPage locale={locale as 'en' | 'fa' | 'ar' | 'ku'} />;
}
