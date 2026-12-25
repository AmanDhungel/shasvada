import { LocalizedLandingPage, landingMetadata } from "@/components/landing/landing-page";
import { ja as page } from "@/lib/content/landing/ja";
import "../eternal.css";
import "../landing.css";

export const metadata = landingMetadata(page);

export default function JapanesePage() {
  return <LocalizedLandingPage page={page} />;
}
