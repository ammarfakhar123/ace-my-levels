import { getSiteUrl } from '@/lib/seo/metadata';

export default function robots() {
  const siteUrl = getSiteUrl();
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/o-level/', '/subjects/', '/formulas', '/past-papers'],
        disallow: ['/admin/', '/dashboard/', '/api/', '/search', '/login', '/register', '/reset-password'],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
