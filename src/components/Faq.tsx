import Image from "next/image";

const QUESTIONS = [
  "Can a new website help generate more business?",
  "How much does a website or digital project cost?",
  "How long does it take to launch a project?",
  "What happens if I need changes after launch?",
  "Can you improve my existing website?",
  "Can Webixus handle the entire digital journey?",
  "How do we get started?",
];

// [file, left] — rows sit 240px apart on the 1920px canvas.
const LOGOS_ROW_1: [string, number][] = [
  ["a3e50", 86.89],
  ["ec112", 326.89],
  ["d90a3", 566.89],
  ["9e338", 806.89],
  ["3ca18", 1046.89],
  ["3b5e4", 1286.89],
  ["64acd", 1526.89],
  ["3cd97", 1766.89],
];
const LOGOS_ROW_2: [string, number][] = [
  ["6313e", -253.11],
  ["c1227", -13.11],
  ["e1dfd", 226.89],
  ["a511d", 466.89],
  ["c2049", 706.89],
  ["c53dc", 946.89],
  ["d0a98", 1186.89],
  ["4367a", 1426.89],
  ["a14b5", 1666.89],
];

const SHAPES = [
  { f: "bc991", l: 276.1, t: 465.65, w: 151.82, h: 377.79 },
  { f: "19cf0", l: 210.62, t: 465.65, w: 107.28, h: 194.83 },
  { f: "25b7f", l: 241.15, t: 465.65, w: 131.77, h: 286.06 },
];

export default function Faq() {
  return (
    <section className="relative w-full overflow-hidden px-6 py-16 lg:h-[1538px] lg:p-0">
      {/* Faint brand shape */}
      {SHAPES.map((s) => (
        <Image
          key={s.f}
          src={`/assets/faq/shape-${s.f}.svg`}
          alt=""
          width={s.w}
          height={s.h}
          unoptimized
          className="pointer-events-none absolute hidden max-w-none opacity-10 lg:block"
          style={{ left: s.l, top: s.t, width: s.w, height: s.h }}
        />
      ))}

      <span className="flex h-16 w-[174px] items-center justify-center rounded-[40px] bg-lime text-[20px] leading-5 text-[#0a0a0a] lg:absolute lg:left-[201px] lg:top-[150px]">
        Our Faqs
      </span>

      <h2 className="mt-8 font-display text-[clamp(34px,2.9vw,56px)] capitalize leading-[1.18] tracking-[-0.036em] lg:absolute lg:left-[200px] lg:top-[244px] lg:mt-0 lg:w-[579px]">
        Everything You Need to Know Before We Build.
      </h2>

      <ul className="mt-10 lg:absolute lg:left-[567px] lg:top-[415px] lg:mt-0 lg:w-[1152px]">
        {QUESTIONS.map((q) => (
          <li key={q} className="border-t border-[#e2e2e2]">
            <button
              type="button"
              className="relative flex h-[63.3px] w-full items-center pl-[19.5px] pr-[60px] text-left text-[clamp(16px,1.15vw,22px)] text-[#222]"
            >
              {q}
              <Image
                src="/assets/faq/chevron.svg"
                alt=""
                width={13.15}
                height={7.31}
                unoptimized
                className="absolute right-[25.4px] top-[28.4px]"
              />
            </button>
          </li>
        ))}
      </ul>

      {/* Technology logos, faded on both sides */}
      <div className="pointer-events-none absolute left-0 top-[1087px] hidden h-[214px] w-full lg:block">
        {LOGOS_ROW_1.map(([f, left]) => (
          <Image
            key={f}
            src={`/assets/logos/wp-${f}.png`}
            alt=""
            width={200}
            height={75}
            className="absolute top-0 h-[75px] w-[200px] object-cover opacity-30"
            style={{ left }}
          />
        ))}
        {LOGOS_ROW_2.map(([f, left]) => (
          <Image
            key={f}
            src={`/assets/logos/wp-${f}.png`}
            alt=""
            width={200}
            height={75}
            className="absolute top-[115px] h-[75px] w-[200px] object-cover opacity-30"
            style={{ left }}
          />
        ))}
        <div className="absolute left-0 top-0 h-full w-[510px] bg-gradient-to-r from-cream to-transparent" />
        <div className="absolute right-0 top-0 h-full w-[510px] bg-gradient-to-l from-cream to-transparent" />
      </div>

      <div className="relative mx-auto mt-16 flex size-[300px] items-center justify-center rounded-full border-[1.34px] border-dashed border-[#c9d1d1] bg-white/10 backdrop-blur-[5px] lg:absolute lg:left-[745px] lg:top-[958px] lg:mt-0 lg:size-[430px]">
        <p className="w-[86%] text-center font-display text-[clamp(28px,2.3vw,44px)] capitalize leading-[1.18] text-black">
          Whatever <span>your website runs on.</span> We speak it.
        </p>
      </div>
    </section>
  );
}
