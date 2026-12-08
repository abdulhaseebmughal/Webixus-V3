"use client";

import { useEffect, useId, useRef, useState } from "react";

const ITEMS = [
  {
    key: "whatsapp",
    label: "WhatsApp",
    href: (t: string, s: string, u: string) => `https://wa.me/?text=${encodeURIComponent(`${t}\n${u}`)}`,
    icon: (
      <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Zm0 1.6a7.4 7.4 0 1 1-3.8 13.8l-.3-.2-2.7.7.7-2.6-.2-.3A7.4 7.4 0 0 1 12 4.6Zm-3 3.6c-.2 0-.5 0-.7.3-.3.3-1 .9-1 2.2s1 2.6 1.1 2.8c.1.2 2 3.1 4.9 4.3 2.4.9 2.9.8 3.4.7.5 0 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4l-.5-.3-1.8-.9c-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.6.1-.3-.1-1.1-.4-2.1-1.3-.8-.7-1.3-1.5-1.5-1.8-.2-.3 0-.4.1-.5l.4-.5.3-.5v-.5l-.8-2c-.2-.5-.4-.4-.6-.4H9Z" />
    ),
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    href: (_t: string, _s: string, u: string) => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(u)}`,
    icon: (
      <path d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm3.1 6.6v7.5h2.3V9.6H7.1Zm1.15-3.7a1.33 1.33 0 1 0 0 2.66 1.33 1.33 0 0 0 0-2.66Zm2.6 3.7v7.5h2.3v-3.8c0-1 .2-1.9 1.4-1.9 1.2 0 1.2 1.1 1.2 2v3.7h2.3v-4.2c0-2-.4-3.5-2.8-3.5-1.1 0-1.9.6-2.2 1.2v-1h-2.2Z" />
    ),
  },
  {
    key: "email",
    label: "Email",
    href: (t: string, s: string, u: string) => `mailto:?subject=${encodeURIComponent(t)}&body=${encodeURIComponent(`${s}\n\n${u}`)}`,
    icon: <path d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm.6 1.6v.3L12 12l7.4-5.1v-.3H4.6Zm14.8 2.2L12.5 13.6a.9.9 0 0 1-1 0L4.6 8.8v8.6h14.8V8.8Z" />,
  },
  {
    key: "x",
    label: "X (Twitter)",
    href: (t: string, _s: string, u: string) => `https://twitter.com/intent/tweet?text=${encodeURIComponent(t)}&url=${encodeURIComponent(u)}`,
    icon: <path d="M17.3 3.5h2.8l-6.1 7 7.2 9.5h-5.6l-4.4-5.8-5 5.8H3.4l6.5-7.5L3 3.5h5.8l4 5.3 4.5-5.3Zm-1 14.8h1.6L7.8 5.1H6.1l10.2 13.2Z" />,
  },
] as const;

/**
 * Share one entry. Each option carries a short title, a summary and a link straight to the entry on this page.
 * The panel is flat: a 1px neutral border and no shadow.
 */
export default function SharePopover({ id, title, summary }: { id: string; title: string; summary: string }) {
  const [open, setOpen] = useState(false);
  const [url, setUrl] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  const toggle = () => {
    setUrl(`${window.location.origin}/client-voices#${id}`);
    setOpen((o) => !o);
  };

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="inline-flex h-9 items-center gap-2 rounded-full px-3 text-[14px] font-medium text-[#141414] transition-colors hover:bg-[#F0F0EC]"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M12 15V3M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" />
        </svg>
        Share
      </button>
      {open && url && (
        <div id={panelId} role="menu" className="share-pop absolute bottom-full right-0 z-20 mb-2 w-[200px] rounded-[14px] border border-[#E5E5E0] bg-white p-1.5">
          {ITEMS.map((it) => (
            <a
              key={it.key}
              role="menuitem"
              data-share={it.key}
              href={it.href(title, summary, url)}
              target={it.key === "email" ? undefined : "_blank"}
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex h-10 items-center gap-3 rounded-[10px] px-3 text-[14px] text-[#141414] transition-colors hover:bg-[#F5F5F3]"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                {it.icon}
              </svg>
              {it.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
