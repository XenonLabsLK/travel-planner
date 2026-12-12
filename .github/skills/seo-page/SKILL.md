---
name: seo-page
description: Build SEO-friendly Next.js pages using the approved Figma designs and Sanity CMS.
disable-model-invocation: true
---
# SEO-Friendly Page Development

Use the `nextjs-seo-expert` skill and relevant references.

## Project Context

- Framework: Next.js App Router.
- Language: TypeScript.
- Styling: Tailwind CSS.
- CMS: Sanity.
- Deployment: Cloudflare Pages.
- Rendering: Static generation where appropriate.
- Design reference: Approved Figma designs.

## Before Implementation

1. Inspect the existing project structure.
2. Review the relevant Figma design.
3. Understand existing reusable components.
4. Identify the corresponding Sanity schema and queries.
5. Identify the page's approved target keyword and search intent.
6. Prepare a short implementation plan.

Do not modify files until the plan is clear.

## Implementation Requirements

### Design
- Follow the approved Figma design.
- Preserve existing typography, colors, spacing and layout.
- Implement responsive desktop, tablet and mobile layouts.
- Reuse existing components wherever possible.

### SEO
- Generate unique page titles.
- Generate appropriate meta descriptions.
- Implement canonical URLs.
- Configure Open Graph metadata.
- Maintain a logical heading hierarchy.
- Use semantic HTML.
- Add descriptive image alt text.
- Implement breadcrumbs where appropriate.
- Add relevant internal links.
- Implement accurate structured data when applicable.
- Avoid duplicate content and keyword stuffing.

### CMS
- Fetch content from Sanity.
- Avoid hardcoding business content.
- Generate pages from published CMS documents.
- Handle missing and unpublished documents correctly.
- Ensure required SEO fields can be edited through Sanity Studio.

### Performance
- Prefer Server Components.
- Minimize client-side JavaScript.
- Optimize responsive images.
- Avoid unnecessary dependencies.
- Avoid layout shifts.
- Preserve static-export compatibility.

### Conversion
- Provide appropriate WhatsApp inquiry CTAs.
- Make tour information easy to understand.
- Keep the visitor experience natural.

## After Implementation

Run available:
- TypeScript checks.
- ESLint.
- Production build.
- Relevant SEO validation.

Report:
- Files created or modified.
- SEO features implemented.
- Design and responsiveness status.
- Validation results.
- Remaining issues.

Do not claim that something has been tested unless it has actually been tested.