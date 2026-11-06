import Image from "next/image";

const CARDS = [
  {
    stat: "80+",
    label: "Projects Delivered",
    text: "We have delivered digital projects for businesses across different needs, from websites and e-commerce to branding, software, and growth-focused solutions.",
    bg: "bg-cream",
    lgLeft: "lg:left-[200px]",
    labelY: 174,
    textTop: 204,
  },
  {
    stat: "9+",
    label: "Countries Served",
    text: "Our work supports clients across international markets, bringing a broader understanding of businesses, audiences, and digital requirements",
    bg: "bg-white",
    lgLeft: "lg:left-[716px]",
    labelY: 174,
    textTop: 204,
  },
  {
    stat: "6+",
    label: "Core Digital Capabilities",
    text: "From marketing and visual design to software, video, client acquisition, and intelligent automation, Webixus brings multiple capabilities together under one roof.",
    bg: "bg-[#f0f1fe]",
    lgLeft: "lg:left-[1232px]",
    labelY: 149,
    textTop: 166.5,
  },
] as const;

export default function WhyChoose() {
  return (
    <section className="relative w-full overflow-hidden rounded-[50px] bg-black px-6 py-16 text-white lg:h-[1231px] lg:p-0">
      <Image
        src="/assets/why/bg.png"
        alt=""
        fill
        sizes="1920px"
        className="rounded-[50px] object-cover"
      />

      <div className="relative lg:static">
        <span className="flex h-16 w-[247px] items-center justify-center rounded-[40px] bg-lime text-[20px] capitalize leading-5 text-[#0a0a0a] lg:absolute lg:left-[203px] lg:top-[150px]">
          Why Choose Webixus
        </span>

        <p className="mt-8 text-[clamp(26px,2.3vw,44px)] leading-[1.364] lg:absolute lg:left-[200px] lg:top-[244px] lg:mt-0 lg:w-[1519px]">
          <span className="font-semibold">
            Your brand, website, marketing, technology, acquisition, and automation shouldn&apos;t
            work as separate pieces. Webixus brings these capabilities together into connected
          </span>{" "}
          <span className="text-[#6b6b6b]">
            digital solutions built around your business goals—helping you establish a stronger
            digital presence, reach the right audience, build better experiences, and create
            systems that can grow with you.
          </span>
        </p>

        <a
          href="/about"
          className="mt-8 block text-right text-[24px] capitalize leading-[12px] text-lime underline opacity-90 lg:absolute lg:right-[200px] lg:top-[598px] lg:mt-0 lg:whitespace-nowrap"
        >
          Explore how we work
        </a>

        <div className="mt-8 flex flex-col gap-6 lg:mt-0 lg:block">
          {CARDS.map((c) => (
            <article
              key={c.label}
              className={`relative h-[300px] w-full max-w-[486px] overflow-hidden rounded-[20px] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.1)] lg:absolute lg:top-[696px] lg:w-[486px] ${c.lgLeft} ${c.bg}`}
            >
              <p className="absolute right-[29px] top-[30px] font-display text-[70px] leading-[70px] text-black [font-variant-numeric:lining-nums]">
                {c.stat}
              </p>
              <h3
                className="absolute left-[30.7px] -translate-y-1/2 whitespace-nowrap text-[20px] font-semibold uppercase leading-5 text-[#8bc43d] opacity-90"
                style={{ top: c.labelY }}
              >
                {c.label}
              </h3>
              <p
                className="absolute left-[30.75px] right-[30px] text-[16px] leading-[25px] text-[#191a16]"
                style={{ top: c.textTop }}
              >
                {c.text}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-10 text-[clamp(16px,1.25vw,24px)] leading-[25px] lg:absolute lg:left-[209px] lg:top-[1056px] lg:mt-0">
          One partner for strategy, design, technology, marketing, acquisition, and automation —
          built around{" "}
          <span className="text-lime underline">the way your business needs to grow.</span>
        </p>
      </div>
    </section>
  );
}
