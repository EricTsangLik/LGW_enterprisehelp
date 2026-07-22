import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PageLayout from '../components/PageLayout';
import { keytomic } from '../lib/keytomic';

const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [blog, setBlog] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      if (!slug) return;
      try {
        const data = await keytomic.getBlogBySlug(slug);
        if (!data) {
          navigate('/blog');
          return;
        }
        setBlog(data);
      } catch (err) {
        console.error('Failed to fetch blog post', err);
        navigate('/blog');
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [slug, navigate]);

  if (loading || !blog) {
    return (
      <PageLayout seoTitle="Loading...">
        <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
          <p>Loading...</p>
        </div>
      </PageLayout>
    );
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
    <PageLayout
      seoTitle={blog.seo?.metaTitle || blog.title}
      description={blog.seo?.metaDescription || blog.excerpt}
      canonicalUrl={`/blog/${blog.slug}`}
      ogImage={blog.coverImageUrl}
      ogType="article"
    >
      {/* Inject Article Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      
      <div className="container" style={{ padding: '4rem 0', maxWidth: '800px' }}>
        {blog.coverImageUrl && (
          <img 
            src={blog.coverImageUrl} 
            alt={blog.title} 
            style={{ width: '100%', maxHeight: '400px', objectFit: 'cover', borderRadius: '8px', marginBottom: '2rem' }} 
          />
        )}
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#2c3e50' }}>{blog.title}</h1>
        {blog.publishedAt && (
          <p style={{ color: '#888', marginBottom: '2rem' }}>
            {new Date(blog.publishedAt).toLocaleDateString()}
          </p>
        )}
        
        <div 
          className="blog-content" 
          dangerouslySetInnerHTML={{ __html: blog.html }} 
          style={{ lineHeight: '1.8', fontSize: '1.1rem', color: '#333' }}
        />
      </div>
    </PageLayout>
  );
};

export default BlogPost;
