import ScrollWords from "@/components/ScrollWords";
import Link from "next/link";
import AboutMascot from "@/components/AboutMascot";

export default function About() {
  return (
    <section data-mascot="about" className="relative z-10 -mt-[121px] w-full rounded-t-[50px] bg-[#fefefe] px-6 pb-16 pt-[60px] lg:h-[961px] lg:p-0">
      <Link href="/about" data-reveal className="flex h-16 w-[217px] items-center justify-center rounded-[40px] border border-[#161a18] bg-white text-[20px] leading-5 text-[#0a0a0a] shadow-[inset_0px_0px_2px_1px_rgba(255,255,255,0.68)] lg:absolute lg:left-[197px] lg:top-[151px] btn-hover">
        About Our Studio
      </Link>

      <div
        data-scroll-progress
        className="mt-10 text-[clamp(26px,2.3vw,44px)] lg:text-[44px] leading-[1.364] tracking-[-0.045em] lg:absolute lg:left-[698px] lg:top-[151px] lg:mt-0 lg:w-[1019px]"
        style={{ ["--sw-from" as string]: "#cbcbcb", ["--sw-to" as string]: "#000000" }}
      >
        {/* No fade-in on this first paragraph: it sits at the fold on most screens, so it shows with the first paint */}
        <p className="text-black">
          A successful digital business requires more than a website or a single marketing
          campaign. Branding, technology, marketing, customer acquisition and daily operations need
          to work together.
        </p>
        <p data-reveal data-reveal-delay="150" className="mt-[1.364em]">
          <ScrollWords text="Webixus combines these capabilities into connected digital solutions tailored to each business's current needs and future goals. Whether a company is launching a new product, improving its website, developing software or automating operations, the approach starts with its business objectives." />
        </p>
      </div>

      <AboutMascot />
    </section>
  );
}
