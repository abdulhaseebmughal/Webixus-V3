import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { TERMS } from "@/data/legal";

export const metadata: Metadata = {
  title: "Terms of Service | Webixus",
  description: "The terms for using the Webixus website and working with Webixus. For clients in the United States and the United Kingdom and Sweden.",
};

export default function TermsOfServicePage() {
  return <LegalPage doc={TERMS} other={{ label: "Read our Privacy Policy", href: "/privacy-policy" }} />;
}
