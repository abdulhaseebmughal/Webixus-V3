"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import BotChat from "@/components/BotChat";
import ServiceToy, { ASK_TOY_EVENT, ToyGlyph } from "@/components/ServiceToy";
import type { BotLook } from "@/data/page-bots";

/**
 * The service's own fuzzy toy in the hero of its page (src/data/service-toys.ts), in place of the robot. It is the AI
 * trained on that one service: tap it and its chat opens (/api/critter with page:<slug>). Its short lines float above
 * it one after another, like the robot's did.
 */
export default function HeroToy({ bot, className = "" }: { bot: BotLook; className?: string }) {
  const [mood, setMood] = useState(0);
  const [open, setOpen] = useState(false);
  const opening = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const id = setInterval(() => setMood((m) => (m + 1) % bot.moods.length), 4200);
    return () => clearInterval(id);
  }, [bot.moods.length]);
  useEffect(() => () => void (opening.current && clearTimeout(opening.current)), []);
  // The Ask our AI button further down the page opens this same chat
  useEffect(() => {
    const onAsk = () => setOpen(true);
    window.addEventListener(ASK_TOY_EVENT, onAsk);
    return () => window.removeEventListener(ASK_TOY_EVENT, onAsk);
  }, []);

  // A short beat so the hop shows before the chat arrives
  const activate = useCallback(() => {
    if (opening.current) return;
    opening.current = setTimeout(() => {
      opening.current = null;
      setOpen(true);
    }, 350);
  }, []);
  const close = useCallback(() => setOpen(false), []);
  const label = `Ask the ${bot.name.replace(/ Bot$/, "")} toy a question`;

  return (
    <>
      <div className={className}>
        {/* A soft light floor under the toy, so it stands on the dark panel */}
        <div aria-hidden className="pointer-events-none absolute bottom-[9%] left-1/2 h-[56px] w-[46%] -translate-x-1/2 rounded-[50%] bg-white/[0.07] blur-2xl lg:bottom-[14%] lg:h-[80px] lg:w-[50%]" />
        <ServiceToy slug={bot.id} size={180} onActivate={activate} label={label} className="bottom-[10%] left-1/2 -translate-x-1/2 lg:hidden" />
        <ServiceToy slug={bot.id} size={260} onActivate={activate} label={label} className="bottom-[15%] left-1/2 hidden -translate-x-1/2 lg:block" />
        <p
          key={mood}
          className="mood-line pointer-events-none absolute left-1/2 top-[5%] z-30 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-5 py-2.5 text-[15px] font-medium text-black lg:top-[10%] lg:text-[17px]"
        >
          {bot.moods[mood % bot.moods.length]}
        </p>
      </div>
      {open && <BotChat bot={bot} avatar={<ToyGlyph slug={bot.id} />} onClose={close} />}
    </>
  );
}
