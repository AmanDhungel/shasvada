/** Client logos shown in the scrolling rows on the home page. */
export type Client = {
  name: string;
  logo: string;
  width: number;
  height: number;
  /** display height in the logo tile */
  h: string;
  /** icon-only logos also show the company name */
  showName: boolean;
};

const c = (name: string, file: string, width: number, height: number, h: number, showName = false): Client => ({
  name,
  logo: `/logos/${file}`,
  width,
  height,
  h: `${h}px`,
  showName,
});

export const clients: Client[] = [
  c("Skippy Education", "skippy-education.webp", 117, 64, 44),
  c("365 Migration Hub", "365-migration-hub.webp", 84, 64, 46),
  c("What's Happening Australia", "whats-happening-australia.webp", 118, 60, 40),
  c("DIDVERI", "didveri.webp", 82, 72, 48),
  c("Flyoura", "flyoura.webp", 240, 39, 26),
  c("Pirka Canberra", "pirka-canberra.webp", 48, 64, 46, true),
  c("SS Store and Suppliers", "ss-store-and-suppliers.svg", 40, 40, 40, true),
  c("Deswits", "deswits.webp", 59, 64, 42, true),
  c("RamWorks", "ramworks.svg", 156, 28, 28),
  c("Maa Kali Hardware", "maa-kali-hardware.png", 64, 64, 38, true),
  c("Bamboo Home Support", "bamboo-home-support.webp", 187, 64, 44),
  c("Bamboo Nursing", "bamboo-nursing.webp", 176, 60, 44),
  c("NavigateWell", "navigatewell.webp", 235, 60, 40),
];

export const rowA = clients.slice(0, 6);
export const rowB = clients.slice(6);
