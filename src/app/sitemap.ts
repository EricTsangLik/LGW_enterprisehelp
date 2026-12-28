import { MetadataRoute } from 'next';
import { getAllKeytomicBlogsForSitemap } from '@/lib/keytomic';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://eally.com.hk';

  // Define static routes
  const routes = [
    '',
    '/Company-registration',
    '/Company-secretary',
    '/Company-account',
    '/Company-auditing',
    '/Early-bird',
    '/contact',
    '/blog',
  ];

  const staticSitemaps = routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'daily' : 'weekly' as any,
    priority: route === '' ? 1.0 : route === '/contact' ? 0.5 : 0.8,
  }));

  // Fetch dynamic blog routes
  let blogSitemaps: any[] = [];
  try {
    const blogs = await getAllKeytomicBlogsForSitemap();
    blogSitemaps = blogs.map((blog: any) => ({
      url: `${baseUrl}/blog/${blog.slug}`,
      lastModified: new Date(blog.updatedAt || blog.publishedAt || new Date()),
      changeFrequency: 'monthly' as any,
      priority: 0.6,
    }));
  } catch (error) {
    console.error('Error generating blog sitemaps:', error);
  }

  return [...staticSitemaps, ...blogSitemaps];
}
