import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LEGAL_EMAIL, type LegalDoc } from "@/data/legal";

/**
 * One layout for the Privacy Policy and the Terms of Service: a calm header with the date, a contents list that stays in
 * view on desktop, and the sections on a white sheet. All words come from src/data/legal.ts.
 */
export default function LegalPage({ doc, other }: { doc: LegalDoc; other: { label: string; href: string } }) {
  return (
    <main className="site-canvas mx-auto w-full max-w-[1920px] overflow-x-clip bg-cream">
      <Navbar active="Legal" />

      <header className="px-6 pb-12 pt-[140px] md:px-10 lg:px-[200px] lg:pb-16 lg:pt-[200px]">
        <span className="inline-flex h-11 items-center rounded-[40px] bg-lime px-5 text-[16px] text-[#0a0a0a] lg:h-12 lg:px-6 lg:text-[17px]">Legal</span>
        <h1 className="mt-6 font-display text-[clamp(44px,4.4vw,84px)] leading-[1.04] tracking-[-0.03em] text-[#0a0a0a] lg:mt-8">{doc.title}</h1>
        <p className="mt-4 text-[15px] text-black/55 lg:text-[16px]">Last updated {doc.updated}</p>
        <p className="mt-6 max-w-[900px] text-[18px] leading-[29px] text-black/75 lg:text-[21px] lg:leading-[34px]">{doc.intro}</p>
        <Link href={other.href} className="mt-6 inline-flex items-center gap-1.5 text-[16px] font-semibold text-black underline decoration-black/30 underline-offset-[6px] transition-colors duration-200 hover:decoration-black">
          {other.label}
          <ArrowUpRight className="size-4" aria-hidden />
        </Link>
      </header>

      <div className="px-6 pb-20 md:px-10 lg:grid lg:grid-cols-[280px_1fr] lg:gap-16 lg:px-[200px] lg:pb-[140px]">
        <nav aria-label="On this page" className="hidden lg:block">
          <div className="sticky top-[130px]">
            <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-black/50">On this page</p>
            <ol className="mt-4 space-y-2.5 border-l border-black/10 pl-5">
              {doc.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-[16px] leading-[22px] text-black/70 transition-colors duration-200 hover:text-black">
                    {s.heading}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <article className="rounded-[28px] bg-white px-6 py-8 md:px-10 md:py-12 lg:px-16 lg:py-16">
          {doc.sections.map((s, i) => (
            <section key={s.id} id={s.id} className={`scroll-mt-[130px] ${i ? "mt-12 border-t border-black/[0.07] pt-12" : ""}`}>
              <h2 className="font-display text-[30px] leading-[1.15] tracking-[-0.02em] text-[#0a0a0a] lg:text-[38px]">{s.heading}</h2>
              {s.body.map((b, j) =>
                Array.isArray(b) ? (
                  <ul key={j} className="mt-5 space-y-3">
                    {b.map((item) => (
                      <li key={item} className="flex gap-3 text-[17px] leading-[28px] text-[#3b3f43] lg:text-[18px] lg:leading-[30px]">
                        <span aria-hidden className="mt-[11px] size-2 shrink-0 rounded-full bg-lime lg:mt-[12px]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p key={j} className="mt-5 text-[17px] leading-[28px] text-[#3b3f43] lg:text-[18px] lg:leading-[30px]">
                    {b}
                  </p>
                ),
              )}
            </section>
          ))}
        </article>
      </div>

      <Footer email={LEGAL_EMAIL} logo="full" />
    </main>
  );
}
