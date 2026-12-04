import { getSiteUrl } from '@/lib/seo/metadata';

export default function robots() {
  const siteUrl = getSiteUrl();
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/o-level/', '/subjects/', '/formulas', '/past-papers', '/contact'],
        disallow: ['/search'],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
