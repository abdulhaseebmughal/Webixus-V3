import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import CharHorizon from "@/components/ui/char-horizon";
import HeroFacts from "@/components/HeroFacts";
import SplitWords from "@/components/i18n/SplitWords";

/**
 * The second home hero (the first one, Hero.tsx, is kept). Centred: a short line on who it is for, the headline, one
 * line on who it is for and what we do, then two ways in: How It Works and, for people not sure yet, The Growth Blueprint. Behind it one clean green shade, dark at the bottom
 * and white at the top, with a quiet field of small characters (ui/char-horizon.tsx). At the bottom a slow row of the
 * AI and business tools the system works with, all in black at one height (public/hero-logos/row, made from the
 * originals in public/hero-logos). A logo that is only an icon carries its name beside it, so it is known at a glance.
 * The About section overlaps the last 121px of this hero, so the row sits above that.
 * Visible copy follows the site rule: no commas, dashes, quotation marks or exclamation marks.
 */

// Two lines, set on purpose: the promise reads as two short sentences
const HEADLINE = ["You Do the Work.", "AI Brings the Clients."];

// The tools, in the order of the journey: found by AI, reached on LinkedIn, called, booked, followed up, automated.
// w is the width of the black logo at the row height (its own shape), name is shown beside icon-only logos.
const LOGOS: { file: string; alt: string; w: number; name?: string }[] = [
  { file: "chatgpt", alt: "ChatGPT", w: 158, name: "ChatGPT" },
  { file: "claude", alt: "Claude", w: 161, name: "Claude" },
  { file: "linkedin", alt: "LinkedIn", w: 160, name: "LinkedIn" },
  { file: "elevenlabs", alt: "ElevenLabs", w: 316 },
  { file: "calendly", alt: "Calendly", w: 156, name: "Calendly" },
  { file: "gohighlevel", alt: "GoHighLevel", w: 162, name: "GoHighLevel" },
  { file: "n8n", alt: "n8n", w: 570 },
];
// Twice in each copy, so one copy is always wider than the screen and the loop never shows a gap
const ROW = [...LOGOS, ...LOGOS];

export default function HeroTwo() {
  return (
    <section
      data-tour="hero"
      className="relative flex h-[840px] w-full flex-col overflow-hidden bg-[linear-gradient(to_bottom,#fefefe,#e7f4c8_38%,#c5e675_55%,#8bc43d_78%,#8bc43d_88%,#3c6b1c)] lg:h-[900px]"
    >
      <CharHorizon />
      {/* The facts beside the headline: they fade in with running counters, stay a moment, then fade out */}
      <HeroFacts />

      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col items-center px-6 pt-[100px] text-center md:px-10 lg:pt-[150px]">
        {/* Two big lines on desktop, like an editorial cover */}
        <h1 className="max-w-[1150px] text-balance font-display text-[clamp(40px,5vw,72px)] leading-[1.04] tracking-[-0.025em] text-[#0a0a0a] lg:text-[84px]">
          <span className="block">
            <SplitWords text={HEADLINE[0]} />
          </span>
          <span className="block">
            <SplitWords text={HEADLINE[1]} start={HEADLINE[0].split(" ").length} />
          </span>
        </h1>
        <p className="hero-in mt-6 max-w-[880px] text-[17px] leading-[27px] text-black/75 lg:mt-8 lg:text-[22px] lg:leading-[34px]" style={{ ["--d" as string]: "380ms" }}>
          The AI company for people who work for themselves. We get you found on Google and ChatGPT. Your AI answers in your
          voice and books the right clients.
        </p>
        <div className="hero-in mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 lg:mt-11" style={{ ["--d" as string]: "520ms" }}>
          <Link
            href="#ai-growth-system"
            className="btn-hover group inline-flex h-[56px] items-center gap-3 rounded-[80px] bg-black pl-8 pr-2 text-[17px] font-semibold text-white"
          >
            See How It Works
            <span className="flex size-[42px] items-center justify-center rounded-full bg-lime text-black transition-colors duration-300 group-hover:bg-black group-hover:text-lime">
              <ArrowRight className="size-4" aria-hidden />
            </span>
          </Link>
          {/* For people who do not know yet where they want to go: one short question, all of it the link */}
          <Link
            href="/services/growth-blueprint"
            className="group inline-flex items-center gap-1.5 text-[16px] font-semibold text-black underline decoration-black/30 underline-offset-[6px] transition-colors duration-200 hover:decoration-black lg:text-[17px]"
          >
            Not sure where to start?
            <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>
      </div>

      {/* The tools it works with: a slow row that fades out at both ends */}
      <div className="hero-in relative z-10 mt-auto pb-[176px] lg:pb-[206px]" style={{ ["--d" as string]: "700ms" }}>
        <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_18%,#000_82%,transparent)]">
          <div className="hero-two-marquee flex w-max">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1 ? true : undefined} className="flex shrink-0 items-center">
                {ROW.map((l, n) => (
                  <li key={`${l.file}-${n}`} aria-hidden={n >= LOGOS.length || undefined} className="flex shrink-0 items-center gap-3 pr-14 lg:gap-3.5 lg:pr-[76px]">
                    <Image
                      src={`/hero-logos/row/${l.file}.png`}
                      alt={l.name ? "" : l.alt}
                      width={l.w}
                      height={160}
                      className="h-[28px] w-auto lg:h-[36px]"
                    />
                    {l.name && <span className="whitespace-nowrap text-[19px] font-semibold tracking-[-0.01em] text-[#0a0a0a] lg:text-[24px]">{l.name}</span>}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
