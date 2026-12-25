"use client";

import { useEffect } from "react";

/**
 * Sets <html lang> while a page in another language is open. The root layout
 * renders lang="en" for every page, and each translated page carries its own
 * `lang` on its outer element, so this only keeps the two in step.
 */
export function PageLanguage({ code }: { code: string }) {
  useEffect(() => {
    const html = document.documentElement;
    const before = html.lang;
    html.lang = code;
    return () => {
      html.lang = before;
    };
  }, [code]);
  return null;
}
