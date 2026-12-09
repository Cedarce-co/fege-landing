import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { privacy } from "@/content/legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: privacy.subhead,
};

export default function PrivacyPage() {
  return <LegalPage doc={privacy} crumb="Privacy Policy" />;
}
