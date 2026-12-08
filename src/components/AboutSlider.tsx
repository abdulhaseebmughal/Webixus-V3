import Link from "next/link";
import EditorialSlider from "@/components/EditorialSlider";
import { MISSION, VISION, WHO } from "@/data/about";

/** About Webixus: who we are, our vision and our mission as one editorial slider. */
export default function AboutSlider() {
  return (
    <section data-tour="story"
      id="story"
      className="relative z-10 -mt-[66px] w-full scroll-mt-24 rounded-t-[50px] bg-cream px-6 pb-20 pt-[72px] lg:px-[197px] lg:pb-[120px] lg:pt-[120px]"
    >
      <div className="flex justify-center">
        <Link href="/services" data-reveal className="inline-flex h-12 items-center rounded-[40px] bg-lime px-7 text-[18px] text-[#0a0a0a] btn-hover">
          About Webixus
        </Link>
      </div>
      <div data-reveal data-reveal-delay="100" className="mt-10 lg:mt-14">
        <EditorialSlider slides={[WHO, VISION, MISSION]} label="About Webixus" sweepTabs flowText />
      </div>
    </section>
  );
}
