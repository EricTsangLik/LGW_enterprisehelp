import {
  listBlogs,
  getBlogBySlug,
  type ListBlogsResult,
} from '@keytomic/sdk'
import { getExtraBlogSlugs } from '@/lib/extra-blog-slugs'

const noStoreFetch: typeof fetch = (input, init) =>
  fetch(input, { ...init, cache: 'no-store' })

const getHeaders = () => {
  const apiKey = process.env.KEYTOMIC_API_KEY
  if (!apiKey) {
    console.warn('KEYTOMIC_API_KEY is not defined')
    return {}
  }
  return { Authorization: `Bearer ${apiKey}` }
}

const sdkOptions = () => ({
  headers: getHeaders(),
  fetch: noStoreFetch,
})

export const keytomic = {
  listBlogs: (limit?: number, cursor?: string): Promise<ListBlogsResult> => {
    return listBlogs({ query: { limit, cursor }, ...sdkOptions() })
  },
  getBlogBySlug: async (slug: string) => {
    try {
      const detailRes = await getBlogBySlug({ query: { slug }, ...sdkOptions() })
      return detailRes.data.data
    } catch (err: any) {
      if (err?.response?.status === 404) return null
      if (typeof err?.message === 'string' && err.message.toLowerCase().includes('not found')) {
        return null
      }
      throw err
    }
  },
}

async function fetchBlogListItemBySlug(slug: string) {
  try {
    const result = await listBlogs({
      query: { slug, limit: 1 },
      ...sdkOptions(),
    })
    return result.data?.data?.[0] ?? null
  } catch (err) {
    console.error(`Failed to fetch blog by slug "${slug}":`, err)
    return null
  }
}

function sortByPublishedAtDesc<T extends { publishedAt?: string }>(blogs: T[]): T[] {
  return [...blogs].sort((a, b) => {
    const ta = new Date(a.publishedAt || 0).getTime()
    const tb = new Date(b.publishedAt || 0).getTime()
    return tb - ta
  })
}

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

  const listedSlugs = new Set(allBlogs.map((blog) => blog.slug).filter(Boolean))
  const missingSlugs = getExtraBlogSlugs().filter((slug) => !listedSlugs.has(slug))

  if (missingSlugs.length > 0) {
    const extras = await Promise.all(missingSlugs.map((slug) => fetchBlogListItemBySlug(slug)))
    for (const item of extras) {
      if (item?.slug && !listedSlugs.has(item.slug)) {
        allBlogs.push(item)
        listedSlugs.add(item.slug)
      }
    }
  }

  return sortByPublishedAtDesc(allBlogs)
}
