"use client";

import { useEffect, useState } from "react";
import BotChat from "@/components/BotChat";
import { X } from "@/components/icons";
import type { BotLook } from "@/data/page-bots";
import { VOICE_EVENT, VOICE_NAME } from "@/lib/voice";

/** The hello bubble next to the launcher shows once per visit, after a few seconds */
const HELLO_KEY = "wx-webi-chat-hello";
const HELLO_AFTER = 6000;

/** A speech bubble with three dots: Webi types */
export function ChatGlyph({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3.5 9.6c0-3.4 2.9-5.9 6.5-5.9s6.5 2.5 6.5 5.9-2.9 5.9-6.5 5.9c-.9 0-1.8-.15-2.6-.45L4 16.3l.95-3.1C4 12.2 3.5 11 3.5 9.6Z" />
      <path d="M7.2 9.7h.01M10 9.7h.01M12.8 9.7h.01" strokeWidth="2" />
    </svg>
  );
}

/**
 * Chat with Webi: the button at the bottom right of every page while the voice guide is off (src/lib/voice.ts).
 * It opens a text chat with Webi, the AI guide that knows the whole site (WEBI_BOT in src/data/page-bots.ts). The
 * Webi buttons in the navbar, the mobile menu and the Auto Walkthrough open it too (VOICE_EVENT).
 * When no AI can answer, the built-in guide answers instead (src/lib/offline-guide.ts), so it always replies.
 */
export default function WebiChat({ bot }: { bot: BotLook }) {
  const [open, setOpen] = useState(false);
  const [hello, setHello] = useState(false);

  // Every Webi button on the site opens this chat
  useEffect(() => {
    const show = () => {
      setHello(false);
      setOpen(true);
    };
    window.addEventListener(VOICE_EVENT, show);
    return () => window.removeEventListener(VOICE_EVENT, show);
  }, []);

  // Once per visit, a few seconds in: a small hello next to the launcher says what Webi is, for visitors new to AI
  useEffect(() => {
    if (sessionStorage.getItem(HELLO_KEY)) return;
    const show = window.setTimeout(() => {
      sessionStorage.setItem(HELLO_KEY, "1");
      setHello(true);
    }, HELLO_AFTER);
    return () => clearTimeout(show);
  }, []);
  useEffect(() => {
    if (!hello) return;
    const hide = window.setTimeout(() => setHello(false), 16000);
    return () => clearTimeout(hide);
  }, [hello]);

  if (open) return <BotChat bot={bot} onClose={() => setOpen(false)} />;

  return (
    <div className="webi-launch fixed bottom-4 right-4 z-[90] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {hello && (
        <div role="status" className="voice-in relative w-[292px] rounded-[18px] border border-black/10 bg-white p-4 pr-10 shadow-[0_18px_44px_-18px_rgba(0,0,0,0.35)]">
          <p className="text-[16px] font-semibold leading-snug">Hi there. I am Webi.</p>
          <p className="mt-1 text-[15px] leading-snug text-black/65">Ask me anything. I answer your questions and show you what fits you.</p>
          <button
            type="button"
            onClick={() => setHello(false)}
            aria-label="Close"
            className="absolute right-2.5 top-2.5 flex size-7 items-center justify-center rounded-full text-black/50 transition-colors hover:bg-black/5 hover:text-black"
          >
            <X size={14} />
          </button>
        </div>
      )}
      <button
        type="button"
        onClick={() => {
          setHello(false);
          setOpen(true);
        }}
        aria-label={`Chat with ${VOICE_NAME} our AI guide`}
        className="webi-pill flex items-center gap-3 rounded-full bg-[#0a0a0a] py-1.5 pl-1.5 pr-5 text-left text-white shadow-[0_18px_40px_-14px_rgba(0,0,0,0.6)] transition-transform duration-200 hover:-translate-y-0.5 sm:py-2 sm:pl-2 sm:pr-6"
      >
        <span aria-hidden className="webi-dot relative flex size-10 shrink-0 items-center justify-center rounded-full bg-lime text-black sm:size-11">
          <ChatGlyph size={20} />
        </span>
        <span className="leading-tight">
          <span className="block text-[15px] font-semibold sm:text-[16px]">{`Chat with ${VOICE_NAME}`}</span>
          <span className="hidden text-[13px] text-white/60 sm:block">Our AI guide</span>
        </span>
      </button>
    </div>
  );
}
