---
name: seo-technical-audit
description: Perform a technical SEO audit of the complete Next.js and Sanity website.
disable-model-invocation: true
---
# Website Technical SEO Audit

Use the `nextjs-seo-expert` skill, especially technical SEO, Next.js SEO and schema markup references.

## Project Architecture

- Next.js App Router.
- TypeScript.
- Sanity CMS.
- Cloudflare Pages.
- Static generation and export where appropriate.

## Audit Scope

### Crawling and Indexing
- robots.txt.
- XML sitemap.
- Canonical URLs.
- Indexable public pages.
- Noindex implementation.
- Unpublished content handling.
- Removed page handling.

### Rendering
- Important content in generated HTML.
- Metadata in generated HTML.
- Dynamic route generation.
- Static export compatibility.
- JavaScript dependency for essential content.

### URLs
- Consistent URL structure.
- Lowercase slugs.
- Trailing slash consistency.
- Duplicate URL risks.
- Redirect handling.

### Metadata
- Duplicate titles.
- Missing descriptions.
- Missing canonical URLs.
- Open Graph coverage.
- Dynamic metadata generation.

### Structured Data
- Business identity.
- Applicable LocalBusiness schema.
- BreadcrumbList.
- Article.
- Appropriate tourism-related schema types.
- Validation and factual accuracy.

### Images
- Image optimization.
- Missing alt text.
- Responsive image handling.
- Image CDN usage.
- Image loading performance.

### Performance
- Core Web Vitals risks.
- JavaScript bundle size.
- Font loading.
- Third-party scripts.
- Layout shifts.

### Deployment
- Production domain configuration.
- Sitemap accessibility.
- Robots accessibility.
- HTTPS.
- Redirects.
- Preview environment indexing protection.
- Deployment failure handling.

## Deliverables

1. Technical SEO audit report.
2. Issues grouped by severity.
3. Affected files and routes.
4. Recommended fixes.
5. Static deployment compatibility assessment.
6. Prioritized remediation plan.

Do not modify code during the audit.

Only report verified findings.