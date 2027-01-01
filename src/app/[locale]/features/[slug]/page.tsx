import { notFound, type Metadata } from 'next';
import FeaturesPage, { featureSlugs, type FeatureSlug } from './FeaturesPage';

const baseUrl = 'https://selyacart.com';
const locales = ['en', 'fa', 'ar', 'ku'] as const;

export function generateStaticParams() {
  return featureSlugs.map((slug) => ({ slug }));
}

const seo: Record<string, Record<FeatureSlug, { title: string; description: string }>> = {
  en: {
    'inventory-management': {
      title: 'Ecommerce Inventory Management Software | SelyaCart',
      description: 'Track product stock, update inventory automatically when orders are placed, show out-of-stock products, and get low-stock alerts with SelyaCart.',
    },
    'order-management': {
      title: 'Ecommerce Order Management Software | SelyaCart',
      description: 'Manage online orders in one place. Update order statuses, organize shipping details, search and filter orders, and handle cancellations and refunds.',
    },
    'product-management': {
      title: 'Ecommerce Product Management Software | SelyaCart',
      description: 'Keep your online store products organized with SelyaCart. Manage product information and pricing alongside your store operations.',
    },
    'online-payments': {
      title: 'Ecommerce Payment Gateway Integration | SelyaCart',
      description: 'Connect a supported third-party payment gateway to your SelyaCart store and manage your online selling workflow in one place.',
    },
  },
  fa: {
    'inventory-management': {
      title: 'مدیریت موجودی فروشگاه اینترنتی | سلیاکارت',
      description: 'موجودی محصولات را مدیریت کنید، با ثبت سفارش آن را خودکار کاهش دهید و هشدار کمبود موجودی دریافت کنید.',
    },
    'order-management': {
      title: 'نرم‌افزار مدیریت سفارش فروشگاه اینترنتی | سلیاکارت',
      description: 'سفارش‌های فروشگاه را در یک مکان مدیریت کنید؛ وضعیت سفارش، اطلاعات ارسال، جست‌وجو، لغو و بازپرداخت.',
    },
    'product-management': {
      title: 'مدیریت محصولات فروشگاه اینترنتی | سلیاکارت',
      description: 'اطلاعات و قیمت محصولات فروشگاه اینترنتی خود را با سلیاکارت در کنار سایر امور فروشگاه مدیریت کنید.',
    },
    'online-payments': {
      title: 'اتصال درگاه پرداخت فروشگاه اینترنتی | سلیاکارت',
      description: 'درگاه پرداخت شخص ثالث پشتیبانی‌شده خود را به فروشگاه سلیاکارت متصل کنید و فرایند فروش آنلاین را مدیریت کنید.',
    },
  },
  ar: {
    'inventory-management': {
      title: 'إدارة مخزون المتجر الإلكتروني | SelyaCart',
      description: 'تابع مخزون المنتجات، وحدث الكميات تلقائياً عند الطلبات، واعرض المنتجات غير المتوفرة واحصل على تنبيهات انخفاض المخزون.',
    },
    'order-management': {
      title: 'برنامج إدارة طلبات التجارة الإلكترونية | SelyaCart',
      description: 'أدر الطلبات في مكان واحد، وحدّث حالاتها ونظّم تفاصيل الشحن وابحث عن الطلبات وتعامل مع الإلغاء والاسترداد.',
    },
    'product-management': {
      title: 'إدارة منتجات المتجر الإلكتروني | SelyaCart',
      description: 'نظّم معلومات منتجات متجرك وأسعارها مع SelyaCart إلى جانب عمليات متجرك اليومية.',
    },
    'online-payments': {
      title: 'ربط بوابة الدفع للمتجر الإلكتروني | SelyaCart',
      description: 'اربط بوابة دفع خارجية مدعومة بمتجر SelyaCart وأدر سير عمل البيع عبر الإنترنت.',
    },
  },
  ku: {
    'inventory-management': {
      title: 'بەڕێوەبردنی کۆگای فرۆشگای ئۆنلاین | سلیاکارت',
      description: 'بڕی بەرهەمەکان بەڕێوەببە، لەگەڵ تۆمارکردنی داواکاری کۆگا بە شێوەی ئۆتۆماتیکی کەم بکەرەوە و ئاگادارکردنەوەی کەمی کۆگا وەربگرە.',
    },
    'order-management': {
      title: 'نەرمەکاڵای بەڕێوەبردنی داواکاری | سلیاکارت',
      description: 'داواکارییەکان لە یەک شوێن بەڕێوەببە؛ دۆخ، زانیاری ناردن، گەڕان، فلتەرکردن، هەڵوەشاندنەوە و گەڕاندنەوەی پارە.',
    },
    'product-management': {
      title: 'بەڕێوەبردنی بەرهەمەکانی فرۆشگای ئۆنلاین | سلیاکارت',
      description: 'زانیاری و نرخی بەرهەمەکانی فرۆشگاکەت لەگەڵ سلیاکارت ڕێکبخە و بەڕێوەیان ببە.',
    },
    'online-payments': {
      title: 'بەستنەوەی دەروازەی پارەدانی فرۆشگای ئۆنلاین | سلیاکارت',
      description: 'دەروازەی پارەدانی لایەنی سێیەمی پشتگیریکراو بە فرۆشگای سلیاکارتەوە ببەستە و فرۆشتنی ئۆنلاین بەڕێوەببە.',
    },
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: requestedLocale, slug: requestedSlug } = await params;
  const locale = locales.includes(requestedLocale as (typeof locales)[number]) ? requestedLocale : 'en';
  const slug = featureSlugs.includes(requestedSlug as FeatureSlug) ? requestedSlug as FeatureSlug : 'inventory-management';
  const content = seo[locale][slug];
  const languages = Object.fromEntries([
    ...locales.map((language) => [language, `${baseUrl}/${language}/features/${slug}`]),
    ['x-default', `${baseUrl}/en/features/${slug}`],
  ]);

  return {
    title: content.title,
    description: content.description,
    alternates: {
      canonical: `${baseUrl}/${locale}/features/${slug}`,
      languages,
    },
    openGraph: {
      type: 'website',
      url: `${baseUrl}/${locale}/features/${slug}`,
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

export default async function FeatureRoute({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: requestedLocale, slug: requestedSlug } = await params;
  if (!locales.includes(requestedLocale as (typeof locales)[number])) notFound();
  if (!featureSlugs.includes(requestedSlug as FeatureSlug)) notFound();
  const locale = requestedLocale;
  const slug = requestedSlug as FeatureSlug;
  return <FeaturesPage locale={locale as 'en' | 'fa' | 'ar' | 'ku'} slug={slug} />;
}
