"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, ArrowUpRight, Check, Loader2, X } from "@/components/icons";
import { useLang } from "@/components/i18n/LangProvider";
import { sendGrowthCheck } from "@/app/contact/actions";
import { OPEN_EVENT, ROLES, type GrowthReport, type GrowthTurn, type Role } from "@/lib/growth-check";

/**
 * The Free Growth Check: a short AI conversation that follows the Webixus formula.
 * Role first, then Goal (two questions), Problem (two questions) and the Plan: a personal growth check
 * written from the visitor's own answers. Only then are email and phone asked for, so the team can walk them through it.
 *
 * Mounted once in the root layout. It opens on the OPEN_EVENT or on a click on anything with data-growth-check.
 * If that element also has data-growth-role set to one of the ROLES, the intro is skipped and the chat starts with it.
 */

type Msg = { role: "user" | "assistant"; content: string; choices?: string[] };
type Phase = "intro" | "chat" | "report" | "done";

const STEPS = ["Role", "Goal", "Problem", "Plan"] as const;
const QUESTIONS = 4;

const GETS = [
  "Clarity on where you want to grow",
  "What holds you back",
  "Where AI fits in your business",
];

export default function GrowthCheck() {
  const [open, setOpen] = useState(false);
  const [preRole, setPreRole] = useState<Role | null>(null);

  useEffect(() => {
    const show = () => {
      setPreRole(null);
      setOpen(true);
    };
    // Captured on window, before React and next/link see the click: preventing the default here also stops
    // next/link from navigating to /contact. Other click handlers (like closing the mobile menu) still run.
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const el = (e.target as Element | null)?.closest?.("[data-growth-check]");
      if (!el) return;
      e.preventDefault();
      const r = el.getAttribute("data-growth-role");
      setPreRole(ROLES.includes(r as Role) ? (r as Role) : null);
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, show);
    window.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener(OPEN_EVENT, show);
      window.removeEventListener("click", onClick, true);
    };
  }, []);

  if (!open) return null;
  return createPortal(<Dialog onClose={() => setOpen(false)} initialRole={preRole} />, document.body);
}

