# Enterprise Ally (企業幫) - Technical Documentation

This repository contains the source code for the Enterprise Ally (企業幫) website. This document outlines the technical stack and provides a step-by-step guide on how the Keytomic Tool was implemented, serving as a reference for future projects.

## 🛠 Technical Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: TypeScript
- **Styling**: Custom CSS with CSS variables for theming (`src/app/globals.css`)
- **Internationalization**: `i18next` and `react-i18next`
- **Email API**: `nodemailer` with Resend SMTP
- **CMS / Blog Integration**: `@keytomic/sdk`

---

## 📝 Keytomic Tool Implementation Guide

This section details exactly how the Keytomic headless CMS was integrated into this Next.js project. You can follow these exact steps to apply the same setup to future websites.

### Step 1: Install Dependencies

First, install the Keytomic SDK into your project:

```bash
npm install @keytomic/sdk
```

### Step 2: Configure Environment Variables

Add your Keytomic API key to your `.env` or `.env.local` file:

```env
KEYTOMIC_API_KEY=your_api_key_here
```

### Step 3: Allow Keytomic Image Domains

To use Next.js `<Image />` component with Keytomic cover images, you must allow the Keytomic CDN in your `next.config.mjs`:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.keytomic.com',
      },
    ],
  },
};

export default nextConfig;
```

### Step 4: Create the SDK Wrapper

Create a utility file at `src/lib/keytomic.ts` to handle API authorization and expose the necessary fetching methods:

```typescript
import {
  listBlogs,
  getBlogBySlug,
  type ListBlogsResult,
} from '@keytomic/sdk'

const getHeaders = () => {
  const apiKey = process.env.KEYTOMIC_API_KEY
  if (!apiKey) {
    console.warn('KEYTOMIC_API_KEY is not defined')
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

// Helper for SEO / Sitemap generation and listing all posts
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
      console.error('Failed to fetch blogs:', err)
      break
    }
  }
  return allBlogs
}
```

### Step 5: Create the Blog Listing Page

Create the listing page at `src/app/blog/page.tsx`. This page fetches all blogs, handles basic pagination, and displays them in a grid:

```tsx
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { getAllKeytomicBlogsForSitemap } from '@/lib/keytomic';
import Pagination from '@/components/Pagination';

export default async function BlogList({ searchParams }: { searchParams: { page?: string } }) {
  const allBlogs = await getAllKeytomicBlogsForSitemap();
  
  // Pagination logic
  const currentPage = parseInt(searchParams?.page || '1', 10);
  const pageSize = 9;
  const totalPages = Math.ceil(allBlogs.length / pageSize);
  const blogs = allBlogs.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className="container">
      <h1>Latest News</h1>
      <div className="grid">
        {blogs.map((blog: any) => (
          <div key={blog.id} className="card">
            {blog.coverImageUrl && (
              <div style={{ position: 'relative', width: '100%', height: '200px' }}>
                <Image src={blog.coverImageUrl} alt={blog.title} fill style={{ objectFit: 'cover' }} />
              </div>
            )}
            <h3>{blog.title}</h3>
            <p>{blog.excerpt}</p>
            <Link href={`/blog/${blog.slug}`}>Read More</Link>
          </div>
        ))}
      </div>
      <Pagination currentPage={currentPage} totalPages={totalPages} basePath="/blog" />
    </div>
  );
}
```

### Step 6: Create the Blog Detail Page (with SEO)

Create the dynamic route at `src/app/blog/[slug]/page.tsx`. This page uses Next.js `generateMetadata` for dynamic SEO tags and renders the HTML content:

```tsx
import React from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { keytomic } from '@/lib/keytomic';
import type { Metadata } from 'next';

type Props = { params: { slug: string } };

// 1. Dynamic SEO Metadata
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const blog = await keytomic.getBlogBySlug(params.slug);
  if (!blog) return { title: 'Post Not Found' };

  return {
    title: blog.seo?.metaTitle || blog.title,
    description: blog.seo?.metaDescription || blog.excerpt,
    alternates: { canonical: `/blog/${blog.slug}` },
    openGraph: {
      type: 'article',
      images: blog.coverImageUrl ? [blog.coverImageUrl] : undefined,
    }
  };
}

// 2. Page Component
export default async function BlogPost({ params }: Props) {
  const blog = await keytomic.getBlogBySlug(params.slug);
  if (!blog) notFound();

  // 3. Structured Data (JSON-LD) for SEO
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <article className="blog-article-container">
        {blog.coverImageUrl && (
          <div style={{ position: 'relative', width: '100%', height: '400px' }}>
            <Image src={blog.coverImageUrl} alt={blog.title} fill style={{ objectFit: 'cover' }} priority />
          </div>
        )}
        <h1>{blog.title}</h1>
        
        {/* 4. Render HTML Content */}
        <div 
          className="blog-content" 
          dangerouslySetInnerHTML={{ __html: blog.html }} 
        />
      </article>
    </>
  );
}
```

### Step 7: Add Global CSS for Blog Content

Because the CMS returns raw HTML, you need to style the tags globally. Add these styles to your `src/app/globals.css` targeting the `.blog-content` wrapper:

```css
/* --- Blog Layout Styles --- */
.blog-article-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 40px 20px;
}

.blog-content {
  font-size: 1rem;
  line-height: 1.75;
}

.blog-content h1, .blog-content h2, .blog-content h3 {
  color: var(--accent-color);
  font-weight: 700;
  margin-top: 2rem;
  margin-bottom: 0.75rem;
}

.blog-content p { margin: 1rem 0; }
.blog-content ul { list-style-type: disc; padding-left: 1.5rem; }
.blog-content ol { list-style-type: decimal; padding-left: 1.5rem; }
.blog-content a { text-decoration: underline; }
.blog-content img { max-width: 100%; height: auto; border-radius: 0.75rem; }
.blog-content pre { background: #2C3333; color: #fff; padding: 1rem; overflow-x: auto; }
```

By following these 7 steps, you can easily replicate the Keytomic headless CMS integration in any future Next.js App Router project.