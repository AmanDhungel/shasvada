import { LocalizedLandingPage, landingMetadata } from "@/components/landing/landing-page";
import { zh as page } from "@/lib/content/landing/zh";
import "../eternal.css";
import "../landing.css";

export const metadata = landingMetadata(page);

export default function ChinesePage() {
  return <LocalizedLandingPage page={page} />;
}
