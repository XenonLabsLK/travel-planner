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
import { toursPageCopy } from "@/data/toursPage";
import {
  CONTACT_EMAIL,
  CONTACT_WHATSAPP,
  whatsappLink,
} from "@/lib/tour-utils";

const sans = "font-[family-name:var(--font-dm-sans)]";

type InquiryChannel = "whatsapp" | "email";
type ActiveDialog = "form" | "channel" | null;

type InquiryValues = {
  departureFrom: string;
  destination: string;
  departureDate: string;
  guests: string;
};

const emptyValues: InquiryValues = {
  departureFrom: "",
  destination: "",
  departureDate: "",
  guests: "",
};

function buildMessage(values: InquiryValues) {
  return [
    "Hi Praneeth, I'd like to plan a tour.",
    "",
    `Departure from: ${values.departureFrom.trim()}`,
    `Destination: ${values.destination.trim()}`,
    `Departure date: ${values.departureDate || "Flexible"}`,
    `Guests: ${values.guests.trim()}`,
  ].join("\n");
}

function emailHref(values: InquiryValues) {
  const destination = values.destination.trim();
  const subject = destination
    ? `Tour enquiry: ${destination}`
    : "Tour enquiry";

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    buildMessage(values),
  )}`;
}

function sendEnquiry(channel: InquiryChannel, values: InquiryValues) {
  if (channel === "email") {
    window.location.href = emailHref(values);
    return;
  }

  const href = whatsappLink(buildMessage(values), CONTACT_WHATSAPP);
  if (href) {
    window.open(href, "_blank", "noopener,noreferrer");
  } else {
    window.location.href = emailHref(values);
  }
}

type InquiryFieldProps = {
  name: string;
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  type?: "text" | "date";
  inputMode?: "text" | "numeric";
  numericOnly?: boolean;
  className?: string;
  inputRef?: RefObject<HTMLInputElement | null>;
};

function InquiryField({
  name,
  label,
  value,
  onValueChange,
  placeholder,
  type = "text",
  inputMode,
  numericOnly = false,
  className = "",
  inputRef,
}: InquiryFieldProps) {
  return (
    <label
      className={`group/field relative min-w-0 flex-col justify-center rounded-[20px] border border-[#E6E3DC] bg-[#FAF9F6] px-5 py-4 transition-[background-color,border-color,box-shadow] duration-300 focus-within:border-amber/60 focus-within:bg-white focus-within:shadow-[0_8px_24px_rgba(245,158,11,0.12)] ${className}`}
    >
      <span
        className={`${sans} text-[11px] font-semibold tracking-[0.1em] text-forest/55 transition-colors group-focus-within/field:text-amber`}
      >
        {label}
      </span>
      <input
        ref={inputRef}
        aria-label={label}
        type={type}
        name={name}
        value={value}
        onChange={(event) =>
          onValueChange(
            numericOnly
              ? event.target.value.replace(/\D/g, "")
              : event.target.value,
          )
        }
        placeholder={placeholder}
        inputMode={inputMode}
        pattern={numericOnly ? "[0-9]*" : undefined}
        required
        className={`mt-1 min-h-7 w-full min-w-0 bg-transparent ${sans} text-base font-semibold text-forest outline-none placeholder:text-sm placeholder:font-normal placeholder:text-forest/45`}
      />
    </label>
  );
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
      className="group flex w-full items-center gap-4 rounded-2xl border border-[#E6E3DC] bg-white p-4 text-left transition duration-200 hover:-translate-y-0.5 hover:border-forest/20 hover:shadow-[0_10px_24px_rgba(35,49,40,0.1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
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

