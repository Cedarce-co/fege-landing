import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { terms } from "@/content/legal";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: terms.subhead,
};

export default function TermsPage() {
  return <LegalPage doc={terms} crumb="Terms of Use" />;
}
