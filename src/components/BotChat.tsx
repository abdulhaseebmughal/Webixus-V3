"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { SendHorizontal, X } from "@/components/icons";
import { useLang } from "@/components/i18n/LangProvider";
import { plain } from "@/lib/plain";
import { splitChoices, startsGrowthCheck } from "@/lib/chat-choices";
import { openGrowthCheck } from "@/lib/growth-check";
import type { BotLook } from "@/data/page-bots";

const LEAVE_MS = 220;
const MORPH_IN = "transform 600ms cubic-bezier(0.16,1,0.3,1)";
const MORPH_OUT_MS = 380;

/** Where the big chat grows from: the box the question was typed in (viewport pixels) */
export type ChatOrigin = { left: number; top: number; width: number; height: number };

type Msg = { role: "user" | "assistant"; content: string };

const FAIL = "Oops I lost my thread for a second. Please try again or reach the team on the Contact page.";

/** Chat popup for a page robot (see src/data/page-bots.ts). Answers come from /api/critter with the scope page:<id>. */
/**
 * first: a question the visitor already typed somewhere else (the ask box in a page hero). It is sent as soon as the chat opens.
 * from: the box it was typed in. The chat then opens large: the box grows into the panel, the words fade in, and on
 * close it shrinks back into the box. Without from it is the small popup of the robots.
 * avatar: the picture in the header (a service toy). Default: the little robot.
 * After each answer it offers up to three more questions the visitor may want next (bot.more), never one already asked.
 */
