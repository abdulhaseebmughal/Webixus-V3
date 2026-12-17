import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICE_PAGES, servicePageHref } from "@/data/service-pages";
import { serviceAccent } from "@/data/service-toys";
import { ToyGlyph } from "@/components/ServiceToy";
import ChapterPill from "@/components/about/ChapterPill";

/** The plan comes first, for people who do not know where to start yet (the same order as Home) */
const ORDER = [...SERVICE_PAGES].sort((a, b) => Number(b.slug === "growth-blueprint") - Number(a.slug === "growth-blueprint"));

// The fine white grid of the service page cubes, on each card's soft tint
const GRID = {
  backgroundImage: "linear-gradient(90deg, rgba(255,255,255,0.9) 1px, transparent 1px), linear-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)",
  backgroundSize: "24px 24px",
};

/**
 * About chapter 03: the five services as five cards. Each shows its toy (the same shape and colour as on its page)
 * on its page tint, its name and its one line, and opens its page.
 */
export default function AboutServices() {
  return (
    <section data-tour="what" id="what" className="relative w-full scroll-mt-24 px-6 pb-4 pt-20 lg:px-[200px] lg:pb-0 lg:pt-[150px]">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
        <div>
          <ChapterPill id="what" />
          <h2 data-reveal data-reveal-delay="100" className="mt-8 max-w-[820px] font-display text-[clamp(34px,2.9vw,56px)] leading-[1.1] tracking-[-0.03em] lg:text-[56px]">
            Five Services. One Clear Job Each.
          </h2>
        </div>
        <p data-reveal data-reveal-delay="200" className="max-w-[460px] text-[18px] leading-[30px] text-black/70">
          Every service helps you get found or trusted or booked. Not sure which one fits? Start with the plan.
        </p>
      </div>

      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5">
        {ORDER.map((s, i) => {
          const a = serviceAccent(s.slug);
          const start = s.slug === "growth-blueprint";
          return (
            <li key={s.slug} data-reveal data-reveal-delay={i * 80} className="relative">
              {start && (
                <span className="absolute -top-3 left-5 z-10 rounded-full bg-lime px-3.5 py-1 text-[12px] font-semibold uppercase tracking-[0.16em] text-black">
                  Start here
                </span>
              )}
              <Link
                href={servicePageHref(s)}
                className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-black/10 bg-white transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(0,0,0,0.3)]"
              >
                <div className="relative flex h-[190px] items-center justify-center lg:h-[210px]" style={{ backgroundColor: a.wash, ...GRID }}>
                  {s.card.badge && (
                    <span className="absolute right-4 top-4 rounded-full bg-white/85 px-3 py-1 text-[12px] font-semibold" style={{ color: a.deep }}>
                      {s.card.badge}
                    </span>
                  )}
                  <span aria-hidden className="absolute bottom-6 left-6 size-2.5 rounded-full" style={{ backgroundColor: a.deep }} />
                  <span aria-hidden className="absolute right-8 top-1/2 size-1.5 rounded-full bg-black/60" />
                  <ToyGlyph slug={s.slug} className="size-[92px] transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-105 lg:size-[100px]" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-[26px] font-medium leading-[32px] tracking-[-0.012em]">{s.name}</h3>
                  <p className="mt-2 text-[16px] leading-[24px] text-[#191a16]">{s.card.subline}</p>
                  <p className="mt-1.5 text-[14px] leading-[21px] text-black/55">{s.card.smallLine}</p>
                  <span className="mt-auto flex items-center gap-1.5 pt-6 text-[15px] font-semibold" style={{ color: a.deep }}>
                    See the service
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
