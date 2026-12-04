const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://acemylevels.com').replace(/\/$/, '');

const DEFAULT_KEYWORDS = [
  'O Level Physics notes',
  'Cambridge O Level Physics 5054',
  'Edexcel IGCSE Physics 4PH1',
  'O Level Physics formulas sheet',
  'O Level Physics past paper preparation',
  'Kinematics forces moments electricity waves',
  'O Level Physics ATP practicals',
  'AceMyLevels',
];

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
  keywords = [],
}) {
  const canonical = `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
  const fullTitle = title.includes('AceMyLevels') ? title : `${title} | AceMyLevels`;

  return {
    title: fullTitle,
    description,
    keywords: [...DEFAULT_KEYWORDS, ...keywords],
    authors: [{ name: 'Zain Ul Qamar' }, { name: 'AceMyLevels' }],
    category: 'Education',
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
          alt: 'AceMyLevels — Free O Level & IGCSE Physics Notes',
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
    educationalLevel: 'Cambridge O Level (5054) / Pearson Edexcel IGCSE (4PH1)',
    about: {
      '@type': 'Thing',
      name: subject,
    },
    provider: {
      '@type': 'Organization',
      name: 'AceMyLevels',
      url: SITE_URL,
      email: 'info@acemylevels.com',
    },
  };
}

export function buildCourseSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: 'O Level & IGCSE Physics (5054 / 4PH1) Complete Revision Notes',
    description:
      'Free exam-focused O Level and IGCSE Physics preparation covering 5 chapters, 18 lecture packs (Topics 1–19), 30 KaTeX formulas, solved numericals, ATP practical methods, flashcards, and MCQs.',
    provider: {
      '@type': 'EducationalOrganization',
      name: 'AceMyLevels',
      url: SITE_URL,
      email: 'info@acemylevels.com',
    },
    isAccessibleForFree: true,
    inLanguage: 'en',
  };
}

export function buildFaqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}
