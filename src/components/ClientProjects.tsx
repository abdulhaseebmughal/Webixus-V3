import Image from "next/image";

type Project = {
  name: string;
  category: "Business Website" | "Brand Portfolio";
  img: string;
  /** Live website, opened in a new tab. */
  url: string;
  /** A different picture for the home gallery, when there is one */
  homeImg?: string;
};

const P = "/assets/portfolio";
const NEW = "/projects";

// Client websites built by Webixus. The home page shows the first few; the Portfolio page shows them all.
export const PROJECTS: Project[] = [
  { name: "Stallyckan i Mark", category: "Business Website", img: "/Offers%20images/web%20solution/stallyckan-cover.jpg", url: "https://www.stallyckan.se/" },
  { name: "Tabiri Augustus", category: "Brand Portfolio", img: `${P}/p6.jpg`, homeImg: `${P}/tabiri-laptop.jpg`, url: "https://tabiri-augustus.vercel.app/" },
  { name: "Rachel Edionwele", category: "Business Website", img: `${P}/p3.jpg`, url: "https://sweet-haven-bakery-wine.vercel.app/" },
  { name: "Nneka Akwitti", category: "Brand Portfolio", img: `${P}/p8.jpg`, url: "https://nneka.vercel.app/" },
  { name: "Magdaline Mwihaki", category: "Brand Portfolio", img: `${P}/p4.jpg`, url: "https://comfy-kitsune-358cf8.netlify.app/" },
  { name: "Cosmos Imoru", category: "Brand Portfolio", img: `${P}/p1.jpg`, url: "https://cool-figolla-8776f2.netlify.app/" },
  { name: "Olorundare Joy", category: "Brand Portfolio", img: `${P}/p7.jpg`, url: "https://charming-cucurucho-25dfc9.netlify.app/" },
  { name: "Asongafac Destiny", category: "Brand Portfolio", img: `${P}/p2.jpg`, url: "https://asongafac.vercel.app/" },
  { name: "Chisom Nwankire", category: "Brand Portfolio", img: `${NEW}/Chisom.webp`, url: "https://chisom-one.vercel.app/" },
  { name: "Emacleter Glory", category: "Brand Portfolio", img: `${NEW}/Emacleter.webp`, url: "https://emacleter-s-word-alchemy.vercel.app/" },
  { name: "Emelie Andersson", category: "Brand Portfolio", img: `${NEW}/Emilie.webp`, url: "https://emelie-andersso.vercel.app/" },
  { name: "Catherine Igwe", category: "Brand Portfolio", img: `${NEW}/Catherine.png`, url: "https://catherine-igwe-portfolio.vercel.app/" },
];

/** How many projects the shorter sections (home, about, services) show. */
export const FEATURED_COUNT = 6;

/*
 * Desktop layout on the 1920px canvas, as in the original design: two staggered columns,
 * the right one starting higher. Cards alternate right, left, right... and all share one 4:3 size.
 */
const TILE_W = 885;
const TILE_H = Math.round((TILE_W * 3) / 4); // 664
const STEP = TILE_H + 32;
const RIGHT = { left: 975, top: 180 };
const LEFT = { left: 60, top: 559 };

const position = (i: number) => {
  const col = i % 2 === 0 ? RIGHT : LEFT;
  return { left: col.left, top: col.top + Math.floor(i / 2) * STEP };
};

/** Section height on desktop for a given number of cards: the lowest card plus breathing room. */
export const projectsLgHeight = (count: number) =>
  Math.max(...Array.from({ length: count }, (_, i) => position(i).top)) + TILE_H + 150;

function Tile({ p, still }: { p: Project; still?: boolean }) {
  return (
    <>
      <Image
        src={p.img}
        alt={`${p.name} website built by Webixus`}
        fill
        sizes="(min-width: 1280px) 885px, (min-width: 768px) 50vw, 100vw"
        className={`object-cover ${still ? "" : "transition-transform duration-700 ease-out group-hover:scale-[1.04]"}`}
      />
      {/* Name and tag sit on solid white pills, so the mockups' own lettering never clashes with them */}
      <h3 className="absolute left-[20px] top-[20px] flex h-[40px] items-center rounded-[100px] bg-white px-[16px] font-[Arial,Helvetica,sans-serif] text-[18px] leading-6 tracking-[-0.3px] text-black lg:left-[24px] lg:top-[16px] lg:h-[52px] lg:px-[22px] lg:text-[26px] lg:tracking-[-0.45px]">
        {p.name}
      </h3>
      <span className={`absolute right-[20px] top-[20px] flex size-[40px] items-center justify-center rounded-[40px] bg-white ${still ? "" : "transition-transform duration-300 group-hover:rotate-45"} lg:right-[24px] lg:top-[16px] lg:size-[52px]`}>
        <Image src="/assets/work/arrow-up-right.svg" alt="" width={24} height={24} unoptimized />
      </span>
      <span className="absolute bottom-[20px] left-[20px] flex h-[34px] items-center justify-center rounded-[100px] bg-white px-[14px] font-[Arial,Helvetica,sans-serif] text-[15px] leading-5 tracking-[-0.3px] text-black lg:bottom-[22px] lg:left-[24px] lg:h-[40px] lg:px-[18px] lg:text-[19.2px]">
        {p.category}
      </span>
    </>
  );
}

/** Client websites, every card the same size; each card opens the live site in a new tab. */
export default function ClientProjects({ limit, className = "", still }: { limit?: number; className?: string; still?: boolean }) {
  return (
    <div className={`grid gap-6 md:grid-cols-2 lg:block ${className}`}>
      {PROJECTS.slice(0, limit).map((p, i) => {
        const pos = position(i);
        return (
          <a
            key={p.name}
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit the ${p.name} website (opens in a new tab)`}
            data-reveal
            className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[5px] lg:absolute lg:left-[var(--l)] lg:top-[var(--t)] lg:w-[885px]"
            style={{ ["--l" as string]: `${pos.left}px`, ["--t" as string]: `${pos.top}px` }}
          >
            <Tile p={p} still={still} />
          </a>
        );
      })}
    </div>
  );
}
