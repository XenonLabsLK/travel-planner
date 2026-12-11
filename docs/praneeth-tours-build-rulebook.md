# Praneeth Tours: Build Rulebook and Team Workflow

Exact rules for the design system, SEO, content, performance and Git, plus one shared workflow for a three-person team. The workload is small enough that it does not need to be divided by role: everyone works from the same backlog and the same rules.

Based on four Figma screens: Single Tour, Tours Landing, Destinations Landing and Single Destination (Sigiriya).

---

## 1. Locked decisions

| Item | Decision |
| --- | --- |
| Framework | Next.js (App Router) + TypeScript, `output: 'export'`, `trailingSlash: true` |
| Styling | Tailwind CSS, with shadcn/ui primitives only where accessibility helps (Accordion, Tabs, Dialog) |
| CMS | Sanity (published content read through the CDN, no write token in the browser) |
| Hosting | Cloudflare Pages (redirects in `public/_redirects`, headers in `public/_headers`) |
| Primary conversion | WhatsApp inquiry with a prefilled message; contact form is secondary |
| Not in V1 | Payments, accounts, booking engine, custom backend, multiple languages |
| Colors | Cream `#F7F4EC` (background), Forest `#233128` (text, footer, dark sections), amber accent (copy the exact hex from Figma's CTA buttons) |
| Fonts | Fraunces (headings), DM Sans (body and UI), Caveat (handwritten accents only) |

The four screens map to four templates, not four pages: Tours listing, Tour detail, Destinations listing, Destination detail. Home, About, Reviews, Contact and Blog reuse the same components.

---

## 2. Design audit: fix before coding

The Figma files contain placeholder or risky content that must not ship.

1. **Placeholder text:** `Time/Day`, `Your Perfect {Day/Week/Vacation}`, and `Logo` in the header. These become CMS-driven fields.
2. **Non-Sri Lankan sample tours** on the Tours landing page (Whitsundays, Kyoto, Serengeti, Swiss Alps, Iceland, Raja Ampat) and a "Departure from New York (JFK)" search bar. The business is private, Sri Lanka-based and inquiry-led. Repurpose the bar as an inquiry bar (dates, guests, interest) that opens WhatsApp with a prefilled message.
3. **Unverified claims:** "18.4k+ Registered Global Voyagers", "4.95 / 5 (2,800+ Verified)", "4.9 / 5, 1,240 Verified Reviews", "100% Guaranteed Departures", "Carbon-Neutral Journeys", "Flexible Rebooking up to 45 days". Publish only what Praneeth can prove. Ratings must come from real Google and Tripadvisor numbers, stored in the CMS with a source URL and date.
4. **Currency inconsistency:** the tour page shows `LKR 5000` while cards show `$80`. Pick one display currency for V1 (recommended: USD, with LKR optional).
5. **Phone number:** the footer shows `+9476312479`, which has 8 digits after the +94 country code. Sri Lankan numbers have 9. Confirm the real number before it goes into any `wa.me` link.
6. **Footer:** destination links must point to real pages.
7. **Destination tabs ("Four landmarks on the rock"):** all four panels must exist in the HTML, with tabs only toggling visibility, so search engines read all content.
8. **Route collision:** do not create `/tours/day-tours` as a route, because it collides with `/tours/[slug]`. Use the filter chips from the Tours landing design instead.

---

## 3. Design system rules

### Tokens

Tokens live in one file (`src/styles/tokens.css`) and the Tailwind config. No hex value appears anywhere else.

- `--cream: #F7F4EC`, `--forest: #233128`, `--amber: <from Figma>`, plus forest at 70% and 12% opacity for secondary text and borders.
- Body text is forest on cream. Never use pure black or pure white text.
- Amber buttons: check contrast. If white text on amber is below 4.5:1, use forest text on amber. Decide once and apply everywhere.

### Typography

- Load fonts with `next/font/google` (self-hosted at build, `display: swap`, Latin subset). Fraunces as a variable font, limited to the weights used in Figma. DM Sans 400/500/600. Caveat 400/600.
- Fraunces: H1 to H3 and pull quotes only. DM Sans: everything else.
- Caveat: signatures, short quotes and the one-line accents seen in the designs. Minimum 20px, maximum one Caveat line per section, never for prices, dates, buttons or anything the visitor must act on.
- H1 size `clamp(2.25rem, 5vw, 4rem)`, line-height 1.1. Body 16 to 18px, line-height 1.6.

### Components (build once, reuse)

`Header` (floating pill nav with active state), `Footer`, `Button` (primary amber, dark, ghost), `Hero` (image and text variants), `SectionHeading` (eyebrow + title), `TourCard`, `DestinationCard`, `ReviewCard`, `OverviewCard` (sticky on desktop), `ItineraryTimeline`, `Gallery`, `FAQAccordion`, `LandmarkTabs`, `Breadcrumbs`, `WhatsAppButton`, `MobileCtaBar`, `LotusDivider`.

### Responsive rules

- Test at 360, 390, 768, 1024, 1280 and 1536 px.
- Tour page: the Overview card is sticky on desktop; on mobile it becomes a fixed bottom bar with an Enquire (WhatsApp) button.
- Tap targets at least 44 x 44 px. No horizontal scroll at any width.

---

## 4. Routes and templates

| Route | Template | Data source |
| --- | --- | --- |
| `/` | Home | siteSettings + featured tours and destinations |
| `/tours/` | Tours listing | all tours |
| `/tours/[slug]/` | Tour detail | one tour + referenced destinations |
| `/destinations/` | Destinations listing | all destinations |
| `/destinations/[slug]/` | Destination detail | one destination + related tours |
| `/blog/`, `/blog/[slug]/` | Blog | posts |
| `/about/`, `/reviews/`, `/contact/` | Static pages | CMS page documents |
| `/privacy-policy/`, `/terms-and-conditions/` | Legal | CMS page documents |
| `/404` | Not found | static |

The nav in the designs (Home, Tours, Destinations, About, Contact) is final for V1. Reviews and Blog are reached from the footer.

---

## 5. Content model rules (Sanity)

Validation lives in the schema so the owner cannot publish an incomplete page.

**Tour (required):** title, slug, summary (max 160 characters), category (day or multi-day), duration, group size, pickup region, from-price and currency, hero image (with alt), gallery (minimum 4, each with alt), highlights (exactly 4, as in the "What makes this tour special" block), itinerary (array of time or day, title, description, icon), destinations (references, minimum 1), related tours (references, maximum 3), FAQ (minimum 3), SEO title, SEO description.

**Destination (required):** name, slug, hero image, intro quote, region tag, top activities (4), quick facts (key/value), local advice (key/value), landmarks (4, each with image, alt and text), related tours (minimum 2), next destination (reference), SEO fields.

**Review:** reviewer name, country, source (Google or Tripadvisor), source URL, date, text. No review is published without a real source.

**Site settings:** phone (E.164), WhatsApp number, email, social links, footer destinations, rating badges (value, count, source URL, "as of" date).

Rules:

- Use references between documents. Never copy text between tours and destinations.
- Slugs are immutable after first publish. A change requires a redirect entry in the same PR.
- No component contains marketing copy. Copy comes from the CMS or a typed constants file.
- The Sanity Studio lives in a separate `studio/` folder at the repo root with its own `package.json`, and is deployed independently of the static site.

---

## 6. SEO rules

### Titles and descriptions

- Title: 45 to 60 characters. Pattern: `{Primary keyword phrase} | Praneeth Tours`. The build warns above 60 and fails above 65.
- Meta description: 120 to 160 characters, includes the primary phrase once, ends with a clear action or benefit. The build fails if it is missing or above 165.
- Every title and description is unique across the site. The build checks for duplicates.
- Home: `Praneeth Tours | Private Sri Lanka Tours from Sigiriya`.

### Headings

- Exactly one `<h1>` per page (the hero title). H2 for sections, H3 for items within sections. No skipped levels.
- Never choose a heading level for its font size. Use classes for visual size.

### URLs

- Lowercase, hyphenated, ASCII, under 60 characters, no dates. Example: `/tours/sigiriya-dambulla-day-tour/`.
- One canonical per page, absolute URL, with trailing slash, set through `generateMetadata()`.

### Images

- Descriptive filename before upload (`sigiriya-lion-paw-terrace.jpg`).
- Alt text is a required Sanity field: describes what is visible, 8 to 125 characters, no keyword lists. Decorative images use `alt=""`.
- Hero image: eager load, `fetchpriority="high"`, delivered at 200 KB or less (AVIF or WebP via Sanity `auto=format`). All other images lazy-loaded.
- Every `<img>` has width and height to prevent layout shift. Use `srcset` at 400, 800, 1200, 1600 and 2000 px widths.
- Open Graph image 1200 x 630 for every indexable page, generated from the hero via Sanity crop.

### Internal linking

- Every tour links to at least 2 destinations and 1 related tour. Every destination links to at least 2 tours. Every page is reachable within 3 clicks from Home.
- Use descriptive anchor text ("Sigiriya private day tour"), never "click here".
- Breadcrumbs on all inner pages, matching the `BreadcrumbList` schema.

### Structured data (JSON-LD, one helper in `src/lib/seo/`)

| Page | Schema |
| --- | --- |
| Home | `TravelAgency` (LocalBusiness subtype) + `WebSite` |
| Tour | `BreadcrumbList` + `TouristTrip` (include an offer only if the price is visible on the page) |
| Destination | `BreadcrumbList` + `TouristDestination` |
| Blog post | `BreadcrumbList` + `Article` |

- Never mark up `AggregateRating` or `Review` using Google or Tripadvisor numbers. Display them as text with a link to the source.
- Business name, address, phone and URL match Google Business Profile and Tripadvisor exactly.
- FAQ schema is optional. Google rarely shows FAQ rich results for this kind of site, so write FAQs for visitors first.

### Crawling and indexing

- `sitemap.xml` is generated at build from the CMS (published, indexable pages only, with `lastmod`). `robots.txt` references it.
- Preview and `*.pages.dev` hosts send `X-Robots-Tag: noindex` via `_headers`. Production does not.
- The 404 page returns a real 404 status and links to Tours and Destinations.
- **Redirects:** crawl the current `page-sitemap.xml` before launch. Every old URL gets either an identical new URL or a 301 in `public/_redirects`. Launch is blocked until the redirect map is complete.

### Keyword mapping

One primary intent per page, recorded in a shared sheet (page, primary phrase, secondary phrases). No two pages target the same primary phrase.

### Content rules

Each tour page has at least 300 words of original text beyond the itinerary. Destination pages have at least 400. No copied Tripadvisor text, no AI-generated filler, no stock photos presented as the owner's.

---

## 7. Performance, accessibility, privacy, security

### Budgets (checked in CI against the preview URL)

- Lighthouse mobile: Performance 90 or higher, Accessibility 95 or higher, Best Practices 95 or higher, SEO 100.
- LCP 2.5 s or less, INP 200 ms or less, CLS 0.1 or less.
- Initial JavaScript per route 150 KB gzipped or less. Client Components only for: nav toggle, tabs, accordion, gallery lightbox, WhatsApp link builder, cookie banner.
- Google Maps on tour pages: a lazy-loaded iframe below the fold, or a static map image linking out.

### Accessibility

- Semantic landmarks (`header`, `nav`, `main`, `footer`).
- Visible focus ring on every interactive element.
- Tabs and accordion follow ARIA patterns (use the shadcn/Radix versions).
- Color is never the only signal. `prefers-reduced-motion` is respected.

### Privacy

- Many visitors are in the EU. GA4 loads only after consent (Consent Mode v2) with a minimal banner. Cloudflare Web Analytics can run without consent.
- Events: `whatsapp_click`, `enquiry_submit`, `plan_trip_click`, each with `page_type` and `slug`.

### Security

- `_headers` sets HSTS, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and a CSP (start in report-only mode).
- Secrets live only in GitHub, Cloudflare and Sanity settings. A Sanity read token for draft previews lives only in the preview build environment.
- Contact form (if used): Cloudflare Pages Function + Turnstile, with no secrets in client code.

### WhatsApp link format

`https://wa.me/<E.164 digits>?text=<encoded message>`. The message includes the tour name, page URL, and optional preferred dates and group size.

---

## 8. Git and delivery rules

- `main` is protected. No direct pushes. Every change is a PR with one approving review from a teammate other than the author.
- Changes to `src/types/content.ts` or the Sanity schemas need approval from both other teammates, because they change the contract between content and frontend.
- Branches: `feat/...`, `fix/...`, `content/...`, `seo/...`, `chore/...`.
- Commits follow Conventional Commits (`feat(tour): add itinerary timeline`).
- PR size: aim under 400 changed lines, one concern per PR. The description lists what changed, screenshots (mobile and desktop), and which checklist items it satisfies.
- Required CI checks: ESLint, `tsc --noEmit`, Prettier check, production build, content lint, Lighthouse CI on the preview.
- **Content lint** (a script) fails the build if any page contains: `Lorem`, `Time/Day`, `{Day`, `Logo` as visible text, `TODO`, `Whitsundays`, `Kyoto`, `Serengeti`, `Iceland`, `Swiss`, an empty alt, a missing SEO field, or a broken internal link.
- The build fails loudly if Sanity cannot be reached or a required field is missing. Never deploy a partial site.
- A Sanity publish webhook triggers a production build (debounced to one build every few minutes). Rollback means promoting the previous Cloudflare deployment.

---

## 9. How the team works

The workload is manageable for three people, so there is no fixed split by role and no per-person ownership. Everyone can work on any part of the project.

### Working rules

1. All work is tracked as cards on one board (GitHub Projects), ordered by the build order in section 10.
2. Take the top unassigned card. One person per card. Finish it, or hand it back, before taking another.
3. If a card is blocked on someone else's card, say so in the daily check-in and take the next unblocked card.
4. Every PR is reviewed by a teammate other than the author, within 24 hours.
5. Anyone may touch any file, but follow the rules in sections 3 to 8 on every PR.

### Rhythm

- **Daily (15 minutes):** each person says what they finished, what they are taking, and what is blocked.
- **Weekly demo (30 minutes):** open the preview URL on a phone, walk through the week's routes, update the QA board.
- **Freeze:** no new features in the final week, fixes only.

---

## 10. Build order (shared backlog)

Work through these phases in order. Inside a phase, cards can be taken in any order.

### Phase 1: Foundation (week 1)

1. Create the GitHub repo, branch protection, PR template and Conventional Commit check.
2. Scaffold Next.js (TypeScript, Tailwind, ESLint, Prettier) with static export and `trailingSlash`.
3. Connect Cloudflare Pages for production and preview. Add `public/_headers` (security headers, noindex on `pages.dev`).
4. Set up CI: lint, type check, build.
5. Put the design tokens and the three fonts in place.
6. Build the base components: Button, SectionHeading, Header, Footer, Hero, TourCard, DestinationCard, ReviewCard, Breadcrumbs, LotusDivider. Add a `/_dev/components` demo route, excluded from the sitemap.
7. Create the Sanity project and Studio in `studio/`. Write the Tour and Destination schemas with validation.
8. Commit `src/types/content.ts` and a seed file with one tour and one destination.

### Phase 2: Walking skeleton (weeks 1 and 2)

One tour travelling the full path: Sanity, GROQ, Next.js static page, Cloudflare preview.

1. Build the Tour detail template: Hero, "What makes this tour special", ItineraryTimeline, OverviewCard (sticky and mobile bar), map, Gallery, Reviews, "Explore more adventures".
2. Write the GROQ query and typed data layer, with a build-time validator that throws on missing required data.
3. Write `buildMetadata()`, the JSON-LD helpers, canonical builder and OG image builder, with unit tests for title and description length.
4. Add `sitemap.ts`, `robots.ts` and the content-lint script. Wire them into CI.
5. Add the WhatsApp link utility.

**Checkpoint (end of week 2):** open the preview on a phone. A real tour from Sanity shows a correct title, canonical URL and JSON-LD, and the WhatsApp button opens the right message. Do not start the remaining templates until this works.

### Phase 3: Remaining templates (weeks 2 to 4)

1. Tours listing: hero, inquiry bar, filter chips (client-side filter over pre-rendered cards), tour grid, trust block.
2. Destinations listing: hero with arch image, category chips, 2-column grid, local insider block, FAQ, CTA band.
3. Destination detail: hero, intro quote, Top Activities, Quick Facts, Good to Know, LandmarkTabs (all panels in the DOM), CTA, next-destination link.
4. Home, About, Reviews, Contact, Blog and legal pages from existing components.
5. Sanity: reviews, blog, site settings and page documents. Studio structure with help text and a Preview action.
6. Migrate existing content: 4 experiences, 4 day tours, 3 multi-day tours, destinations (Sigiriya, Kandy, Dambulla, Ella, Polonnaruwa, Minneriya, Southern Coast), and real reviews with source links. Copy facts, never competitors' text.
7. Image handling with the Sanity URL builder, `auto=format` and crop/hotspot.

### Phase 4: Quality and SEO (weeks 4 and 5)

1. Add Lighthouse CI and axe accessibility checks against the preview.
2. Add GA4 with Consent Mode v2 and the three events.
3. Build the keyword map sheet and internal-link audit.
4. Crawl the old `page-sitemap.xml`, produce `redirects.csv` (old URL, new URL, reason), then convert it to `_redirects`.
5. Set up the Sanity publish webhook, debounced.
6. Responsive pass at all six widths. Full route-by-device QA.
7. Train the owner in one session: create a tour, upload photos, preview, publish, and what not to touch. Hand over a one-page content guide.

### Phase 5: Launch (week 6)

1. Feature freeze. Fixes only.
2. Final content check against the launch checklist.
3. DNS cutover, verify HTTPS, test rollback.
4. Submit the sitemap in Search Console. Validate JSON-LD in the Rich Results Test.
5. Confirm Google Business Profile and Tripadvisor point to the new URLs.

### Phase 6: After launch (weekly)

Check Search Console (indexing, queries), PageSpeed and broken links. Publish one useful travel guide at a time, with original photos.

---

## 11. Launch checklist

- [ ] Every route in section 4 renders as static HTML (view-source shows content)
- [ ] No placeholder text or sample non-Sri Lankan tours remain
- [ ] Phone number verified, and the WhatsApp link opens the right chat
- [ ] Ratings and review counts match live Google and Tripadvisor data, with source links
- [ ] Unique title, description, canonical and OG image on every page
- [ ] JSON-LD validates, with no fake review markup
- [ ] Sitemap and robots.txt correct, preview hosts noindexed
- [ ] 100% of old URLs mapped, redirects tested
- [ ] Lighthouse and Core Web Vitals budgets met on mobile
- [ ] Keyboard and screen-reader pass on tour and destination templates
- [ ] Consent banner and GA4 events verified
- [ ] Rollback tested, owner trained

---

## 12. Decisions needed

1. The real phone and WhatsApp number (the one in the designs is a digit short).
2. Display currency: USD only, or USD and LKR.
3. Which trust claims are true (guaranteed departures, carbon-neutral, rebooking policy, traveler counts).
4. The exact amber hex from Figma, and whether Figma defines hover states.
5. Whether to keep the inquiry bar on the Tours page (recommended) or remove it.
6. The remaining screens (Home, About, Reviews, Contact, Blog) when ready. Until then they reuse existing components.
