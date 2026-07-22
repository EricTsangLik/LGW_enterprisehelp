import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageLayout from '../components/PageLayout';
import { keytomic } from '../lib/keytomic';

const BlogList: React.FC = () => {
  const { t } = useTranslation();
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const result = await keytomic.listBlogs(20);
        setBlogs(result.data.data);
      } catch (err) {
        console.error('Failed to fetch blogs', err);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  return (
    <PageLayout
      seoTitle={t('nav.blog')}
      description="Read the latest insights, news, and guides on Hong Kong corporate services, accounting, and taxation."
      canonicalUrl="/blog"
    >
      <div className="container" style={{ padding: '4rem 0' }}>
        <h1 className="section-title">{t('nav.blog')}</h1>
        
        {loading ? (
          <p style={{ textAlign: 'center' }}>Loading...</p>
        ) : blogs.length === 0 ? (
          <p style={{ textAlign: 'center' }}>No articles found.</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
            {blogs.map((blog) => (
              <div key={blog.id} style={{ border: '1px solid #eee', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
                {blog.coverImageUrl && (
                  <img src={blog.coverImageUrl} alt={blog.title} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                )}
                <div style={{ padding: '1.5rem' }}>
                  <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>{blog.title}</h3>
                  <p style={{ color: '#666', marginBottom: '1.5rem', lineHeight: '1.5' }}>{blog.excerpt}</p>
                  <Link to={`/blog/${blog.slug}`} className="btn" style={{ display: 'inline-block', padding: '8px 16px' }}>
                    Read More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </PageLayout>
  );
};

export default BlogList;
