import React from "react";
import { cn } from "@/lib/utils";

/**
 * One card. With imageUrl it is a picture card with its words over a dark fade at the bottom;
 * without one it is a plain card on its own soft tone, with an optional line of text.
 */
export interface CardItem {
  id: string | number;
  title: string;
  subtitle: string;
  imageUrl?: string;
  /** A longer line under the title (plain cards) */
  text?: string;
  /** Background classes for a plain card, such as "bg-[#fbe6ee]" */
  tone?: string;
}

export interface HoverRevealCardsProps {
  items: CardItem[];
  className?: string;
  cardClassName?: string;
}

/**
 * The hover reveal, for any set of cards: put REVEAL_GROUP on the container and REVEAL_ITEM on each card.
 * While the pointer (or keyboard focus) is in the set every card steps back a little, softens and blurs, and the one
 * under the pointer comes forward. Only transform, opacity and filter move, so it stays smooth; it is turned off for
 * people who ask for reduced motion. The group is named so it never mixes with other hover groups on the page.
 */
export const REVEAL_GROUP = "group/reveal";
export const REVEAL_ITEM = cn(
  "relative transition-[transform,opacity,filter,background-color] duration-500 ease-in-out will-change-transform",
  // Everything steps back while the set is hovered or holds focus...
  "group-hover/reveal:scale-[0.97] group-hover/reveal:opacity-60 group-hover/reveal:blur-[2px]",
  "group-focus-within/reveal:scale-[0.97] group-focus-within/reveal:opacity-60 group-focus-within/reveal:blur-[2px]",
  // ...and the card under the pointer or focus comes forward, above its neighbours.
  "hover:z-10 hover:!scale-105 hover:!opacity-100 hover:!blur-none",
  "focus-visible:z-10 focus-visible:!scale-105 focus-visible:!opacity-100 focus-visible:!blur-none",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/25 focus-visible:ring-offset-2",
  "motion-reduce:!scale-100 motion-reduce:!blur-none motion-reduce:transition-opacity"
);

/** A grid of cards with the hover reveal above. */
const HoverRevealCards: React.FC<HoverRevealCardsProps> = ({ items, className, cardClassName }) => {
  return (
    <div role="list" className={cn(REVEAL_GROUP, "grid w-full grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4", className)}>
      {items.map((item) => (
        <div
          key={item.id}
          role="listitem"
          aria-label={item.imageUrl ? `${item.title} · ${item.subtitle}` : undefined}
          tabIndex={0}
          className={cn(
            REVEAL_ITEM,
            "overflow-hidden rounded-xl",
            item.imageUrl ? "h-80 cursor-pointer bg-cover bg-center" : item.tone ?? "bg-white",
            cardClassName
          )}
          style={item.imageUrl ? { backgroundImage: `url(${item.imageUrl})` } : undefined}
        >
          {item.imageUrl ? (
            <>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 text-white">
                <p className="text-sm font-light uppercase tracking-widest opacity-80">{item.subtitle}</p>
                <h3 className="mt-1 text-2xl font-semibold">{item.title}</h3>
              </div>
            </>
          ) : (
            <>
              {item.subtitle && <span className="mb-5 block text-[14px] font-semibold tracking-[0.1em] text-black/45">{item.subtitle}</span>}
              <h3 className="text-[18px] font-semibold text-black lg:text-[22px]">{item.title}</h3>
              {item.text && <p className="mt-2 text-[15px] leading-[24px] text-[#3f433e] lg:text-[17px] lg:leading-[27px]">{item.text}</p>}
            </>
          )}
        </div>
      ))}
    </div>
  );
};

export default HoverRevealCards;
