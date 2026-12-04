const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://acemylevels.com').replace(/\/$/, '');

export function getSiteUrl() {
  return SITE_URL;
}

export function buildPageMetadata({
  title,
  description,
  path = '/',
  noIndex = false,
  ogImage = '/logo/acemylevels-logo.png',
  type = 'website',
}) {
  const canonical = `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
  const fullTitle = title.includes('AceMyLevels') ? title : `${title} | AceMyLevels`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      siteName: 'AceMyLevels',
      type,
      images: [
        {
          url: ogImage.startsWith('http') ? ogImage : `${SITE_URL}${ogImage}`,
          width: 1200,
          height: 630,
          alt: 'AceMyLevels — O Level & IGCSE Revision Notes',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage.startsWith('http') ? ogImage : `${SITE_URL}${ogImage}`],
    },
  };
}

export function buildBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      item: `${SITE_URL}${item.href}`,
    })),
  };
}

export function buildLearningResourceSchema({ title, description, path, subject = 'Physics' }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: title,
    description,
    url: `${SITE_URL}${path}`,
    educationalLevel: 'O Level / IGCSE',
    about: {
      '@type': 'Thing',
      name: subject,
    },
    provider: {
      '@type': 'Organization',
      name: 'AceMyLevels',
      url: SITE_URL,
    },
  };
}
