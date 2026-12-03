import Link from "next/link";
import { ArrowUpRight, Bot, Clapperboard, Globe, Megaphone, type LucideIcon } from "lucide-react";
import { SERVICES, serviceHref, subHref } from "@/data/services";

/** Look of each card. Titles, lines and items come from src/data/services.ts. */
const LOOK: Record<string, { icon: LucideIcon; card: string }> = {
  "ai-solutions": { icon: Bot, card: "bg-[#f1f8d8]" },
  "content-solutions": { icon: Clapperboard, card: "bg-white" },
  "web-solutions": { icon: Globe, card: "bg-[#f0f1fe]" },
  "brand-solutions": { icon: Megaphone, card: "bg-[#fbfef3]" },
};

export default function Services() {
  return (
    <section className="relative w-full rounded-[50px] bg-black px-6 py-16 md:px-10 lg:px-[60px] lg:py-[100px] xl:px-[200px] xl:py-[64px]">
      <div className="lg:flex lg:items-start lg:justify-between">
        <Link href="/services" data-reveal className="flex h-16 w-[250px] shrink-0 items-center justify-center rounded-[40px] bg-lime text-[20px] leading-5 text-[#0a0a0a] btn-hover">
          Webixus Solutions
        </Link>

        <h2 data-reveal data-reveal-delay="100" className="mt-8 font-display text-[clamp(34px,2.9vw,56px)] lg:text-[55.68px] capitalize leading-[1.107] tracking-[-0.036em] text-white lg:mt-0 lg:w-[843px]">
          Digital solutions that help businesses{" "}
          <span className="text-[#cbcbcb]">turn online traffic into qualified leads and customers.</span>
        </h2>
      </div>

      <div className="mt-10 grid auto-rows-fr gap-4 md:grid-cols-2 xl:mt-[40px] xl:gap-4">
        {SERVICES.map((s, i) => {
          const look = LOOK[s.slug];
          const Icon = look.icon;
          return (
            <article
              key={s.slug}
              data-reveal
              data-reveal-delay={(i % 2) * 100}
              className={`relative flex flex-col overflow-hidden rounded-[20px] p-6 xl:p-[24px] ${look.card}`}
            >
              <Link href={serviceHref(s)} className="group flex items-center gap-3 after:absolute after:inset-0 after:content-['']">
                <Icon className="size-[34px] shrink-0 text-black" strokeWidth={1.6} />
                <h3 className="font-display text-[28px] leading-[1.15] tracking-[-0.012em] text-black xl:text-[30px]">{s.title}</h3>
                <span
                  aria-label={`Explore ${s.title}`}
                  className="ml-auto flex size-[38px] shrink-0 items-center justify-center rounded-full bg-black text-white transition-colors duration-200 group-hover:bg-white group-hover:text-black"
                >
                  <ArrowUpRight className="size-[18px]" />
                </span>
              </Link>
              <p className="mt-3 text-[15px] leading-[22px] text-[#2b2e2a]">{s.short}</p>

              <ul className="mt-5 grid flex-1 auto-rows-fr gap-3 xl:mt-4 xl:grid-cols-2">
                {s.subs.map((sub) => (
                  <li key={sub.label}>
                    <Link
                      href={subHref(s, sub)}
                      className="group relative z-10 block h-full rounded-[14px] border border-black/10 p-3.5 transition-colors duration-200 hover:border-black/25 hover:bg-black/[0.03]"
                    >
                      <span className="block text-[14px] font-semibold leading-5 text-[#0a0a0a]">
                        {sub.label}
                      </span>
                      <span className="mt-1 block text-[13px] leading-[19px] text-[#4b4f4a]">{sub.text}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