function Dialog({ onClose, initialRole = null }: { onClose: () => void; initialRole?: Role | null }) {
  const { lang } = useLang();
  const [phase, setPhase] = useState<Phase>(initialRole ? "chat" : "intro");
  const [role, setRole] = useState<Role | null>(initialRole);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState("");
  const [report, setReport] = useState<GrowthReport | null>(null);
  const [closing, setClosing] = useState("");
  const [error, setError] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Dialog basics: lock page scroll, close on Escape, give focus back afterwards.
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    const overflow = html.style.overflow;
    html.style.overflow = "hidden";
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
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    if (!busy && phase === "chat") inputRef.current?.focus({ preventScroll: true });
  }, [msgs, busy, phase]);

  const answers = msgs.filter((m) => m.role === "user").length;
  const step = phase === "intro" ? 0 : phase === "chat" ? (answers < 2 ? 1 : 2) : 3;

  const turn = useCallback(
    async (history: Msg[], who: Role) => {
      setBusy(true);
      setError("");
      const ctl = new AbortController();
      abortRef.current = ctl;
      try {
        const res = await fetch("/api/growth-check", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ role: who, lang, messages: history.map(({ role, content }) => ({ role, content })) }),
          signal: ctl.signal,
        });
        if (!res.ok) throw new Error(res.status === 429 ? "busy" : "failed");
        const t: GrowthTurn = await res.json();
        if (t.stage === "lift") {
          setReport(t.report ?? null);
          setClosing(t.message);
          setPhase("report");
        } else {
          setMsgs([...history, { role: "assistant", content: t.message, choices: t.choices }]);
        }
      } catch (e) {
        if ((e as Error).name === "AbortError") return;
        setError((e as Error).message === "busy" ? "Many people are checking right now. Please try again in a minute." : "Something went wrong. Please try again.");
      } finally {
        // Only the latest request may end the busy state (an older one can still settle after being aborted)
        if (abortRef.current === ctl) setBusy(false);
      }
    },
    [lang],
  );

  // Opened with a role already chosen (data-growth-role): start the chat with it right away. Only the role is a
  // dependency, so switching language during the chat never restarts it.
  const turnRef = useRef(turn);
  useEffect(() => {
    turnRef.current = turn;
  });
  useEffect(() => {
    if (!initialRole) return;
    void turnRef.current([], initialRole);
    return () => abortRef.current?.abort();
  }, [initialRole]);

  const start = (r: Role) => {
    setRole(r);
    setPhase("chat");
    void turn([], r);
  };

  const answer = (text: string) => {
    const a = text.trim();
    if (!a || busy || !role) return;
    setInput("");
    const history: Msg[] = [...msgs.map((m) => ({ ...m, choices: undefined })), { role: "user", content: a }];
    setMsgs(history);
    void turn(history, role);
  };

  const retry = () => role && void turn(msgs, role);
  const last = msgs[msgs.length - 1];

  return (
    <div
      className="crit-backdrop fixed inset-0 z-[110] flex items-end justify-center bg-black/55 p-0 backdrop-blur-[3px] sm:items-center sm:p-6"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Free Growth Check"
        className="crit-panel flex h-[min(760px,100dvh)] w-full max-w-[640px] flex-col overflow-hidden rounded-t-[28px] bg-cream text-[#0a0a0a] shadow-[0_40px_120px_rgba(0,0,0,0.35)] sm:h-[min(760px,92vh)] sm:rounded-[28px]"
      >
        {/* Header: what this is, where they are, how long it takes */}
        <div className="shrink-0 border-b border-black/10 px-5 pb-4 pt-5 sm:px-7">
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex h-9 items-center rounded-full bg-lime px-4 text-[14px] font-semibold">Free Growth Check</span>
            <div className="flex items-center gap-3">
              <span className="text-[13px] text-black/55">{phase === "chat" ? `Question ${Math.min(answers + 1, QUESTIONS)} of ${QUESTIONS}` : "About 3 minutes"}</span>
              <button type="button" onClick={onClose} aria-label="Close" className="flex size-9 items-center justify-center rounded-full bg-black/5 transition hover:bg-black/10">
                <X className="size-4" />
              </button>
            </div>
          </div>
          <ol className="mt-4 grid grid-cols-4 gap-2" aria-label="Progress">
            {STEPS.map((s, i) => (
              <li key={s} className="min-w-0">
                <span className={`block h-[5px] rounded-full transition-colors duration-500 ${i <= step ? "bg-[#0a0a0a]" : "bg-black/10"}`} />
                <span className={`mt-1.5 block truncate text-[12px] ${i === step ? "font-semibold text-black" : "text-black/45"}`} aria-current={i === step ? "step" : undefined}>
                  {s}
                </span>
              </li>
            ))}
          </ol>
        </div>

        {phase === "intro" && <Intro onPick={start} />}

        {phase === "chat" && (
          <>
            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-5 py-6 sm:px-7" aria-live="polite">
              {msgs.map((m, i) => (
                <p
                  key={i}
                  data-no-i18n
                  className={`gc-in max-w-[88%] rounded-[20px] px-4 py-3 text-[16px] leading-[24px] ${
                    m.role === "user" ? "ml-auto rounded-br-[6px] bg-lime" : "rounded-bl-[6px] bg-white shadow-[0_6px_20px_rgba(0,0,0,0.05)]"
                  }`}
                >
                  {m.content}
                </p>
              ))}
              {busy && (
                <p className="flex w-fit items-center gap-1.5 rounded-[20px] rounded-bl-[6px] bg-white px-4 py-4" aria-label="Thinking">
                  {[0, 1, 2].map((d) => (
                    <span key={d} className="gc-dot size-2 rounded-full bg-black/40" style={{ animationDelay: `${d * 150}ms` }} />
                  ))}
                </p>
              )}
              {error && (
                <div className="rounded-[16px] bg-white px-4 py-3 text-[15px]">
                  {error}{" "}
                  <button type="button" onClick={retry} className="font-semibold underline underline-offset-4">
                    Try again
                  </button>
                </div>
              )}
              {!busy && last?.role === "assistant" && !!last.choices?.length && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {last.choices.map((c) => (
                    <button key={c} type="button" data-no-i18n onClick={() => answer(c)} className="gc-in rounded-full border border-black/80 bg-transparent px-4 py-2 text-[15px] transition hover:bg-black hover:text-white">
                      {c}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <form
              className="flex shrink-0 items-center gap-2 border-t border-black/10 bg-white/60 px-4 py-3 sm:px-6"
              onSubmit={(e) => {
                e.preventDefault();
                answer(input);
              }}
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={600}
                disabled={busy}
                placeholder="Type your answer or tap one above"
                aria-label="Your answer"
                className="h-12 min-w-0 flex-1 rounded-full border border-black/15 bg-white px-5 text-[16px] outline-none transition focus:border-black disabled:opacity-60"
              />
              <button type="submit" disabled={busy || !input.trim()} aria-label="Send" className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#0a0a0a] text-white transition disabled:opacity-30">
                <ArrowRight className="size-5" />
              </button>
            </form>
          </>
        )}

        {phase === "report" && <Report report={report} closing={closing} role={role} msgs={msgs} lang={lang} onDone={() => setPhase("done")} />}

        {phase === "done" && (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <span className="flex size-16 items-center justify-center rounded-full bg-lime">
              <Check className="size-8" />
            </span>
            <h2 className="mt-6 font-display text-[40px] leading-[1.05]">Your growth check is with our team.</h2>
            <p className="mt-4 max-w-[420px] text-[17px] leading-[26px] text-black/70">
              We will reach out within one business day to walk you through it and show what we would build for you.
            </p>
            <button type="button" onClick={onClose} className="btn-hover mt-8 h-12 rounded-full bg-[#0a0a0a] px-8 text-[16px] font-semibold text-white">
              Back to the website
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function Intro({ onPick }: { onPick: (r: Role) => void }) {
  return (
    <div className="flex-1 overflow-y-auto px-5 py-7 sm:px-7">
      <h2 className="font-display text-[38px] leading-[1.05] tracking-[-0.02em] sm:text-[46px]">Get your personal growth check.</h2>
      <p className="mt-4 text-[17px] leading-[26px] text-black/70">
        A short conversation with our AI. It learns where you want to go and what is in your way. Then it writes a clear growth plan just for you.
      </p>
      <ul className="mt-6 space-y-2.5">
        {GETS.map((g) => (
          <li key={g} className="flex items-center gap-3 text-[16px]">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-lime">
              <Check className="size-3.5" strokeWidth={3} />
            </span>
            {g}
          </li>
        ))}
      </ul>
      <p className="mt-8 text-[15px] font-semibold uppercase tracking-[0.08em] text-black/50">First tell us who you are</p>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {ROLES.map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => onPick(r)}
            className="group flex h-14 items-center justify-between rounded-[16px] border border-black/15 bg-white px-4 text-left text-[16px] font-medium transition hover:border-black hover:bg-[#0a0a0a] hover:text-white"
          >
            {r}
            <ArrowUpRight className="size-4 opacity-40 transition group-hover:opacity-100" />
          </button>
        ))}
      </div>
      <p className="mt-6 text-[14px] text-black/50">Free. No sales pitch. We only ask for your contact details at the very end.</p>
    </div>
  );
}

function Report({ report, closing, role, msgs, lang, onDone }: { report: GrowthReport | null; closing: string; role: Role | null; msgs: Msg[]; lang: string; onDone: () => void }) {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setError("");
    const res = await sendGrowthCheck({
      email,
      phone,
      role: role ?? "",
      lang,
      transcript: msgs.map(({ role: r, content }) => ({ role: r, content })),
      report: report ?? undefined,
    }).catch(() => ({ ok: false as const, reason: "failed" as const }));
    setSending(false);
    if (res.ok) return onDone();
    if (res.reason === "invalid") return setError("Please add a valid email and phone number.");
    if (res.reason === "not-configured") {
      window.location.href = res.mailto;
      return onDone();
    }
    setError("We could not send it. Please try again or email haseeb@webixus.com");
  };

  return (
    <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
      {report ? (
        <article className="gc-in rounded-[24px] bg-[#0a0a0a] p-6 text-white sm:p-7">
          <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-lime">Your Growth Check</p>
          {closing && <p data-no-i18n className="mt-2 text-[16px] leading-[24px] text-white/70">{closing}</p>}
          <Part title="Your goal" text={report.vision} />
          <Part title="What holds you back" text={report.friction} />
          <div className="mt-5 border-t border-white/15 pt-5">
            <h3 className="font-display text-[26px] leading-none">Your plan</h3>
            <ol className="mt-3 space-y-2.5">
              {report.lift.map((l, i) => (
                <li key={i} data-no-i18n className="flex gap-3 text-[16px] leading-[24px]">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-lime text-[13px] font-semibold text-black">{i + 1}</span>
                  {l}
                </li>
              ))}
            </ol>
          </div>
          {report.ai && <Part title="Where AI fits" text={report.ai} />}
          {report.firstStep && (
            <div className="mt-5 rounded-[16px] bg-lime p-4 text-black">
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em]">Your first step</p>
              <p data-no-i18n className="mt-1 text-[16px] leading-[24px]">{report.firstStep}</p>
            </div>
          )}
        </article>
      ) : (
        <div className="gc-in rounded-[24px] bg-white p-6">
          <p className="font-display text-[30px] leading-[1.1]">Thank you for your answers.</p>
          <p className="mt-2 text-[16px] leading-[24px] text-black/70">{closing || "Our team will turn them into your personal growth check."}</p>
        </div>
      )}

      <form onSubmit={submit} className="mt-6 rounded-[24px] bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.05)] sm:p-7">
        <h3 className="font-display text-[30px] leading-[1.1]">Want us to walk you through it?</h3>
        <p className="mt-2 text-[16px] leading-[24px] text-black/65">
          Leave your email and phone. Our team will show you how to build this lift and what it would take. We reply within one business day.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" aria-label="Your email" autoComplete="email" className="h-12 rounded-full border border-black/15 bg-cream px-5 text-[16px] outline-none focus:border-black" />
          <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Your phone" aria-label="Your phone" autoComplete="tel" className="h-12 rounded-full border border-black/15 bg-cream px-5 text-[16px] outline-none focus:border-black" />
        </div>
        {error && <p className="mt-3 text-[15px] text-[#b3261e]">{error}</p>}
        <button type="submit" disabled={sending} className="btn-hover mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-lime text-[16px] font-semibold disabled:opacity-60">
          {sending ? <Loader2 className="size-5 animate-spin" /> : null}
          Walk Me Through My Plan
        </button>
        <p className="mt-3 text-center text-[13px] text-black/45">No spam. Only a reply from a real person.</p>
      </form>
    </div>
  );
}

function Part({ title, text }: { title: string; text: string }) {
  return (
    <div className="mt-5 border-t border-white/15 pt-5">
      <h3 className="font-display text-[26px] leading-none">{title}</h3>
      <p data-no-i18n className="mt-2 text-[16px] leading-[24px] text-white/85">{text}</p>
    </div>
  );
}
