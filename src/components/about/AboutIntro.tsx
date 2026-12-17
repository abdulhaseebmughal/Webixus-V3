import { Compass, Eye } from "lucide-react";
import { CHAPTERS, MISSION, VISION, WHO_FACTS } from "@/data/about";
import ChapterPill from "@/components/about/ChapterPill";

const H2 = "font-display text-[clamp(34px,2.9vw,56px)] leading-[1.1] tracking-[-0.03em] lg:text-[56px]";

// The four fact tiles: the same soft tints the site uses for cards
const TILES = ["bg-white", "bg-[#eaf6e0]", "bg-[#f0f1fe]", "bg-[#fdf6dc]"] as const;

/**
 * About, right under the hero. First the seven questions a visitor brings (each jumps to its answer), then chapter 01:
 * who we are in one sentence with four confirmed facts beside it, then our vision and mission.
 */
export default function AboutIntro() {
  return (
    <section
      data-tour="story"
      id="who"
      className="relative z-10 -mt-[66px] w-full scroll-mt-24 rounded-t-[50px] bg-cream px-6 pb-20 pt-[72px] lg:px-[200px] lg:pb-[130px] lg:pt-[120px]"
    >
      {/* The seven questions, in the order the page answers them */}
      <div className="mx-auto max-w-[900px] text-center">
        <p data-reveal className="text-[14px] font-semibold uppercase tracking-[0.18em] text-black/50">
          On this page
        </p>
        <h2 data-reveal data-reveal-delay="100" className={`mt-4 ${H2}`}>
          Seven Questions. Seven Clear Answers.
        </h2>
        <p data-reveal data-reveal-delay="200" className="mx-auto mt-5 max-w-[640px] text-[18px] leading-[28px] text-black/70">
          Everything people ask before they work with us. Read it in order or jump to the one you need.
        </p>
      </div>

      <ol className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:mt-14 lg:grid-cols-7 lg:gap-4">
        {CHAPTERS.map((c, i) => (
          <li key={c.id} data-reveal data-reveal-delay={i * 60} className="last:col-span-2 sm:last:col-span-3 lg:last:col-span-1">
            <a
              href={`#${c.id}`}
              className="group flex h-full min-h-[132px] flex-col justify-between gap-5 rounded-[20px] border border-black/10 bg-white/70 p-5 transition-colors duration-300 hover:border-transparent hover:bg-lime lg:min-h-[176px] lg:p-6"
            >
              <span className="font-display text-[38px] leading-none text-black/25 transition-colors duration-300 group-hover:text-black lg:text-[44px]">
                {c.n}
              </span>
              <span className="text-[16px] leading-[22px] text-black lg:text-[17px] lg:leading-[24px]">{c.q}</span>
            </a>
          </li>
        ))}
      </ol>

      {/* 01 Who we are */}
      <div className="mt-20 grid gap-10 border-t border-black/10 pt-16 lg:mt-[110px] lg:grid-cols-[minmax(0,1fr)_660px] lg:gap-[90px] lg:pt-[100px]">
        <div>
          <ChapterPill id="who" />
          <h2 data-reveal data-reveal-delay="100" className={`mt-8 max-w-[760px] ${H2}`}>
            We Are the AI Company for People Who Work for Themselves.
          </h2>
          <p data-reveal data-reveal-delay="200" className="mt-6 max-w-[660px] text-[18px] leading-[30px] text-black/70">
            Consultants and coaches and founders and advisors and every expert who runs their work alone. You are great at the work. We build the AI that gets you found and answers your visitors in your voice and books the right clients.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {WHO_FACTS.map((f, i) => (
            <li key={f.label} data-reveal data-reveal-delay={i * 100} className={`rounded-[20px] p-7 shadow-[0_4px_14px_rgba(0,0,0,0.04)] ${TILES[i]}`}>
              <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[#5d7f45]">{f.label}</p>
              <p className="mt-3 font-display text-[42px] leading-none tracking-[-0.02em]">{f.big}</p>
              <p className="mt-4 text-[16px] leading-[25px] text-[#191a16]">{f.text}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* Our vision and our mission, side by side */}
      <div className="mt-10 grid gap-4 lg:mt-14 lg:grid-cols-2 lg:gap-6">
        {[
          { ...VISION, Icon: Eye },
          { ...MISSION, Icon: Compass },
        ].map(({ title, lines, Icon }, i) => (
          <article key={title} data-reveal data-reveal-delay={i * 120} className="flex flex-col gap-5 rounded-[24px] border border-black/10 bg-white p-7 sm:flex-row lg:gap-7 lg:p-10">
            <span aria-hidden className="flex size-14 shrink-0 items-center justify-center rounded-full bg-lime">
              <Icon className="size-6" strokeWidth={1.7} />
            </span>
            <div>
              <h3 className="font-serif text-[30px] font-medium leading-[38px] tracking-[-0.012em]">{title}</h3>
              {lines.map((l) => (
                <p key={l} className="mt-3 text-[17px] leading-[28px] text-black/70">
                  {l}
                </p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
