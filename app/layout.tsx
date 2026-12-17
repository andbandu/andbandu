import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { AmbientCanvasMount } from "@/components/AmbientCanvasMount";
import { PageScrollNavigator } from "@/components/PageScrollNavigator";
import { SITE_PROFILE } from "@/data/profile";
import "./globals.css";

const playfair = localFont({
  src: [
    {
      path: "./fonts/playfair-display-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/playfair-display-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/playfair-display-latin-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-playfair",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

const inter = localFont({
  src: [
    {
      path: "./fonts/inter-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/inter-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/inter-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/inter-latin-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-inter",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_PROFILE.url),
  title: {
    default: `${SITE_PROFILE.name} — ${SITE_PROFILE.roleTagline}`,
    template: `%s — ${SITE_PROFILE.name}`,
  },
  description: SITE_PROFILE.bioShort,
  applicationName: SITE_PROFILE.domain,
  authors: [{ name: SITE_PROFILE.name, url: SITE_PROFILE.url }],
  creator: SITE_PROFILE.name,
  publisher: SITE_PROFILE.name,
  keywords: [
    "Lakshitha Sahabandu",
    "andbandu",
    "andbandu.com",
    "Full Stack Software Engineer",
    "Software Engineer Sri Lanka",
    "Data Engineering",
    "Data Analytics",
    "DevOps",
    "Equity Research",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_PROFILE.url,
    siteName: SITE_PROFILE.domain,
    title: `${SITE_PROFILE.name} — ${SITE_PROFILE.roleTagline}`,
    description: SITE_PROFILE.bioShort,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_PROFILE.name} — ${SITE_PROFILE.roleTagline}`,
    description: SITE_PROFILE.bioShort,
    creator: "@andbandu",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-black text-white selection:bg-[#F04E4E] selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#F04E4E] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to content
        </a>
        <AmbientCanvasMount />
        <PageScrollNavigator />
        {children}
      </body>
    </html>
  );
}
