import { searchLocalPhysics } from '@/lib/content/physics-catalog';

export async function searchPlatform({
  query = '',
  type = 'all',
  page = 1,
  pageSize = 15,
}) {
  if (!query.trim()) {
    return { results: [], totalCount: 0, page, pageSize };
  }

  const allLocal = searchLocalPhysics(query, type);
  const start = (page - 1) * pageSize;
  return {
    results: allLocal.slice(start, start + pageSize),
    totalCount: allLocal.length,
    page,
    pageSize,
  };
}
