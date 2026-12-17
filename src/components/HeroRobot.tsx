"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import BotChat from "@/components/BotChat";
import type { BotLook } from "@/data/page-bots";
import { toyFor } from "@/data/toys";

const RobotHero = dynamic(() => import("@/components/ui/robot-hero"), { ssr: false });

// The robot changes mood on a slow loop: its screen colour and the line above it (the lines come from its page bot).
// Every page has its own toy: body colour, screen colours and head piece (src/data/toys.ts)

const PLACE = "absolute inset-x-0 bottom-[70px] h-[380px] lg:-top-[30px] lg:bottom-[96px] lg:left-auto lg:right-0 lg:h-auto lg:w-[48%]";

/**
 * The robot on the right of a page hero. Tap it to open its chat in the centre of the screen. Each page has its own bot.
 * className places it somewhere else (for example inside a panel); by default it sits on the right of the hero.
 */
export default function HeroRobot({ bot, className = PLACE }: { bot: BotLook; className?: string }) {
  const [mood, setMood] = useState(0);
  const [open, setOpen] = useState(false);
  const opening = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const id = setInterval(() => setMood((m) => (m + 1) % bot.moods.length), 4200);
    return () => clearInterval(id);
  }, [bot.moods.length]);
  useEffect(() => () => void (opening.current && clearTimeout(opening.current)), []);

  // A short beat so the heart eyes show before the popup arrives
  const activate = useCallback(() => {
    if (opening.current) return;
    opening.current = setTimeout(() => {
      opening.current = null;
      setOpen(true);
    }, 450);
  }, []);

  const toy = toyFor(bot.id);
  const m = { color: toy.screens[mood % toy.screens.length], line: bot.moods[mood % bot.moods.length] };

  return (
    <>
      <div className={className}>
        <RobotHero className="absolute inset-0" color={toy.body} hat={toy.hat} accent={toy.accent} pantallaColor={m.color} scale={1.6} onActivate={activate} />
        <p
          key={mood}
          className="mood-line pointer-events-none absolute left-1/2 top-[4%] -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-5 py-2.5 text-[15px] font-medium text-black lg:top-[12%] lg:text-[17px]"
        >
          {m.line}
        </p>
      </div>
      {open && <BotChat bot={bot} onClose={() => setOpen(false)} />}
    </>
  );
}
