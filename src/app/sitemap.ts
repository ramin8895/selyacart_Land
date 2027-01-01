import type { MetadataRoute } from 'next';

const baseUrl = 'https://selyacart.com';
const locales = ['en', 'fa', 'ar', 'ku'] as const;
const pages = ['', '/about', '/pricing'] as const;
const featurePages = [
  '/features/inventory-management',
  '/features/order-management',
  '/features/product-management',
  '/features/online-payments',
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const allPages = [...pages, ...featurePages];

  return locales.flatMap((locale) =>
    allPages.map((page) => {
      const url = `${baseUrl}/${locale}${page}`;

      return {
        url,
        changeFrequency: 'weekly',
        priority: page === '' ? 1 : page.startsWith('/features/') ? 0.75 : 0.8,
        alternates: {
          languages: Object.fromEntries(
            locales.map((alternateLocale) => [
              alternateLocale,
              `${baseUrl}/${alternateLocale}${page}`,
            ])
          ),
        },
      };
    })
  );
}
