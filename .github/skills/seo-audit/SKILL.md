---
name: seo-audit
description: "Audit an individual Praneeth Tours page for SEO, content, accessibility and implementation quality."
disable-model-invocation: true
---
# Individual Page SEO Audit

Use the `nextjs-seo-expert` skill and relevant references.

Inspect the requested page and its associated components, Sanity queries and metadata generation.

## Audit Categories

### 1. Metadata
- Unique title.
- Appropriate meta description.
- Canonical URL.
- Open Graph metadata.
- Correct robots directives.

### 2. HTML Structure
- Appropriate H1.
- Logical H2/H3 hierarchy.
- Semantic HTML.
- Meaningful page structure.

### 3. Content
- Search intent alignment.
- Content usefulness.
- Relevant keywords.
- Missing information.
- Duplicate content risks.
- Natural language and readability.

### 4. Images
- Descriptive alt text.
- Responsive sizing.
- Appropriate image formats.
- Image loading strategy.
- Layout stability.

### 5. Internal Linking
- Relevant internal links.
- Functional URLs.
- Breadcrumbs.
- Related content links.
- Appropriate anchor text.

### 6. Structured Data
- Correct schema types.
- Accurate business information.
- Valid JSON-LD.
- No fabricated ratings or reviews.

### 7. Performance and Accessibility
- Excessive client-side JavaScript.
- Unnecessary dependencies.
- Mobile usability.
- Keyboard accessibility.
- Performance risks.

### 8. Technical SEO
- Indexability.
- Static HTML content.
- URL consistency.
- Missing pages.
- Redirect issues.

## Output Format

Group findings into:

- Critical: Must fix before deployment.
- High: Important SEO or usability problems.
- Medium: Improvements.
- Low: Optional refinements.

For every finding provide:
- File or component.
- Problem.
- Why it matters.
- Recommended solution.

Do not modify files. This is an audit-only task.

Do not report hypothetical issues as confirmed problems.