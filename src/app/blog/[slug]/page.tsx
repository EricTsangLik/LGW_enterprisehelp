import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { keytomic } from '@/lib/keytomic';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const blog = await keytomic.getBlogBySlug(params.slug);
  
  if (!blog) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: blog.seo?.metaTitle || blog.title,
    description: blog.seo?.metaDescription || blog.excerpt,
    alternates: {
      canonical: `/blog/${blog.slug}`
    },
    openGraph: {
      type: 'article',
      images: blog.coverImageUrl ? [blog.coverImageUrl] : undefined,
    }
  };
}

export default async function BlogPost({ params }: Props) {
  const blog = await keytomic.getBlogBySlug(params.slug);

  if (!blog) {
    notFound();
  }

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
        <Link 
          href="/blog" 
          style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: '0.5rem', 
            marginBottom: '2rem', 
            color: 'var(--primary-color)', 
            fontWeight: '600',
            textDecoration: 'none' 
          }}
        >
          <span>&larr;</span> 返回最新資訊
        </Link>

        {blog.coverImageUrl && (
          <div className="blog-cover-image" style={{ position: 'relative', width: '100%', height: '400px', marginBottom: '2rem' }}>
            <Image 
              src={blog.coverImageUrl} 
              alt={blog.title} 
              fill
              style={{ objectFit: 'cover', borderRadius: '8px' }}
              priority
            />
          </div>
        )}
        <h1 className="blog-title h1">{blog.title}</h1>
        {blog.publishedAt && (
          <p style={{ color: 'var(--medium-gray)', marginBottom: '2rem' }}>
            {new Date(blog.publishedAt).toLocaleDateString()}
          </p>
        )}
        
        <div 
          className="blog-content" 
          dangerouslySetInnerHTML={{ __html: blog.html }} 
        />
      </article>
    </>
  );
}
