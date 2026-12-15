import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { BlogPortableBlock } from "@/sanity/queries/blog";

const sans = "font-[family-name:var(--font-dm-sans)]";

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className={`${sans} mt-5 text-[16.5px] leading-8 text-forest/80`}>{children}</p>
    ),
    h2: ({ children }) => (
      <h2 className="mt-12 font-serif text-[28px] leading-tight font-semibold text-forest sm:text-[32px]">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-9 font-serif text-[22px] leading-snug font-semibold text-forest">
        {children}
      </h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="mt-8 border-l-2 border-amber pl-5 font-serif text-xl leading-relaxed text-forest/85 italic">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className={`${sans} mt-5 list-disc space-y-2 pl-6 text-[16.5px] leading-8 text-forest/80 marker:text-amber`}>
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className={`${sans} mt-5 list-decimal space-y-2 pl-6 text-[16.5px] leading-8 text-forest/80 marker:font-semibold marker:text-amber`}>
        {children}
      </ol>
    ),
  },
  marks: {
    link: ({ value, children }) => {
      const href = typeof value?.href === "string" ? value.href : "#";
      const isExternal = /^https?:\/\//.test(href);
      return (
        <a
          href={href}
          className="font-semibold text-forest underline decoration-amber decoration-2 underline-offset-4 transition-colors hover:text-[#9a5b00]"
          {...(isExternal ? { target: "_blank", rel: "noreferrer" } : {})}
        >
          {children}
        </a>
      );
    },
    strong: ({ children }) => <strong className="font-semibold text-forest">{children}</strong>,
    em: ({ children }) => <em>{children}</em>,
  },
};

export function BlogBody({ body }: { body: BlogPortableBlock[] }) {
  return <PortableText value={body as never} components={components} />;
}
