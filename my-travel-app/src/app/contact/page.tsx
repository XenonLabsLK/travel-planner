import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactSplitSection } from "@/components/contact/ContactSplitSection";
import { ContactFaq } from "@/components/contact/ContactFaq";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";
import { Footer } from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { Reveal, RevealBlur } from "@/components/motion/primitives";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_WHATSAPP,
  SITE_URL,
} from "@/lib/tour-utils";

const whatsappHref = `https://wa.me/${CONTACT_WHATSAPP.replace(/\D/g, "")}`;
const mapLocationName = "Praneeth Taxi Service & Jeep Safari";
const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
  `${mapLocationName}, Sigiriya, Sri Lanka`,
)}&z=15&output=embed`;

const faqs = [
  {
    question: "Do I need a fixed itinerary before messaging?",
    answer:
      "Not at all. Many guests simply share their arrival date, departure date, and a few interests—and we shape a balanced route together.",
  },
  {
    question: "Can you pick us up directly from the airport?",
    answer:
      "Yes. I meet guests at Bandaranaike International Airport (CMB) with a name sign and chilled water, heading straight toward your first stop.",
  },
  {
    question: "Can we change plans mid-trip?",
    answer:
      "Always. Your vehicle is private and any licensed guide we arrange is just for your group, so we can linger longer at a temple, add a village lunch, or adjust for mountain weather.",
  },
];

export const metadata: Metadata = {
  title:
    "Contact Praneeth — Plan Your Sri Lanka Journey | Travel with Praneeth",
  description:
    "Message Praneeth on WhatsApp or email to plan a private Sri Lanka journey with your own driver. Share your dates and arrival airport — no automated sales replies.",
  alternates: { canonical: `${SITE_URL}/contact` },
  openGraph: {
    title:
      "Contact Praneeth — Plan Your Sri Lanka Journey | Travel with Praneeth",
    description:
      "Message Praneeth on WhatsApp or email to plan a private Sri Lanka journey with your own driver.",
    url: `${SITE_URL}/contact`,
    siteName: "Travel with Praneeth",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main id="top" className="w-full overflow-x-clip bg-background text-forest">
        <div className="mx-auto w-full max-w-6xl px-5 pt-28 pb-24 sm:px-8 sm:pt-36 lg:px-14">
          <header className="max-w-2xl pb-12 sm:pb-16">
            <RevealBlur>
              <h1 className="mb-5 font-serif text-[40px] leading-[1.06] font-normal tracking-[-0.02em] text-forest sm:text-[54px] lg:text-[62px]">
                Tell me about the trip
                <br />
                <span className="text-forest">you’re imagining.</span>
              </h1>
            </RevealBlur>
            <Reveal delay={0.12} y={18}>
              <p className="max-w-[52ch] font-sans text-[16.5px] leading-[1.68] text-forest/80 sm:text-[18px]">
                Whether you already have flights booked or are just starting to
                sketch a route across Sri Lanka, write to me directly—no automated
                sales replies or fixed commitments.
              </p>
            </Reveal>
          </header>

          <section
            id="contact-form-section"
            aria-label="Share your dates and ideas"
            className="grid grid-cols-1 items-start gap-12 border-b border-border/80 pb-20 sm:pb-24 lg:grid-cols-12 lg:gap-14"
          >
            <ContactSplitSection
              left={<ContactForm />}
              right={
                <aside className="space-y-8">
                  <div className="border-t border-border/80 pt-6">
                    <dl className="divide-y divide-border/80 border-b border-border/80">
                      <div className="flex items-start justify-between gap-4 py-4">
                        <div>
                          <dt className="mb-1 font-sans text-[12px] font-semibold tracking-[0.08em] text-forest/55 uppercase">
                            WhatsApp &amp; Phone
                          </dt>
                          <dd className="font-serif text-[21px] text-forest">
                            <a
                              href={whatsappHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="transition-colors hover:text-amber"
                            >
                              {CONTACT_PHONE_DISPLAY}
                            </a>
                          </dd>
                          <p className="mt-0.5 font-sans text-[12.5px] text-forest/65">
                            Fastest way to check dates or ask quick road questions
                          </p>
                        </div>
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 shrink-0 rounded-full border border-border/80 bg-[#EFEADE] px-3.5 py-1.5 font-sans text-[12px] font-medium text-forest transition-all duration-200 hover:-translate-y-0.5 hover:border-amber active:scale-[0.98]"
                        >
                          Chat <span aria-hidden="true">↗</span>
                        </a>
                      </div>

                      <div className="flex items-start justify-between gap-4 py-4">
                        <div>
                          <dt className="mb-1 font-sans text-[12px] font-semibold tracking-[0.08em] text-forest/55 uppercase">
                            Email
                          </dt>
                          <dd className="font-serif text-[20px] break-all text-forest">
                            <a
                              href={`mailto:${CONTACT_EMAIL}`}
                              className="transition-colors hover:text-amber"
                            >
                              {CONTACT_EMAIL}
                            </a>
                          </dd>
                          <p className="mt-0.5 font-sans text-[12.5px] text-forest/65">
                            Ideal for detailed multi-day itineraries
                          </p>
                        </div>
                        <CopyEmailButton />
                      </div>

                      <div className="py-4">
                        <dt className="mb-1 font-sans text-[12px] font-semibold tracking-[0.08em] text-forest/55 uppercase">
                          Home Base &amp; Pickups
                        </dt>
                        <dd className="font-serif text-[20px] text-forest">
                          Sigiriya, Central Province, Sri Lanka
                        </dd>
                        <p className="mt-1 font-sans text-[13px] leading-[1.6] text-forest/70">
                          Pickups available from Bandaranaike International Airport
                          (CMB), Colombo, Sigiriya, Kandy, and any town across the
                          island.
                        </p>
                      </div>
                    </dl>
                  </div>

                  <figure className="overflow-hidden rounded-[18px] border border-border/80 bg-[#EFEADE] transition-shadow duration-300 hover:shadow-[0_14px_30px_rgba(35,49,40,0.08)]">
                    <div className="relative aspect-[16/9.5] overflow-hidden">
                      <iframe
                        title={`Map showing ${mapLocationName} in Sigiriya, Sri Lanka`}
                        src={mapSrc}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        allowFullScreen
                        className="absolute inset-0 h-full w-full border-0"
                      />
                    </div>
                    <figcaption className="flex items-center justify-between gap-3 px-4 py-3">
                      <div>
                        <p className="mb-0.5 font-handwriting text-[18px] leading-none text-[#E8832A] sm:text-[19px]">
                          Local Time in Sri Lanka
                        </p>
                        <p className="font-sans text-[11.5px] text-forest/70">
                          IST (UTC +5:30) · Based in Sigiriya
                        </p>
                      </div>
                      <span className="relative inline-flex size-2.5 shrink-0">
                        <span
                          aria-hidden="true"
                          className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/40 motion-reduce:hidden"
                        />
                        <span
                          role="img"
                          aria-label="Available for inquiries"
                          title="Available for inquiries"
                          className="relative inline-flex size-2.5 rounded-full bg-emerald-600"
                        />
                      </span>
                    </figcaption>
                  </figure>
                </aside>
              }
            />
          </section>

          <section aria-labelledby="faq-heading" className="pt-16 sm:pt-20">
            <Reveal>
              <div className="max-w-3xl">
                <h2
                  id="faq-heading"
                  className="font-serif text-3xl font-semibold text-forest"
                >
                  Common questions from travelers
                </h2>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="mt-8">
              <ContactFaq items={faqs} />
            </Reveal>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
