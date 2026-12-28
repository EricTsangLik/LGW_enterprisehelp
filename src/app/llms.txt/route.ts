import { getAllKeytomicBlogsForSitemap } from '@/lib/keytomic';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://eally.com.hk';
  
  let allBlogs: any[] = [];
  try {
    allBlogs = await getAllKeytomicBlogsForSitemap();
  } catch (err) {
    console.error('Failed to fetch blogs for llms.txt', err);
  }

  const content = `# Enterprise Ally 企業幫 - Hong Kong Accounting & Corporate Services

> Comprehensive corporate services for businesses in Hong Kong, including company registration, accounting, taxation, and company secretary services.

## Core Services

- **Company Registration**: Fast and compliant Hong Kong company incorporation services.
- **Company Secretary**: Professional company secretary services to ensure statutory compliance.
- **Accounting**: Professional bookkeeping and accounting services tailored for your business.
- **Taxation & Auditing**: Expert tax advisory, tax return filing, and auditing arrangements.
- **Early Bird Offer**: Discounted statutory audit services plus one year of basic company secretary service free.

## Key Information

- **Website**: ${baseUrl}
- **Location**: Hong Kong
- **Availability**: 24/7 Customer Service and WhatsApp Support
- **Contact**: info@eally.com.hk

## Core URLs

- [Home](${baseUrl}/)
- [Company Registration](${baseUrl}/Company-registration)
- [Company Secretary](${baseUrl}/Company-secretary)
- [Accounting](${baseUrl}/Company-account)
- [Taxation & Auditing](${baseUrl}/Company-auditing)
- [Early Bird Offer](${baseUrl}/Early-bird)
- [Blog](${baseUrl}/blog)
- [Contact](${baseUrl}/contact)

## Latest Blog Posts

${allBlogs.length > 0 ? allBlogs.map((blog: any) => `- [${blog.title}](${baseUrl}/blog/${blog.slug})${blog.excerpt ? `\n  > ${blog.excerpt.replace(/\n/g, ' ')}` : ''}`).join('\n\n') : 'No articles available at the moment.'}
`;

  return new NextResponse(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
