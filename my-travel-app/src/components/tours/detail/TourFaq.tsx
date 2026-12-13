import type { TourFaq as TourFaqItem } from "@/sanity/queries/tourDetail";

const sans = "font-[family-name:var(--font-dm-sans)]";

export function TourFaq({ faqs }: { faqs: TourFaqItem[] }) {
  if (faqs.length === 0) return null;

  return (
    <section
      aria-labelledby="tour-faq-heading"
      className="mx-auto w-full max-w-[900px] px-5 sm:px-8"
    >
      <div className="max-w-3xl">
        <p className={`${sans} text-xs font-semibold tracking-[0.12em] text-amber`}>
          GOOD TO KNOW
        </p>
        <h2
          id="tour-faq-heading"
          className="mt-2 font-serif text-3xl font-semibold text-forest"
        >
          Frequently Asked Questions
        </h2>
      </div>

      <div className="section-content-gap divide-y divide-border border-y border-border">
        {faqs.map(({ question, answer }) => (
          <details key={question} className="group py-5">
            <summary
              className={`flex cursor-pointer list-none items-center justify-between gap-5 font-serif text-base font-semibold text-forest marker:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest [&::-webkit-details-marker]:hidden`}
            >
              <span>{question}</span>
              <span
                aria-hidden="true"
                className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-lg font-normal text-forest transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className={`mt-3 max-w-3xl pr-10 ${sans} text-sm leading-6 text-forest/70`}>
              {answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
