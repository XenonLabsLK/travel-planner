import type { ReactNode } from "react";

export type TourIconName =
  | "calendar"
  | "users"
  | "pin"
  | "pickup"
  | "drive"
  | "landmark"
  | "temple"
  | "hike"
  | "safari"
  | "lunch"
  | "train"
  | "beach"
  | "fort"
  | "tea"
  | "hotel"
  | "return";

const iconShapes: Record<TourIconName, ReactNode> = {
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="16" rx="2" />
      <path d="M7.5 3v4M16.5 3v4M3.5 10h17" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="10" cy="7" r="4" />
      <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  pickup: (
    <>
      <path d="M3 16V6h13v10M16 10h3l2 3v3h-5M3 16h2m12 0h2" />
      <circle cx="7.5" cy="16.5" r="2" />
      <circle cx="17.5" cy="16.5" r="2" />
    </>
  ),
  drive: (
    <>
      <path d="m5 11 1.5-5h11l1.5 5M4 11h16v7H4zM7 18v2m10-2v2M7 14h.01M17 14h.01" />
    </>
  ),
  landmark: (
    <>
      <path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-7h6v7" />
    </>
  ),
  temple: (
    <>
      <path d="m3 9 9-6 9 6M5 10h14M6 10v9m4-9v9m4-9v9m4-9v9M4 21h16" />
    </>
  ),
  hike: (
    <>
      <path d="m3 20 6-10 4 6 3-4 5 8M9 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" />
    </>
  ),
  safari: (
    <>
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" />
      <circle cx="12" cy="12" r="2.5" />
    </>
  ),
  lunch: (
    <>
      <path d="M4 3v7a3 3 0 0 0 6 0V3M7 3v18M17 3v18m0-18c-2 2-3 5-3 8h6c0-3-1-6-3-8Z" />
    </>
  ),
  train: (
    <>
      <rect x="5" y="3" width="14" height="15" rx="3" />
      <path d="M8 21h8m-7-3-2 3m8-3 2 3M8 8h8M9 13h.01M15 13h.01" />
    </>
  ),
  beach: (
    <>
      <path d="M3 20c2-2 4-2 6 0s4 2 6 0 4-2 6 0M12 16V4m0 0-4 4m4-4 4 4M5 14c2-2 4-3 7-3s5 1 7 3" />
    </>
  ),
  fort: (
    <>
      <path d="M4 21V9h4V5h4v4h4V5h4v16M2 21h20M8 13h.01M16 13h.01M11 21v-5h2v5" />
    </>
  ),
  tea: (
    <>
      <path d="M20 8h-2V5H4v10a5 5 0 0 0 5 5h4a5 5 0 0 0 5-5v-2h2a2 2 0 0 0 0-4ZM4 22h14" />
    </>
  ),
  hotel: (
    <>
      <path d="M3 21V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v16M3 12h18M7 8h.01M11 8h.01M15 8h.01M7 16h.01M11 16h.01M15 16h.01" />
    </>
  ),
  return: (
    <>
      <path d="M3 11h12a5 5 0 0 1 0 10H8m0 0 4-4m-4 4 4 4M5 7h14M8 3h8" />
    </>
  ),
};

export function TourIcon({
  name,
  className = "size-4",
}: {
  name: TourIconName;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {iconShapes[name]}
    </svg>
  );
}

export function tourIconName(value?: string | null): TourIconName {
  const name = value?.toLowerCase().trim() ?? "";
  const knownNames: TourIconName[] = [
    "calendar",
    "users",
    "pin",
    "pickup",
    "drive",
    "landmark",
    "temple",
    "hike",
    "safari",
    "lunch",
    "train",
    "beach",
    "fort",
    "tea",
    "hotel",
    "return",
  ];
  return knownNames.includes(name as TourIconName)
    ? (name as TourIconName)
    : "pin";
}
