import type { Metadata } from 'next';
import AboutPage from './AboutPage';

const baseUrl = 'https://selyacart.com';
const locales = ['en', 'fa', 'ar', 'ku'] as const;

const seo = {
  en: {
    title: 'About SelyaCart | Our Online Commerce Vision',
    description: 'Learn about SelyaCart, our mission, and our vision for making it simpler for businesses to build and manage online stores.',
  },
  fa: {
    title: 'درباره سلیاکارت | چشم‌انداز ما برای تجارت آنلاین',
    description: 'با سلیاکارت، مأموریت و چشم‌انداز ما برای ساده‌تر کردن ساخت و مدیریت فروشگاه اینترنتی آشنا شوید.',
  },
  ar: {
    title: 'عن SelyaCart | رؤيتنا للتجارة الإلكترونية',
    description: 'تعرّف على SelyaCart ورسالتنا ورؤيتنا لجعل إنشاء المتاجر الإلكترونية وإدارتها أكثر سهولة للأعمال.',
  },
  ku: {
    title: 'دەربارەی سلیاکارت | دیدگای ئێمە بۆ بازرگانی ئۆنلاین',
    description: 'لەگەڵ سلیاکارت و ئەرک و دیدگاکەمان بۆ ئاسانترکردنی دروستکردن و بەڕێوەبردنی فرۆشگای ئۆنلاین ئاشنا ببە.',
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
    ...locales.map((language) => [language, `${baseUrl}/${language}/about`]),
    ['x-default', `${baseUrl}/en/about`],
  ]);

  return {
    title: content.title,
    description: content.description,
    alternates: {
      canonical: `${baseUrl}/${locale}/about`,
      languages,
    },
    openGraph: {
      type: 'website',
      url: `${baseUrl}/${locale}/about`,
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
  return <AboutPage params={params} />;
}
