import Image from "next/image";

export default function About() {
  return (
    <section className="relative z-10 -mt-[121px] w-full rounded-t-[50px] bg-[#fefefe] px-6 pb-16 pt-[60px] lg:h-[961px] lg:p-0">
      <span className="flex h-16 w-[217px] items-center justify-center rounded-[40px] border border-[#161a18] bg-white text-[20px] leading-5 text-[#0a0a0a] shadow-[inset_0px_0px_2px_1px_rgba(255,255,255,0.68)] lg:absolute lg:left-[197px] lg:top-[151px]">
        About Our Studio
      </span>

      <div className="mt-10 text-[clamp(26px,2.3vw,44px)] leading-[1.364] tracking-[-0.045em] lg:absolute lg:left-[698px] lg:top-[151px] lg:mt-0 lg:w-[1019px]">
        <p className="text-black">
          A successful digital business requires more than a website or a single marketing
          campaign. Branding, technology, marketing, customer acquisition and daily operations need
          to work together.
        </p>
        <p className="mt-[1.364em] text-[#cbcbcb]">
          Webixus combines these capabilities into connected digital solutions tailored to each
          business&apos;s current needs and future goals.Whether a company is launching a new
          product, improving its website, developing software or automating operations, the
          approach starts with its business objectives.
        </p>
      </div>

      <Image
        src="/assets/about/shape.svg"
        alt=""
        width={217}
        height={378}
        unoptimized
        className="pointer-events-none absolute left-[211px] top-[433px] hidden max-w-none lg:block"
      />
    </section>
  );
}
