import {
  listBlogs,
  getBlogBySlug,
  type ListBlogsResult,
} from '@keytomic/sdk'

const getHeaders = () => {
  const apiKey = import.meta.env.VITE_KEYTOMIC_API_KEY
  if (!apiKey) {
    console.warn('VITE_KEYTOMIC_API_KEY is not defined')
    return {}
  }
  return { Authorization: `Bearer ${apiKey}` }
}

export const keytomic = {
  listBlogs: (limit?: number, cursor?: string): Promise<ListBlogsResult> => {
    return listBlogs({ query: { limit, cursor }, headers: getHeaders() })
  },
  getBlogBySlug: async (slug: string) => {
    try {
      const detailRes = await getBlogBySlug({ query: { slug }, headers: getHeaders() })
      return detailRes.data.data
    } catch (err: any) {
      if (err?.response?.status === 404) return null
      throw err
    }
  },
}

// Helper for SEO / Sitemap generation
export async function getAllKeytomicBlogsForSitemap() {
  let allBlogs: any[] = []
  let cursor: string | undefined = undefined
  let hasMore = true

  while (hasMore) {
    try {
      const result = await keytomic.listBlogs(50, cursor)
      const { data: blogs, pageInfo } = result.data
      allBlogs = [...allBlogs, ...blogs]
      hasMore = pageInfo.hasMore
      cursor = pageInfo.nextCursor || undefined
    } catch (err) {
      console.error('Failed to fetch blogs for sitemap:', err)
      break
    }
  }
  return allBlogs
}
