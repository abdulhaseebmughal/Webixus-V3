"use client";

import dynamic from "next/dynamic";
import { Component, type ReactNode, useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import BotChat from "@/components/BotChat";
import type { BotLook } from "@/data/page-bots";
import { toyFor } from "@/data/toys";
import { canWebGL } from "@/lib/webgl";

const RobotHero = dynamic(() => import("@/components/ui/robot-hero"), { ssr: false });

// The robot changes mood on a slow loop: its screen colour and the line above it (the lines come from its page bot).
// Every page has its own toy: body colour, screen colours and head piece (src/data/toys.ts)

const noSubscribe = () => () => {};

/**
 * If the 3D robot fails anyway (for example the browser has no 3D contexts left), the flat robot takes its place.
 * Without this one failed 3D view took the whole page down.
 */
class Guard extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    console.warn("The 3D robot is off on this device:", error);
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/**
 * The robot as a flat drawing, for browsers that cannot draw 3D (hardware acceleration off or a blocked graphics card).
 * Same toy colours and the same tap to chat
 */
function FlatRobot({ body, accent, screen, onActivate }: { body: string; accent: string; screen: string; onActivate: () => void }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <button type="button" onClick={onActivate} aria-label="Chat with the robot" className="robot-bob rounded-full transition-transform duration-200 hover:scale-[1.03]">
        <svg viewBox="0 0 48 48" className="size-[210px] lg:size-[280px]" aria-hidden>
          <path d="M17.5 9 15.5 4M30.5 9l2-5" stroke="#9a9a9a" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="15.3" cy="3.6" r="1.4" fill={accent} />
          <circle cx="32.7" cy="3.6" r="1.4" fill={accent} />
          <circle cx="24" cy="38" r="9.5" fill={body} stroke="#9a9a9a" strokeWidth="0.6" />
          <rect x="15.5" y="26.5" width="17" height="3.6" rx="1.8" fill="#8c8c8c" />
          <rect x="8.2" y="14.5" width="4" height="8" rx="2" fill="#dcdcdc" stroke="#9a9a9a" strokeWidth="0.8" />
          <rect x="35.8" y="14.5" width="4" height="8" rx="2" fill="#dcdcdc" stroke="#9a9a9a" strokeWidth="0.8" />
          <circle cx="24" cy="18" r="11" fill="#0a0a0a" stroke={accent} strokeWidth="1.6" />
          <rect x="18.6" y="14.6" width="3.6" height="6" rx="1.8" fill="none" stroke={screen} strokeWidth="1.3" style={{ transition: "stroke 0.6s ease" }} />
          <rect x="25.8" y="14.6" width="3.6" height="6" rx="1.8" fill="none" stroke={screen} strokeWidth="1.3" style={{ transition: "stroke 0.6s ease" }} />
        </svg>
      </button>
    </div>
  );
}

const PLACE = "absolute inset-x-0 bottom-[70px] h-[380px] lg:-top-[30px] lg:bottom-[96px] lg:left-auto lg:right-0 lg:h-auto lg:w-[48%]";

/**
 * The robot on the right of a page hero. Tap it to open its chat in the centre of the screen. Each page has its own bot.
 * className places it somewhere else (for example inside a panel); by default it sits on the right of the hero.
 */
export default function HeroRobot({ bot, className = PLACE }: { bot: BotLook; className?: string }) {
  const [mood, setMood] = useState(0);
  const [open, setOpen] = useState(false);
  // Checked in the browser only. The server draws nothing here (the 3D robot loads in the browser)
  const webgl = useSyncExternalStore(noSubscribe, canWebGL, () => true);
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
        {(() => {
          const flat = <FlatRobot body={toy.body} accent={toy.accent} screen={m.color} onActivate={activate} />;
          return webgl ? (
            <Guard fallback={flat}>
              <RobotHero className="absolute inset-0" color={toy.body} hat={toy.hat} accent={toy.accent} pantallaColor={m.color} scale={1.6} onActivate={activate} />
            </Guard>
          ) : (
            flat
          );
        })()}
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
