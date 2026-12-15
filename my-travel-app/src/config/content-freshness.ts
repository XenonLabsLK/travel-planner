/**
 * Central content-freshness policy.
 *
 * These are SERVER-side Next.js `revalidate` values (in seconds). They control
 * how long the fetch cache / ISR serves Sanity content before re-querying, and
 * therefore how quickly edits made in Sanity appear on the site.
 *
 * IMPORTANT: This is NOT the browser Router Cache (`experimental.staleTimes`).
 * We intentionally leave `staleTimes` at Next's defaults. Do not confuse the two:
 *   - `revalidate` (here)  -> server/ISR + fetch cache freshness.
 *   - `staleTimes`         -> client-side router cache (how long the browser reuses
 *                             an already-fetched RSC payload on navigation).
 *
 * Keep all timings here so every developer uses the same values. To change a
 * freshness window, edit the number below — nothing else needs to move.
 */
export const REVALIDATE = {
  /** Tour detail pages / related tours: 5–15 min. */
  tourDetail: 10 * 60,
  /** Tour listing + home carousel + listings-derived data (slugs, sitemap, ratings): 2 min. */
  tourListing: 2 * 60,
  /** Destination cards / listings: 30–60 min. */
  destination: 30 * 60,
  /** Rarely-changing singletons (site/guide configuration): 1 hour. */
  staticConfig: 60 * 60,
  /** Frequently-edited singletons (home, about, testimonials): 1 min. */
  frequentSingleton: 60,
  /**
   * Frequently-changing availability (dates, seats, live pricing): 30–60s.
   * Reserved — no availability query exists yet. Use this when one is added.
   */
  availability: 45,
} as const;
