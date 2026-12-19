import React from 'react';
import Link from 'next/link';
import { getAllKeytomicBlogsForSitemap } from '@/lib/keytomic';
import Pagination from '@/components/Pagination';

import Image from 'next/image';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Blog | Enterprise Ally 企業幫',
  description: 'Read the latest insights, news, and guides on Hong Kong corporate services, accounting, and taxation.',
  alternates: {
    canonical: '/blog'
  }
};

export default async function BlogList({ searchParams }: { searchParams: { page?: string } }) {
  let allBlogs = [];
  try {
    allBlogs = await getAllKeytomicBlogsForSitemap();
  } catch (err) {
    console.error('Failed to fetch blogs', err);
  }

  const currentPage = parseInt(searchParams?.page || '1', 10);
  const pageSize = 9;
  const totalPages = Math.ceil(allBlogs.length / pageSize);
  const blogs = allBlogs.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className="container" style={{ padding: '4rem 0' }}>
      <h1 className="section-title">最新資訊</h1>
      
      {blogs.length === 0 ? (
        <p style={{ textAlign: 'center' }}>No articles found.</p>
      ) : (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
            {blogs.map((blog: any) => (
              <div key={blog.id} style={{ border: '1px solid #eee', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column' }}>
                {blog.coverImageUrl && (
                  <div style={{ position: 'relative', width: '100%', height: '200px' }}>
                    <Image src={blog.coverImageUrl} alt={blog.title} fill style={{ objectFit: 'cover' }} />
                  </div>
                )}
                <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>{blog.title}</h3>
                  <p style={{ color: '#666', marginBottom: '1.5rem', lineHeight: '1.5', flexGrow: 1 }}>{blog.excerpt}</p>
                  <Link href={`/blog/${blog.slug}`} className="btn" style={{ display: 'inline-block', padding: '8px 16px', alignSelf: 'flex-start' }}>
                    Read More
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <Pagination 
            currentPage={currentPage}
            totalPages={totalPages}
            basePath="/blog"
          />
        </>
      )}
    </div>
  );
}
