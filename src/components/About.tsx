import ScrollWords from "@/components/ScrollWords";
import Link from "next/link";

export default function About() {
  return (
    <section className="relative z-10 -mt-[121px] w-full rounded-t-[50px] bg-[#fefefe] px-6 pb-16 pt-[60px] lg:h-[961px] lg:p-0">
      <Link href="/about" data-reveal className="flex h-16 w-[217px] items-center justify-center rounded-[40px] border border-[#161a18] bg-white text-[20px] leading-5 text-[#0a0a0a] shadow-[inset_0px_0px_2px_1px_rgba(255,255,255,0.68)] lg:absolute lg:left-[197px] lg:top-[151px] btn-hover">
        About Our Studio
      </Link>

      <div
        data-scroll-progress
        className="mt-10 text-[clamp(26px,2.3vw,44px)] lg:text-[44px] leading-[1.364] tracking-[-0.045em] lg:absolute lg:left-[698px] lg:top-[151px] lg:mt-0 lg:w-[1019px]"
        style={{ ["--sw-from" as string]: "#cbcbcb", ["--sw-to" as string]: "#000000" }}
      >
        <p data-reveal className="text-black">
          A successful digital business requires more than a website or a single marketing
          campaign. Branding, technology, marketing, customer acquisition and daily operations need
          to work together.
        </p>
        <p data-reveal data-reveal-delay="150" className="mt-[1.364em]">
          <ScrollWords text="Webixus combines these capabilities into connected digital solutions tailored to each business's current needs and future goals. Whether a company is launching a new product, improving its website, developing software or automating operations, the approach starts with its business objectives." />
        </p>
      </div>

      {/* Brand mark: faint at first, fills with the brand green while scrolling */}
      <div className="float-slow pointer-events-none absolute left-[211px] top-[433px] hidden lg:block">
        <svg
          data-scroll-progress
          width="217.28"
          height="377.904"
          viewBox="0 0 217.28 377.904"
          fill="#8BC43D"
          aria-hidden
          className="scroll-brand block"
        >
          <path d="M83.0434 302.626L65.459 377.904H130.12L217.28 0.117188H169.559L99.9748 302.626H83.0434Z" />
          <path d="M45.5521 0H107.282L61.7298 194.832H0L45.5521 0Z" />
          <path d="M48.0839 210.911L30.5078 286.189H95.1684L162.274 0.126221H114.553L65.0236 210.911H48.0839Z" />
        </svg>
      </div>
    </section>
  );
}
