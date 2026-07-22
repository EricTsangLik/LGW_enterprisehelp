# Venus Funeral - Technical SEO & GEO Implementation Guide

This document summarizes the comprehensive Technical Search Engine Optimization (SEO) and Generative Engine Optimization (GEO) strategies implemented on the Venus Funeral website. The implementation ensures maximum visibility across traditional search engines (like Google) and emerging AI-driven search engines (like ChatGPT, Perplexity, and Claude).

## 1. Generative Engine Optimization (GEO)

With the rise of AI search, the website is specifically optimized to feed structured, clean data directly to Large Language Models (LLMs) and AI crawlers.

### 1.1 `llms.txt` Integration (`pages/llms.txt.tsx`)
We implemented an `llms.txt` file, which is an emerging standard for AI crawler optimization. 
- **Dynamic Content:** It dynamically generates a clean Markdown summary of all core site URLs, services, and feeds Keytomic CMS knowledge articles directly to AI crawlers.
- **Optimized Limits:** The knowledge links are capped at an optimized limit (120 links) to ensure the file stays within the recommended context window size for LLMs.
- **Caching:** Utilizes `stale-while-revalidate` caching to ensure fast delivery while keeping content fresh daily.

### 1.2 AI Bot Allow-List (`public/robots.txt`)
The `robots.txt` file explicitly allows major AI bots to crawl the site, ensuring inclusion in generative AI results:
- `GPTBot` (OpenAI)
- `ClaudeBot` (Anthropic)
- `PerplexityBot` (Perplexity AI)
- `Google-Extended` (Google Gemini / SGE)

## 2. Structured Data (JSON-LD Schema)

Structured data helps search engines instantly understand the business entity, content types, and relationships.

### 2.1 Global Business Schema (`pages/_app.tsx`)
A global `FuneralHome` (LocalBusiness) schema is injected directly into the `<Head>` of `_app.tsx`. This ensures search engines understand the business entity on every page load.
- **Fields Included:** `name`, `alternateName`, `url`, `telephone`, `email`, `image`, `sameAs` (Facebook link).
- **Local SEO:** Includes `areaServed` (Hong Kong) and detailed `contactPoint` / `openingHoursSpecification` (24/7 availability for customer service and WhatsApp support).

### 2.2 Page-Level Article Schema (`pages/knowledges/[slug].tsx`)
Pages rendering dynamic CMS content (blogs/knowledge) inject their own page-level structured data using the `Article` schema.
- **Fields Included:** `headline`, `description`, `image` (cover image), `datePublished`, and `dateModified`.

## 3. Dynamic XML Sitemap (`pages/sitemap.xml.tsx`)

A fully dynamic sitemap ensures search engines discover all pages, including newly published content, without manual updates.
- **Merged Sources:** The sitemap dynamically merges:
  1. Static Next.js pages (Home, About, Contact, etc.)
  2. Markdown-based Service pages (`content/serviceOverviews.md`)
  3. Markdown-based Media pages (`_posts/media/*.md`)
  4. Dynamic Keytomic CMS Blog entries.
- **Prioritization:** Strategic `<priority>` and `<changefreq>` tags are applied (e.g., Homepage at 1.0, core pages at 0.8, dynamic blogs at 0.7).

## 4. On-Page SEO & Meta Tags

### 4.1 Centralized SEO Layout (`libs/ui/src/lib/page-layout/page-layout.tsx`)
A centralized `PageLayout` component wraps all pages to ensure consistent and comprehensive meta tag injection.
- **Dynamic Titles & Descriptions:** Supports custom `seoTitle` and `description` per page, with a fallback to a default brand description.
- **Canonical URLs:** Automatically generates self-referencing `<link rel="canonical">` tags to prevent duplicate content issues.
- **OpenGraph (OG) Tags:** Injects `og:type`, `og:title`, `og:description`, and `og:image` for optimal sharing on Facebook, WhatsApp, and other social platforms.
- **Twitter Cards:** Injects `twitter:card`, `twitter:site`, `twitter:title`, `twitter:description`, and `twitter:image` for Twitter visibility.

### 4.2 Content-Level SEO (Markdown & CMS)
- **Frontmatter:** Markdown files (e.g., `_posts/blog/*.md`, `content/*.md`) utilize frontmatter to explicitly define `description` and `keywords` for each specific topic (e.g., "浩園", "作七", "帛金").
- **Keytomic CMS SEO Fields:** The CMS integration pulls dedicated SEO fields (`seo.metaTitle`, `seo.metaDescription`, `seo.canonicalUrl`) allowing granular control over search appearance for every knowledge article.

## 5. Performance & Crawlability
- **Next.js Server-Side Rendering (SSR) & Static Site Generation (SSG):** The architecture utilizes `GetServerSideProps` and `GetStaticProps` (with Incremental Static Regeneration) to ensure pages are pre-rendered, providing fast load times (Core Web Vitals) and perfect crawlability for search engine bots.
