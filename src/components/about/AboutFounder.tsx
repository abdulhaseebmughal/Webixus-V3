import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { FOUNDER } from "@/data/about";
import { BOOKING_URL } from "@/data/booking";
import Eyebrow, { H2 } from "@/components/about/Eyebrow";

/**
 * About: who is behind this. His standing portrait on the left (on phones a wide head and shoulders crop above the words),
 * his own words on the right. The story sentence and the proof lines show only once Abdul confirms them.
 * The button books a call when a booking link is set (src/data/booking.ts) and opens the contact page until then.
 */
export default function AboutFounder() {
  const cta = BOOKING_URL ? { label: "Book a First Call With Abdul", href: BOOKING_URL } : { label: "Talk to Abdul", href: "/contact" };
  const proofs = FOUNDER.proofs.filter((p): p is string => Boolean(p));
  return (
    <section data-tour="story" id="founder" className="w-full scroll-mt-24 bg-white px-6 py-16 lg:px-[200px] lg:py-[120px]">
      <div className="grid gap-10 lg:grid-cols-[400px_minmax(0,1fr)] lg:gap-[100px]">
        <div data-reveal>
          {/* The standing portrait: head and shoulders in a wide crop on phones, the full 4:5 picture on desktop */}
          <div className="relative aspect-[4/3] w-full max-w-[460px] overflow-hidden rounded-[24px] bg-cream lg:aspect-[4/5] lg:max-w-none lg:rounded-[28px]">
            <Image src={FOUNDER.portrait} alt={FOUNDER.name} fill sizes="(min-width: 1024px) 400px, 92vw" className="origin-[50%_15%] scale-[1.12] object-cover object-[50%_12%] lg:scale-[1.3] lg:object-[50%_20%]" />
          </div>
          <div className="mt-5 lg:mt-6">
            <p className="text-[18px] font-semibold leading-6 lg:text-[20px]">{FOUNDER.name}</p>
            <p className="mt-1 text-[15px] text-black/55 lg:text-[16px]">{FOUNDER.role}</p>
            <a
              href={FOUNDER.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-[15px] font-semibold text-black underline decoration-black/25 underline-offset-4 transition-colors hover:decoration-black lg:text-[16px]"
            >
              LinkedIn
              <ArrowUpRight className="size-3.5" aria-hidden />
            </a>
          </div>
        </div>

        <div className="lg:pt-2">
          <Eyebrow>{FOUNDER.label}</Eyebrow>
          <h2 data-reveal data-reveal-delay="100" className={`mt-5 max-w-[820px] ${H2}`}>
            {FOUNDER.heading}
          </h2>
          <div data-reveal data-reveal-delay="200" className="mt-8 max-w-[65ch] space-y-5 text-[18px] leading-[30px] text-[#191a16]">
            {FOUNDER.lines.map((l) => (
              <p key={l}>{l}</p>
            ))}
            {FOUNDER.story && <p>{FOUNDER.story}</p>}
          </div>
          {proofs.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-x-10 gap-y-3 text-[16px] font-semibold">
              {proofs.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          )}
          <div data-reveal data-reveal-delay="300" className="mt-10">
            <Link href={cta.href} className="btn-hover inline-flex h-[52px] items-center gap-2 rounded-[80px] bg-black px-7 text-[16px] font-semibold text-white">
              {cta.label}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
