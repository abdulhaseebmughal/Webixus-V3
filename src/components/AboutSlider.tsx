import EditorialSlider from "@/components/EditorialSlider";
import { MISSION, VISION, WHO } from "@/data/about";

/** About Webixus: who we are, our vision and our mission as one editorial slider. */
export default function AboutSlider() {
  return (
    <section
      id="story"
      className="relative z-10 -mt-[66px] w-full scroll-mt-24 rounded-t-[50px] bg-cream px-6 pb-20 pt-[72px] lg:px-[197px] lg:pb-[120px] lg:pt-[120px]"
    >
      <p data-reveal className="inline-flex h-12 items-center rounded-[40px] bg-lime px-7 text-[18px] text-[#0a0a0a]">
        About Webixus
      </p>
      <h2 data-reveal data-reveal-delay="100" className="mt-8 max-w-[1100px] font-display text-[clamp(36px,3.4vw,64px)] leading-[1.1] tracking-[-0.03em] text-[#0a0a0a]">
        Who We Are and Our Vision and Mission
      </h2>
      <div data-reveal data-reveal-delay="200" className="mt-12 lg:mt-16">
        <EditorialSlider slides={[WHO, VISION, MISSION]} label="About Webixus" />
      </div>
    </section>
  );
}
