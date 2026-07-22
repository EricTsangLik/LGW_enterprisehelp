import React from 'react';
import { Helmet } from 'react-helmet-async';

interface PageLayoutProps {
  children: React.ReactNode;
  seoTitle?: string;
  description?: string;
  canonicalUrl?: string;
  ogImage?: string;
  ogType?: string;
}

const PageLayout: React.FC<PageLayoutProps> = ({
  children,
  seoTitle,
  description,
  canonicalUrl,
  ogImage = 'https://www.eally.com.hk/logo.png',
  ogType = 'website',
}) => {
  const defaultTitle = 'Enterprise Ally 企業幫 - Hong Kong Accounting & Corporate Services';
  const defaultDescription = 'Professional corporate services for businesses in Hong Kong, including company registration, accounting, taxation, and company secretary services.';
  
  const title = seoTitle ? `${seoTitle} | Enterprise Ally 企業幫` : defaultTitle;
  const finalDescription = description || defaultDescription;
  const url = canonicalUrl ? `https://www.eally.com.hk${canonicalUrl}` : 'https://www.eally.com.hk';

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={finalDescription} />
        <link rel="canonical" href={url} />

        {/* OpenGraph (OG) Tags */}
        <meta property="og:type" content={ogType} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={finalDescription} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:url" content={url} />
        <meta property="og:site_name" content="Enterprise Ally 企業幫" />

        {/* Twitter Cards */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@enterpriseally" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={finalDescription} />
        <meta name="twitter:image" content={ogImage} />
      </Helmet>
      {children}
    </>
  );
};

export default PageLayout;
