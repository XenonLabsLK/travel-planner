# Praneeth Tours — GitHub Copilot Instructions

## Project Overview

We are developing the official website for Praneeth Tours, a private tourism and transportation business operating in the Sigiriya area of Sri Lanka.

The website is primarily a marketing, information and inquiry-generation platform. Visitors should be able to explore tours, destinations and experiences and contact the operator directly through WhatsApp.

## Technology Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Sanity CMS
- Cloudflare Pages
- GitHub for version control and CI/CD

## Architecture Principles

- Prefer Server Components by default.
- Use Client Components only when interactive browser functionality requires them.
- Use Sanity as the source of truth for editable website content.
- Keep business content separate from presentation components.
- Build reusable components and page templates.
- Prefer static generation where appropriate.
- Respect Cloudflare Pages deployment constraints.
- Never expose private API tokens or credentials in client-side code.

## Design Requirements

- Follow the approved Figma designs.
- Preserve the established typography, colors, spacing and visual identity.
- Prioritize responsive layouts and mobile usability.
- Do not sacrifice user experience for SEO.

## SEO Requirements

For SEO-related tasks, use the `nextjs-seo-expert` agent skill and its relevant references.

- Use descriptive page titles and meta descriptions.
- Generate dynamic metadata from Sanity content.
- Implement canonical URLs.
- Implement appropriate Open Graph metadata.
- Provide sitemap.xml and robots.txt.
- Use accurate JSON-LD structured data.
- Maintain semantic HTML and logical heading hierarchy.
- Use descriptive image alt text.
- Implement meaningful internal linking.
- Ensure important content is present in generated HTML.
- Avoid duplicate pages and keyword cannibalization.
- Never fabricate business details, reviews, ratings or tour information.
- Prioritize useful content and visitor experience over keyword density.

## Development Standards

- Use strict TypeScript.
- Avoid unnecessary dependencies.
- Keep components maintainable and reusable.
- Handle errors and missing CMS content properly.
- Test changes before considering tasks complete.
- Do not make unrelated changes when implementing a feature.

## AI Agent Workflow

Before modifying code:

1. Inspect the existing project structure.
2. Understand the current architecture and conventions.
3. Identify relevant existing components and utilities.
4. Present a short implementation plan for substantial changes.

After implementation:

1. Summarize modified files.
2. Explain important implementation decisions.
3. Run relevant lint, type-check and build commands.
4. Report any unresolved issues.
5. Do not claim tests passed unless they were actually executed.