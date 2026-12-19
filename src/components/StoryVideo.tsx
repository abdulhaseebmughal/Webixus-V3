"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Play, X } from "@/components/icons";

const FADE_MS = 260;

/**
 * The button at the bottom of a home page story card. It opens that client's own video in a calm popup:
 * the video fades and rises in and starts playing, and it fades out and stops on the X, Escape or a tap outside.
 */
export default function StoryVideo({
  src,
  poster,
  name,
  tone,
  hidden,
}: {
  src: string;
  poster?: string;
  name: string;
  /** "light" for a dark card (white button), "dark" for a light card (black button) */
  tone: "light" | "dark";
  /** The second copy of the endless row: not reachable by keyboard */
  hidden?: boolean;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        tabIndex={hidden ? -1 : undefined}
        onClick={() => setOpen(true)}
        aria-label={`Watch the video story of ${name}`}
        className={`btn-hover relative ml-auto inline-flex h-11 shrink-0 items-center gap-2 rounded-full pl-2 pr-5 text-[14px] font-semibold lg:h-12 lg:text-[15px] ${
          tone === "light" ? "bg-white text-black" : "bg-black text-white"
        }`}
      >
        <span
          aria-hidden
          className={`flex size-7 items-center justify-center rounded-full lg:size-8 ${tone === "light" ? "bg-black text-white" : "bg-white text-black"}`}
        >
          <Play className="ml-0.5 size-3.5 fill-current" />
        </span>
        Watch the story
      </button>
      {open && <StoryVideoModal src={src} poster={poster} name={name} onClosed={() => setOpen(false)} />}
    </>
  );
}

function StoryVideoModal({ src, poster, name, onClosed }: { src: string; poster?: string; name: string; onClosed: () => void }) {
  const [shown, setShown] = useState(false);
  // Client clips are filmed on phones, so the frame starts tall until the video says otherwise
  const [ratio, setRatio] = useState(9 / 16);
  const videoRef = useRef<HTMLVideoElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const leaving = useRef(false);

  const close = useCallback(() => {
    if (leaving.current) return;
    leaving.current = true;
    videoRef.current?.pause();
    setShown(false);
    setTimeout(onClosed, FADE_MS);
  }, [onClosed]);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    const overflow = html.style.overflow;
    html.style.overflow = "hidden";
    html.setAttribute("data-video-open", "");
    // Pause every other video on the page so only one plays
    document.querySelectorAll("video").forEach((v) => v !== videoRef.current && v.pause());
    const id = requestAnimationFrame(() => setShown(true));
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(id);
      html.style.overflow = overflow;
      html.removeAttribute("data-video-open");
      window.removeEventListener("keydown", onKey);
      prev?.focus?.({ preventScroll: true });
    };
  }, [close]);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Video story of ${name}`}
      onMouseDown={(e) => e.target === e.currentTarget && close()}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 p-4 transition-opacity ease-out motion-reduce:transition-none"
      style={{ opacity: shown ? 1 : 0, transitionDuration: `${FADE_MS}ms` }}
    >
      <div
        className="relative overflow-hidden rounded-[20px] bg-black transition-transform ease-out motion-reduce:transition-none"
        style={{
          transform: shown ? "translateY(0) scale(1)" : "translateY(14px) scale(0.97)",
          transitionDuration: `${FADE_MS}ms`,
          // The frame takes the video's own shape: phone clips stand tall, wide clips sit wide
          aspectRatio: String(ratio),
          height: ratio < 1 ? "min(82dvh, 880px)" : undefined,
          width: ratio < 1 ? undefined : "min(88vw, 1100px)",
          maxWidth: "92vw",
          maxHeight: "84dvh",
        }}
      >
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          controls
          autoPlay
          playsInline
          preload="auto"
          onLoadedMetadata={(e) => {
            const v = e.currentTarget;
            if (v.videoWidth && v.videoHeight) setRatio(v.videoWidth / v.videoHeight);
          }}
          className="absolute inset-0 block h-full w-full bg-black object-contain"
        />
      </div>
      <button
        ref={closeRef}
        type="button"
        onClick={close}
        aria-label="Close video"
        className="btn-hover absolute right-4 top-4 flex size-12 items-center justify-center rounded-full bg-white text-black lg:right-8 lg:top-8"
      >
        <X className="size-5" />
      </button>
    </div>,
    document.body,
  );
}
