import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { SERVICE_PAGES, servicePageHref } from "@/data/service-pages";
import { serviceAccent } from "@/data/service-toys";
import AboutServiceCard from "@/components/about/AboutServiceCard";
import Eyebrow, { H2 } from "@/components/about/Eyebrow";

/** One line per service on the About page. Taken from what each service page already says */
const LINES: Record<string, string> = {
  "growth-blueprint": "From stuck to a clear plan.",
  "ai-visibility": "AI and Google visibility. Measured.",
  "booked-in-your-voice": "An AI trained on your own work. It answers your visitors and books the call.",
  "ai-website-tour": "Every visitor sees what fits them.",
  "found-trusted-booked": "The full system. Found by AI and booked in your voice.",
};

const SMALL = ["ai-visibility", "booked-in-your-voice", "ai-website-tour", "found-trusted-booked"];

/**
 * About: what we do. The only card grid on the page: The Growth Blueprint as one big card marked Start here, then the
 * other four as small cards. Each card shows the real fuzzy toy of its service. One link under the grid.
 */
export default function AboutServices() {
  const big = SERVICE_PAGES.find((s) => s.slug === "growth-blueprint");
  const small = SMALL.map((slug) => SERVICE_PAGES.find((s) => s.slug === slug)).filter((s) => s !== undefined);
  return (
    <section data-tour="what" id="what" className="w-full scroll-mt-24 bg-cream px-6 py-16 lg:px-[200px] lg:py-[120px]">
      {/* Heading on the left, the one helping line on the right (stacked on phones) */}
      <div className="lg:flex lg:items-end lg:justify-between lg:gap-16">
        <div>
          <Eyebrow>What we do</Eyebrow>
          <h2 data-reveal data-reveal-delay="100" className={`mt-5 ${H2}`}>
            Five Services. One Clear Job Each.
          </h2>
        </div>
        <p data-reveal data-reveal-delay="200" className="mt-5 max-w-[65ch] text-[18px] leading-[30px] text-black/70 lg:mt-0 lg:max-w-[320px] lg:pb-1.5">
          Not sure which one fits? Start with the plan.
        </p>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-5">
        {big && (
          <AboutServiceCard big slug={big.slug} href={servicePageHref(big)} name={big.name} line={LINES[big.slug]} wash={serviceAccent(big.slug).wash} />
        )}
        {small.map((s, i) => (
          <AboutServiceCard
            key={s.slug}
            slug={s.slug}
            href={servicePageHref(s)}
            name={s.name}
            line={LINES[s.slug]}
            wash={serviceAccent(s.slug).wash}
            delay={i * 80}
          />
        ))}
      </div>

      <Link
        href="/services"
        data-reveal
        className="mt-10 inline-flex items-center gap-1.5 text-[17px] font-semibold text-black underline decoration-black/25 underline-offset-4 transition-colors hover:decoration-black"
      >
        See all services
        <ArrowRight className="size-4" aria-hidden />
      </Link>
    </section>
  );
}
