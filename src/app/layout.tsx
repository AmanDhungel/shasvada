import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { PointerEffects } from "@/components/pointer-effects";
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

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Shasvada Infotech: AI, websites and marketing",
    template: "%s | Shasvada Infotech",
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Shasvada Infotech: AI, websites and marketing",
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
  themeColor: "#041846",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${montserrat.variable} ${tiro.variable}`}>
      <body>
        {children}
        <PointerEffects />
      </body>
    </html>
  );
}
