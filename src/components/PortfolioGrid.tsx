import { ScrollText } from "@/components/ScrollWords";
import Link from "next/link";
import ClientProjects, { FEATURED_COUNT, PROJECTS, projectsLgHeight } from "@/components/ClientProjects";

export default function PortfolioGrid({ variant = "portfolio", overlap = 87 }: { variant?: "portfolio" | "about"; overlap?: number }) {
  const about = variant === "about";
  // The Portfolio page lists every project; the shorter sections on other pages show the featured few.
  const count = about ? FEATURED_COUNT : PROJECTS.length;
  return (
    <section data-tour="work" className={`relative z-10 w-full rounded-t-[100px] bg-white px-6 py-16 shadow-[0px_1px_75px_rgba(0,0,0,0.05)] lg:h-[var(--sec-h)] lg:p-0 ${about ? "lg:mt-[var(--ov)]" : "-mt-[55px]"}`}
      style={{ ["--sec-h" as string]: `${projectsLgHeight(count)}px`, ...(about ? { ["--ov" as string]: `${-overlap}px` } : {}) }}>
      <Link href="/portfolio" data-reveal className="flex h-16 w-[225px] items-center justify-center rounded-[40px] bg-lime text-[20px] leading-5 text-[#0a0a0a] shadow-[inset_0px_0px_2px_1px_rgba(255,255,255,0.68)] lg:absolute lg:left-[100px] lg:top-[180px] btn-hover">
        Proven Results
      </Link>
      <h2 data-reveal data-reveal-delay="100" className="mt-8 font-display text-[clamp(34px,2.9vw,56px)] lg:text-[55.68px] capitalize leading-[1.107] tracking-[-0.036em] lg:absolute lg:left-[100px] lg:top-[288px] lg:mt-0 lg:whitespace-nowrap">
        How We Have Helped Clients Thrive
      </h2>
      <ScrollText data-reveal data-reveal-delay="200" className="mt-4 text-[20px] leading-[30px] tracking-[-0.006em] lg:absolute lg:left-[100px] lg:top-[370px] lg:mt-0 lg:w-[819px] lg:text-[28px] lg:leading-[36px]" text="A selection of projects where strategy and design and technology came together to deliver real and measurable results for the businesses we work with." />

      <ClientProjects limit={count} className="mt-12 lg:mt-0" />
    </section>
  );
}
