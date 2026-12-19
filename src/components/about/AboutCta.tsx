import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { ROLES } from "@/lib/growth-check";
import { FOUNDER } from "@/data/about";
import Eyebrow from "@/components/about/Eyebrow";

/**
 * About: what do I do now. The only coloured band on the page after the hero: a large question on the left and, on the
 * right, the first question of the real Free Growth Check. Each role button opens the check with that role already
 * chosen (data-growth-role, see GrowthCheck.tsx), so one tap starts the conversation. Without JS it goes to /contact.
 */
export default function AboutCta() {
  return (
    <section data-tour="next" id="next-step" className="w-full scroll-mt-24 rounded-[50px] bg-lime px-6 py-16 lg:px-[200px] lg:py-[120px]">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:gap-20">
        <div>
          <Eyebrow tone="lime">Your next step</Eyebrow>
          <h2 data-reveal data-reveal-delay="100" className="mt-5 font-display text-[48px] leading-[1.02] tracking-[-0.035em] [text-wrap:balance] lg:text-[88px]">
            Where Are You Right Now?
          </h2>
          <p data-reveal data-reveal-delay="200" className="mt-6 max-w-[46ch] text-[18px] leading-[30px] text-black/75 lg:text-[20px] lg:leading-[32px]">
            A short conversation with our AI. About 3 minutes. Free.
          </p>
          <p data-reveal data-reveal-delay="250" className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-[16px] font-semibold">
            <Link href="/services" className="underline decoration-black/30 underline-offset-4 transition-colors hover:decoration-black">
              See the services
            </Link>
            <Link href="/contact" className="underline decoration-black/30 underline-offset-4 transition-colors hover:decoration-black">
              Contact us
            </Link>
          </p>
        </div>

        <div data-reveal data-reveal-delay="300" className="rounded-[28px] bg-white p-6 shadow-[0_24px_60px_rgba(0,0,0,0.08)] lg:p-10">
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-black/50">Start the Free Growth Check</p>
          <h3 className="mt-3 font-serif text-[26px] font-medium leading-[32px] tracking-[-0.012em] lg:text-[32px] lg:leading-[38px]">First tell us who you are</h3>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {ROLES.map((r) => (
              <Link
                key={r}
                href="/contact"
                data-growth-check
                data-growth-role={r}
                className="group inline-flex h-12 items-center gap-2 rounded-full border border-black/15 px-4 text-[16px] lg:px-5 font-medium transition-colors hover:border-black hover:bg-black hover:text-white focus-visible:border-black focus-visible:bg-black focus-visible:text-white"
              >
                {r}
                <ArrowUpRight className="size-4 opacity-40 transition-opacity group-hover:opacity-100" aria-hidden />
              </Link>
            ))}
          </div>
          <p className="mt-8 flex items-center gap-3 border-t border-black/10 pt-6 text-[16px] text-black/65">
            <span className="relative size-9 shrink-0 overflow-hidden rounded-full">
              <Image src={FOUNDER.photo} alt="" fill sizes="36px" className="object-cover" />
            </span>
            Your first call is with Abdul.
          </p>
        </div>
      </div>
    </section>
  );
}
