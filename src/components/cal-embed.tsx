"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";

type Layout = "month_view" | "week_view" | "column_view";

/**
 * Inline Cal.com booking calendar in Shasvada colours.
 * Bookings land in your Cal.com account and are sent to /api/webhooks/calcom,
 * which stores them in the database.
 */
export function CalEmbed({
  calLink,
  calOrigin,
  namespace = "consultation",
  layout = "month_view",
  minHeight = 560,
}: {
  calLink: string;
  calOrigin: string;
  namespace?: string;
  layout?: Layout;
  minHeight?: number;
}) {
  const embedJsUrl = `${calOrigin}/embed/embed.js`;

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const cal = await getCalApi({ namespace, embedJsUrl });
      if (cancelled) return;
      cal("ui", {
        theme: "light",
        layout,
        hideEventTypeDetails: false,
        cssVarsPerTheme: {
          light: { "cal-brand": "#041846" },
          dark: { "cal-brand": "#f5efe6" },
        },
      });
    })();
    return () => {
      cancelled = true;
    };
  }, [namespace, layout, embedJsUrl]);

  return (
    <Cal
      namespace={namespace}
      calLink={calLink}
      calOrigin={calOrigin}
      embedJsUrl={embedJsUrl}
      style={{ width: "100%", minHeight: `${minHeight}px`, overflow: "auto" }}
      config={{ layout, theme: "light" }}
    />
  );
}
