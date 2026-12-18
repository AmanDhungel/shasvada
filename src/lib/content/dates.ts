/** When the site's content was last reviewed. Shown on pages and used for the sitemap's lastmod. */
export const SITE_UPDATED = "2026-12-18";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** "2026-12-18" -> "18 December 2026". Parsed by hand so it never shifts with the time zone. */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}
