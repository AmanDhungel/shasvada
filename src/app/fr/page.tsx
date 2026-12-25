import { LocalizedLandingPage, landingMetadata } from "@/components/landing/landing-page";
import { fr as page } from "@/lib/content/landing/fr";
import "../eternal.css";
import "../landing.css";

export const metadata = landingMetadata(page);

export default function FrenchPage() {
  return <LocalizedLandingPage page={page} />;
}
