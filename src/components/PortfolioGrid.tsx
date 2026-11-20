import Image from "next/image";
import { ScrollText } from "@/components/ScrollWords";

type Tag = { label: string; w: number; left: number };
type Tile = {
  img: string;
  title?: string;
  left: number;
  top: number;
  w: number;
  h: number;
  tags: Tag[];
};

const BR = "Branding";
const DE = "Design";
const DV = "Development";

// Positions are px offsets inside the 1920px-wide section (Figma "Portfolio" frame).
const TILES: Tile[] = [
  { img: "p1.png", left: 59.81, top: 576.33, w: 789.19, h: 636.4, tags: [{ label: BR, w: 95.7, left: 26.75 }, { label: DE, w: 80.8, left: 128.69 }] },
  { img: "p2.png", title: "Beyond the Screen", left: 974.81, top: 180.13, w: 885, h: 713.66, tags: [{ label: DE, w: 90.7, left: 30 }, { label: DV, w: 145.9, left: 127.64 }] },
  { img: "p3.png", title: "Beyond the Screen", left: 129.81, top: 2837.03, w: 885, h: 713.66, tags: [{ label: DE, w: 90.7, left: 30 }, { label: DV, w: 145.9, left: 127.64 }] },
  { img: "p4.png", left: 975, top: 1798.46, w: 885, h: 714, tags: [{ label: DE, w: 90.7, left: 29.81 }, { label: DV, w: 145.9, left: 127.45 }] },
  { img: "p5.png", left: 209.81, top: 1382.73, w: 681.6, h: 549.64, tags: [{ label: BR, w: 82.7, left: 23.1 }, { label: DV, w: 112.2, left: 111.14 }] },
  { img: "p6.jpg", left: 1178.22, top: 2682.46, w: 681.59, h: 549.64, tags: [{ label: BR, w: 82.7, left: 23.1 }, { label: DV, w: 112.2, left: 111.14 }] },
  { img: "p7.png", title: "Pixel Playground", left: 1159.58, top: 1063.79, w: 700.23, h: 564.66, tags: [{ label: BR, w: 84.9, left: 23.74 }, { label: DE, w: 71.7, left: 114.18 }] },
  { img: "p8.png", left: 59.81, top: 2102.36, w: 700.23, h: 564.66, tags: [{ label: BR, w: 84.9, left: 23.74 }, { label: DE, w: 71.7, left: 114.18 }] },
];

// The About page shows a subset of the grid: [tile index, top offset override].
const ABOUT_TILES: Tile[] = [
  { ...TILES[0], top: 576.51 },
  { ...TILES[1], top: 180.31 },
  { ...TILES[4], top: 1382.9 },
  { ...TILES[6], top: 1063.97 },
];

export default function PortfolioGrid({ variant = "portfolio", overlap = 87 }: { variant?: "portfolio" | "about"; overlap?: number }) {
  const about = variant === "about";
  const tiles = about ? ABOUT_TILES : TILES;
  return (
    <section className={`relative z-10 w-full rounded-t-[100px] bg-white px-6 py-16 shadow-[0px_1px_75px_rgba(0,0,0,0.05)] lg:p-0 ${about ? "lg:mt-[var(--ov)] lg:h-[2113px]" : "-mt-[55px] lg:h-[3710px]"}`}
      style={about ? { ["--ov" as string]: `${-overlap}px` } : undefined}>
      <span data-reveal className="flex h-16 w-[225px] items-center justify-center rounded-[40px] bg-lime text-[20px] leading-5 text-[#0a0a0a] shadow-[inset_0px_0px_2px_1px_rgba(255,255,255,0.68)] lg:absolute lg:left-[100px] lg:top-[180px]">
        Proven Results
      </span>
      <h2 data-reveal data-reveal-delay="100" className="mt-8 font-display text-[clamp(34px,2.9vw,56px)] lg:text-[55.68px] capitalize leading-[1.107] tracking-[-0.036em] lg:absolute lg:left-[100px] lg:top-[288px] lg:mt-0 lg:whitespace-nowrap">
        How We&apos;ve Helped Clients Thrive
      </h2>
      <ScrollText data-reveal data-reveal-delay="200" className="mt-4 text-[20px] leading-[30px] tracking-[-0.006em] lg:absolute lg:left-[100px] lg:top-[370px] lg:mt-0 lg:w-[819px] lg:text-[28px] lg:leading-[36px]" text="A selection of projects where strategy, design and technology came together to deliver real, measurable results for the businesses we work with." />

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-0 lg:block">
        {tiles.map((t, i) => (
          <a
            key={i}
            href="/portfolio"
            data-reveal
            className="group relative block h-[420px] md:h-[380px] md:odd:last:col-span-2 w-full overflow-hidden rounded-[5px] lg:absolute lg:left-[var(--l)] lg:top-[var(--t)] lg:h-[var(--h)] lg:w-[var(--w)]"
            style={{
              ["--l" as string]: `${t.left}px`,
              ["--t" as string]: `${t.top}px`,
              ["--w" as string]: `${t.w}px`,
              ["--h" as string]: `${t.h}px`,
            }}
          >
            <Image
              src={`/assets/portfolio/${t.img}`}
              alt={t.title ?? ""}
              fill
              sizes="885px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            {t.title && (
              <>
                <h3 className="absolute left-[30px] top-[28px] font-[Arial,Helvetica,sans-serif] text-[clamp(22px,1.6vw,31px)] lg:text-[30.72px] leading-[38.6px] tracking-[-0.512px] text-white underline decoration-[3px]">
                  {t.title}
                </h3>
                <span className="absolute right-[30px] top-[30px] flex size-[38px] items-center justify-center rounded-[38px] bg-white transition-transform duration-300 group-hover:rotate-45">
                  <Image src="/assets/work/arrow-up-right.svg" alt="" width={24} height={24} unoptimized />
                </span>
              </>
            )}
            {t.tags.map((tag) => (
              <span
                key={tag.label}
                className="absolute bottom-[24px] flex h-[34px] items-center justify-center rounded-[100px] bg-white/75 font-[Arial,Helvetica,sans-serif] text-[17px] leading-5 tracking-[-0.3px] text-black underline decoration-2 backdrop-blur-[2.5px]"
                style={{ left: tag.left, width: tag.w }}
              >
                {tag.label}
              </span>
            ))}
          </a>
        ))}
      </div>
    </section>
  );
}
