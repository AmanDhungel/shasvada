import { EnglishLanding, landingMetadata } from "@/components/landing/landing-page";
import { international as page } from "@/lib/content/landing/international";
import "../eternal.css";
import "../landing.css";

export const metadata = landingMetadata(page);

export default function InternationalPage() {
  return <EnglishLanding page={page} />;
}
