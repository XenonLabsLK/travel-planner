# AGENTS.md

Guidance for AI agents working on the Travel with Praneeth website.

## Project map

- `my-travel-app/` - the website: Next.js 16 (App Router), React 19, Tailwind CSS v4.
- `studio-praneeth-tours/` - the Sanity Studio for content editing.
- Sanity project `nwg23tw6`, dataset `production` (config lives in `my-travel-app/src/sanity/`).
- Each sub-project has its own `AGENTS.md` with framework-specific notes; this file covers the whole repo.

## Brand

- The brand is **Travel with Praneeth** - never "Praneeth Tours".
- The Google Business Profile name ("Praneeth Taxi Service & Jeep Safari") is a separate thing; don't conflate them.

## Commands (run inside `my-travel-app/` unless noted)

- `npm run dev` - local dev server.
- `npm run build` - production build (server build with ISR; not a static export).
- `npm run start` - serve the production build locally.
- `npx eslint src` - lint.
- `npx tsc --noEmit` - type-check (also run in `studio-praneeth-tours/` after schema edits).
- `sanity deploy` (Studio folder) - publish Studio schema changes; required after editing `schemaTypes/`.

## Working conventions

- **Content comes from Sanity.** Never invent business facts, prices, review counts or keyword volumes. Mark unknowns `[CONFIRM ...]` or "Price on request".
- **Don't change copy or content unless asked.** Layout/styling changes should preserve all existing text and data.
- **Don't commit or push unless the user explicitly asks.**
- Keep responses and code changes scoped to the current request; ask before large refactors.

## Design system

- Palette tokens in `src/app/globals.css`: cream `--background`, forest green `--forest`, amber `--amber`, `--border`.
- Fonts: Fraunces (serif), DM Sans (sans), Caveat (handwriting) - loaded via `next/font` in `src/app/layout.tsx`.
- Reusable motion pieces live in `src/components/motion/` (`primitives.tsx`, `SmoothScroll.tsx`, `MotionProvider.tsx`, `HeroParallax.tsx`).
- Motion is `motion/react` with LazyMotion (`m` components only, `MotionProvider` ships `domAnimation`); smooth scrolling is Lenis (`SmoothScroll`, pointer devices only).
- **Always respect `prefers-reduced-motion`** and keep animations to `transform`/`opacity` where possible.
- Images are optimized by Next (`images` config in `next.config.ts`) and served from Sanity's CDN.

## Deployment

- Staging / preview: **Vercel**.
- Production: **Netlify** (`my-travel-app/netlify.toml`, `@netlify/plugin-nextjs`).
- No static export, no Cloudflare Workers/Pages.
- **Optimize every request for under ~50ms of computation**: keep pages prerendered/ISR (`revalidate`), let Sanity reads hit the CDN in production, avoid per-request data fetching or heavy server work, and keep client work off the scroll hot path.

## Environment variables

Documented in `my-travel-app/.env.example` (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_ALLOW_INDEXING`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_WHATSAPP_NUMBER`). `NEXT_PUBLIC_*` values are inlined at build time, so each deployment needs its own build.
