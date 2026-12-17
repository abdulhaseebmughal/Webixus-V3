import { PROOF_STRIP } from "@/data/about";

/**
 * About: the numbers strip right under the hero. Numbers only. Like the first section on the other inner pages it has a
 * rounded top that slides over the bottom of the dark hero. A number Abdul has not confirmed yet stays hidden.
 */
export default function AboutProofStrip() {
  const items = PROOF_STRIP.filter((p) => p.value);
  if (!items.length) return null;
  return (
    <section
      aria-label="Webixus in numbers"
      className="relative z-10 -mt-[66px] w-full rounded-t-[50px] bg-cream px-6 pb-12 pt-[72px] lg:px-[200px] lg:pb-16 lg:pt-[96px]"
    >
      <ul className="flex flex-wrap justify-center gap-x-20 gap-y-8 text-center lg:gap-x-[160px]">
        {items.map((p, i) => (
          <li key={p.label} data-reveal data-reveal-delay={i * 100}>
            <p className="font-display text-[56px] leading-none tracking-[-0.02em] text-[#0a0a0a] [font-variant-numeric:lining-nums] lg:text-[72px]">{p.value}</p>
            <p className="mt-3 text-[15px] text-black/60 lg:text-[17px]">{p.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
