"use client";

import { useEffect, useRef, useState } from "react";
import GuidelineFanPreloader from "@/components/ui/guideline-fan-preloader";
import { REEL_COVERS } from "@/data/brand-books";

// The reel's four scenes each stand for one of the studio's services:
// 1 intro, 2 websites (the turning cube), 3 brand identity (the ring of frames), 4 design, build and grow (the double-sided print).
const LABELS = {
  top: ["Webixus", "Selected work", "Since 2024"],
  bottom: ["Websites and brands", "AI and content"],
  cube: ["Websites", "Fast and clear", "Built to convert"],
  cubeNote: ["Visits into enquiries"],
  cubeSide: ["Strategy", "Design", "Build and launch"],
  ring: ["Brand identity", "Logo colour and type", "One clear look"],
  ringNote: ["Logo and identity", "Brand guidelines"],
  ringSide: ["Brand strategy", "Consistent everywhere"],
  print: ["Front and back", "Brand and web", "One system"],
  printNote: ["From first idea", "To live launch"],
};

/**
 * Looping reel of recent work, used as the Portfolio hero's background: it sits on the right of the hero,
 * fading into black behind the headline. It fades in once ready, runs only while the hero is on screen,
 * and loads nothing until then.
 */
export default function WorkReel() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="reel-mask pointer-events-none absolute inset-0 z-0 opacity-40 lg:left-[36%] lg:opacity-100">
      {on && (
        <div className="h-full w-full" style={{ animation: "crit-fade-in 1.4s ease both" }}>
          <GuidelineFanPreloader
            height="100%"
            text="Selected Work"
            title={"Recognised\nAt A Glance"}
            headline="Design. Build. Grow."
            labels={LABELS}
            ringImages={REEL_COVERS}
            counterLabel=""
            place="WBX"
            region="AI studio"
          />
        </div>
      )}
    </div>
  );
}
