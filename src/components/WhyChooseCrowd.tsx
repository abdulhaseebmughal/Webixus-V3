import CountUp from "@/components/CountUp";
import ScrollWords from "@/components/ScrollWords";
import Link from "next/link";
import CrowdCanvas from "@/components/ui/crowd-canvas";
import { ShaderMetal } from "@/components/ui/shader-metal";
import ChapterPill from "@/components/about/ChapterPill";

const CARDS = [
  {
    stat: "80+",
    label: "Projects Delivered",
    text: "From AI assistants to websites to brand videos. Real projects for experts and small businesses and every one delivered on time.",
    bg: "bg-cream",
    lgLeft: "lg:left-[200px]",
    labelY: 174,
    textTop: 204,
  },
  {
    stat: "10+",
    label: "Countries Served",
    text: "Clients across Europe and Africa and North America. We work around your time zone and reply within one business day.",
    bg: "bg-white",
    lgLeft: "lg:left-[716px]",
    labelY: 174,
    textTop: 204,
  },
  {
    stat: "2024",
    label: "Building Since",
    text: "Founded in 2024 with AI at the core. Built for people who work for themselves.",
    bg: "bg-[#f0f1fe]",
    lgLeft: "lg:left-[1232px]",
    labelY: 149,
    textTop: 166.5,
  },
] as const;

/**
 * Home "Why Choose Webixus": the same words and cards as WhyChoose.tsx, with a crowd of people
 * walking along the bottom and one person standing in the middle in brand green (that is Webixus).
 * The original is kept in WhyChoose.tsx and in /backup.
 * extra: height added at the bottom, with the crowd lifted by the same amount, for pages where the next
 * section overlaps this one, so the whole crowd stays visible above it.
 */
/**
 * joined: sits right under another dark section (Home), so only its bottom corners are rounded.
 * about: chapter 02 of the About page (Why we exist): its chapter pill and anchor, and the link goes on to chapter 03.
 */
export default function WhyChooseCrowd({ extra = 0, joined = false, about = false }: { extra?: number; joined?: boolean; about?: boolean }) {
  return (
    <section data-tour="why"
      id={about ? "why" : undefined}
      className={`relative w-full scroll-mt-24 overflow-hidden ${joined ? "rounded-b-[50px]" : "rounded-[50px]"} bg-black px-6 py-16 text-white lg:h-[calc(1230px+var(--extra))] lg:p-0`}
      style={{ ["--extra" as string]: `${extra}px` }}
    >
      {/* Background: liquid metal ribbons twisting through studio light. They start at the top of the
          section and fade out before the bottom; a darker, lime-tinted metal keeps the paragraph readable. */}
      <div className="absolute inset-x-0 top-0 h-[64%] opacity-[0.28]">
        <ShaderMetal
          theme="dark"
          color="#A9BE78"
          ribbons={3}
          speed={0.14}
          iridescence={0.1}
          maxPixels={1_100_000}
          disabledBelow={768}
          className="[mask-image:linear-gradient(to_bottom,#000_0%,#000_55%,transparent_100%)]"
        />
      </div>

      <div className="relative lg:static">
        {about ? (
          <div className="lg:absolute lg:left-[203px] lg:top-[150px]">
            <ChapterPill id="why" />
          </div>
        ) : (
          <Link href="/about" data-reveal className="flex h-16 w-[247px] items-center justify-center rounded-[40px] bg-lime text-[20px] capitalize leading-5 text-[#0a0a0a] lg:absolute lg:left-[203px] lg:top-[150px] btn-hover">
            Why Choose Webixus
          </Link>
        )}

        <p
          data-reveal
          data-reveal-delay="100"
          data-scroll-progress
          style={{ ["--sw-from" as string]: "#6b6b6b", ["--sw-to" as string]: "#ffffff" }}
          className="mt-8 text-[clamp(26px,2.3vw,44px)] lg:text-[44px] leading-[1.364] [text-shadow:0_2px_22px_rgba(0,0,0,0.85)] lg:absolute lg:left-[200px] lg:top-[244px] lg:mt-0 lg:w-[1519px]">
          <span className="font-semibold">
            Big companies have whole teams. You have Webixus.
          </span>{" "}
          <span>
            <ScrollWords text="That is why Webixus exists. The world is moving to AI that finds the right clients and answers them and books them. We build that whole system for people who work for themselves. Our best work is with people who want to show what they can do and prove it." />
          </span>
        </p>

        <a
          href={about ? "#what" : "/about"}
          data-reveal="fade"
          data-reveal-delay="200"
          className="mt-8 block text-right text-[24px] capitalize leading-[12px] text-lime opacity-90 transition-opacity duration-200 hover:opacity-70 lg:absolute lg:right-[200px] lg:top-[598px] lg:mt-0 lg:whitespace-nowrap"
        >
          {about ? "See what we do" : "Explore how we work"}
        </a>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:mt-0 lg:block">
          {CARDS.map((c, i) => (
            <article
              key={c.label}
              data-reveal
              data-reveal-delay={i * 120}
              className={`relative w-full overflow-hidden rounded-[20px] p-[30px] lg:h-[300px] lg:p-0 shadow-[0px_4px_14px_0px_rgba(0,0,0,0.1)] lg:absolute lg:top-[696px] lg:w-[486px] ${c.lgLeft} ${c.bg}`}
            >
              <p className="text-right font-display text-[56px] leading-[60px] lg:absolute lg:right-[29px] lg:top-[30px] lg:text-[70px] lg:leading-[70px] text-black [font-variant-numeric:lining-nums]">
                <CountUp value={c.stat} />
              </p>
              <h3
                className="mt-6 text-[18px] font-semibold uppercase lg:absolute lg:left-[30.7px] lg:mt-0 lg:-translate-y-1/2 lg:whitespace-nowrap lg:text-[20px] leading-5 text-[#8bc43d] opacity-90"
                style={{ top: c.labelY }}
              >
                {c.label}
              </h3>
              <p
                className="mt-3 text-[16px] leading-[25px] text-[#191a16] lg:absolute lg:left-[30.75px] lg:right-[30px] lg:mt-0"
                style={{ top: c.textTop }}
              >
                {c.text}
              </p>
            </article>
          ))}
        </div>

      </div>

      {/* The crowd: people walk by, and Webixus stands in the middle */}
      <CrowdCanvas
        src="/assets/crowd/peeps.png"
        hero={{ col: 5, row: 1 }}
        count={32}
        className="-mx-6 -mb-16 mt-8 h-[185px] lg:absolute lg:inset-x-0 lg:bottom-[var(--extra)] lg:mx-0 lg:mb-0 lg:mt-0 lg:h-[210px]"
      />
    </section>
  );
}
