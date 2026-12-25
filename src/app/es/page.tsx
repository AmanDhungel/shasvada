import { LocalizedLandingPage, landingMetadata } from "@/components/landing/landing-page";
import { es as page } from "@/lib/content/landing/es";
import "../eternal.css";
import "../landing.css";

export const metadata = landingMetadata(page);

export default function SpanishPage() {
  return <LocalizedLandingPage page={page} />;
}