export function TourInquiry() {
  const [values, setValues] = useState<InquiryValues>(emptyValues);
  const [activeDialog, setActiveDialog] = useState<ActiveDialog>(null);
  const formDialogRef = useRef<HTMLDialogElement>(null);
  const channelDialogRef = useRef<HTMLDialogElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const whatsappButtonRef = useRef<HTMLButtonElement>(null);
  const inlineDateRef = useRef<HTMLInputElement>(null);
  const formDateRef = useRef<HTMLInputElement>(null);

  const update = (key: keyof InquiryValues, value: string) =>
    setValues((current) => ({ ...current, [key]: value }));

  const isReady =
    values.departureFrom.trim().length > 0 &&
    values.destination.trim().length > 0 &&
    values.departureDate.length > 0 &&
    Number(values.guests) > 0;

  const openFormDialog = () => {
    const dialog = formDialogRef.current;
    if (!dialog) return;

    setActiveDialog("form");
    if (!dialog.open) dialog.showModal();
    window.requestAnimationFrame(() => firstFieldRef.current?.focus());
  };

  const openChannelDialog = () => {
    const dialog = channelDialogRef.current;
    if (!dialog) return;

    setActiveDialog("channel");
    if (!dialog.open) dialog.showModal();
    window.requestAnimationFrame(() => whatsappButtonRef.current?.focus());
  };

  useEffect(() => {
    const formDialog = formDialogRef.current;
    const channelDialog = channelDialogRef.current;
    if (!formDialog || !channelDialog) return;

    const handleFormClose = () =>
      setActiveDialog(channelDialog.open ? "channel" : null);
    const handleChannelClose = () =>
      setActiveDialog(formDialog.open ? "form" : null);

    formDialog.addEventListener("close", handleFormClose);
    channelDialog.addEventListener("close", handleChannelClose);
    return () => {
      formDialog.removeEventListener("close", handleFormClose);
      channelDialog.removeEventListener("close", handleChannelClose);
    };
  }, []);

  useEffect(() => {
    if (!activeDialog) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [activeDialog]);

  useEffect(() => {
    // Set the lower bound on the date fields after hydration so the server
    // and client never disagree about "today".
    const today = new Date().toISOString().slice(0, 10);
    inlineDateRef.current?.setAttribute("min", today);
    formDateRef.current?.setAttribute("min", today);
  }, []);

  const handleInlineSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    openChannelDialog();
  };

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    openChannelDialog();
  };

  const handleSend = (channel: InquiryChannel) => {
    sendEnquiry(channel, values);
    channelDialogRef.current?.close();
    formDialogRef.current?.close();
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
      <form
        id="inquiry"
        onSubmit={handleInlineSubmit}
        className="relative z-10 mx-auto mt-8 grid w-full max-w-[1020px] scroll-mt-24 gap-3 rounded-none border-0 bg-transparent p-0 text-left shadow-none transition-all duration-300 sm:mt-10 sm:max-w-[510px] lg:mt-10 lg:flex lg:max-w-[1020px] lg:items-stretch lg:gap-1 lg:rounded-[26px] lg:border lg:border-[#E5E3DE] lg:bg-white lg:p-3 lg:shadow-[0_16px_40px_rgba(35,49,40,0.12)] lg:hover:-translate-y-0.5 lg:hover:shadow-[0_20px_48px_rgba(35,49,40,0.16)]"
      >
        <InquiryField
          name="departureFrom"
          label={toursPageCopy.inquiry.departureFrom}
          placeholder="Enter departure city"
          value={values.departureFrom}
          onValueChange={(value) => update("departureFrom", value)}
          className="hidden lg:flex lg:h-[76px] lg:min-w-0 lg:flex-1 lg:py-0"
        />
        <InquiryField
          name="destination"
          label={toursPageCopy.inquiry.destination}
          placeholder="Enter destination"
          value={values.destination}
          onValueChange={(value) => update("destination", value)}
          className="hidden lg:flex lg:h-[76px] lg:min-w-0 lg:flex-1 lg:py-0"
        />
        <InquiryField
          name="departureDate"
          label={toursPageCopy.inquiry.departureDate}
          type="date"
          value={values.departureDate}
          onValueChange={(value) => update("departureDate", value)}
          className="hidden lg:flex lg:h-[76px] lg:min-w-0 lg:flex-1 lg:py-0"
          inputRef={inlineDateRef}
        />
        {/* Guests stepper (desktop bar) */}
        <div className="group/field relative hidden min-w-0 flex-col justify-center rounded-[20px] border border-[#E6E3DC] bg-[#FAF9F6] px-5 py-4 transition-[background-color,border-color,box-shadow] duration-300 focus-within:border-amber/60 focus-within:bg-white focus-within:shadow-[0_8px_24px_rgba(245,158,11,0.12)] lg:flex lg:h-[76px] lg:flex-1 lg:py-0">
          <span
            className={`${sans} text-[11px] font-semibold tracking-[0.1em] text-forest/55 transition-colors group-focus-within/field:text-amber`}
          >
            {toursPageCopy.inquiry.guests}
          </span>
          <div className="mt-1 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() =>
                update("guests", String(Math.max(0, (Number(values.guests) || 0) - 1)))
              }
              aria-label="Remove one guest"
              className="grid size-7 place-items-center rounded-full border border-forest/25 text-base leading-none text-forest transition-colors hover:border-forest hover:bg-forest hover:text-background active:scale-90"
            >
              −
            </button>
            <output
              aria-live="polite"
              className={`${sans} min-w-[3ch] text-center text-base font-semibold text-forest tabular-nums`}
            >
              {values.guests || "0"}
            </output>
            <button
              type="button"
              onClick={() =>
                update("guests", String((Number(values.guests) || 0) + 1))
              }
              aria-label="Add one guest"
              className="grid size-7 place-items-center rounded-full border border-forest/25 text-base leading-none text-forest transition-colors hover:border-forest hover:bg-forest hover:text-background active:scale-90"
            >
              +
            </button>
          </div>
        </div>

        <div className="flex w-full flex-col lg:w-auto lg:items-stretch">
          <button
            type="button"
            onClick={openFormDialog}
            aria-haspopup="dialog"
            aria-controls="tour-inquiry-form-dialog"
            className={`inline-flex min-h-[74px] w-full scale-[0.95] items-center justify-center gap-3 rounded-[20px] bg-amber px-7 ${sans} text-base font-semibold text-forest transition-transform transition-colors hover:scale-[0.97] hover:bg-amber/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest lg:hidden`}
          >
            {toursPageCopy.inquiry.action}
            <ArrowIcon />
          </button>
          <button
            type="submit"
            aria-haspopup="dialog"
            aria-controls="tour-inquiry-channel-dialog"
            className={`group/submit hidden min-h-[74px] items-center justify-center gap-3 rounded-[20px] px-7 ${sans} text-base font-semibold transition-all duration-300 hover:gap-4 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest lg:inline-flex lg:h-[76px] ${
              isReady
                ? "bg-forest text-background hover:bg-forest/90"
                : "bg-amber text-forest hover:bg-amber/90"
            }`}
          >
            {toursPageCopy.inquiry.action}
            {isReady ? (
              <svg
                aria-hidden="true"
                className="size-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
            ) : (
              <ArrowIcon />
            )}
          </button>
        </div>
      </form>

      <dialog
        ref={formDialogRef}
        id="tour-inquiry-form-dialog"
        aria-labelledby="tour-inquiry-title"
        aria-describedby="tour-inquiry-description"
        onClick={handleDialogClick}
        className="m-auto max-h-[min(90vh,44rem)] w-[min(92vw,34rem)] overflow-y-auto rounded-[28px] border border-[#E6E3DC] bg-white p-0 text-left text-forest shadow-[0_24px_80px_rgba(35,49,40,0.28)] backdrop:bg-forest/50 max-sm:mt-auto max-sm:mb-0 max-sm:max-h-[92dvh] max-sm:w-full max-sm:max-w-none max-sm:rounded-b-none"
      >
        <form
          onSubmit={handleFormSubmit}
          className="p-6 pb-[calc(1.5rem_+_env(safe-area-inset-bottom))] sm:p-8 sm:pb-8"
        >
          <div className="flex items-start justify-between gap-4">
            <h2
              id="tour-inquiry-title"
              className="font-serif text-2xl leading-tight font-semibold text-forest sm:text-3xl"
            >
              {toursPageCopy.inquiry.modalTitle}
            </h2>
            <button
              type="button"
              onClick={() => formDialogRef.current?.close()}
              aria-label="Close enquiry form"
              className="grid size-10 shrink-0 place-items-center rounded-full border border-[#E6E3DC] text-forest/60 transition-colors hover:bg-[#FAF9F6] hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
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
            id="tour-inquiry-description"
            className={`mt-3 ${sans} text-sm leading-6 text-forest/65`}
          >
            {toursPageCopy.inquiry.modalDescription}
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <InquiryField
              name="departureFrom"
              label={toursPageCopy.inquiry.departureFrom}
              placeholder="Enter departure city"
              value={values.departureFrom}
              onValueChange={(value) => update("departureFrom", value)}
              className="flex"
              inputRef={firstFieldRef}
            />
            <InquiryField
              name="destination"
              label={toursPageCopy.inquiry.destination}
              placeholder="Enter destination"
              value={values.destination}
              onValueChange={(value) => update("destination", value)}
              className="flex"
            />
            <InquiryField
              name="departureDate"
              label={toursPageCopy.inquiry.departureDate}
              type="date"
              value={values.departureDate}
              onValueChange={(value) => update("departureDate", value)}
              className="flex"
              inputRef={formDateRef}
            />
            <InquiryField
              name="guests"
              label={toursPageCopy.inquiry.guests}
              placeholder="Enter number of guests"
              inputMode="numeric"
              numericOnly
              value={values.guests}
              onValueChange={(value) => update("guests", value)}
              className="flex"
            />
          </div>

          <div className="mt-7 flex flex-col gap-2 sm:flex-row-reverse">
            <button
              type="submit"
              className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-amber px-5 ${sans} text-sm font-semibold text-forest transition-colors hover:bg-amber/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest`}
            >
              {toursPageCopy.inquiry.modalSubmit}
              <ArrowIcon className="size-4 shrink-0" />
            </button>
            <button
              type="button"
              onClick={() => formDialogRef.current?.close()}
              className={`inline-flex min-h-11 items-center justify-center rounded-full px-5 ${sans} text-sm font-semibold text-forest/60 transition-colors hover:bg-[#FAF9F6] hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest`}
            >
              {toursPageCopy.inquiry.modalCancel}
            </button>
          </div>
        </form>
      </dialog>

      <dialog
        ref={channelDialogRef}
        id="tour-inquiry-channel-dialog"
        aria-labelledby="tour-channel-title"
        aria-describedby="tour-channel-description"
        onClick={handleDialogClick}
        className="m-auto w-[min(92vw,28rem)] overflow-y-auto rounded-[28px] border border-[#E6E3DC] bg-white p-0 text-left text-forest shadow-[0_24px_80px_rgba(35,49,40,0.28)] backdrop:bg-forest/50"
      >
        <div className="p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <h2
              id="tour-channel-title"
              className="font-serif text-2xl leading-tight font-semibold text-forest"
            >
              {toursPageCopy.inquiry.channelTitle}
            </h2>
            <button
              type="button"
              onClick={() => channelDialogRef.current?.close()}
              aria-label="Close send options"
              className="grid size-10 shrink-0 place-items-center rounded-full border border-[#E6E3DC] text-forest/60 transition-colors hover:bg-[#FAF9F6] hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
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
            id="tour-channel-description"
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
