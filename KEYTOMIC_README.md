# Keytomic & Technical SEO Integration Guide (Next.js Pages Router)

## Overview
This document serves as an implementation guide and reference for AI assistants (and developers) to replicate the exact SEO and Content Management strategy used in this website into a new Next.js project. It covers not just the Keytomic Headless CMS integration, but advanced Technical SEO and Generative Engine Optimization (GEO) practices.

## Project Architecture Requirements
- **Framework:** Next.js (Pages Router)
- **Language:** TypeScript
- **CMS SDK:** `@keytomic/sdk` (Requires `npm install @keytomic/sdk`)
- **Key Environment Variables:** 
  - `KEYTOMIC_API_KEY`
  - `NEXT_PUBLIC_SITE_URL`

---

## 1. Keytomic SDK Initialization

Create a centralized wrapper for the Keytomic SDK to handle API requests and authentication securely.

**Implementation (`lib/keytomic.ts`):**
```typescript
import {
  getHealth,
  listBlogs,
  getBlogById,
  getBlogBySlug,
  type ListBlogsResult,
  type GetBlogBySlugResult,
} from '@keytomic/sdk'

const getHeaders = () => {
  if (!process.env.KEYTOMIC_API_KEY) throw new Error('KEYTOMIC_API_KEY is not defined')
  return { Authorization: `Bearer ${process.env.KEYTOMIC_API_KEY}` }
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
    const result = await keytomic.listBlogs(50, cursor)
    const { data: blogs, pageInfo } = result.data
    allBlogs = [...allBlogs, ...blogs]
    hasMore = pageInfo.hasMore
    cursor = pageInfo.nextCursor || undefined
  }
  return allBlogs
}
```

---

## 2. Advanced Technical SEO & GEO Implementations

This website implements traditional SEO alongside Generative Engine Optimization (GEO) for AI bots (ChatGPT, Perplexity, Claude).

### 2.1 Generative Engine Optimization: `llms.txt` (`pages/llms.txt.tsx`)
We expose an `llms.txt` file (an emerging standard for AI crawler optimization). This dynamically serves a clean Markdown summary of all core site URLs and feeds Keytomic CMS articles directly to AI crawlers, capped at an optimized limit.

```tsx
import { GetServerSideProps } from 'next';
import { getAllKeytomicBlogsForSitemap } from '../lib/keytomic';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://yourdomain.com';

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const blogs = await getAllKeytomicBlogsForSitemap();
  
  // Example builder injecting dynamic CMS blogs into markdown for LLMs
  const knowledgeLines = blogs.slice(0, 120).map(blog => 
    `- [${blog.title}](${BASE_URL}/knowledges/${blog.slug}) : ${blog.excerpt?.slice(0, 80)}...`
  );

  const markdownContent = `
# Your Brand Name
> System description optimized for LLMs...

## Services Overview
- [Service Name](${BASE_URL}/services/service-name) : Short description

## Knowledge Guides
${knowledgeLines.join('\n')}
`;

  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  res.write(markdownContent);
  res.end();

  return { props: {} };
};

export default function LlmsTxt() { return null; }
```

### 2.2 Global Structured Data (JSON-LD) (`pages/_app.tsx`)
Inject global schema (e.g., `LocalBusiness` / `FuneralHome`) directly into the `<Head>` of `_app.tsx` so search engines instantly understand the business entity, opening hours, and contact points on every page load.

```tsx
import Head from 'next/head';
import { AppProps } from 'next/app';

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Brand Name',
  url: 'https://yourdomain.com',
  telephone: '+852 12345678',
  // Includes areaServed, contactPoint, openingHoursSpecification etc.
};

function CustomApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </Head>
      <main><Component {...pageProps} /></main>
    </>
  );
}
export default CustomApp;
```

### 2.3 Dynamic XML Sitemap (`pages/sitemap.xml.tsx`)
Dynamically merges static Next.js pages with dynamic markdown files and Keytomic CMS entries, writing directly to `res`.

```tsx
import { GetServerSideProps } from 'next';
import { getAllKeytomicBlogsForSitemap } from '../lib/keytomic';

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const blogs = await getAllKeytomicBlogsForSitemap();
  const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL;

  const sitemap = \`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>\${BASE_URL}</loc>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  \${blogs.map(blog => \`
  <url>
    <loc>\${BASE_URL}/knowledges/\${encodeURIComponent(blog.slug)}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>\`).join('')}
</urlset>\`;

  res.setHeader('Content-Type', 'text/xml');
  res.write(sitemap);
  res.end();

  return { props: {} };
};

export default function SiteMap() { return null; }
```

### 2.4 Generative AI Allow-List (`public/robots.txt`)
Explicitly allow GEO bots to crawl the site to ensure inclusion in generative AI results, and link the dynamic sitemap.

```text
User-agent: *
Allow: /

# Explicitly allow AI bots for Generative Engine Optimization (GEO)
User-agent: GPTBot
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: Google-Extended
Allow: /

Sitemap: https://yourdomain.com/sitemap.xml
```

---

## 3. Dynamic Blog Pages & Page-Level SEO (`pages/knowledges/[slug].tsx`)

Pages rendering dynamic CMS content require their own page-level structured data (`Article` schema) and specific OpenGraph/Canonical tags.

```tsx
import { GetStaticProps, GetStaticPaths } from 'next';
import Head from 'next/head';
import { keytomic, getAllKeytomicBlogsForSitemap } from '../../lib/keytomic';

export default function BlogPost({ blog, siteUrl }: any) {
  const url = \`\${siteUrl}/knowledges/\${blog.slug}\`;
  
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: blog.title,
    description: blog.excerpt,
    image: blog.coverImageUrl,
    datePublished: blog.publishedAt,
    dateModified: blog.updatedAt,
  };

  return (
    <>
      <Head>
        <title>{blog.seo?.metaTitle || blog.title}</title>
        <meta name="description" content={blog.seo?.metaDescription || blog.excerpt} />
        <link rel="canonical" href={blog.seo?.canonicalUrl || url} />
        
        {/* OpenGraph */}
        <meta property="og:title" content={blog.seo?.metaTitle || blog.title} />
        <meta property="og:description" content={blog.seo?.metaDescription || blog.excerpt} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="article" />
        <meta property="article:published_time" content={blog.publishedAt} />
        <meta property="article:modified_time" content={blog.updatedAt} />
        {blog.coverImageUrl && <meta property="og:image" content={blog.coverImageUrl} />}
        
        {/* Article Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />
      </Head>
      
      <article>
        <h1>{blog.title}</h1>
        {/* Safe Render of Keytomic HTML */}
        <div dangerouslySetInnerHTML={{ __html: blog.html }} />
      </article>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const blogs = await getAllKeytomicBlogsForSitemap();
  return {
    paths: blogs.map((blog) => ({ params: { slug: blog.slug } })),
    fallback: "blocking",
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const blog = await keytomic.getBlogBySlug(params?.slug as string);
  if (!blog) return { notFound: true };
  
  return {
    props: {
      blog,
      siteUrl: process.env.NEXT_PUBLIC_SITE_URL,
    },
    revalidate: 60, // Incremental Static Regeneration
  };
};
```
