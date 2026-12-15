export type FooterLink = { label: string; href: string };

export type SocialLink = { label: string; href: string | null };

/** Internal site sections (all real routes). */
export const exploreLinks: FooterLink[] = [
  { label: "Tours", href: "/tours" },
  { label: "Destinations", href: "/destinations" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/**
 * Destination pages that exist today. Static on purpose - update when a
 * destination is added or removed in Sanity.
 */
export const destinationLinks: FooterLink[] = [
  { label: "Sigiriya", href: "/destinations/sigiriya" },
  { label: "Dambulla", href: "/destinations/dambulla" },
  { label: "Polonnaruwa", href: "/destinations/polonnaruwa" },
  { label: "Ella", href: "/destinations/ella" },
  { label: "Galle", href: "/destinations/galle" },
];

/**
 * Social profiles shown in the footer.
 * TODO: replace each `href: null` with the real profile URL (e.g. the
 * Facebook page, Instagram profile, TripAdvisor listing) once available -
 * until then the entry renders as plain text, never as a fake link.
 */
export const socialLinks: SocialLink[] = [
  { label: "Facebook", href: null },
  { label: "Instagram", href: null },
  { label: "TripAdvisor", href: null },
];
