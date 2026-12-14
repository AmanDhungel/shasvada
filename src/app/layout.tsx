import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { bootScript } from "@/components/eternal/boot";
import { site } from "@/lib/site";
import "./globals.css";

const inter = localFont({
  variable: "--font-inter",
  display: "swap",
  src: [
    { path: "./fonts/inter-latin-wght-normal.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/inter-latin-ext-wght-normal.woff2", weight: "100 900", style: "normal" },
  ],
  fallback: ["system-ui", "Segoe UI", "Arial", "sans-serif"],
});

const montserrat = localFont({
  variable: "--font-montserrat",
  display: "swap",
  src: [
    { path: "./fonts/montserrat-latin-wght-normal.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/montserrat-latin-ext-wght-normal.woff2", weight: "100 900", style: "normal" },
  ],
  fallback: ["Arial", "sans-serif"],
});

const tiro = localFont({
  variable: "--font-tiro",
  display: "swap",
  preload: false,
  src: [{ path: "./fonts/tiro-devanagari-sanskrit-devanagari-400-normal.woff2", weight: "400", style: "normal" }],
  fallback: ["Noto Serif Devanagari", "serif"],
});

// The Eternal Form design: Unbounded (display), Syne (headings), Sora (body), IBM Plex Mono (labels).
const unbounded = localFont({
  variable: "--font-unbounded",
  display: "swap",
  src: [{ path: "./fonts/unbounded-latin-wght-normal.woff2", weight: "200 900", style: "normal" }],
  fallback: ["Arial Black", "sans-serif"],
});

const syne = localFont({
  variable: "--font-syne",
  display: "swap",
  src: [{ path: "./fonts/syne-latin-wght-normal.woff2", weight: "400 800", style: "normal" }],
  fallback: ["Arial", "sans-serif"],
});

const sora = localFont({
  variable: "--font-sora",
  display: "swap",
  src: [{ path: "./fonts/sora-latin-wght-normal.woff2", weight: "100 800", style: "normal" }],
  fallback: ["system-ui", "Segoe UI", "Arial", "sans-serif"],
});

const plexMono = localFont({
  variable: "--font-plex",
  display: "swap",
  src: [
    { path: "./fonts/ibm-plex-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ibm-plex-mono-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  fallback: ["ui-monospace", "Consolas", "monospace"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Shasvada Infotech: AI, software, design and marketing",
    template: "%s | Shasvada Infotech",
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Shasvada Infotech: AI, software, design and marketing",
    description: site.description,
    url: "/",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
  verification: {
    google: "aZUedGWqGm0S_dkRbGe_j72e1hhwHzw3WsEvqRWz5J4",
  },
};

export const viewport: Viewport = {
  themeColor: "#080D18",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: bootScript adds animation classes to <html> before React hydrates.
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${montserrat.variable} ${tiro.variable} ${unbounded.variable} ${syne.variable} ${sora.variable} ${plexMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
