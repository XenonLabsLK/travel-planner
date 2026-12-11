# Praneeth Tours --- Figma-to-Website Implementation Guide

## 1. Purpose

This document defines a practical workflow for translating the approved
Praneeth Tours Figma designs into a responsive, maintainable website.

The goal is to preserve the visual identity of the design while building
a frontend that is reusable, accessible, SEO-friendly, and ready to
connect to a CMS.

## 2. Recommended technology stack

  Responsibility           Technology
  ------------------------ ----------------------------------------------------
  Web application          Next.js (App Router)
  UI library               React
  Language                 TypeScript
  Styling                  Tailwind CSS
  Reusable UI primitives   shadcn/ui where useful
  Content management       Sanity CMS
  Content queries          GROQ
  Version control          GitHub
  Hosting                  Cloudflare Pages or another compatible static host

Do not introduce a custom backend or database unless a real requirement
emerges. For the initial website, a static content-driven frontend
connected to a managed CMS is sufficient.

## 3. Core implementation principles

1.  **Figma is the visual reference.** Inspect the approved frames and
    use their actual colours, typography, spacing, dimensions, image
    crops, and layout relationships.
2.  **Do not build each page as one enormous component.** Divide pages
    into sections and meaningful UI components.
3.  **Reuse repeated patterns.** Cards, buttons, headings, navigation,
    galleries, and other repeated elements should share implementations.
4.  **Do not over-componentize.** A unique, simple section does not need
    to become a generic abstraction merely for the sake of reuse.
5.  **Separate content from presentation.** Tour names, descriptions,
    destinations, images, and SEO fields should eventually come from
    Sanity rather than being embedded in page markup.
6.  **Build responsive layouts intentionally.** Desktop is not the only
    target. Decide how each section changes on tablet and mobile.
7.  **Match the design through visual QA.** Compare browser screenshots
    with Figma and correct meaningful differences.
8.  **Prioritize accessibility and semantics.** Use appropriate HTML
    elements, keyboard-accessible interactions, descriptive image alt
    text, and sufficient contrast.

## 4. Understand the design-to-code mapping

  -----------------------------------------------------------------------
  Figma concept                       Typical implementation
  ----------------------------------- -----------------------------------
  Frame                               Page or layout container

  Section                             React section component

  Component                           Reusable React component

  Instance                            Usage of a React component

  Variant                             Component prop or variant

  Auto Layout                         CSS Flexbox or Grid

  Gap                                 CSS `gap`

  Padding                             CSS padding

  Fill                                Background colour

  Stroke                              Border

  Corner radius                       `border-radius`

  Typography settings                 Font family, size, weight, line
                                      height, letter spacing

  Constraints / resizing              Responsive CSS rules

  Variables                           CSS custom properties / design
                                      tokens

  Prototype interaction               React event handler or navigation
  -----------------------------------------------------------------------

These are conceptual mappings, not automatic one-to-one conversions.
Inspect the layout behaviour before choosing the CSS implementation.

## 5. Inspect the Figma file before coding

### 5.1 Identify the page frames and sections

Organize and name the main frames clearly. For the homepage, the
structure is approximately:

``` text
Home
├── Header
├── Hero
├── Guide Introduction
├── Destinations
├── Featured Tours
├── Testimonials
├── Why Choose Us
├── Final CTA
└── Footer
```

The final implementation should follow the approved Figma design. This
outline is a starting point, not a reason to add sections that are not
in the design.

### 5.2 Extract design specifications

For each important element, inspect:

-   Width and height
-   Auto Layout direction
-   Gap and padding
-   Alignment
-   Fill and stroke
-   Corner radius
-   Typography family, size, weight, line height, and letter spacing
-   Shadows, blur, and other effects
-   Image crop and focal point
-   Resizing behaviour and constraints

Do not blindly copy every pixel measurement. Understand whether the
layout uses fixed dimensions, maximum widths, fluid sizing, or
responsive constraints.

### 5.3 Create design tokens

Record the actual values from Figma in one place.

Suggested token categories:

-   Brand colours
-   Background and surface colours
-   Text colours
-   Border colours
-   Heading and body font families
-   Type scale
-   Spacing scale
-   Container widths
-   Border radii
-   Shadows
-   Breakpoints

Example only --- replace these values with the approved Figma values:

