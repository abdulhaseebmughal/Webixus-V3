import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import PricingHero from "@/components/PricingHero";
import Problem from "@/components/Problem";
import Packages from "@/components/Packages";
import WhyChoose from "@/components/WhyChoose";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Pricing | Webixus",
  description:
    "Choose a system designed around your goals: packages for building your online presence, credibility and market position.",
};

export default function PricingPage() {
  return (
    <main className="mx-auto w-full max-w-[1920px] overflow-x-hidden bg-cream">
      <Navbar active="Pricing" />
      <PricingHero />
      <Problem />
      <Packages />
      <WhyChoose />
      <Faq />
      <Footer email="abdulhaseebmughal2006@gmail.com" logo="full" />
    </main>
  );
}