export default function BotChat({ bot, onClose: done, first, from, avatar }: { bot: BotLook; onClose: () => void; first?: string; from?: ChatOrigin; avatar?: ReactNode }) {
  const big = !!from;
  const panelRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const fromT = useRef<string | null>(null);
  // Closing plays a short exit before the popup unmounts
  const [leaving, setLeaving] = useState(false);
  const { lang } = useLang();
  // The latest close handler in a ref, so onClose never changes. A changing onClose re-ran the effect below,
  // whose cleanup aborts the answer that is streaming (the page behind re-renders often)
  const doneRef = useRef(done);
  useEffect(() => {
    doneRef.current = done;
  }, [done]);
  const onClose = useCallback(() => {
    setLeaving(true);
    const el = panelRef.current;
    if (el && fromT.current) {
      // The big chat shrinks back into the box it came from
      el.style.transition = `transform ${MORPH_OUT_MS}ms cubic-bezier(0.55,0,1,0.45)`;
      el.style.transform = fromT.current;
      if (innerRef.current) {
        innerRef.current.style.transition = "opacity 160ms ease";
        innerRef.current.style.opacity = "0";
      }
      if (backRef.current) backRef.current.style.opacity = "0";
      setTimeout(() => doneRef.current(), MORPH_OUT_MS);
      return;
    }
    if (backRef.current) backRef.current.style.opacity = "0";
    setTimeout(() => doneRef.current(), LEAVE_MS);
  }, []);

  // The big chat grows out of the ask box: start at the box's place and size, then settle in the centre
  useLayoutEffect(() => {
    const el = panelRef.current;
    const back = backRef.current;
    if (!big || !el || !back || !from) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      back.style.opacity = "1";
      return;
    }
    const r = el.getBoundingClientRect();
    const t = `translate(${from.left - r.left}px, ${from.top - r.top}px) scale(${from.width / r.width}, ${from.height / r.height})`;
    fromT.current = t;
    el.style.transformOrigin = "top left";
    el.style.transition = "none";
    el.style.transform = t;
    const inner = innerRef.current;
    if (inner) inner.style.opacity = "0";
    let id = requestAnimationFrame(() => {
      id = requestAnimationFrame(() => {
        el.style.transition = MORPH_IN;
        el.style.transform = "none";
        back.style.opacity = "1";
        if (inner) {
          inner.style.transition = "opacity 360ms ease 240ms";
          inner.style.opacity = "1";
        }
      });
    });
    return () => cancelAnimationFrame(id);
  }, [big, from]);
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "assistant", content: bot.greeting }]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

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
      const history: Msg[] = [...msgs.map((m, i) => (i === 0 && bot.suggestions.length ? { ...m, content: `${m.content}\nChoices: ${bot.suggestions.join(" / ")}` } : m)), { role: "user", content: q }];
      setMsgs((m) => [...m, { role: "user", content: q }, { role: "assistant", content: "" }]);
      setInput("");
      setBusy(true);
      const ctl = new AbortController();
      abortRef.current = ctl;
      const setLast = (content: string) => setMsgs((m) => [...m.slice(0, -1), { role: "assistant", content }]);
      try {
        const res = await fetch("/api/critter", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ solution: `page:${bot.id}`, messages: history, lang }),
          signal: ctl.signal,
        });
        if (!res.ok || !res.body) {
          setLast(res.status === 429 ? "That is a lot of questions at once. Give me a minute to cool down." : FAIL);
          return;
        }
        const reader = res.body.getReader();
        const dec = new TextDecoder();
        let acc = "";
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          acc += dec.decode(value, { stream: true });
          setLast(acc);
        }
        if (!acc.trim()) setLast(FAIL);
      } catch (e) {
        if ((e as Error).name !== "AbortError") setLast(FAIL);
      } finally {
        setBusy(false);
      }
    },
    [busy, msgs, lang, bot.id, bot.suggestions],
  );

  // Send the question typed before the chat opened, once. A timer so a quick remount (React dev mode) does not abort it
  const sentFirst = useRef(false);
  useEffect(() => {
    if (!first?.trim() || sentFirst.current) return;
    const t = setTimeout(() => {
      sentFirst.current = true;
      ask(first);
    }, 0);
    return () => clearTimeout(t);
  }, [first, ask]);

  const last = msgs[msgs.length - 1];
  const waiting = busy && last.role === "assistant" && !splitChoices(last.content, true).body;
  // After an answer: the short replies the AI offers to tap. When it offers none, the questions from the bot's own
  // list (more) not asked yet
  const asked = new Set(msgs.filter((m) => m.role === "user").map((m) => m.content.trim().toLowerCase()));
  const answered = msgs.length > 1 && !busy && last.role === "assistant" && !!last.content;
  const offered = answered ? splitChoices(last.content).choices : [];
  const next = offered.length
    ? offered
    : answered && bot.more?.length
      ? bot.more.filter((q, i, all) => all.indexOf(q) === i && !asked.has(q.toLowerCase())).slice(0, 3)
      : [];

  // Sizes: the small robot popup, or the big chat that grew out of the ask box
  const S = big
    ? {
        panel: "relative flex h-[min(780px,90dvh)] w-full max-w-[900px] flex-col overflow-hidden rounded-[28px] bg-white text-[#0a0a0a] shadow-[0_2px_4px_rgba(20,25,20,0.06),0_40px_120px_-40px_rgba(20,25,20,0.55)]",
        header: "flex items-center gap-4 border-b border-black/[0.06] px-6 pb-5 pt-6 sm:px-8",
        avatar: "flex size-14 items-center justify-center rounded-full bg-[#eef6df]",
        title: "truncate font-display text-[26px] leading-[1.1] sm:text-[32px]",
        list: "flex-1 space-y-4 overflow-y-auto px-6 py-6 sm:px-8",
        bubble: "max-w-[86%] whitespace-pre-wrap rounded-[22px] px-5 py-3.5 text-[17px] leading-[27px] sm:max-w-[78%] sm:text-[18px] sm:leading-[29px]",
        bot: "bg-[#f3f1ed] text-[#0a0a0a]",
        chip: "rounded-full bg-[#f3f1ed] px-5 py-2.5 text-[15px] text-[#0a0a0a] transition-colors hover:bg-[#e6efd6] sm:text-[16px]",
        form: "flex items-center gap-3 border-t border-black/[0.06] px-5 pb-5 pt-4 sm:px-8 sm:pb-6",
        input: "h-[58px] min-w-0 flex-1 rounded-[18px] bg-[#f3f1ed] px-5 text-[17px] text-[#0a0a0a] outline-none placeholder:text-black/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime",
        send: "flex size-[58px] shrink-0 items-center justify-center rounded-[18px] bg-lime text-black transition-opacity disabled:opacity-40",
      }
    : {
        panel: "bot-panel flex max-h-[min(640px,86dvh)] w-full max-w-[460px] flex-col overflow-hidden rounded-[28px] bg-[#eef6df] text-[#0a0a0a]",
        header: "flex items-center gap-3 px-5 pb-3 pt-5",
        avatar: "flex size-11 items-center justify-center rounded-full bg-white",
        title: "truncate font-display text-[24px] leading-[1.1]",
        list: "flex-1 space-y-3 overflow-y-auto px-5 py-3",
        bubble: "max-w-[85%] whitespace-pre-wrap rounded-[20px] px-4 py-2.5 text-[15px] leading-[22px]",
        bot: "bg-white text-[#0a0a0a]",
        chip: "rounded-full bg-white px-4 py-2 text-[14px] text-[#0a0a0a] transition-colors hover:bg-[#dcebc4]",
        form: "flex items-center gap-2 px-4 pb-4 pt-2",
        input: "h-12 min-w-0 flex-1 rounded-full bg-white px-5 text-[15px] text-[#0a0a0a] outline-none placeholder:text-black/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/25",
        send: "flex size-12 shrink-0 items-center justify-center rounded-full bg-[#8bc43d] text-black transition-opacity disabled:opacity-40",
      };

  return createPortal(
    <div
      data-leaving={leaving}
      className={`fixed inset-0 z-[100] flex ${big ? "items-center justify-center p-3 sm:p-6" : "bot-overlay items-end justify-center bg-[#0b140f]/45 p-3 sm:justify-end sm:p-6"}`}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      {/* The big chat has its own backdrop, so the panel stays sharp while it grows and shrinks */}
      {big && (
        <div
          ref={backRef}
          aria-hidden
          onMouseDown={onClose}
          className="absolute inset-0 bg-[#0b140f]/50 backdrop-blur-[3px]"
          style={{ opacity: 0, transition: "opacity 420ms ease" }}
        />
      )}
      <div ref={panelRef} role="dialog" aria-modal="true" aria-label={`Chat with ${bot.name.endsWith(" Bot") && !bot.name.startsWith("The ") ? "the " : ""}${bot.name}`} className={S.panel}>
        <div ref={innerRef} className="flex min-h-0 flex-1 flex-col">
        <header className={S.header}>
          <span aria-hidden className={S.avatar}>
            {/* A tiny drawing of the robot from the hero: screen face with two eyes, antennae, ear pods and a round body */}
            {avatar ?? <svg viewBox="0 0 48 48" className={big ? "size-12" : "size-10"}>
              <path d="M17.5 9 15.5 4M30.5 9l2-5" stroke="#9a9a9a" strokeWidth="1.2" strokeLinecap="round" />
              <circle cx="15.3" cy="3.6" r="1.4" fill="#bcea3e" />
              <circle cx="32.7" cy="3.6" r="1.4" fill="#bcea3e" />
              <circle cx="24" cy="38" r="9.5" fill="#a3a3a3" />
              <rect x="15.5" y="26.5" width="17" height="3.6" rx="1.8" fill="#8c8c8c" />
              <rect x="8.2" y="14.5" width="4" height="8" rx="2" fill="#dcdcdc" stroke="#9a9a9a" strokeWidth="0.8" />
              <rect x="35.8" y="14.5" width="4" height="8" rx="2" fill="#dcdcdc" stroke="#9a9a9a" strokeWidth="0.8" />
              <circle cx="24" cy="18" r="11" fill="#0a0a0a" stroke="#8bc43d" strokeWidth="1.6" />
              <rect x="18.6" y="14.6" width="3.6" height="6" rx="1.8" fill="none" stroke="#e8ffd0" strokeWidth="1.3" />
              <rect x="25.8" y="14.6" width="3.6" height="6" rx="1.8" fill="none" stroke="#e8ffd0" strokeWidth="1.3" />
            </svg>}
          </span>
          <div className="min-w-0 flex-1">
            <p className={`font-semibold uppercase tracking-[0.14em] text-[#4d7a1f] ${big ? "text-[12px]" : "text-[11px]"}`}>Webixus</p>
            <h2 className={S.title}>{bot.name}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close chat"
            className={`flex items-center justify-center rounded-full transition-colors ${big ? "size-12 bg-[#f3f1ed] hover:bg-[#e6efd6]" : "size-10 bg-white hover:bg-[#dcebc4]"}`}
          >
            <X className="size-5" />
          </button>
        </header>

        <div ref={listRef} className={S.list} aria-live="polite">
          {msgs.map((m, i) => (
            <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
              <p className={`${S.bubble} ${m.role === "user" ? "bg-[#bcea3e] text-black" : S.bot}`}>
                {(m.role === "assistant" ? plain(splitChoices(m.content, busy && i === msgs.length - 1).body) : m.content) || (waiting && i === msgs.length - 1 ? "Thinking" : "")}
              </p>
            </div>
          ))}
          {(msgs.length === 1 || next.length > 0) && (
            <div className="flex flex-wrap gap-2 pt-1">
              {(msgs.length === 1 ? bot.suggestions : next).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    // Start the Growth Check opens it right away, once the chat has closed (each locks the page scroll)
                    if (startsGrowthCheck(s)) {
                      onClose();
                      setTimeout(openGrowthCheck, 450);
                    } else ask(s);
                  }}
                  className={S.chip}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        <form
          className={S.form}
          onSubmit={(e) => {
            e.preventDefault();
            ask(input);
          }}
        >
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value.slice(0, 300))}
            placeholder={bot.placeholder}
            aria-label="Your question"
            className={S.input}
          />
          <button type="submit" disabled={busy || !input.trim()} aria-label="Send" className={S.send}>
            <SendHorizontal className={big ? "size-[22px]" : "size-5"} />
          </button>
        </form>
        </div>
      </div>
    </div>,
    document.body,
  );
}