``` css
:root {
  --color-background: #F7F4EC;
  --color-forest: #233128;
  --color-amber: #C9822F;
  --color-text: #233128;
  --color-border: #D8D1C3;

  --font-heading: "Your Heading Font";
  --font-body: "Your Body Font";
}
```

Avoid defining slightly different versions of the same colour or spacing
value throughout the project.

## 6. Component architecture

### 6.1 Three levels

-   **Page:** The complete route, such as the homepage.
-   **Section:** A major region of a page, such as the destinations
    section.
-   **Component:** A UI building block, such as a destination card or
    button.

A homepage can be composed from section components:

``` tsx
export default function HomePage() {
  return (
    <>
      <Header />
      <HeroSection />
      <GuideSection />
      <DestinationsSection />
      <ToursSection />
      <TestimonialsSection />
      <WhyChooseUsSection />
      <FinalCTASection />
      <Footer />
    </>
  );
}
```

### 6.2 Suggested component inventory

**Global components**

-   `Header`
-   `Footer`
-   `MobileNavigation`
-   `Button`
-   `Container`
-   `SectionHeading`
-   `Breadcrumbs`
-   `WhatsAppButton`

**Repeated content components**

-   `DestinationCard`
-   `TourCard`
-   `ExperienceCard`
-   `TestimonialCard`
-   `BlogCard`
-   `BenefitItem`
-   `ImageGallery`
-   `FAQItem`

**Homepage section components**

-   `HeroSection`
-   `GuideSection`
-   `DestinationsSection`
-   `ToursSection`
-   `TestimonialsSection`
-   `WhyChooseUsSection`
-   `FinalCTASection`

**Page-specific components**

-   `GuideIntroduction`
-   `FeaturedTourGallery`
-   `TourItineraryTimeline`
-   `DestinationIntroduction`

A component can be separated for clarity even if it is used only once.
Reusability is useful, but maintainability is the main goal.

### 6.3 When should something become reusable?

Create a reusable component when:

-   The same UI pattern appears in multiple places.
-   Several items share the same structure but have different data.
-   A visual element has a clear, independent responsibility.
-   A shared change should consistently update multiple pages.

Do not create a generic abstraction when it makes a simple, unique
section harder to understand.

## 7. Example: reusable DestinationCard

The destination cards share the same structure:

1.  Image
2.  Category
3.  Destination title
4.  Short description
5.  Link

Create one component and pass different content through props.

``` tsx
import Image from "next/image";
import Link from "next/link";

type DestinationCardProps = {
  title: string;
  category: string;
  description: string;
  image: string;
  slug: string;
};

export default function DestinationCard({
  title,
  category,
  description,
  image,
  slug,
}: DestinationCardProps) {
  return (
    <article className="group">
      <Link href={`/destinations/${slug}`}>
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <p className="mt-3 text-xs uppercase tracking-wider text-amber-700">
          {category}
        </p>

        <h3 className="mt-2 font-serif text-xl">{title}</h3>

        <p className="mt-2 text-sm text-stone-600">{description}</p>

        <span className="mt-3 inline-flex items-center gap-2 text-sm">
          Explore the place <span aria-hidden="true">→</span>
        </span>
      </Link>
    </article>
  );
}
```

Use the component with different data:

``` tsx
const destinations = [
  {
    title: "Sigiriya & Around",
    category: "Cultural Triangle",
    description: "Ancient fortresses and forest paths.",
    image: "/images/destinations/sigiriya.webp",
    slug: "sigiriya",
  },
  {
    title: "Ella & The Highlands",
    category: "Hill Country",
    description: "Misty ridges and mountain mornings.",
    image: "/images/destinations/ella.webp",
    slug: "ella",
  },
  {
    title: "Minneriya & Wild Reserves",
    category: "Dry Zone Plains",
    description: "Open grasslands and wild elephants.",
    image: "/images/destinations/minneriya.webp",
    slug: "minneriya",
  },
];

export default function DestinationsSection() {
  return (
    <section className="py-16">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {destinations.map((destination) => (
          <DestinationCard
            key={destination.slug}
            {...destination}
          />
        ))}
      </div>
    </section>
  );
}
```

The component is implemented once; the data changes for each
destination. Later, replace the hardcoded array with data retrieved from
Sanity.

## 8. Responsive design rules

