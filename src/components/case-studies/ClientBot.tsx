"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import FuzzyCritter, { type CritterEyes, type CritterShape } from "@/components/ui/fuzzy-critter";

const CritterChat = dynamic(() => import("@/components/CritterChat"), { ssr: false });

export type ClientBotProps = {
  /** Chat scope on /api/critter, such as jeanette or case:tabiri-augustus */
  scope: string;
  /** Who the guide talks about, shown at the top of the chat */
  title: string;
  label: string;
  look: { shape: CritterShape; colors: [string, string]; eyes: CritterEyes; eyeColor: string; scale: number; tint: string };
  /** The two lines of the speech bubble */
  bubble: [string, string];
  /** Accessible name of the mascot button */
  ariaLabel: string;
  greeting: string;
  suggestions: string[];
  seed?: number;
};

/**
 * A fluffy guide that lives in the story of one client and knows only that client. Its eyes follow the cursor, it
 * floats gently, and pressing it opens a chat scoped to that client (see /api/critter).
 */
export default function ClientBot({ scope, title, label, look, bubble, ariaLabel, greeting, suggestions, seed = 11 }: ClientBotProps) {
  const [chat, setChat] = useState(false);
  const [size, setSize] = useState<number | null>(null);

  // One mascot, sized for the screen it is on
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const set = () => setSize(mq.matches ? 360 : window.innerWidth < 640 ? 190 : 240);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  return (
    <div className="relative flex h-full min-h-[300px] w-full items-center justify-center lg:min-h-[420px]">
      {size && (
        <div className="float-slow relative" style={{ width: size, height: Math.round(size * 1.3) }}>
          <FuzzyCritter
            key={size}
            shape={look.shape}
            colors={look.colors}
            eyes={look.eyes}
            eyeColor={look.eyeColor}
            scale={look.scale}
            fur={1.35}
            gaze={2.6}
            strands={size >= 300 ? 13000 : 7000}
            size={size}
            seed={seed}
            onActivate={() => setChat(true)}
            label={ariaLabel}
            className="left-0 top-0"
          />
        </div>
      )}
      {!chat && size && (
        <div aria-hidden className="pointer-events-none absolute right-3 top-4 lg:right-6 lg:top-8">
          <div className="crit-bubble whitespace-nowrap" style={{ fontSize: 15 }}>
            <span className="crit-slot"><span className="crit-dots"><i /><i /><i /></span></span>
            <span className="crit-slot">{bubble[0]}</span>
            <span className="crit-slot"><span className="crit-dots"><i /><i /><i /></span></span>
            <span className="crit-slot">{bubble[1]}</span>
          </div>
        </div>
      )}
      {chat && (
        <CritterChat
          solution={{ id: scope, title, label }}
          tint={look.tint}
          look={{ shape: look.shape, eyes: look.eyes, colors: look.colors, scale: look.scale }}
          greeting={greeting}
          suggestions={suggestions}
          onClose={() => setChat(false)}
        />
      )}
    </div>
  );
}
