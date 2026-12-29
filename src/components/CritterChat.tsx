"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLang } from "@/components/i18n/LangProvider";
import { plain } from "@/lib/plain";
import { splitChoices, startsGrowthCheck } from "@/lib/chat-choices";
import { openGrowthCheck } from "@/lib/growth-check";
import FuzzyCritter, { type CritterApi, type CritterEyes, type CritterShape } from "@/components/ui/fuzzy-critter";

type Msg = { role: "user" | "assistant"; content: string };

export type ChatSolution = { id: string; title: string; label: string };
export type ChatLook = { shape: CritterShape; eyes: CritterEyes; colors: [string, string]; scale: number };

const AVATAR = 92;

/** A small themed chat dialog for one service. The mascot answers from that service's facts (see /api/critter). */
export default function CritterChat({
  solution,
  tint,
  look,
  greeting: greetingProp,
  suggestions: suggestionsProp,
  onClose,
}: {
  solution: ChatSolution;
  /** Tailwind gradient stops of the card the mascot lives in */
  tint: string;
  look: ChatLook;
  /** The mascot's first line. Defaults to a greeting about the solution. */
  greeting?: string;
  /** Quick questions offered before the visitor types. */
  suggestions?: string[];
  onClose: () => void;
}) {
  const greeting = greetingProp ?? `Hi I am the mascot of ${solution.title}. Ask me anything about it from what is included to how we would start.`;
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "assistant", content: greeting }]);
  const { lang } = useLang();
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const mascot = useRef<CritterApi | null>(null);
  const suggestions = useMemo(
    () => suggestionsProp ?? [`What is included in ${solution.title}?`, "Who is this for?", "How do we get started?", "How much does it cost?"],
    [suggestionsProp, solution.title],
  );

  // Dialog basics: lock page scroll, focus the field, close on Escape, give focus back afterwards.
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    const overflow = html.style.overflow;
    html.style.overflow = "hidden";
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      abortRef.current?.abort();
      prev?.focus?.();
    };
  }, [onClose]);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, busy]);

  const ask = useCallback(
    async (text: string) => {
      const q = text.trim();
      if (!q || busy) return;
      // The greeting goes along too with its tap answers: it asks the first question, so the AI knows what the visitor is
      // answering and sees the Choices line it should keep giving (src/lib/chat-guide.ts)
      const history: Msg[] = [...msgs.map((m, i) => (i === 0 && suggestions.length ? { ...m, content: `${m.content}\nChoices: ${suggestions.join(" / ")}` } : m)), { role: "user", content: q }];
      setMsgs((m) => [...m, { role: "user", content: q }, { role: "assistant", content: "" }]);
      setInput("");
      setBusy(true);
      const ctl = new AbortController();
      abortRef.current = ctl;
      const fail = "Oops I lost my thread for a second. Please try again or reach the team on the Contact page.";
      try {
        const res = await fetch("/api/critter", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ solution: solution.id, messages: history, lang }),
          signal: ctl.signal,
        });
        if (!res.ok || !res.body) {
          const msg = res.status === 429 ? "That is a lot of questions at once. Give me a minute to catch my breath." : fail;
          setMsgs((m) => [...m.slice(0, -1), { role: "assistant", content: msg }]);
          return;
        }
        const reader = res.body.getReader();
        const dec = new TextDecoder();
        let acc = "";
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          if (!acc) mascot.current?.hop(0.5); // it perks up as soon as it starts answering
          acc += dec.decode(value, { stream: true });
          const snapshot = acc;
          setMsgs((m) => [...m.slice(0, -1), { role: "assistant", content: snapshot }]);
        }
        if (!acc.trim()) setMsgs((m) => [...m.slice(0, -1), { role: "assistant", content: fail }]);
      } catch (e) {
        if ((e as Error).name !== "AbortError") setMsgs((m) => [...m.slice(0, -1), { role: "assistant", content: fail }]);
      } finally {
        setBusy(false);
      }
    },
    [busy, msgs, solution.id, lang, suggestions],
  );

  const last = msgs[msgs.length - 1];
  const waiting = busy && last.role === "assistant" && !splitChoices(last.content, true).body;
  // Under the latest answer: the short replies the AI offers to tap. Before the first question: the suggestions.
  const chips = msgs.length === 1 ? suggestions : !busy && last.role === "assistant" ? splitChoices(last.content).choices : [];

  return createPortal(
    <div className="crit-backdrop fixed inset-0 z-[100] flex items-end justify-center bg-black/35 p-3 sm:justify-end sm:p-6" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Ask about ${solution.title}`}
        // One flat matte tone (the first stop of the mascot's tint): no gradient, no shadow, no blur
        style={{ backgroundColor: /from-\[(#[0-9a-fA-F]{3,8})\]/.exec(tint)?.[1] ?? "#f4f1ec" }}
        className="crit-modal flex max-h-[min(640px,88dvh)] w-full max-w-[460px] flex-col overflow-hidden rounded-[28px]"
      >
        <header className="flex items-center gap-3 px-5 pb-3 pt-5">
          {/* The real mascot: it looks at the cursor, blinks, and hops when it starts to answer */}
          <div className="relative shrink-0" style={{ width: AVATAR, height: AVATAR }}>
            <FuzzyCritter
              shape={look.shape}
              colors={look.colors}
              eyes={look.eyes}
              scale={look.scale}
              size={AVATAR}
              seed={3}
              api={mascot}
              label="The mascot. Press to make it hop."
              className="left-0"
              style={{ top: AVATAR - Math.round(AVATAR * 1.3) + 6 }}
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-black/70">{solution.label}</p>
            <h2 className="truncate font-display text-[24px] leading-[1.1] text-black">{solution.title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close chat"
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/70 text-black outline-none transition-colors hover:bg-white focus-visible:ring-2 focus-visible:ring-black/60"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </header>

        <div ref={listRef} className="flex min-h-[220px] flex-1 flex-col gap-2.5 overflow-y-auto overscroll-contain px-5 py-2" aria-live="polite">
          {msgs.map((m, i) => {
            const text = m.role === "assistant" ? plain(splitChoices(m.content, busy && i === msgs.length - 1).body) : m.content;
            return text || m.role === "user" ? (
              <p
                key={i}
                className={`crit-msg max-w-[86%] whitespace-pre-wrap break-words rounded-[18px] px-4 py-2.5 text-[15px] leading-[22px] ${
                  m.role === "user" ? "self-end rounded-br-[6px] bg-black text-white" : "self-start rounded-bl-[6px] bg-white/90 text-[#262a25]"
                }`}
              >
                {text}
              </p>
            ) : null;
          })}
          {waiting && (
            <span className="crit-msg self-start rounded-[18px] rounded-bl-[6px] bg-white/90 px-4 py-2.5" aria-label="The mascot is thinking">
              <span className="crit-dots"><i /><i /><i /></span>
            </span>
          )}
          {chips.length > 0 && (
            <div className="mt-1 flex flex-wrap gap-2">
              {chips.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    // Start the Growth Check opens it right away, once the chat has closed (each locks the page scroll)
                    if (startsGrowthCheck(s)) {
                      onClose();
                      setTimeout(openGrowthCheck, 450);
                    } else void ask(s);
                  }}
                  className="rounded-full border border-black/15 bg-white/60 px-3.5 py-1.5 text-[13.5px] text-black outline-none transition-colors hover:bg-white focus-visible:ring-2 focus-visible:ring-black/60"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        <form
          className="flex items-center gap-2 px-4 pb-4 pt-2"
          onSubmit={(e) => {
            e.preventDefault();
            void ask(input);
          }}
        >
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={300}
            placeholder="Ask me anything…"
            aria-label="Your question"
            className="h-12 min-w-0 flex-1 rounded-full border border-black/10 bg-white/90 px-5 text-[16px] text-black outline-none placeholder:text-black/40 focus:border-black/40"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            aria-label="Send"
            className="flex size-12 shrink-0 items-center justify-center rounded-full bg-black text-white outline-none transition-opacity focus-visible:ring-2 focus-visible:ring-black/60 disabled:opacity-35"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </button>
        </form>
        <p className="px-5 pb-4 text-center text-[12px] text-black/55">AI mascot. For a proper plan <a href="/contact" className="underline underline-offset-2">talk to the team</a>.</p>
      </div>
    </div>,
    document.body,
  );
}
