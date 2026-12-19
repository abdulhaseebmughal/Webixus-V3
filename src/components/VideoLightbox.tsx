"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "@/components/icons";

/** Plays a Google Drive video in a quiet full-screen overlay. Closes on Esc, the X or a click outside. */
export default function VideoLightbox({
  video,
  onClose,
}: {
  video: { id: string; title: string; ratio: string } | null;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!video) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [video, onClose]);

  if (!video) return null;

  const [w, h] = video.ratio.split("/").map(Number);
  const tall = h > w;
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      onClick={onClose}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/85 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative overflow-hidden rounded-[20px] bg-black"
        style={{
          aspectRatio: video.ratio,
          height: tall ? "min(86vh, 900px)" : undefined,
          width: tall ? undefined : "min(92vw, 1200px)",
          maxWidth: "92vw",
          maxHeight: "86vh",
        }}
      >
        <iframe
          src={`https://drive.google.com/file/d/${video.id}/preview`}
          title={video.title}
          allow="autoplay; fullscreen"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      </div>
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close video"
        className="btn-hover absolute right-4 top-4 flex size-12 items-center justify-center rounded-full bg-white text-black lg:right-8 lg:top-8"
      >
        <X className="size-5" />
      </button>
    </div>,
    document.body,
  );
}
