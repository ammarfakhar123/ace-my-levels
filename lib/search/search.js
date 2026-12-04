import { createServerSupabaseClient, isSupabaseConfigured } from '@/lib/supabase/server';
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

  if (isSupabaseConfigured()) {
    try {
      const supabase = await createServerSupabaseClient();
      const { data, error } = await supabase.rpc('search_platform', {
        search_query: query.trim(),
        filter_type: type,
        page_num: page,
        page_size: pageSize,
      });

      if (!error && data && data.length > 0) {
        return {
          results: data,
          totalCount: Number(data[0].total_count),
          page,
          pageSize,
        };
      }
    } catch {
      // Fall back to local Physics search
    }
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
