import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { PROOF_STRIP } from "@/data/about";
import { CASE_STUDIES } from "@/lib/case-studies";
import { VOICES } from "@/data/client-voices";

/**
 * About: the numbers strip right under the hero. Like the first section on the other inner pages it has a rounded top
 * that slides over the bottom of the dark hero. Four numbers side by side (two by two on phones), each one true:
 * the confirmed ones from src/data/about.ts and two counted from what the site itself shows (the case studies and the
 * client voices), so they stay right when one is added. Those two open the page a visitor can check.
 * A number Abdul has not confirmed yet stays hidden.
 */
export default function AboutProofStrip() {
  const fixed = PROOF_STRIP.filter((p): p is { value: string; label: string } => Boolean(p.value));
  const items: { value: string; label: string; href?: string }[] = [
    fixed[0],
    { value: String(CASE_STUDIES.length), label: "Case studies", href: "/case-studies" },
    { value: String(VOICES.filter((v) => v.approvedForPublication).length), label: "Client voices", href: "/client-voices" },
    ...fixed.slice(1),
  ].filter(Boolean);

  return (
    <section
      aria-label="Webixus in numbers"
      className="relative z-10 -mt-[66px] w-full rounded-t-[50px] bg-cream px-6 pb-12 pt-[64px] lg:px-[200px] lg:pb-16 lg:pt-[96px]"
    >
      <ul className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-flow-col lg:auto-cols-fr lg:gap-x-10">
        {items.map((p, i) => {
          const body = (
            <>
              <span className="block font-display text-[52px] leading-none tracking-[-0.02em] text-[#0a0a0a] [font-variant-numeric:lining-nums] lg:text-[72px]">{p.value}</span>
              <span className="mt-3 flex items-center gap-1 text-[15px] text-black/60 lg:text-[17px]">
                {p.label}
                {p.href && <ArrowUpRight className="size-4 opacity-60 transition-opacity group-hover:opacity-100" aria-hidden />}
              </span>
            </>
          );
          return (
            <li key={p.label} data-reveal data-reveal-delay={i * 100} className="border-l border-black/15 pl-5 lg:pl-8">
              {p.href ? (
                <Link href={p.href} className="group block">
                  {body}
                </Link>
              ) : (
                body
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
