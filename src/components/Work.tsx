import Image from "next/image";

type Tile = {
  title: string;
  img: string;
  tags: { label: string; w: number; left: number }[];
  /** lg position on the 885px-wide column grid (px from section top-left). */
  left: number;
  top: number;
  h: number;
};

const T_BRANDING = { label: "Branding", w: 107.4 };
const T_DESIGN = { label: "Design", w: 90.7 };
const T_DEV = { label: "Development", w: 145.9 };

const TILES: Tile[] = [
  {
    title: "Reimagining Reality",
    img: "c4032",
    left: 59.81,
    top: 559.07,
    h: 713.66,
    tags: [
      { ...T_BRANDING, left: 30 },
      { ...T_DESIGN, left: 144.31 },
    ],
  },
  {
    title: "Beyond the Screen",
    img: "1c50c",
    left: 974.81,
    top: 180.13,
    h: 713.66,
    tags: [
      { ...T_DESIGN, left: 30 },
      { ...T_DEV, left: 127.64 },
    ],
  },
  {
    title: "Kaleidoscope",
    img: "f2a41",
    left: 59.81,
    top: 1304.94,
    h: 713.66,
    tags: [
      { ...T_BRANDING, left: 30 },
      { ...T_DEV, left: 144.31 },
    ],
  },
  {
    title: "Pixel Playground",
    img: "0226d",
    left: 974.81,
    top: 926,
    h: 713.66,
    tags: [
      { ...T_BRANDING, left: 30 },
      { ...T_DESIGN, left: 144.31 },
    ],
  },
  {
    title: "Beyond the Screen",
    img: "1c50c",
    left: 975,
    top: 1672,
    h: 658,
    tags: [
      { ...T_DESIGN, left: 30 },
      { ...T_DEV, left: 127.45 },
    ],
  },
];

export default function Work() {
  return (
    <section className="relative w-full rounded-t-[100px] bg-white px-6 py-16 shadow-[0px_1px_75px_rgba(0,0,0,0.05)] lg:h-[2330px] lg:overflow-hidden lg:p-0">
      <span data-reveal className="flex h-16 w-[225px] items-center justify-center rounded-[40px] bg-lime text-[20px] leading-5 text-[#0a0a0a] shadow-[inset_0px_0px_2px_1px_rgba(255,255,255,0.68)] lg:absolute lg:left-[100px] lg:top-[180px]">
        Proven Results
      </span>

      <h2 data-reveal data-reveal-delay="100" className="mt-8 font-display text-[clamp(34px,2.9vw,56px)] lg:text-[55.68px] capitalize leading-[1.107] tracking-[-0.036em] lg:absolute lg:left-[100px] lg:top-[288px] lg:mt-0 lg:whitespace-nowrap">
        How We&apos;ve Helped Clients Thrive
      </h2>
      <p data-reveal data-reveal-delay="200" className="mt-4 text-[20px] leading-[30px] tracking-[-0.006em] lg:absolute lg:left-[100px] lg:top-[370px] lg:mt-0 lg:w-[819px] lg:text-[28px] lg:leading-[36px]">
        A selection of projects where strategy, design and technology came together to deliver
        real, measurable results for the businesses we work with.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-0 lg:block">
        {TILES.map((t, i) => (
          <a
            key={i}
            href="/portfolio"
            data-reveal
            className="group relative block h-[480px] md:h-[400px] md:odd:last:col-span-2 w-full overflow-hidden rounded-[5px] lg:absolute lg:left-[var(--l)] lg:top-[var(--t)] lg:h-[var(--h)] lg:w-[885px]"
            style={{ ["--l" as string]: `${t.left}px`, ["--t" as string]: `${t.top}px`, ["--h" as string]: `${t.h}px` }}
          >
            <Image
              src={`/assets/work/${t.img}.png`}
              alt=""
              fill
              sizes="885px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <h3 className="absolute left-[30px] top-[28px] font-[Arial,Helvetica,sans-serif] text-[clamp(22px,1.6vw,31px)] lg:text-[30.72px] leading-[38.6px] tracking-[-0.512px] text-white underline decoration-[3px]">
              {t.title}
            </h3>
            <span className="absolute right-[30px] top-[30px] flex size-[38px] items-center justify-center rounded-[38px] bg-white transition-transform duration-300 group-hover:rotate-45">
              <Image src="/assets/work/arrow-up-right.svg" alt="" width={24} height={24} unoptimized />
            </span>
            {t.tags.map((tag) => (
              <span
                key={tag.label}
                className="absolute bottom-[30px] flex h-[34px] items-center justify-center rounded-[100px] bg-white/75 font-[Arial,Helvetica,sans-serif] text-[19.2px] leading-5 tracking-[-0.32px] text-black underline decoration-2 backdrop-blur-[2.5px]"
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
