"use client";

import { useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { EASE } from "@/components/motion/primitives";

type FaqItem = { question: string; answer: string };

export function ContactFaq({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();

  return (
    <div className="section-content-gap divide-y divide-border border-y border-border">
      {items.map((item, index) => {
        const open = openIndex === index;
        return (
          <div key={item.question} className="py-5">
            <button
              type="button"
              aria-expanded={open}
              aria-controls={`faq-panel-${index}`}
              id={`faq-trigger-${index}`}
              onClick={() => setOpenIndex(open ? null : index)}
              className="flex w-full cursor-pointer list-none items-center justify-between gap-5 text-left font-serif text-base font-semibold text-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
            >
              <span>{item.question}</span>
              <span
                aria-hidden="true"
                className={`grid size-7 shrink-0 place-items-center rounded-full border border-forest bg-transparent text-lg font-normal text-forest transition-transform duration-300 ${open ? "rotate-45" : "rotate-0"}`}
              >
                +
              </span>
            </button>

            <AnimatePresence initial={false}>
              {open ? (
                <m.div
                  id={`faq-panel-${index}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${index}`}
                  initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: EASE }}
                  className="overflow-hidden"
                >
                  <p className="mt-3 max-w-3xl pr-10 font-sans text-sm leading-6 text-forest/70">
                    {item.answer}
                  </p>
                </m.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
