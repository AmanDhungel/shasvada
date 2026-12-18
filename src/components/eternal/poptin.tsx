import Script from "next/script";

/**
 * Poptin pixel (pop-ups and forms). Public pages only, not /admin.
 * Loaded after the page is interactive so it never delays the first paint.
 */
export function PoptinPixel() {
  return <Script id="pixel-script-poptin" src="https://cdn.popt.in/pixel.js?id=6a03ab522261a" strategy="afterInteractive" />;
}
