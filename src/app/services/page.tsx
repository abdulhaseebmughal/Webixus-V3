import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import InnerHero from "@/components/InnerHero";
import ServicesIntro from "@/components/ServicesIntro";
import ServicesSolutions from "@/components/ServicesSolutions";
import PortfolioGrid from "@/components/PortfolioGrid";
import WhyChoose from "@/components/WhyChoose";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Services | Webixus",
  description:
    "From brand identity to AI automation, we help businesses design, build, and grow with powerful digital solutions that create real results.",
};

export default function ServicesPage() {
  return (
    <main className="site-canvas mx-auto w-full max-w-[1920px] overflow-x-clip bg-cream">
      <Navbar active="Services" />
      <InnerHero
        title="Digital Solutions for Real Business Growth."
        text="From brand identity to AI automation, we help businesses design, build, and grow with powerful digital solutions that create real results."
      />
      <ServicesIntro />
      <ServicesSolutions />
      <PortfolioGrid variant="about" overlap={87} />
      <div className="relative z-10 lg:-mt-[30px]">
        <WhyChoose />
      </div>
      <Faq />
      <Footer email="abdulhaseebmughal2006@gmail.com" logo="full" />
    </main>
  );
}
