import type { LucideIcon } from "lucide-react";

/**
 * The How We Work card, reusable: a calm cream card with a hairline edge, a thin icon at the top, a serif title
 * and one short line at the bottom. One card can be highlighted. Each card tints softly on hover.
 * Used by How We Work (About) and the AI Growth System section (Home).
 */
/** color: the card's own soft background (it then deepens a little on hover). Without it the card is cream */
export type StepCard = { icon: LucideIcon; title: string; text: string; highlight?: boolean; color?: string; hover?: string };

// Soft hover tints, one per card: light blue, yellow, pink, green
const TINTS = ["#eaf2fb", "#fdf6dc", "#fcebee", "#eaf6e0"];

/** compact: shorter cards with the text right under the title, for sections that should read quickly */
export default function StepCards({ cards, className = "", compact = false }: { cards: StepCard[]; className?: string; compact?: boolean }) {
  const cols = cards.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3";
  return (
    <ul className={`grid grid-cols-1 gap-5 sm:gap-[30px] ${cols} ${className}`}>
      {cards.map(({ icon: Icon, title, text, highlight, color, hover }, i) => (
        <li
          key={title}
          data-reveal
          data-reveal-delay={i * 120}
          style={{ ["--tint" as string]: hover ?? TINTS[i % 4], ...(color ? { ["--card" as string]: color } : {}) }}
          className={`tint-card flex flex-col rounded-[20px] border border-[#fbfef3] px-[30px] pb-8 pt-10 ${compact ? "" : "lg:min-h-[374px]"} ${color ? "bg-[var(--card)]" : highlight ? "bg-[#fbfef3]" : "bg-cream"}`}
        >
          <Icon className="size-[40px] text-[#0a0a0a]" strokeWidth={1.25} aria-hidden />
          <h3 className={`font-serif text-[32px] font-medium leading-[1.15] tracking-[-0.012em] lg:text-[36px] ${compact ? "mt-8" : "mt-10 lg:mt-[60px]"}`}>{title}</h3>
          <p className={`mt-4 text-[16px] leading-6 ${compact ? "lg:text-[17px] lg:leading-[27px]" : "lg:mt-auto lg:pt-10"}`}>{text}</p>
        </li>
      ))}
    </ul>
  );
}
