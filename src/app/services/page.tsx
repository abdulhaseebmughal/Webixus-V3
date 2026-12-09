import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import InnerHero from "@/components/InnerHero";
import OffersStack from "@/components/OffersStack";
import WhyChooseCrowd from "@/components/WhyChooseCrowd";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services | Webixus",
  description:
    "AI Content Web and Brand & Marketing Solutions: four ways Webixus helps businesses build stand out and grow.",
};

export default function ServicesPage() {
  return (
    <main className="site-canvas mx-auto w-full max-w-[1920px] overflow-x-clip bg-cream">
      <Navbar active="Services" />
      <InnerHero bot="services"
        title="Services Built Around Your Next Stage of Growth."
        text="Digital solutions that help businesses turn online traffic into qualified leads and customers."
        ctaHref="#offers"
        ctaLabel="Explore Services"
      />

      <section data-tour="offers"
        id="offers"
        className="relative z-10 -mt-[50px] scroll-mt-[90px] rounded-t-[50px] bg-cream px-6 pb-20 pt-16 md:px-10 lg:px-[200px] lg:pb-[150px] lg:pt-[150px]"
      >
        {/* Laid out like the FAQ section: the pill, then the heading and the text under it */}
        <div>
          <Link href="#offer-cards" data-reveal className="flex h-16 w-[180px] items-center justify-center rounded-[40px] bg-lime text-[20px] leading-5 text-[#0a0a0a] btn-hover">
            Our Services
          </Link>
          <div className="mt-8 lg:mt-[30px] lg:max-w-[780px]">
            <h2 data-reveal data-reveal-delay="100" className="font-display text-[clamp(34px,2.9vw,56px)] capitalize leading-[1.107] tracking-[-0.036em] lg:text-[55.68px]">
              Five Ways We Help Businesses Grow
            </h2>
            <p data-reveal data-reveal-delay="200" className="mt-4 text-[18px] leading-[28px] md:text-[20px] md:leading-[30px] lg:text-[24px] lg:leading-[34px]">
              Every service is shaped around your goals. Pick a card to see what it includes then
              talk to us about the right fit for your business.
            </p>
          </div>
        </div>

        <div id="offer-cards" className="mt-14 scroll-mt-[100px] lg:mt-[110px]">
          <OffersStack />
        </div>
      </section>

      <WhyChooseCrowd />
      <Faq />
      <Footer email="haseeb@webixus.com" logo="full" />
    </main>
  );
}
