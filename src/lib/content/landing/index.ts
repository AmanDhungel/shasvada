import { es } from "./es";
import { fr } from "./fr";
import { international } from "./international";
import { ja } from "./ja";
import type { LandingPage } from "./types";
import { zh } from "./zh";

/** Pages for the sitemap. The Australian page has its own content file. */
export const landingPages: LandingPage[] = [international, zh, es, ja, fr];
