/** When the site's content was last reviewed. Shown on pages and used for the sitemap's lastmod. */
export const SITE_UPDATED = "2026-12-18";

/** When the list of services last changed: the pages added or reworded with it, and /services. */
export const SERVICES_UPDATED = "2026-12-26";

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
