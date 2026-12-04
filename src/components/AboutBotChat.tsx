"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { SendHorizontal, X } from "lucide-react";
import { useLang } from "@/components/i18n/LangProvider";
import { plain } from "@/lib/plain";

const LEAVE_MS = 220;

type Msg = { role: "user" | "assistant"; content: string };

const GREETING = "Hi I am the Webixus bot. Ask me anything about the studio or the team or how we work.";
const SUGGESTIONS = ["Who is behind Webixus", "What is your vision", "What is your mission", "How do we get started"];
const FAIL = "Oops I lost my thread for a second. Please try again or reach the team on the Contact page.";

/** Chat popup for the About robot. Answers come from /api/critter with the "about" scope. */
export default function AboutBotChat({ onClose: done }: { onClose: () => void }) {
  // Closing plays a short exit before the popup unmounts
  const [leaving, setLeaving] = useState(false);
  const { lang } = useLang();
  const onClose = useCallback(() => {
    setLeaving(true);
    setTimeout(done, LEAVE_MS);
  }, [done]);
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "assistant", content: GREETING }]);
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
      const history: Msg[] = [...msgs.filter((_, i) => i > 0), { role: "user", content: q }];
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
          body: JSON.stringify({ solution: "about", messages: history, lang }),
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
    [busy, msgs, lang],
  );

  const last = msgs[msgs.length - 1];
  const waiting = busy && last.role === "assistant" && !last.content;

  return createPortal(
    <div
      data-leaving={leaving}
      className="bot-overlay fixed inset-0 z-[100] flex items-center justify-center bg-[#0b140f]/45 p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Chat with the Webixus bot"
        className="bot-panel flex max-h-[min(640px,86dvh)] w-full max-w-[460px] flex-col overflow-hidden rounded-[28px] bg-[#eef6df] text-[#0a0a0a]"
      >
        <header className="flex items-center gap-3 px-5 pb-3 pt-5">
          <span aria-hidden className="flex size-11 items-center justify-center rounded-full bg-white">
            <svg viewBox="0 0 217.28 377.904" className="h-6 w-auto" fill="#8BC43D">
              <path d="M83.0434 302.626L65.459 377.904H130.12L217.28 0.117188H169.559L99.9748 302.626H83.0434Z" />
              <path d="M45.5521 0H107.282L61.7298 194.832H0L45.5521 0Z" />
              <path d="M48.0839 210.911L30.5078 286.189H95.1684L162.274 0.126221H114.553L65.0236 210.911H48.0839Z" />
            </svg>
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4d7a1f]">Webixus</p>
            <h2 className="truncate font-display text-[24px] leading-[1.1]">About Bot</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close chat"
            className="flex size-10 items-center justify-center rounded-full bg-white transition-colors hover:bg-[#dcebc4]"
          >
            <X className="size-5" />
          </button>
        </header>

        <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-5 py-3" aria-live="polite">
          {msgs.map((m, i) => (
            <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
              <p
                className={`max-w-[85%] whitespace-pre-wrap rounded-[20px] px-4 py-2.5 text-[15px] leading-[22px] ${
                  m.role === "user" ? "bg-[#bcea3e] text-black" : "bg-white text-[#0a0a0a]"
                }`}
              >
                {(m.role === "assistant" ? plain(m.content) : m.content) || (waiting && i === msgs.length - 1 ? "Thinking" : "")}
              </p>
            </div>
          ))}
          {msgs.length === 1 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => ask(s)}
                  className="rounded-full bg-white px-4 py-2 text-[14px] text-[#0a0a0a] transition-colors hover:bg-[#dcebc4]"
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
            ask(input);
          }}
        >
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value.slice(0, 300))}
            placeholder="Ask about Webixus"
            aria-label="Your question"
            className="h-12 min-w-0 flex-1 rounded-full bg-white px-5 text-[15px] text-[#0a0a0a] outline-none placeholder:text-black/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/25"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            aria-label="Send"
            className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#8bc43d] text-black transition-opacity disabled:opacity-40"
          >
            <SendHorizontal className="size-5" />
          </button>
        </form>
      </div>
    </div>,
    document.body,
  );
}
