import type { ReactNode } from "react";

/**
 * Vertical rhythm wrapper for the tour pages. Sections are separated by a
 * single CSS variable (`--section-gap`) so the gap can be tuned in one place.
 * Children that render `null` leave no gap behind.
 *
 * Invariant: direct children must span the stack's full width. Inside a flex
 * column, a child with `mx-auto max-w-*` but no width sizes to its content
 * instead of stretching, which overflows the viewport on small screens.
 * `[&>*]:w-full` enforces the stretch; `min-w-0` lets wide content (filter
 * rails, long words) shrink/clip inside its section instead of pushing the
 * page sideways.
 */
export function SectionStack({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col gap-[var(--section-gap)] [&>*]:w-full [&>*]:min-w-0 ${className}`}
    >
      {children}
    </div>
  );
}
