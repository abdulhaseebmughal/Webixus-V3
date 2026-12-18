import Image from "next/image";
import Link from "next/link";
import { PROJECTS } from "@/components/ClientProjects";

type P = (typeof PROJECTS)[number];

/** One project: the website screenshot, its name, its kind of work, and an arrow. The whole tile opens the live site. */
function Tile({ p, priority }: { p: P; priority?: boolean }) {
  return (
    <a
      href={p.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit the ${p.name} website (opens in a new tab)`}
      className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[5px] bg-[#111]"
    >
      <Image
        src={p.homeImg ?? p.img}
        alt={`${p.name} website built by Webixus`}
        fill
        priority={priority}
        sizes="(min-width: 1280px) 568px, (min-width: 768px) 50vw, 100vw"
        className="object-cover"
      />
      <h3 className="absolute left-[16px] top-[16px] flex h-[36px] items-center rounded-[100px] bg-white px-[14px] font-[Arial,Helvetica,sans-serif] text-[16px] leading-6 tracking-[-0.3px] text-black lg:left-[24px] lg:top-[24px] lg:h-[46px] lg:px-[20px] lg:text-[22px]">
        {p.name}
      </h3>
      <span className="absolute right-[16px] top-[16px] flex size-[36px] items-center justify-center rounded-full bg-white transition-colors duration-300 group-hover:bg-lime lg:right-[24px] lg:top-[24px] lg:size-[46px]">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0a0a0a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M7 17 17 7M8 7h9v9" />
        </svg>
      </span>
      <span className="absolute bottom-[16px] left-[16px] flex h-[30px] items-center rounded-[100px] bg-white px-[12px] font-[Arial,Helvetica,sans-serif] text-[14px] leading-5 tracking-[-0.3px] text-black lg:bottom-[24px] lg:left-[24px] lg:h-[38px] lg:px-[16px] lg:text-[17px]">
        {p.category}
      </span>
    </a>
  );
}

/**
 * Home "Proven Results": six projects in three columns of two. On desktop the middle column drifts up a little while
 * the gallery scrolls past (.proj-drift in globals.css, a CSS scroll timeline), so the projects seem to slide around
 * it. On smaller screens it is a plain grid. The earlier version (eight projects with a pinned middle column) is in
 * git history.
 */
export default function ProjectsGallery() {
  // Picked by name so the list can change without shifting the layout. Every picture is 4:3, and every tile is 4:3,
  // so nothing is cropped. Six projects: two in each column (kept short; all of them are on the portfolio page).
  const by = (name: string) => PROJECTS.find((p) => p.name === name)!;
  const left = ["Stallyckan i Mark", "Nneka Akwitti"].map(by);
  const mid = ["Tabiri Augustus", "Magdaline Mwihaki"].map(by);
  const right = ["Rachel Edionwele", "Cosmos Imoru"].map(by);
  const all = [...left, ...mid, ...right].filter(Boolean);

  return (
    <section data-tour="projects" className="relative w-full rounded-t-[100px] bg-white px-6 py-16 shadow-[0px_1px_75px_rgba(0,0,0,0.05)] lg:px-[100px] lg:pb-[140px] lg:pt-[160px]">
      {/* Header as on the other home sections: the button and the heading on the left, the line on the right, bottoms aligned */}
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,760px)] lg:items-end lg:gap-[100px]">
        <div>
          <Link href="/portfolio" data-reveal className="btn-hover flex h-16 w-[225px] items-center justify-center rounded-[40px] bg-lime text-[20px] leading-5 text-[#0a0a0a] shadow-[inset_0px_0px_2px_1px_rgba(255,255,255,0.68)]">
            Proven Results
          </Link>
          <h2 data-reveal data-reveal-delay="100" className="mt-8 font-display text-[clamp(34px,2.9vw,56px)] capitalize leading-[1.107] tracking-[-0.036em] lg:mt-10 lg:text-[55.68px]">
            Work That Speaks for Itself
          </h2>
        </div>
        <p data-reveal data-reveal-delay="200" className="mt-4 text-[18px] leading-[28px] text-[#2b2b2b] md:text-[20px] md:leading-[30px] lg:mt-0 lg:text-[24px] lg:leading-[36px]">
          A few of the live projects we built for founders and experts. Each one started with a
          business goal and ended with something people can find and trust and act on.
        </p>
      </div>

      {/* Phones and tablets: a simple grid */}
      <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:hidden">
        {all.map((p) => (
          <Tile key={p.name} p={p} />
        ))}
      </div>

      {/* Desktop: three columns of two; the middle one drifts while the page scrolls */}
      <div className="mt-[80px] hidden grid-cols-3 items-start gap-2 lg:grid">
        <div className="grid gap-2">
          {left.map((p) => (
            <Tile key={p.name} p={p} />
          ))}
        </div>
        <div className="proj-drift grid gap-2">
          {mid.map((p) => (
            <Tile key={p.name} p={p} />
          ))}
        </div>
        <div className="grid gap-2">
          {right.map((p) => (
            <Tile key={p.name} p={p} />
          ))}
        </div>
      </div>

      <div className="mt-12 flex justify-center lg:mt-[80px]">
        <Link href="/portfolio" className="btn-hover inline-flex h-[56px] items-center gap-3 rounded-[80px] bg-black pl-8 pr-2 text-[17px] font-semibold text-white">
          View All Projects
          <span className="flex size-[42px] items-center justify-center rounded-full bg-lime text-black">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
          </span>
        </Link>
      </div>
    </section>
  );
}
