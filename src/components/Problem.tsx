import Image from "next/image";
import { CmdIcon } from "./CoreValue";

type Card = {
  title: string;
  text: string;
  icon: "discover" | "strategize" | "growth" | "solution";
  left: string;
  textY: number;
  titleY: number;
};

const CARDS: Card[] = [
  {
    title: "Hard to Find",
    text: "Without a clear digital presence and search visibility, potential customers may never discover your business.",
    icon: "discover",
    left: "lg:left-[200px]",
    textY: 306.37,
    titleY: 139.74,
  },
  {
    title: "Hard to Trust",
    text: "An outdated website, limited information, or a lack of credibility can make customers hesitate before choosing you.",
    icon: "strategize",
    left: "lg:left-[587px]",
    textY: 306.37,
    titleY: 139.74,
  },
  {
    title: "Hard to Convert",
    text: "When visitors don't know what to do next or inquiries go unanswered, interested prospects can slip away.",
    icon: "growth",
    left: "lg:left-[974px]",
    textY: 306.85,
    titleY: 140.74,
  },
  {
    title: "The solution?",
    text: "Build a stronger digital foundation with the right system for your business.",
    icon: "solution",
    left: "lg:left-[1361px]",
    textY: 317,
    titleY: 268,
  },
];

export default function Problem() {
  return (
    <section className="relative z-10 -mt-[59px] w-full rounded-t-[50px] bg-[#fefefe] px-6 pb-16 pt-[60px] lg:h-[1111px] lg:p-0">
      <span data-reveal className="flex h-16 w-[217px] items-center justify-center rounded-[40px] border border-[#161a18] bg-white text-[20px] leading-5 text-[#0a0a0a] shadow-[inset_0px_0px_2px_1px_rgba(255,255,255,0.68)] lg:absolute lg:left-[197px] lg:top-[151px]">
        The Problem
      </span>

      <Image
        src="/assets/pricing/problem-shape.svg"
        alt=""
        width={124}
        height={216}
        unoptimized
        className="float-slow pointer-events-none absolute left-[211px] top-[301px] hidden max-w-none lg:block"
      />

      <h2 data-reveal data-reveal-delay="100" className="mt-8 font-display text-[clamp(34px,2.9vw,56px)] lg:text-[55.68px] capitalize leading-[1.107] tracking-[-0.036em] lg:absolute lg:left-[722px] lg:top-[182px] lg:mt-0 lg:w-[874px]">
        Great Businesses Shouldn&apos;t Be Hard to Find.
      </h2>
      <p data-reveal data-reveal-delay="200" className="mt-4 text-[22px] leading-[1.33] tracking-[-0.03em] opacity-50 lg:absolute lg:left-[722px] lg:top-[305px] lg:mt-0 lg:w-[940px] lg:text-[36px] lg:leading-[48px] lg:tracking-[-0.055em]">
        Potential customers are searching for services like yours every day. But if your business
        lacks a strong online presence, struggles to build trust, or makes it difficult for people
        to get in touch, those opportunities can easily go elsewhere.
      </p>

      <div className="mt-10 flex flex-col items-center gap-6 lg:mt-0 lg:block">
        {CARDS.map((c, i) => {
          const solution = c.icon === "solution";
          return (
            <article
              key={c.title}
              data-reveal
              data-reveal-delay={i * 120}
              className={`lift relative h-[374px] w-[357px] max-w-full overflow-hidden rounded-[20px] lg:absolute lg:top-[587px] ${c.left} ${
                c.icon === "growth"
                  ? "bg-[#f5f0ed]"
                  : solution
                    ? "border border-[#fbfef3]"
                    : "border border-[#fbfef3] bg-cream"
              }`}
            >
              {solution && (
                <>
                  <Image
                    src="/assets/pricing/solution-bg.png"
                    alt=""
                    fill
                    sizes="357px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent from-[47.6%] to-black" />
                </>
              )}
              {c.icon === "growth" && (
                <div className="absolute left-[30px] top-[39.65px] size-[43px]">
                  <Image src="/assets/core/growth-icon.svg" alt="" fill unoptimized className="max-w-none" />
                </div>
              )}
              {(c.icon === "discover" || c.icon === "strategize") && <CmdIcon variant={c.icon} />}
              <h3
                className={`absolute left-[29.5px] -translate-y-1/2 whitespace-nowrap font-serif text-[36px] font-medium tracking-[-0.012em] ${
                  solution ? "leading-[36px] text-white" : "leading-[50px]"
                }`}
                style={{ top: c.titleY }}
              >
                {c.title}
              </h3>
              <p
                className={`absolute left-[29.5px] right-[30px] -translate-y-1/2 text-[16px] leading-6 ${
                  solution ? "text-white" : ""
                }`}
                style={{ top: c.textY }}
              >
                {c.text}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
