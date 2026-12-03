"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import FuzzyCritter, { type CritterEyes, type CritterShape } from "@/components/ui/fuzzy-critter";
import { SERVICES, subHref } from "@/data/services";

const CritterChat = dynamic(() => import("@/components/CritterChat"), { ssr: false });

const SIZE = 150;
const BOX_H = Math.round(SIZE * 1.3);
const FOOT = SIZE * 0.1; // feet sit this far above the bottom of the creature's box
const IDLE_MS = 60_000;

type Look = { shape: CritterShape; eyes: CritterEyes; scale: number; colors: [string, string]; tint: string };
const IDLE: Look = { shape: "ball", eyes: "pills", scale: 1, colors: ["#8BC43D", "#b9e068"], tint: "from-[#e9f4d6] to-[#d9edbd]" };
const LOOKS: Record<string, Look> = {
  "ai-solutions": { shape: "cube", eyes: "short", scale: 1, colors: ["#6f95b3", "#d3e5f1"], tint: "from-[#e6edf8] to-[#d6e2f4]" },
  "content-solutions": { shape: "heart", eyes: "pills", scale: 0.95, colors: ["#c98593", "#f4d6dc"], tint: "from-[#f6e6e8] to-[#eed5d9]" },
  "web-solutions": { shape: "triangle", eyes: "short", scale: 1, colors: ["#c9a24a", "#f4e3b0"], tint: "from-[#f4eedb] to-[#eae0c2]" },
  "brand-solutions": { shape: "flower", eyes: "dashes", scale: 0.92, colors: ["#9c8fd0", "#e3ddf5"], tint: "from-[#ece9f8] to-[#ddd8f0]" },
};

type Target = { slug: string; sub: string | null } | null;

/**
 * One mascot for the Webixus Solutions section, standing in the empty space beside the heading. It invites people to
 * hover. When a service (or one of its items) is hovered it turns into that service's AI agent and looks toward it; it
 * stays that agent until another service is hovered, and turns back into the green studio mascot after a minute
 * without any hover. Press it to chat. Desktop with a mouse only. Must sit inside the (relative) section it guides.
 */