Do not assume the desktop Figma frame can simply be scaled down.

For every section, decide:

-   What changes from three columns to one?
-   Does the image move above or beside the text?
-   Does the navigation become a mobile menu?
-   Do overlapping images become a vertical sequence?
-   Do decorative elements need to be hidden or repositioned?
-   Are buttons large enough to tap?
-   Does text remain readable without awkward line breaks?

Suggested test widths:

  Device category     Test width
  ----------------- ------------
  Small mobile            375 px
  Large mobile            430 px
  Tablet                  768 px
  Desktop                1280 px
  Large desktop          1440 px

Example responsive grid:

``` tsx
<div className="grid grid-cols-1 gap-6 md:grid-cols-3">
  {/* Destination cards */}
</div>
```

Also test intermediate widths. Breakpoints are implementation choices;
do not assume every layout works perfectly at all widths just because it
works at the listed test sizes.

## 9. Image and asset handling

### 9.1 Organize assets

Suggested structure:

``` text
public/
├── images/
│   ├── destinations/
│   ├── tours/
│   ├── experiences/
│   ├── guide/
│   └── backgrounds/
├── icons/
└── fonts/
```

Recommended formats:

-   Photographs: WebP or AVIF where practical.
-   Logos and simple illustrations: SVG.
-   Fonts: WOFF2 when licensing permits.
-   Keep original source files separately where possible.

Use descriptive filenames, for example:

``` text
sigiriya-lion-rock.webp
ella-nine-arch-bridge.webp
minneriya-elephants.webp
```

### 9.2 Do images need to be upscaled?

**Usually, no. Do not upscale every image by default.**

Upscaling increases pixel dimensions but cannot reliably recover real
detail that was never present in the original photograph. AI upscaling
can invent texture and details, which may be undesirable for documentary
travel photography.

Instead:

1.  Locate the original photograph, not just the small preview shown in
    Figma.
2.  Check its pixel dimensions and quality.
3.  Determine the largest size at which it will appear on the website.
4.  Account for high-density (Retina) screens.
5.  Crop and compress appropriately.
6.  Use responsive image delivery so mobile devices do not download
    unnecessarily large files.

A practical guide:

  Display size             Suggested source width
  ---------------------- ------------------------
  300 px card                       Around 600 px
  600 px content image             Around 1200 px
  1200 px wide hero                Around 2400 px
  1440 px wide hero                Around 2880 px

These are approximate 2× source-width targets for sharp display on
high-density screens, not strict requirements. The right dimensions also
depend on cropping, image quality, device pixel ratio, and responsive
delivery.

**Upscale only when:**

-   The original is genuinely too small for its intended display size.
-   A larger crop is required and no higher-resolution original exists.
-   The image is visibly pixelated at the target size.
-   A carefully reviewed enhancement produces an acceptable result.

Prefer obtaining the original high-resolution photograph over using AI
upscaling. Never use the compressed homepage screenshot as the source
for the actual website images; export or retrieve the individual image
assets from Figma or their original files.

### 9.3 Image implementation

Use Next.js `Image` for local assets or an appropriately configured
remote image source. If the site uses static export, configure image
delivery accordingly; the default Next.js image optimization server is
not available in a pure static export.

For each meaningful image:

-   Write accurate alt text.
-   Set appropriate dimensions or aspect ratio.
-   Choose the correct focal point.
-   Avoid layout shifts.
-   Use lazy loading for below-the-fold images.
-   Prioritize the main hero image when appropriate.

## 10. Suggested project structure

``` text
src/
├── app/
│   ├── page.tsx
│   ├── layout.tsx
│   ├── destinations/
│   │   ├── page.tsx
│   │   └── [slug]/
│   │       └── page.tsx
│   ├── tours/
│   ├── experiences/
│   ├── blog/
│   ├── about/
│   └── contact/
│
├── components/
│   ├── layout/
│   ├── home/
│   ├── destinations/
│   ├── tours/
│   ├── reviews/
│   └── ui/
│
├── lib/
│   ├── sanity/
│   ├── seo/
│   └── utils/
│
├── sanity/
│   └── schemas/
│
├── types/
└── styles/
```

Add files as they are needed. Avoid creating empty folders and
components for every possible future feature before implementation
begins.

## 11. Figma-to-website implementation workflow

Follow this order:

