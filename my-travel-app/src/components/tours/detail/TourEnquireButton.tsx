"use client";

import Image from "next/image";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
  type RefObject,
} from "react";
import { toursPageCopy } from "@/data/toursPage";
import {
  CONTACT_EMAIL,
  CONTACT_WHATSAPP,
  whatsappLink,
} from "@/lib/tour-utils";

const sans = "font-[family-name:var(--font-dm-sans)]";

type InquiryChannel = "whatsapp" | "email";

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
      className="group flex w-full cursor-pointer items-center gap-4 rounded-2xl border border-[#E6E3DC] bg-white p-4 text-left transition duration-200 hover:-translate-y-0.5 hover:border-forest/20 hover:shadow-[0_10px_24px_rgba(35,49,40,0.1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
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
        <span className={`block ${sans} text-sm font-semibold text-forest`}>
          {label}
        </span>
        <span className={`mt-0.5 block ${sans} text-xs text-forest/60`}>
          {note}
        </span>
      </span>
      <ArrowIcon className="size-4 shrink-0 text-forest/35 transition-transform duration-200 group-hover:translate-x-0.5" />
    </button>
  );
}

/**
 * Tour-detail enquiry trigger that opens the same WhatsApp/email channel
 * picker used by the tours page inquiry bar.
 */
export function TourEnquireButton({
  tourTitle,
  message,
  className,
  children,
}: {
  tourTitle: string;
  message: string;
  className?: string;
  children: ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const whatsappButtonRef = useRef<HTMLButtonElement>(null);
  const dialogId = `tour-enquiry-${useId().replace(/:/g, "")}`;
  const titleId = `${dialogId}-title`;
  const descriptionId = `${dialogId}-description`;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => setIsOpen(false);
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const emailHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Tour enquiry: ${tourTitle}`,
  )}&body=${encodeURIComponent(message)}`;

  const openDialog = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    setIsOpen(true);
    if (!dialog.open) dialog.showModal();
    window.requestAnimationFrame(() => whatsappButtonRef.current?.focus());
  };

  const handleSend = (channel: InquiryChannel) => {
    if (channel === "email") {
      window.location.href = emailHref;
    } else {
      const href = whatsappLink(message, CONTACT_WHATSAPP);
      if (href) {
        window.open(href, "_blank", "noopener,noreferrer");
      } else {
        window.location.href = emailHref;
      }
    }

    dialogRef.current?.close();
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

  return (
    <>
      <button
        type="button"
        onClick={openDialog}
        aria-haspopup="dialog"
        aria-controls={dialogId}
        className={className}
      >
        {children}
      </button>

      <dialog
        ref={dialogRef}
        id={dialogId}
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        onClick={handleDialogClick}
        className="m-auto w-[min(92vw,28rem)] overflow-y-auto rounded-[28px] border border-[#E6E3DC] bg-white p-0 text-left text-forest shadow-[0_24px_80px_rgba(35,49,40,0.28)] backdrop:bg-forest/50"
      >
        <div className="p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <h2
              id={titleId}
              className="font-serif text-2xl leading-tight font-semibold text-forest"
            >
              {toursPageCopy.inquiry.channelTitle}
            </h2>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close send options"
              className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border border-[#E6E3DC] text-forest/60 transition-colors hover:bg-[#FAF9F6] hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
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
            id={descriptionId}
            className={`mt-2 ${sans} text-sm leading-6 text-forest/65`}
          >
            {toursPageCopy.inquiry.channelDescription}
          </p>

          <div className="mt-6 grid gap-3">
            <ChannelButton
              logo="/logos/whatsapp.svg"
              logoWidth={24}
              logoHeight={24}
              logoClassName="size-6"
              tileClassName="bg-[#25D366]"
              label={toursPageCopy.inquiry.channelWhatsApp}
              note={toursPageCopy.inquiry.channelWhatsAppNote}
              onClick={() => handleSend("whatsapp")}
              buttonRef={whatsappButtonRef}
            />
            <ChannelButton
              logo="/logos/gmail.svg"
              logoWidth={28}
              logoHeight={21}
              logoClassName="h-[21px] w-7"
              tileClassName="bg-[#F1F3F4]"
              label={toursPageCopy.inquiry.channelEmail}
              note={toursPageCopy.inquiry.channelEmailNote}
              onClick={() => handleSend("email")}
            />
          </div>

          <p
            className={`mt-4 text-center ${sans} text-[11px] leading-5 text-forest/50`}
          >
            {toursPageCopy.inquiry.channelFootnote}
          </p>
        </div>
      </dialog>
    </>
  );
}
