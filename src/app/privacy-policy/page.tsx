import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { PRIVACY } from "@/data/legal";

export const metadata: Metadata = {
  title: "Privacy Policy | Webixus",
  description: "How Webixus collects and uses personal data and the rights you have under UK and EU and US law and the law of Pakistan.",
};

export default function PrivacyPolicyPage() {
  return <LegalPage doc={PRIVACY} other={{ label: "Read our Terms of Service", href: "/terms-of-service" }} />;
}
