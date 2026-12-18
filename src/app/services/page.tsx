import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import InnerHero from "@/components/InnerHero";
// The five services sit in the original stack (one in front, the others behind). The flat grid is kept but not shown.
import OffersStack from "@/components/OffersStack";
// import ServiceCards from "@/components/ServiceCards";
import WhyChooseCrowd from "@/components/WhyChooseCrowd";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services | Webixus",
  description:
    "Five ways Webixus helps experts get found and booked. Found Trusted Booked and Found Everywhere and Booked in Your Voice and The Growth Blueprint and AI Website Tour.",
};

export default function ServicesPage() {
  return (
    <main className="site-canvas mx-auto w-full max-w-[1920px] overflow-x-clip bg-cream">
      <Navbar active="Services" />
      <InnerHero bot="services"
        title="Five Ways We Help You Get Found and Booked."
        text="Get found by AI and Google. Get booked in your voice. Get a clear plan with our founder. Or give every visitor a tour of your site."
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
              Pick the One That Fits You
            </h2>
            <p data-reveal data-reveal-delay="200" className="mt-4 text-[18px] leading-[28px] md:text-[20px] md:leading-[30px] lg:text-[24px] lg:leading-[34px]">
              Every service has its own page. Open a card to see what you get and how it works and
              how to start.
            </p>
          </div>
        </div>

        <div id="offer-cards" className="mt-14 scroll-mt-[100px] lg:mt-[110px]">
          <OffersStack />
          {/* <ServiceCards /> */}
        </div>
      </section>

      <WhyChooseCrowd />
      {/* No FAQ on the services pages (the full list is on Resources). A cream gap so the two black blocks do not touch */}
      <div aria-hidden className="h-12 lg:h-[100px]" />
      <Footer email="haseeb@webixus.com" logo="full" />
    </main>
  );
}
