import OLevelIndexPage from '@/app/o-level/page';
import { buildPageMetadata } from '@/lib/seo/metadata';

export const revalidate = 300;

export const metadata = buildPageMetadata({
  title: 'All Subjects',
  description: 'Explore all published O Level and IGCSE study subjects on AceMyLevels.',
  path: '/subjects',
});

export default OLevelIndexPage;
