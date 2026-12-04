import { getPublishedSubjects, getAllPublishedTopicRoutes } from '@/lib/database/queries';
import { getSiteUrl } from '@/lib/seo/metadata';

export default async function sitemap() {
  const siteUrl = getSiteUrl();
  const [subjects, topicRoutes] = await Promise.all([
    getPublishedSubjects(),
    getAllPublishedTopicRoutes(),
  ]);

  const staticRoutes = [
    { url: `${siteUrl}/`, lastModified: new Date(), changeFrequency: 'weekly', priority: 1.0 },
    { url: `${siteUrl}/o-level`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${siteUrl}/subjects`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${siteUrl}/formulas`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${siteUrl}/past-papers`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
  ];

  const subjectUrls = subjects.map((s) => ({
    url: `${siteUrl}/o-level/${s.slug}`,
    lastModified: s.updated_at ? new Date(s.updated_at) : new Date(),
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const topicUrls = topicRoutes.map((t) => ({
    url: `${siteUrl}/o-level/${t.subjectSlug}/${t.topicSlug}`,
    lastModified: t.updatedAt ? new Date(t.updatedAt) : new Date(),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  return [...staticRoutes, ...subjectUrls, ...topicUrls];
}
