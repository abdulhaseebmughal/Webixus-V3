import Image from "next/image";
import { Check } from "lucide-react";
import { FOUNDER, WORK_STEPS } from "@/data/about";
import Eyebrow, { H2 } from "@/components/about/Eyebrow";

/**
 * About: what happens after you say yes. Four panels in one row (stacked on phones), each with a small picture of that
 * step and its text below. No numbers: the order is left to right. The pictures only show what really happens:
 * the Growth Check starts with who you are (the same roles and stages as the real check), the first call is with
 * Abdul, the build does what the step text says, and nothing goes live until you switch it on.
 * They play once when the step scrolls into view (globals.css, .step-*); with reduced motion they show the end state.
 */

const card = "w-full max-w-[260px] rounded-[18px] bg-white p-4 shadow-[0_10px_30px_rgba(0,0,0,0.06)]";

function GrowthCheckPic() {
  return (
    <div className={card}>
      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-black/45">First tell us who you are</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {["Advisor", "Founder", "Coach"].map((r) => (
          <span key={r} className={`rounded-full border px-3 py-1 text-[13px] ${r === "Founder" ? "step-pick border-lime bg-lime" : "border-black/15"}`}>
            {r}
          </span>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-4 gap-1.5">
        {["Role", "Goal", "Problem", "Plan"].map((t, i) => (
          <span key={t}>
            <span className="block h-1 overflow-hidden rounded-full bg-black/10">{i === 0 && <span className="step-fill block h-full bg-lime" />}</span>
            <span className="mt-1.5 block text-[11px] text-black/50">{t}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function FirstCallPic() {
  return (
    <div className={`${card} flex items-center gap-3`}>
      <span className="relative size-11 shrink-0 overflow-hidden rounded-full">
        <Image src={FOUNDER.photo} alt="" fill sizes="44px" className="object-cover" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[14px] font-semibold leading-5">Abdul Haseeb</span>
        <span className="block text-[12px] leading-4 text-black/55">First call</span>
      </span>
      <span className="step-wave flex h-9 shrink-0 items-center gap-[3px] rounded-full bg-lime px-2.5">
        {[0, 1, 2, 3].map((i) => (
          <i key={i} className="block h-4 w-[3px] rounded-full bg-black" style={{ animationDelay: `${i * 0.13}s` }} />
        ))}
      </span>
    </div>
  );
}

function BuildPic() {
  return (
    <ul className={`${card} space-y-3`}>
      {["Gets you found", "Answers in your voice", "Books the right clients"].map((t, i) => (
        <li key={t} className="flex items-center gap-2.5 text-[14px] leading-5">
          <span className="relative size-5 shrink-0 rounded-full border border-black/20">
            <span className="step-tick absolute -inset-px flex items-center justify-center rounded-full bg-lime" style={{ transitionDelay: `${0.8 + i * 0.45}s` }}>
              <Check className="size-3" strokeWidth={3} />
            </span>
          </span>
          {t}
        </li>
      ))}
    </ul>
  );
}

function ApprovePic() {
  return (
    <div className={card}>
      <div className="flex items-center justify-between">
        <span className="text-[14px] font-semibold">Go live</span>
        <span className="step-switch relative h-7 w-12 rounded-full bg-lime">
          <span className="step-knob absolute left-[23px] top-[3px] size-[22px] rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.25)]" />
        </span>
      </div>
      <span className="mt-3 grid text-[13px] leading-5">
        <span className="step-off col-start-1 row-start-1 text-black/50">Waiting for your yes</span>
        <span className="step-on col-start-1 row-start-1 flex items-center gap-1.5 font-semibold">
          <span className="size-2 rounded-full bg-[#2fa84f]" />
          Live
        </span>
      </span>
    </div>
  );
}

const PICS = [GrowthCheckPic, FirstCallPic, BuildPic, ApprovePic];

export default function AboutSteps() {
  return (
    <section data-tour="process" id="how-we-work" className="w-full scroll-mt-24 bg-white px-6 py-16 lg:px-[200px] lg:py-[120px]">
      <Eyebrow>How we work</Eyebrow>
      <h2 data-reveal data-reveal-delay="100" className={`mt-5 max-w-[900px] ${H2}`}>
        From Your First Question to Booked Calls in Four Steps
      </h2>

      <ol className="mt-12 grid gap-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-5">
        {WORK_STEPS.map((s, i) => {
          const Pic = PICS[i];
          return (
            <li key={s.title} data-reveal data-reveal-delay={i * 120}>
              {Pic && (
                <div aria-hidden className="flex h-[200px] items-center justify-center rounded-[24px] bg-cream px-5 lg:h-[230px]">
                  <Pic />
                </div>
              )}
              <h3 className="mt-6 font-serif text-[26px] font-medium leading-[34px] tracking-[-0.012em] lg:mt-7 lg:text-[30px] lg:leading-[36px]">{s.title}</h3>
              <p className="mt-3 max-w-[340px] text-[17px] leading-[27px] text-black/70">
                {s.mark && (
                  <>
                    <span className="bg-lime box-decoration-clone px-1 font-semibold text-black">{s.mark}</span>{" "}
                  </>
                )}
                <span>{s.text}</span>
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
