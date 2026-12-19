/**
 * Published posts omitted from Keytomic GET /v1/blogs (unfiltered list)
 * but still retrievable via GET /v1/blogs?slug=...
 *
 * Add a slug here when a new article is live at /blog/{slug} but missing from /blog.
 * Optional override: KEYTOMIC_EXTRA_BLOG_SLUGS=slug-one,slug-two
 */
export const EXTRA_BLOG_SLUGS: string[] = [
  'hong-kong-director-fees-salary-dividends-comparison',
  'hong-kong-company-dividend-distribution-process',
  'hong-kong-company-dividend-tax',
  'hong-kong-bir60-tax-return-filling-guide',
  'auditor-vs-accountant-hong-kong',
  'hong-kong-company-name-change-nnc2',
  'business-registration-vs-limited-company',
  'first-audit-fees-hong-kong-sme',
  'hong-kong-business-registration-expired-remedy',
  'hong-kong-bookkeeping-services-monthly-close',
  'certified-true-copy-fees-hong-kong',
  'hong-kong-ci-vs-br-certificate',
  'hong-kong-company-audit-requirement',
  'nar1-late-filing-fees-hong-kong',
  'hong-kong-diy-bookkeeping-vs-outsourced-accounting',
  'hk-business-registration-renewal-2026',
  'non-resident-hong-kong-company-secretary',
  'hong-kong-tax-representative-services',
]

export function getExtraBlogSlugs(): string[] {
  const fromEnv = (process.env.KEYTOMIC_EXTRA_BLOG_SLUGS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)

  const unique = new Set<string>()
  EXTRA_BLOG_SLUGS.forEach((slug) => unique.add(slug))
  fromEnv.forEach((slug) => unique.add(slug))
  return Array.from(unique)
}
