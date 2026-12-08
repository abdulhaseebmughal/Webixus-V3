import type { LucideIcon } from "lucide-react";
import ClayPress from "@/components/ClayPress";

/**
 * Goal, Problem, Solution as three soft clay cards. Each card has its own light colour and a folded tab in the
 * top right corner that holds the icon. On hover the card gives a little like clay: it sinks where the cursor presses, tilts gently
 * toward that point and its tab casts a deeper shadow (ClayPress). No numbers on the cards (site rule).
 */
export type ClayStep = {
  icon: LucideIcon;
  title: string;
  text: string;
  /** card colour */
  card: string;
  /** icon colour, a deeper tone of the card */
  ink: string;
};

export default function ClaySteps({ steps, className = "" }: { steps: ClayStep[]; className?: string }) {
  return (
    <ul className={`grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-[30px] ${className}`}>
      {steps.map(({ icon: Icon, title, text, card, ink }, i) => (
        <li key={title} data-reveal data-reveal-delay={i * 120} className="clay-step relative">
          <ClayPress
            style={{ ["--card" as string]: card, ["--ink" as string]: ink }}
            className="clay-card flex min-h-[250px] flex-col px-7 pb-8 pt-[112px] lg:min-h-[340px] lg:px-10 lg:pb-11 lg:pt-[150px]"
          >
            <span aria-hidden className="clay-fold">
              <Icon className="size-7 lg:size-9" strokeWidth={1.4} />
            </span>
            {/* Regular weight, with the slow green wave (globals.css .ink-flow) on the word itself. Each card starts a
                little later, so the wave moves on from card to card */}
            <h3 className="clay-lift font-serif text-[48px] font-normal leading-none tracking-[-0.03em] lg:text-[70px]">
              <span className="ink-flow" style={{ animationDelay: `${i * 0.6}s` }}>
                {title}
              </span>
            </h3>
            <p className="clay-lift mt-4 max-w-[360px] text-pretty text-[16px] leading-[25px] text-black/75 lg:mt-5 lg:text-[20px] lg:leading-[30px]">
              {text}
            </p>
          </ClayPress>
        </li>
      ))}
    </ul>
  );
}
