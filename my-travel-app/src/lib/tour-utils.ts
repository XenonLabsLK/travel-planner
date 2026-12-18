// Set NEXT_PUBLIC_SITE_URL in the hosting environment (Cloudflare Pages).
// The fallback is the current staging Pages URL, used only for local builds
// where the env var is unset.
// it drives canonicals, sitemap, Open Graph, and structured-data URLs.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://travel-with-praneeth-staging.pages.dev"
).replace(/\/$/, "");

export const SITE_NAME = "Travel with Praneeth";

export const CONTACT_ADDRESS = {
  addressLocality: "Sigiriya",
  addressRegion: "Central Province",
  addressCountry: "LK",
} as const;

export const CONTACT_PHONE = "+94763124796";
export const CONTACT_PHONE_DISPLAY = "+94763124796";
export const CONTACT_EMAIL = "info@travelwithpraneeth.com";
export const CONTACT_WHATSAPP = "+94763124796";

export function formatPrice(
  amount: number | null | undefined,
  currency: string | null | undefined,
) {
  if (amount == null || !currency) return null;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function splitHighlight(text: string) {
  const [title, ...rest] = text.split(" — ");
  return { title: title.trim(), detail: rest.join(" — ").trim() };
}

export function shortDuration(duration: string) {
  return duration.split("·")[0].trim();
}

export function perfectLabel(duration: string) {
  const days = Number(/^(\d+)/.exec(duration.trim())?.[1] ?? 1);
  if (days <= 1) return "Day";
  if (days <= 7) return "Week";
  return "Vacation";
}

export function whatsappLink(message: string, fallbackNumber?: string) {
  const number = (
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || fallbackNumber
  )?.replace(/\D/g, "");
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
