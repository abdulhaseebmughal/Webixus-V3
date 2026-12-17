import { Check } from "lucide-react";
import { WORK_STEPS } from "@/data/about";
import Eyebrow, { H2 } from "@/components/about/Eyebrow";

/**
 * About: what happens after you say yes. The four steps in one row with a line through them (down on phones). No
 * numbers: the line shows the order. The last step is the strongest trust line, so its stop is lime and its key
 * sentence is marked like a highlighter.
 */
export default function AboutSteps() {
  return (
    <section data-tour="process" id="how-we-work" className="w-full scroll-mt-24 bg-white px-6 py-16 lg:px-[200px] lg:py-[120px]">
      <Eyebrow>How we work</Eyebrow>
      <h2 data-reveal data-reveal-delay="100" className={`mt-5 max-w-[900px] ${H2}`}>
        From Your First Question to Booked Calls in Four Steps
      </h2>

      <ol className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-4 lg:gap-8">
        {WORK_STEPS.map((s, i) => {
          const last = i === WORK_STEPS.length - 1;
          return (
            <li key={s.title} data-reveal data-reveal-delay={i * 120} className="relative pl-12 lg:pl-0 lg:pt-14">
              {/* The line to the next stop: down on phones (across the 40px gap) and across on desktop (the 32px gap) */}
              {!last && (
                <span
                  aria-hidden
                  className="absolute left-[11px] top-[17px] h-[calc(100%+40px)] w-px bg-black/20 lg:left-3 lg:top-[11px] lg:h-px lg:w-[calc(100%+32px)]"
                />
              )}
              <span
                aria-hidden
                className={`absolute left-0 top-[5px] flex size-6 items-center justify-center rounded-full lg:top-0 ${last ? "bg-lime" : "border border-black/25 bg-white"}`}
              >
                {last ? <Check className="size-3.5" strokeWidth={3} /> : <span className="size-2 rounded-full bg-black/60" />}
              </span>
              <h3 className="font-serif text-[26px] font-medium leading-[34px] tracking-[-0.012em] lg:text-[30px] lg:leading-[36px]">{s.title}</h3>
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
