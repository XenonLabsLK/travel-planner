"use client";

import type { MouseEvent, ReactNode } from "react";

interface DestinationScrollLinkProps {
  targetId: string;
  className: string;
  children: ReactNode;
}

export function DestinationScrollLink({
  targetId,
  className,
  children,
}: DestinationScrollLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const target = document.getElementById(targetId);
    if (!target) return;

    event.preventDefault();
    window.history.pushState(null, "", `#${targetId}`);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      target.scrollIntoView({ block: "start" });
      return;
    }

    document.dispatchEvent(
      new CustomEvent("twp:scroll-to", { detail: targetId }),
    );
  }

  return (
    <a
      href={`#${targetId}`}
      onClick={handleClick}
      className={className}
    >
      {children}
    </a>
  );
}
