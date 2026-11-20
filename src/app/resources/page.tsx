import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import InnerHero from "@/components/InnerHero";
import ResourcesHub from "@/components/ResourcesHub";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Resources | Webixus",
  description:
    "Guides, pricing, case studies and answers to help you plan your next digital project with Webixus.",
};

export default function ResourcesPage() {
  return (
    <main className="site-canvas mx-auto w-full max-w-[1920px] overflow-x-clip bg-cream">
      <Navbar active="Resources" />
      <InnerHero
        title="Guides and Answers for Your Next Project."
        text="Explore practical insights, transparent pricing, real case studies and answers to common questions to help you plan, build and grow with confidence."
      />
      <ResourcesHub />
      <Faq />
      <Footer email="abdulhaseebmughal2006@gmail.com" logo="full" />
    </main>
  );
}
