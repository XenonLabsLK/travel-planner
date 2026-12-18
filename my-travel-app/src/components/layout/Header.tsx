"use client";

import { useState, useEffect, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { primaryNavLinks, headerCTA } from "@/data/navigation";

const HEADER_ANIMATED_KEY = "twp-header-animated";
let headerIntroPlayed = false;

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const introCheckedRef = useRef(false);

  useLayoutEffect(() => {
    // Ref survives React Strict Mode's simulated remount in dev, so the
    // first-load animation is never interrupted there; a real navigation
    // mounts a fresh Header (ref reset) and is suppressed as intended.
    if (introCheckedRef.current) return;
    introCheckedRef.current = true;
    try {
      if (
        headerIntroPlayed ||
        window.sessionStorage.getItem(HEADER_ANIMATED_KEY)
      ) {
        headerIntroPlayed = true;
        headerRef.current?.classList.add("header-intro-played");
        return;
      }
      headerIntroPlayed = true;
      window.sessionStorage.setItem(HEADER_ANIMATED_KEY, "1");
    } catch {
      headerIntroPlayed = true;
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock page scroll and support Escape while the mobile menu is open.
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.dispatchEvent(new CustomEvent("twp:scroll-lock", { detail: true }));
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.dispatchEvent(
        new CustomEvent("twp:scroll-lock", { detail: false }),
      );
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  // Close the mobile menu when the route changes (adjusting state during
  // render is the recommended pattern over a setState-in-effect).
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMobileMenuOpen(false);
  }

  const isLinkActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const pillTone = mobileMenuOpen
    ? "border-border/80 bg-background/95 shadow-[var(--shadow-card)]"
    : isScrolled
      ? "border-border/80 bg-background/90 shadow-[var(--shadow-card)]"
      : "border-white/30 bg-white/55 shadow-none";

  return (
    <header
      ref={headerRef}
      className={`pointer-events-none fixed left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "top-2.5" : "top-4"
      }`}
    >
      <Container className="pointer-events-auto relative">
        <div
          className={`relative z-10 flex items-center justify-between gap-3 rounded-full border px-3 py-1.5 backdrop-blur-md transition-all duration-500 sm:px-4 md:py-2.5 lg:py-1.5 ${pillTone}`}
        >
          {/* Left: Compact Monogram + Brand Name */}
          <Link
            href="/"
            data-header-intro
            className="group flex shrink-0 items-center gap-2.5 motion-safe:animate-[brand-zoom-out_650ms_cubic-bezier(0.22,1,0.36,1)_backwards] md:gap-2 lg:gap-2.5"
          >
            <Image
              src="/logos/travel-with-praneeth-light.png"
              alt=""
              width={44}
              height={44}
              sizes="44px"
              quality={90}
              className="h-11 w-11 object-contain transition-transform duration-200 group-hover:scale-105 md:h-9 md:w-9 lg:h-11 lg:w-11"
            />
            <span className="whitespace-nowrap font-serif text-base font-medium tracking-tight text-forest sm:text-lg md:text-base lg:text-lg">
              Travel with Praneeth
            </span>
          </Link>

          {/* Center: Compact Navigation Pill (Desktop) */}
          <nav
            aria-label="Primary Navigation"
            className={`hidden items-center gap-1 rounded-full p-1.5 transition-colors duration-300 md:flex md:gap-0.5 md:p-1 lg:gap-1 lg:p-1.5 ${
              isScrolled ? "bg-forest/5" : "bg-black/10"
            }`}
          >
            {primaryNavLinks.map((link, index) => {
              const active = isLinkActive(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  data-header-intro
                  style={{ animationDelay: `${120 + index * 100}ms` }}
                  className={`whitespace-nowrap rounded-full px-4 py-1.5 font-[family-name:var(--font-dm-sans)] text-sm leading-5 font-medium tracking-normal transition-all duration-200 hover:scale-105 motion-safe:animate-[nav-link-enter_450ms_cubic-bezier(0.22,1,0.36,1)_backwards] md:px-2.5 md:text-[13px] lg:px-4 lg:text-sm ${
                    active
                      ? "bg-forest text-white shadow-sm"
                      : "text-forest/85 hover:text-forest"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Compact Contact CTA (Desktop) */}
          <div className="hidden shrink-0 md:block">
            <Link
              href={headerCTA.href}
              data-header-intro
              className="inline-flex whitespace-nowrap items-center justify-center rounded-full bg-forest px-5 py-2 font-[family-name:var(--font-dm-sans)] text-sm leading-5 font-medium tracking-normal text-white transition-all duration-200 hover:scale-105 hover:bg-forest/90 active:scale-[0.98] motion-safe:animate-[nav-link-enter_450ms_cubic-bezier(0.22,1,0.36,1)_backwards] motion-safe:[animation-delay:520ms] md:px-4 md:text-[13px] lg:px-5 lg:text-sm"
            >
              {headerCTA.label}
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Toggle navigation menu"
            data-header-intro
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest text-background transition-colors hover:bg-forest/90 md:hidden motion-safe:animate-[brand-zoom-out_650ms_cubic-bezier(0.22,1,0.36,1)_backwards]"
          >
            {mobileMenuOpen ? (
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile full-screen menu */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="fixed inset-0 z-0 bg-forest text-background md:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="flex h-full flex-col justify-center gap-1 overflow-y-auto px-8 pt-24 pb-16"
            >
              <p className="mb-4 font-sans text-[11px] font-semibold tracking-[0.28em] text-amber uppercase motion-safe:animate-[nav-link-enter_0.4s_cubic-bezier(0.22,1,0.36,1)_both]">
                Menu
              </p>

              {primaryNavLinks.map((link, index) => {
                const active = isLinkActive(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    style={{ animationDelay: `${index * 55 + 60}ms` }}
                    className={`flex items-center justify-between border-b border-background/10 py-3.5 font-serif text-3xl leading-none transition-colors motion-safe:animate-[nav-link-enter_0.5s_cubic-bezier(0.22,1,0.36,1)_both] ${
                      active
                        ? "text-amber"
                        : "text-background hover:text-amber"
                    }`}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className="font-sans text-lg text-background/40"
                    >
                      →
                    </span>
                  </Link>
                );
              })}

              <Link
                href={headerCTA.href}
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  animationDelay: `${primaryNavLinks.length * 55 + 60}ms`,
                }}
                className="mt-8 inline-flex items-center justify-center rounded-full bg-amber px-6 py-3.5 font-sans text-sm font-semibold text-forest transition-transform motion-safe:animate-[nav-link-enter_0.5s_cubic-bezier(0.22,1,0.36,1)_both] hover:scale-[1.02] active:scale-[0.98]"
              >
                {headerCTA.label}
              </Link>
            </nav>
          </div>
        )}
      </Container>
    </header>
  );
}
