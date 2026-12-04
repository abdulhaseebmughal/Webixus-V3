"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import AboutBotChat from "@/components/AboutBotChat";

const RobotHero = dynamic(() => import("@/components/ui/robot-hero"), { ssr: false });

// The robot changes mood on a slow loop: its screen colour and the line above it
const MOODS = [
  { color: "#00ffc6", line: "Hi there I am the Webixus bot" },
  { color: "#7ce577", line: "Ask me anything about our story" },
  { color: "#bcea3e", line: "Curious about the team behind us" },
  { color: "#f4ffc7", line: "I know this whole page so tap me" },
  { color: "#7ce577", line: "Want to hear our vision" },
];

/** The robot on the right of the About hero. Tap it to open the chat in the centre of the screen. */
export default function AboutHeroRobot() {
  const [mood, setMood] = useState(0);
  const [open, setOpen] = useState(false);
  const opening = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const id = setInterval(() => setMood((m) => (m + 1) % MOODS.length), 4200);
    return () => clearInterval(id);
  }, []);
  useEffect(() => () => void (opening.current && clearTimeout(opening.current)), []);

  // A short beat so the heart eyes show before the popup arrives
  const activate = useCallback(() => {
    if (opening.current) return;
    opening.current = setTimeout(() => {
      opening.current = null;
      setOpen(true);
    }, 450);
  }, []);

  const m = MOODS[mood];

  return (
    <>
      <div className="absolute inset-x-0 bottom-[70px] h-[380px] lg:bottom-[66px] lg:left-auto lg:right-0 lg:top-0 lg:h-auto lg:w-[48%]">
        <RobotHero className="absolute inset-0" pantallaColor={m.color} scale={1.6} onActivate={activate} />
        <p
          key={mood}
          className="mood-line pointer-events-none absolute left-1/2 top-[4%] -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-5 py-2.5 text-[15px] font-medium text-black lg:top-[12%] lg:text-[17px]"
        >
          {m.line}
        </p>
      </div>
      {open && <AboutBotChat onClose={() => setOpen(false)} />}
    </>
  );
}
