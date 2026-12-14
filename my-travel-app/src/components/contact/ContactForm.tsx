"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type MouseEvent,
  type RefObject,
} from "react";
import {
  CONTACT_EMAIL,
  CONTACT_WHATSAPP,
  whatsappLink,
} from "@/lib/tour-utils";

const inputClassName =
  "w-full rounded-xl border border-border/80 bg-background/85 px-4 py-3 font-sans text-[14.5px] text-forest transition-colors placeholder:text-forest/40 focus:border-amber focus:outline-none";

const interestOptions = [
  "Sigiriya & Ancient Kingdoms",
  "Elephant Safaris",
  "Tea Hills & Scenic Train",
  "South or East Coast",
  "Airport Pickup & Multi-Day Tour",
  "Day Trip Around Sigiriya",
];

type InquiryChannel = "whatsapp" | "email";

type ContactValues = {
  name: string;
  email: string;
  whatsapp: string;
  dates: string;
  message: string;
};

function readValues(form: HTMLFormElement): ContactValues {
  const data = new FormData(form);

  return {
    name: String(data.get("name") ?? "").trim(),
    email: String(data.get("email") ?? "").trim(),
    whatsapp: String(data.get("whatsapp") ?? "").trim(),
    dates: String(data.get("dates") ?? "").trim(),
    message: String(data.get("message") ?? "").trim(),
  };
}

function buildMessage(values: ContactValues, selectedInterests: string[]) {
  const lines = [
    "Hi Praneeth, I'd like to plan a trip.",
    "",
    `Name: ${values.name}`,
    `Email: ${values.email}`,
  ];

  if (values.whatsapp) {
    lines.push(`WhatsApp: ${values.whatsapp}`);
  }
  if (values.dates) {
    lines.push(`Approximate dates & group size: ${values.dates}`);
  }
  if (selectedInterests.length > 0) {
    lines.push(`Interests: ${selectedInterests.join(", ")}`);
  }

  lines.push("", "Note:", values.message);

  return lines.join("\n");
}

