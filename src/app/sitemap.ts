import type { MetadataRoute } from 'next';

const baseUrl = 'https://selyacart.com';
const locales = ['en', 'fa', 'ar', 'ku'] as const;
const pages = ['', '/about', '/pricing'] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) =>
    pages.map((page) => {
      const url = `${baseUrl}/${locale}${page}`;

      return {
        url,
        changeFrequency: 'weekly',
        priority: page === '' ? 1 : 0.8,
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
