import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import InnerHero from "@/components/InnerHero";
import ResourcesHub from "@/components/ResourcesHub";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Resources | Webixus",
  description:
    "Honest answers and real client stories and a free personal growth plan to help you take your next step with Webixus.",
};

export default function ResourcesPage() {
  return (
    <main className="site-canvas mx-auto w-full max-w-[1920px] overflow-x-clip bg-cream">
      <Navbar active="Resources" />
      <InnerHero
        title="Honest Answers Before You Start."
        text="Real client stories and short honest answers and a free personal growth plan. Everything you need to take your next step with confidence."
      />
      {/* The FAQ first (the menu's FAQs link lands here), then the other resources */}
      <Faq first />
      <ResourcesHub overlap={false} />
      <Footer email="haseeb@webixus.com" logo="full" />
    </main>
  );
}
