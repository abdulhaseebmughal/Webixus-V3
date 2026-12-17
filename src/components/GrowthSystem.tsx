import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
// The earlier map of pills and cards is kept in GrowthMap.tsx
// import GrowthMap from "@/components/GrowthMap";
import SystemDemo from "@/components/SystemDemo";
// Who it is for (ForExperts.tsx) is kept but not shown: the hero already says who it is for
import HowSteps from "@/components/HowSteps";

/**
 * Home: the main offer. What the AI Growth System does, who it is for (people who work for themselves:
 * consultants, coaches, founders, advisors) and how it works (Goal, Problem, Solution), ending on the Free Growth Check.
 * The top shows the system at work (SystemDemo: steps as chips and a live table). Who it is for is its own panel with a
 * beginning and an end (ForExperts). How It Works is three colour blocks that stack while scrolling (HowSteps).
 * No numbers in the steps (site rule). No border lines.
 * Visible copy follows the site rule: no commas, dashes, quotation marks or exclamation marks.
 */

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
        className="relative w-full scroll-mt-[90px] bg-cream px-6 py-20 md:px-10 md:py-24 lg:px-[180px] lg:py-[110px]"
      >
        <div className="mx-auto max-w-[1560px]">
          <div className="mx-auto max-w-[1100px] text-center">
            <Link
              href="/services/found-trusted-booked"
              data-reveal
              className={`${PILL} btn-hover bg-lime`}
            >
              The AI Growth System
            </Link>
            <h2
              data-reveal
              data-reveal-delay="100"
              className="mx-auto mt-6 max-w-[900px] text-balance font-display text-[clamp(36px,3.2vw,60px)] leading-[1.06] tracking-[-0.03em] lg:mt-7 lg:text-[60px]"
            >
              One System From Your Plan to Your Booked Calls.
            </h2>
          </div>

          {/* The system at work: the steps as chips and a live table of today's visitors */}
          <SystemDemo />

        </div>
      </section>

      {/* How it works: its own section, on white, so it reads apart from the offer above */}
      <section className="relative w-full rounded-t-[50px] bg-[#fefefe] px-6 py-20 md:px-10 md:py-24 lg:rounded-t-[100px] lg:px-[200px] lg:py-[150px]">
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

          {/* Goal then Problem then Solution: three colour blocks that stack while the page scrolls */}
          <HowSteps />

          {/* The next step: no box around it, just the line and the two buttons */}
          <div
            data-reveal="fade"
            className="mt-14 flex flex-col items-center text-center lg:mt-[90px]"
          >
            <p className="font-display text-[32px] leading-[1.1] lg:text-[44px]">
              Start with a free growth check.
            </p>
            <p className="mt-3 max-w-[640px] text-[17px] leading-[26px] text-black/70 lg:mt-4 lg:text-[20px] lg:leading-[30px]">
              A short chat with our AI. You get a personal plan in about 3
              minutes. Free and no sales pitch.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:mt-10">
              <Link
                href="/contact"
                data-growth-check
                className="btn-hover group inline-flex h-[56px] items-center gap-3 rounded-[80px] bg-black pl-8 pr-2 text-[17px] font-semibold text-white"
              >
                Free Growth Check
                <span className="flex size-[42px] items-center justify-center rounded-full bg-lime text-black transition-colors duration-300 group-hover:bg-black group-hover:text-lime">
                  <ArrowUpRight className="size-4" aria-hidden />
                </span>
              </Link>
              <Link
                href="/services"
                className="btn-hover inline-flex h-[56px] items-center rounded-[80px] bg-cream px-8 text-[17px] font-semibold"
              >
                See Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