function emailHref(message: string, name: string) {
  const subject = name ? `Trip enquiry from ${name}` : "Trip enquiry";

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    message,
  )}`;
}

function ArrowIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 12 16"
      fill="none"
    >
      <path
        d="m3 2 6 6-6 6"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChannelButton({
  logo,
  logoWidth,
  logoHeight,
  logoClassName,
  tileClassName,
  label,
  note,
  onClick,
  buttonRef,
}: {
  logo: string;
  logoWidth: number;
  logoHeight: number;
  logoClassName: string;
  tileClassName: string;
  label: string;
  note: string;
  onClick: () => void;
  buttonRef?: RefObject<HTMLButtonElement | null>;
}) {
  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onClick}
      className="group flex w-full items-center gap-4 rounded-2xl border border-border/80 bg-white p-4 text-left transition duration-200 hover:-translate-y-0.5 hover:border-forest/20 hover:shadow-[0_10px_24px_rgba(35,49,40,0.1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
    >
      <span
        aria-hidden="true"
        className={`grid size-12 shrink-0 place-items-center rounded-2xl ${tileClassName}`}
      >
        <Image
          src={logo}
          alt=""
          width={logoWidth}
          height={logoHeight}
          unoptimized
          className={logoClassName}
        />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-sans text-sm font-semibold text-forest">
          {label}
        </span>
        <span className="mt-0.5 block font-sans text-xs text-forest/60">
          {note}
        </span>
      </span>
      <ArrowIcon className="size-4 shrink-0 text-forest/35 transition-transform duration-200 group-hover:translate-x-0.5" />
    </button>
  );
}

export function ContactForm() {
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [pendingValues, setPendingValues] = useState<ContactValues | null>(
    null,
  );
  const [submitted, setSubmitted] = useState<ContactValues | null>(null);
  const [isChannelOpen, setIsChannelOpen] = useState(false);

  const channelDialogRef = useRef<HTMLDialogElement>(null);
  const whatsappButtonRef = useRef<HTMLButtonElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const confirmationHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const dialog = channelDialogRef.current;
    if (!dialog) return;

    const handleClose = () => setIsChannelOpen(false);
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, []);

  useEffect(() => {
    if (!isChannelOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isChannelOpen]);

  useEffect(() => {
    if (submitted) {
      confirmationHeadingRef.current?.focus();
    }
  }, [submitted]);

  const toggleInterest = (interest: string) => {
    setSelectedInterests((current) =>
      current.includes(interest)
        ? current.filter((item) => item !== interest)
        : [...current, interest],
    );
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setPendingValues(readValues(event.currentTarget));

    const dialog = channelDialogRef.current;
    if (!dialog) return;

    setIsChannelOpen(true);
    if (!dialog.open) dialog.showModal();
    window.requestAnimationFrame(() => whatsappButtonRef.current?.focus());
  };

  const handleSend = (channel: InquiryChannel) => {
    if (pendingValues) {
      const message = buildMessage(
        pendingValues,
        interestOptions.filter((interest) =>
          selectedInterests.includes(interest),
        ),
      );

      if (channel === "email") {
        window.location.href = emailHref(message, pendingValues.name);
      } else {
        const href = whatsappLink(message, CONTACT_WHATSAPP);
        if (href) {
          window.open(href, "_blank", "noopener,noreferrer");
        } else {
          window.location.href = emailHref(message, pendingValues.name);
        }
      }

      setSubmitted(pendingValues);
    }

    channelDialogRef.current?.close();
  };

  const handleDialogClick = (event: MouseEvent<HTMLDialogElement>) => {
    const dialog = event.currentTarget;
    const rect = dialog.getBoundingClientRect();
    const clickedOutside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;

    if (clickedOutside) dialog.close();
  };

  const handleReset = () => {
    setSelectedInterests([]);
    setPendingValues(null);
    setSubmitted(null);
    window.requestAnimationFrame(() => nameInputRef.current?.focus());
  };

  return (
    <>
      <div className="rounded-[22px] border border-border/80 bg-white/85 p-6 shadow-[0_18px_42px_-24px_rgba(35,49,40,0.14)] sm:p-9">
        {submitted ? (
          <div className="py-10 text-center" role="status">
            <div
              aria-hidden="true"
              className="mx-auto mb-4 grid size-12 place-items-center rounded-full bg-forest text-lg text-amber"
            >
              ✓
            </div>
            <p className="mb-1 font-handwriting text-[28px] text-[#E8832A]">
              Thank you for writing!
            </p>
            <h3
              ref={confirmationHeadingRef}
              tabIndex={-1}
              className="mb-2.5 font-serif text-[26px] text-forest focus:outline-none"
            >
              Your note is on its way to Sigiriya
            </h3>
            <p className="mx-auto mb-7 max-w-md font-sans text-[14.5px] leading-[1.65] text-forest/75">
              Thank you, {submitted.name}. I’ll review your note and write back
              shortly with thoughtful route ideas and honest timing.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="cursor-pointer rounded-full border border-forest/20 px-6 py-2.5 font-sans text-[13px] font-medium text-forest transition-colors hover:border-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
            >
              Send another message
            </button>
          </div>
        ) : (
          <>
            <div className="mb-7">
              <p className="mb-1.5 font-handwriting text-[24px] leading-none text-[#E8832A]">
                Send a personal note
              </p>
              <h2
                id="form-heading"
                className="font-serif text-[26px] font-normal text-forest sm:text-[30px]"
              >
                Share your dates &amp; ideas
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="c-name"
                    className="mb-1.5 block font-sans text-[12.5px] font-medium text-forest"
                  >
                    Your name <span className="text-amber">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="c-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="e.g., Maya & Daniel"
                    className={inputClassName}
                  />
                </div>

                <div>
                  <label
                    htmlFor="c-email"
                    className="mb-1.5 block font-sans text-[12.5px] font-medium text-forest"
                  >
                    Email address <span className="text-amber">*</span>
                  </label>
                  <input
                    id="c-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="maya@example.com"
                    className={inputClassName}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="c-whatsapp"
                    className="mb-1.5 block font-sans text-[12.5px] font-medium text-forest"
                  >
                    WhatsApp number{" "}
                    <span className="font-normal text-forest/45">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="c-whatsapp"
                    name="whatsapp"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+44 7700 900077"
                    className={inputClassName}
                  />
                </div>

                <div>
                  <label
                    htmlFor="c-dates"
                    className="mb-1.5 block font-sans text-[12.5px] font-medium text-forest"
                  >
                    Approximate dates &amp; group size
                  </label>
                  <input
                    id="c-dates"
                    name="dates"
                    type="text"
                    placeholder="e.g., 8 days in March · 2 adults"
                    className={inputClassName}
                  />
                </div>
              </div>

              <div>
                <span className="mb-2.5 block font-sans text-[12.5px] font-medium text-forest">
                  What draws you to Sri Lanka?{" "}
                  <span className="font-normal text-forest/45">
                    (pick any)
                  </span>
                </span>
                <div
                  className="flex flex-wrap gap-2"
                  role="group"
                  aria-label="Trip interests"
                >
                  {interestOptions.map((interest) => {
                    const selected = selectedInterests.includes(interest);

                    return (
                      <button
                        key={interest}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => toggleInterest(interest)}
                        className={`cursor-pointer rounded-full border px-4 py-2 font-sans text-[13px] transition-colors ${
                          selected
                            ? "border-forest bg-forest font-medium text-background"
                            : "border-forest/15 bg-background/70 text-forest hover:border-forest/45 hover:bg-[#EFEADE]"
                        }`}
                      >
                        {interest}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="c-message"
                  className="mb-1.5 block font-sans text-[12.5px] font-medium text-forest"
                >
                  Your note <span className="text-amber">*</span>
                </label>
                <textarea
                  id="c-message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Tell me your arrival airport, places on your wishlist, or any questions about timing and routes..."
                  className={inputClassName}
                />
              </div>

              <div className="flex flex-col justify-between gap-4 pt-1 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  className="group inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#e8951a] px-6 py-3 font-sans text-sm font-semibold text-forest transition-colors hover:bg-amber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:w-auto"
                >
                  <span>Send Note</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </button>

                <span className="font-sans text-[12.5px] text-forest/60">
                  Praneeth replies personally within a few hours.
                </span>
              </div>
            </form>
          </>
        )}
      </div>

      <dialog
        ref={channelDialogRef}
        id="contact-channel-dialog"
        aria-labelledby="contact-channel-title"
        aria-describedby="contact-channel-description"
        onClick={handleDialogClick}
        className="m-auto w-[min(92vw,28rem)] overflow-y-auto rounded-[28px] border border-border/80 bg-white p-0 text-left text-forest shadow-[0_24px_80px_rgba(35,49,40,0.28)] backdrop:bg-forest/50 max-sm:mt-auto max-sm:mb-0 max-sm:w-full max-sm:max-w-none max-sm:rounded-b-none"
      >
        <div className="p-6 pb-[calc(1.5rem_+_env(safe-area-inset-bottom))] sm:p-7 sm:pb-7">
          <div className="flex items-start justify-between gap-4">
            <h2
              id="contact-channel-title"
              className="font-serif text-2xl leading-tight font-semibold text-forest"
            >
              Send your note
            </h2>
            <button
              type="button"
              onClick={() => channelDialogRef.current?.close()}
              aria-label="Close send options"
              className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border border-border/80 text-forest/60 transition-colors hover:bg-[#FAF9F6] hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
            >
              <svg
                aria-hidden="true"
                className="size-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          <p
            id="contact-channel-description"
            className="mt-2 font-sans text-sm leading-6 text-forest/65"
          >
            Choose how you’d like to reach Praneeth. WhatsApp is fastest; email
            is best for detailed multi-day itineraries.
          </p>

          <div className="mt-6 grid gap-3">
            <ChannelButton
              logo="/logos/whatsapp.svg"
              logoWidth={24}
              logoHeight={24}
              logoClassName="size-6"
              tileClassName="bg-[#25D366]"
              label="WhatsApp"
              note="Opens a pre-filled chat"
              onClick={() => handleSend("whatsapp")}
              buttonRef={whatsappButtonRef}
            />
            <ChannelButton
              logo="/logos/gmail.svg"
              logoWidth={28}
              logoHeight={21}
              logoClassName="h-[21px] w-7"
              tileClassName="bg-[#F1F3F4]"
              label="Email"
              note="Opens your mail app"
              onClick={() => handleSend("email")}
            />
          </div>

          <p className="mt-4 text-center font-sans text-[11px] leading-5 text-forest/50">
            Your note isn’t stored on this site — it goes straight to Praneeth.
          </p>
        </div>
      </dialog>
    </>
  );
}