export default function ServiceGuide() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [target, setTarget] = useState<Target>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [chat, setChat] = useState(false);
  const targetRef = useRef<Target>(null);
  const chatRef = useRef(false);
  const timer = useRef(0);
  const idleTimer = useRef(0);
  useEffect(() => {
    chatRef.current = chat;
  }, [chat]);

  // Where it stands, measured from the real layout: between the pill and the heading
  useEffect(() => {
    const section = rootRef.current?.parentElement;
    if (!section) return;
    const place = () => {
      const sr = section.getBoundingClientRect();
      const k = sr.width / (section.offsetWidth || 1) || 1;
      const rel = (r: DOMRect) => ({ left: (r.left - sr.left) / k, right: (r.right - sr.left) / k, top: (r.top - sr.top) / k, bottom: (r.bottom - sr.top) / k });
      const grid = section.querySelector("[data-svc]")?.parentElement;
      const pill = section.querySelector("a[href='/services']")?.getBoundingClientRect();
      const h2 = section.querySelector("h2")?.getBoundingClientRect();
      if (!grid || !pill || !h2) return;
      const W = section.offsetWidth;
      const p = rel(pill), h = rel(h2), g = rel(grid.getBoundingClientRect());
      const cx = (p.right + h.left) / 2;
      const feet = Math.max(h.bottom - 30, g.top - 110);
      setPos({ x: Math.max(0, Math.min(W - SIZE, cx - SIZE / 2)), y: feet - (BOX_H - FOOT) });
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(section);
    return () => ro.disconnect();
  }, []);

  // Hover (mouse) or keyboard focus on a service folder, one of its tiles, or one of its chips
  useEffect(() => {
    const section = rootRef.current?.parentElement;
    if (!section) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const settle = () => {
      window.clearTimeout(idleTimer.current);
      idleTimer.current = window.setTimeout(() => {
        if (chatRef.current) return settle(); // never in the middle of a chat
        targetRef.current = null;
        setTarget(null);
      }, IDLE_MS);
    };
    const set = (t: NonNullable<Target>) => {
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => {
        settle();
        const a = targetRef.current;
        if (a && a.slug === t.slug && a.sub === t.sub) return;
        targetRef.current = t;
        setTarget(t);
      }, 140);
    };
    const read = (el: Element): NonNullable<Target> | "keep" | null => {
      if (el.closest("[data-guide]")) return "keep"; // on the mascot itself
      const wrap = el.closest("[data-svc]");
      const svc = wrap && SERVICES.find((s) => s.slug === wrap.getAttribute("data-svc"));
      if (!svc) return null;
      const a = el.closest("[data-href], a[href]");
      const href = a?.getAttribute("data-href") || a?.getAttribute("href");
      const sub = svc.subs.find((s) => subHref(svc, s) === href);
      return { slug: svc.slug, sub: sub ? sub.label : null };
    };
    const over = (e: Event) => {
      if (e instanceof PointerEvent && e.pointerType !== "mouse") return;
      const t = read(e.target as Element);
      if (t === "keep") return window.clearTimeout(timer.current);
      if (t) set(t); // moving over empty parts of the section changes nothing
    };
    if (fine) section.addEventListener("pointerover", over);
    section.addEventListener("focusin", over);
    return () => {
      window.clearTimeout(timer.current);
      window.clearTimeout(idleTimer.current);
      section.removeEventListener("pointerover", over);
      section.removeEventListener("focusin", over);
    };
  }, []);

  const svc = target ? SERVICES.find((s) => s.slug === target.slug)! : null;
  const look = svc ? LOOKS[svc.slug] : IDLE;
  const sub = svc ? target!.sub : null;

  return (
    <div ref={rootRef} className="pointer-events-none absolute inset-0 z-20 hidden lg:block">
      {pos && (
        <div data-guide className="absolute left-0 top-0" style={{ width: SIZE, height: BOX_H, transform: `translate3d(${pos.x}px, ${pos.y}px, 0)` }}>
          {/* A new look remounts the creature and it pops back to full size: it seems to turn into the new agent */}
          <div key={svc ? svc.slug : "idle"} className={svc ? "guide-pop absolute inset-0" : "absolute inset-0"}>
            <FuzzyCritter
              shape={look.shape}
              colors={look.colors}
              eyes={look.eyes}
              eyeColor={look === IDLE ? "#0A0A0A" : "#ffffff"}
              fur={look === IDLE ? 1.25 : 1}
              scale={look.scale}
              size={SIZE}
              seed={look === IDLE ? 7 : 30}
              gaze={1.6}
              onActivate={() => setChat(true)}
              label={svc ? `Ask the ${svc.title} AI agent a question` : "Ask the Webixus mascot a question"}
              className="left-0 top-0"
            />
          </div>
          {!chat && (
            <div aria-hidden className="pointer-events-none absolute" style={{ left: SIZE * 0.72, top: BOX_H * 0.12 }}>
              <div key={svc ? svc.slug + (sub ?? "") : "idle"} className="crit-bubble whitespace-nowrap" style={{ minWidth: 0, fontSize: 14, lineHeight: 1.3, padding: "9px 14px", animationDelay: "0.15s" }}>
                {svc ? (
                  <>
                    <span>Ask me about</span>
                    <span className="font-semibold">{sub ?? svc.title}</span>
                    <span className="text-[12px] opacity-65">I&apos;m its AI agent</span>
                  </>
                ) : (
                  <>
                    <span className="font-semibold">Hover a service</span>
                    <span>and I&apos;ll tell you about it</span>
                  </>
                )}
              </div>
            </div>
          )}
          {chat && (
            <CritterChat
              solution={{ id: svc ? `service:${svc.slug}` : "studio", title: svc ? svc.title : "Webixus", label: svc ? "Webixus service" : "AI Studio" }}
              tint={look.tint}
              look={{ shape: look.shape, eyes: look.eyes, colors: look.colors, scale: look.scale }}
              greeting={
                svc
                  ? sub
                    ? `Hi! I'm the AI agent for ${sub}. Ask me anything about it, and I'll help you see if it fits.`
                    : `Hi! I'm the AI agent for ${svc.title}. Ask me anything about it.`
                  : "Hi, I'm the Webixus studio mascot! Need a quick answer, or looking for something? Ask me and I'll help you find it."
              }
              suggestions={
                svc
                  ? [sub ? `How does ${sub} work?` : `What is included in ${svc.title}?`, "Who is it for?", "How do we get started?", "How much does it cost?"]
                  : ["What does Webixus do?", "Which service is right for me?", "Show me your work", "How do we get started?"]
              }
              onClose={() => setChat(false)}
            />
          )}
        </div>
      )}
    </div>
  );
}
