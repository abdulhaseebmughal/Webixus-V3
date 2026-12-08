import Link from "next/link";
import { ArrowUpRight, Bot, ScanSearch, Target } from "lucide-react";
import ClaySteps, { type ClayStep } from "@/components/ClaySteps";
import GrowthMap from "@/components/GrowthMap";

/**
 * Home: the main offer. What the AI Growth System does, who it is for (advisors first, then founders and
 * entrepreneurs, then coaches) and how it works (Goal, Problem, Solution), ending on the Free Growth Check.
 * The top shows the system as a map (GrowthMap); How It Works shows the three steps as soft clay cards. One clear line per card.
 * Visible copy follows the site rule: no commas, dashes, quotation marks or exclamation marks.
 */

const FOR = [
  { who: "Advisors", text: "Who win clients through trust." },
  {
    who: "Founders & Entrepreneurs",
    text: "Who want steady leads without a sales team.",
  },
  { who: "Coaches", text: "Who want booked calls instead of more posting." },
];

// Light sand, warm grey and soft sage, each with a deeper tone for its icon
const STEPS: ClayStep[] = [
  {
    icon: Target,
    title: "Goal",
    text: "Where you want your business to go and who you want to serve.",
    card: "#f4e9d7",
    ink: "#8a6d43",
  },
  {
    icon: ScanSearch,
    title: "Problem",
    text: "What stops the right clients from finding you and booking you.",
    card: "#e8e2da",
    ink: "#6f665b",
  },
  {
    icon: Bot,
    title: "Solution",
    text: "The AI system we build and run to fix it.",
    card: "#e1edd0",
    ink: "#5b7a37",
  },
];

const H2 =
  "font-display text-[clamp(34px,2.9vw,56px)] leading-[1.107] tracking-[-0.036em] lg:text-[55.68px]";
const PILL =
  "inline-flex h-16 items-center justify-center rounded-[40px] px-8 text-[20px] leading-5 text-[#0a0a0a]";

export default function GrowthSystem() {
  return (
    <>
      <section
        data-tour="growth-system"
        id="ai-growth-system"
        className="relative w-full scroll-mt-[90px] bg-cream px-6 py-16 md:px-10 lg:px-[200px] lg:py-[140px]"
      >
        <div className="mx-auto max-w-[1520px]">
          <div className="mx-auto max-w-[1100px] text-center">
            <Link
              href="/services/ai-solutions"
              data-reveal
              className={`${PILL} btn-hover bg-lime`}
            >
              The AI Growth System
            </Link>
            <h2 data-reveal data-reveal-delay="100" className={`mt-8 ${H2}`}>
              One System That Gets You Found and Booked.
            </h2>
            <p
              data-reveal
              data-reveal-delay="200"
              className="mt-4 text-[18px] leading-[28px] text-[#2b2b2b] md:text-[20px] md:leading-[30px] lg:mt-6 lg:text-[26px] lg:leading-[36px]"
            >
              An AI trained on your knowledge and tone that works for you every
              day.
            </p>
          </div>

          {/* Where people come from, the system, what it does, and the three parts of the offer */}
          <GrowthMap />

          {/* Who it is for: each audience sits under a card, on the same grid */}
          <div data-reveal className="mt-12 lg:mt-[80px]">
            <p className="font-display text-[28px] leading-[1.15] lg:text-[42px]">
              Built for experts whose knowledge is the product.
            </p>
            <ul className="mt-6 grid gap-6 sm:grid-cols-3 sm:gap-[30px] lg:mt-10">
              {FOR.map((f) => (
                <li key={f.who} className="sm:px-[22px] lg:px-[34px]">
                  <p className="text-[19px] font-medium leading-[26px] lg:text-[25px] lg:leading-[34px]">
                    {f.who}
                  </p>
                  <p className="mt-1.5 text-[16px] leading-[24px] text-black/70 lg:mt-2 lg:text-[21px] lg:leading-[31px]">
                    {f.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* How it works: its own section, on white, so it reads apart from the offer above */}
      <section className="relative w-full rounded-t-[50px] bg-[#fefefe] px-6 py-16 md:px-10 lg:rounded-t-[100px] lg:px-[200px] lg:py-[150px]">
        {/* How it works, and the next step */}
        <div data-tour="how">
          <div className="mx-auto max-w-[1100px] text-center">
            <Link
              href="/about#how-we-work"
              data-reveal
              className={`${PILL} btn-hover bg-lime`}
            >
              How It Works
            </Link>
            <h2
              data-reveal
              data-reveal-delay="100"
              className={`mx-auto mt-10 max-w-[1100px] text-balance lg:mt-12 ${H2}`}
            >
              <span className="block">Goal. Problem. Solution.</span>
              Three Steps to More of the Right Clients.
            </h2>
          </div>

          <ClaySteps steps={STEPS} className="mt-12 lg:mt-[90px]" />

          {/* The next step, kept light and quiet */}
          <div
            data-reveal
            className="mt-12 flex flex-col gap-6 rounded-[24px] border border-[#e3eec8] bg-[#f3f9e5] p-8 lg:mt-[70px] lg:flex-row lg:items-center lg:justify-between lg:p-12"
          >
            <div className="lg:max-w-[820px]">
              <p className="font-display text-[32px] leading-[1.1] lg:text-[44px]">
                Start with a free growth check.
              </p>
              <p className="mt-3 text-[17px] leading-[26px] text-black/75 lg:text-[20px] lg:leading-[30px]">
                A short chat with our AI. You get a personal plan in about 3
                minutes. Free and no sales pitch.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                data-growth-check
                className="btn-hover btn-soft inline-flex h-[56px] items-center gap-3 rounded-[80px] border border-[#0a0a0a] bg-[#0a0a0a] pl-8 pr-2 text-[17px] font-semibold text-white"
              >
                Free Growth Check
                <span className="flex size-[42px] items-center justify-center rounded-full bg-lime text-black">
                  <ArrowUpRight className="size-4" aria-hidden />
                </span>
              </Link>
              <Link
                href="/services/ai-solutions"
                className="btn-hover btn-soft btn-sage inline-flex h-[56px] items-center rounded-[80px] border border-black px-7 text-[17px] font-semibold"
              >
                See AI Solutions
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