1.  **Inspect the design:** Identify all approved frames, sections,
    repeated patterns, and responsive layouts.
2.  **Extract assets:** Export original images, logos, icons, and fonts.
3.  **Create design tokens:** Centralize colours, typography, spacing,
    radii, and container widths.
4.  **Set up the project:** Initialize Next.js, TypeScript, and Tailwind
    CSS.
5.  **Build foundations:** Implement the global container, buttons,
    typography, and other primitives.
6.  **Build global layout:** Implement header, navigation, and footer.
7.  **Build homepage sections:** Implement each section separately.
8.  **Extract repeated components:** Create reusable cards and other
    repeated UI patterns.
9.  **Implement responsive behaviour:** Test mobile, tablet, and
    desktop.
10. **Connect the CMS:** Replace hardcoded content with structured
    Sanity content.
11. **Implement SEO:** Add metadata, canonical URLs, sitemap, structured
    data, and internal links.
12. **Perform visual QA:** Compare the implementation against Figma.
13. **Test interactions:** Check navigation, links, galleries, forms,
    and WhatsApp actions.
14. **Deploy:** Run production checks and deploy the approved build.

## 12. Visual QA checklist

Compare the browser implementation with Figma:

-   [ ] Correct page and section widths
-   [ ] Correct background and text colours
-   [ ] Correct font families and weights
-   [ ] Similar heading line breaks
-   [ ] Consistent spacing and alignment
-   [ ] Correct image crops and focal points
-   [ ] Correct card dimensions and radii
-   [ ] Correct button sizes and states
-   [ ] Correct section transitions
-   [ ] No horizontal overflow
-   [ ] No missing assets
-   [ ] Responsive layout works
-   [ ] Keyboard navigation works
-   [ ] Text and images remain accessible
-   [ ] Links and CTAs work

A screenshot comparison is useful, but visual accuracy should not come
at the expense of responsive behaviour or accessibility.

## 13. First implementation milestone

Start with a small, achievable milestone:

-   [ ] Set up Next.js, TypeScript, and Tailwind
-   [ ] Extract Figma colours and typography
-   [ ] Implement a global `Container`
-   [ ] Implement `Button` with variants
-   [ ] Implement `Header` and responsive navigation
-   [ ] Implement `Footer`
-   [ ] Build `HeroSection`
-   [ ] Build `DestinationCard`
-   [ ] Build `DestinationsSection` using three cards
-   [ ] Compare the browser output against Figma

After this milestone, continue with the remaining homepage sections and
then the inner-page templates.

## 14. Learning topics

Learn these concepts as they become necessary:

  Topic              Why it matters
  ------------------ -------------------------------------------
  HTML semantics     Correct page structure
  CSS Flexbox        Alignment and one-dimensional layouts
  CSS Grid           Card grids and page layouts
  Responsive CSS     Adapting layouts to screen sizes
  React components   Separating UI into manageable units
  React props        Supplying different content to components
  TypeScript types   Defining component data contracts
  Array `.map()`     Rendering lists of content
  Next.js routing    Creating public pages and dynamic routes
  Tailwind CSS       Implementing styling efficiently
  Sanity and GROQ    Managing and retrieving website content

Useful official resources:

-   React: https://react.dev/learn
-   Next.js: https://nextjs.org/learn
-   Tailwind CSS: https://tailwindcss.com/docs
-   Figma Help Center: https://help.figma.com/
-   Sanity: https://www.sanity.io/docs

## 15. Final rules to remember

1.  Build the design system before styling every page independently.
2.  Build repeated UI patterns once and reuse them.
3.  Keep content separate from component presentation.
4.  Use meaningful component names and TypeScript props.
5.  Avoid both duplicated markup and unnecessary abstractions.
6.  Do not assume desktop layouts will work on mobile.
7.  Use original, sufficiently high-resolution image assets; do not
    upscale without a demonstrated need.
8.  Preserve the approved visual identity rather than redesigning while
    implementing.
9.  Compare the actual browser output with Figma throughout development.
10. Keep the initial implementation simple and add complexity only when
    the requirements justify it.

**Guiding principle:** Translate the Figma design into a maintainable
system of layouts, sections, reusable components, and structured
content. The objective is not merely to make a screenshot in the
browser; it is to build a real website that remains consistent and
manageable as the content grows.
