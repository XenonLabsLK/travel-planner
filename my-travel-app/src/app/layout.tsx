import type { Metadata } from "next";
import {
  Fraunces,
  DM_Sans,
  Caveat,
  Cinzel_Decorative,
  Instrument_Serif,
} from "next/font/google";
import "./globals.css";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { SITE_NAME, SITE_URL } from "@/lib/tour-utils";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

const cinzelDecorative = Cinzel_Decorative({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-cinzel-decorative",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Travel with Praneeth | Private Sri Lanka Tours",
  description:
    "Private Sri Lanka tours from Sigiriya with your own driver and locally arranged licensed guides. Day trips and multi-day itineraries across the Cultural Triangle, Kandy, Ella, Yala, and the south coast.",
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: "Travel with Praneeth | Private Sri Lanka Tours",
    description:
      "Private Sri Lanka tours from Sigiriya with your own driver and locally arranged licensed guides.",
    url: SITE_URL,
    images: [{ url: "/images/Homepage/Hero/sigiriya.webp", alt: "Sigiriya Rock in Sri Lanka" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Travel with Praneeth | Private Sri Lanka Tours",
    description:
      "Private Sri Lanka tours from Sigiriya with your own driver and locally arranged licensed guides.",
    images: ["/images/Homepage/Hero/sigiriya.webp"],
  },
  icons: {
    icon: "/favicon.ico",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${dmSans.variable} ${caveat.variable} ${cinzelDecorative.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background font-sans text-text selection:bg-amber/20">
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}
