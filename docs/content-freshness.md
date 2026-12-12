# Content freshness & common changes

A quick reference for everyone working on this project. Read this before changing
how quickly content appears on the site.

## TL;DR

- All content-freshness timings live in **one file**:
  [`my-travel-app/src/config/content-freshness.ts`](../my-travel-app/src/config/content-freshness.ts).
- Those values are **server-side `revalidate`** (Next.js fetch/ISR cache), **not**
  the browser's Router Cache.
- Sanity is queried from the **live API** by default (no CDN lag). Edits made in
  the local Studio at `:3333` show up within the revalidate window.
- The dev server allows LAN origins so phones/tablets work (see below).

## The freshness categories

Edit numbers in `src/config/content-freshness.ts` (`REVALIDATE`). Nothing else
needs to move — every query imports from there.

| Category | Key | Value | Typical content | Suggested range |
| --- | --- | --- | --- | --- |
| Tour detail | `tourDetail` | **600s (10 min)** | `/tours/[slug]`, related tours | 5–15 min |
| Tour listing | `tourListing` | **300s (5 min)** | Tours landing, home carousel, slugs, sitemap, ratings, testimonials | 5 min |
| Destinations | `destination` | **1800s (30 min)** | Destination cards / listings | 30–60 min |
| Static config | `staticConfig` | **3600s (1 hour)** | Rarely-changing singletons (e.g. guide section) | 1 hour |
| Availability | `availability` | **45s** | Reserved — for live dates/seats/pricing when that data exists | 30–60 s |

`availability` is exported but not wired to a query yet. Use it when availability
data is added.

### Where each value is applied

- `src/sanity/queries/tours.ts` — `getToursLandingPage`, `getHomeTours` → `tourListing`
- `src/sanity/queries/tourDetail.ts`
  - `getTourBySlug`, `getOtherTours` → `tourDetail`
  - `getTourSlugs`, `getTourSitemapEntries`, `getTourLandingRatings`, `getTourTestimonials` → `tourListing`
- `src/sanity/queries/destinations.ts` — `getHomeDestinations`, `getDestinations` → `destination`
- `src/app/page.tsx` — guide-section fetch → `staticConfig`
- `src/app/tours/[slug]/page.tsx` — `export const revalidate = 600`
  **as a literal**, not `REVALIDATE.tourDetail`. Route segment config must be a
  static literal (Next.js cannot statically analyze an imported constant), so
  this one value is duplicated by necessity — keep it in sync with
  `REVALIDATE.tourDetail`. The page's effective window can still be shorter if a
  sub-query uses a shorter value (e.g. ratings/testimonials at `tourListing` =
  5 min — still inside the 5–15 min detail range).

## `revalidate` vs. `staleTimes` — don't mix them up

These sound similar but cache different things:

| Setting | Layer | What it controls |
| --- | --- | --- |
| `revalidate` (this project) | Server / ISR + fetch cache | How long before the server re-queries Sanity |
| `experimental.staleTimes` | Browser Router Cache | How long the browser reuses an already-fetched RSC payload when navigating |

We intentionally **leave `experimental.staleTimes` at Next.js defaults** and do
not set it in `next.config.ts`. If you think you need it, measure a real
navigation problem first — it trades freshness for client-side speed.

## "How do I change X?" — common tasks

### Make content update faster / slower
Change the number for the matching category in
`src/config/content-freshness.ts`. Rebuild (production) or wait one
revalidation cycle (dev) for it to take effect. Do **not** hardcode a
`revalidate` number in a query.

### Add a new Sanity query
Reuse an existing category from `REVALIDATE` and pass it the same way the other
queries do, for example:

```ts
client.fetch(QUERY, params, {
  next: { revalidate: REVALIDATE.tourListing, tags: ["sanity:tours"] },
});
```

Pick the category by how often that content actually changes — not by which
file it lives in.

### Invalidate content immediately (after an edit in production)
This project uses tag-based revalidation (`sanity:tours`, `sanity:testimonials`).
Wire a Sanity webhook to a route that calls `revalidateTag(...)` when that
matters. Locally, restarts/dev revalidation are usually enough.

### Switch between live API and CDN
`my-travel-app/src/sanity/client.ts` controls this:

- Default (`SANITY_USE_CDN` unset or not `"true"`): **live API**, `useCdn: false`.
  Fresh data, no CDN lag — best when developing against the local Studio.
- `SANITY_USE_CDN=true`: use the Sanity CDN (faster reads, briefly stale).

### Point at a different Content-Lake-compatible host
Set `SANITY_API_HOST` (e.g. `http://localhost:3333`) **only** if that server
actually implements the Content Lake query API. The Sanity **Studio** on `:3333`
is an editing UI and does **not** serve `/data/query`, so pointing the client at
the Studio will break every fetch. Content always lives in
`nwg23tw6/production`.

## Mobile / LAN development

`my-travel-app/next.config.ts` sets `allowedDevOrigins` so phones/tablets (and
other devs) can open the dev server over the LAN. Without this, Next.js blocks
the `/_next/hmr` WebSocket for non-localhost origins, the dev client retries and
reloads the page roughly every 40 seconds — which resets UI state and makes
menu/filter buttons appear unresponsive.

- This is **development-only** and has no effect on production security.
- There is a hardcoded LAN IP plus wildcard fallbacks. If your machine's IP
  changes or a teammate can't connect, add your exact LAN host
  (`hostname -I`) to the `allowedDevOrigins` array and restart `next dev`.
- Config changes require a dev-server restart.
