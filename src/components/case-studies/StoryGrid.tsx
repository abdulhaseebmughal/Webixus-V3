import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import CountUp from "@/components/CountUp";
import JeanetteBot from "@/components/case-studies/JeanetteBot";
import { PAD } from "@/components/case-studies/CaseParts";
import { APPROACH, BEGINNING, CHALLENGE, JEANETTE_QUOTE } from "@/data/stallyckan";

export const NAME = "text-[19px] font-medium text-black lg:text-[21px]";
export const CATEGORY = "text-[12px] font-medium uppercase tracking-[0.08em] text-[#6b6f69] lg:text-[13px]";
export const HEAD = "mt-3 text-[24px] font-semibold leading-[1.25] tracking-[-0.01em] text-black lg:text-[28px]";
export const BODY = "text-[15px] leading-[25px] text-[#4b4f4a] lg:text-[16px] lg:leading-[27px]";

export function More({ href, children, external = false }: { href: string; children: ReactNode; external?: boolean }) {
  const cls = "group mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-black";
  const arrow = external ? (
    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
  ) : (
    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {children}
      {arrow}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
      {arrow}
    </Link>
  );
}

/**
 * The beginning, the challenge and our approach in one light card: the beginning on top with the Jeanette guide
 * standing freely beside it, and the challenge and our approach side by side below. No lines, no icons, no frames.
 */
export default function StoryGrid() {
  return (
    <section id="story" data-tour="story" className={`scroll-mt-[90px] py-12 lg:py-[80px] ${PAD}`}>
      <div data-reveal className="rounded-[28px] bg-white/45 p-6 md:p-10 lg:p-[72px]">
        {/* The beginning */}
        <article className="grid items-center gap-8 lg:grid-cols-2 lg:gap-[70px]">
          <div>
            <p className={NAME}>The beginning</p>
            <div className="mt-8 lg:mt-12">
              <p className={CATEGORY}>Jeanette Kobilsek / Founder</p>
              <h2 className={HEAD}>
                {BEGINNING.title} <span className="text-[#8a8e88]">{BEGINNING.sub}</span>
              </h2>
              <blockquote className="mt-5 font-display text-[21px] italic leading-[1.35] text-black lg:text-[24px]">{JEANETTE_QUOTE}</blockquote>
              <p className={`mt-5 ${BODY}`}>{BEGINNING.text}</p>
              <dl className="mt-7 grid grid-cols-2 gap-6">
                {BEGINNING.stats.map((s) => (
                  <div key={s.label} className="flex flex-col-reverse">
                    <dt className="mt-2 text-[13px] leading-[19px] text-[#6b6f69] lg:text-[14px]">{s.label}</dt>
                    <dd className="font-display text-[40px] leading-none text-black lg:text-[48px] [font-variant-numeric:lining-nums]">
                      <CountUp value={s.value} />
                    </dd>
                  </div>
                ))}
              </dl>
              <More href="#experience">Hear it from Jeanette</More>
            </div>
          </div>
          <JeanetteBot />
        </article>

        {/* The challenge and our approach */}
        <div className="mt-14 grid gap-12 md:grid-cols-2 lg:mt-[90px] lg:gap-[70px]">
          <article>
            <p className={NAME}>The challenge</p>
            <div className="mt-8 lg:mt-10">
              <p className={CATEGORY}>Therapeutic farm / Västra Götaland</p>
              <h2 className={HEAD}>
                {CHALLENGE.title} <span className="text-[#8a8e88]">{CHALLENGE.sub}</span>
              </h2>
              {CHALLENGE.paragraphs.map((t) => (
                <p key={t} className={`mt-4 ${BODY}`}>{t}</p>
              ))}
              <More href="https://www.stallyckan.se/" external>Visit Stallyckan</More>
            </div>
          </article>
          <article>
            <p className={NAME}>Our approach</p>
            <div className="mt-8 lg:mt-10">
              <p className={CATEGORY}>Listening / Design</p>
              <h2 className={HEAD}>
                {APPROACH.title} <span className="text-[#8a8e88]">{APPROACH.sub}</span>
              </h2>
              {APPROACH.paragraphs.map((t) => (
                <p key={t} className={`mt-4 ${BODY}`}>{t}</p>
              ))}
              <More href="#partnership">See the partnership</More>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
