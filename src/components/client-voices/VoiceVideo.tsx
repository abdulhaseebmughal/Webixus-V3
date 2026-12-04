"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A client video played inline from its .mp4. Only the first frame and the length are fetched until play is pressed.
 * Starting one video pauses every other video on the page.
 *
 * fit "fill": the box takes the shape given by className (the Featured shelf).
 * fit "natural": the box follows the video, kept between 4:5 and 16:9 so a tall phone video never fills the screen.
 */
export default function VoiceVideo({ src, title, poster, fit = "natural", className = "" }: { src: string; title: string; poster?: string; fit?: "fill" | "natural"; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(true);
  const [ratio, setRatio] = useState(16 / 9);

  // The video can load its size before React is listening, so read it once on mount as well
  useEffect(() => {
    const v = ref.current;
    if (v && v.readyState >= 1 && v.videoWidth && v.videoHeight) setRatio(v.videoWidth / v.videoHeight);
    if (v && !v.paused) setPaused(false);
  }, []);

  const play = () => {
    const v = ref.current;
    if (!v) return;
    setStarted(true);
    v.play().catch(() => setPaused(true));
  };

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#141414] ${fit === "natural" ? "max-h-[80vh]" : ""} ${className}`}
      style={fit === "natural" ? { aspectRatio: String(Math.min(16 / 9, Math.max(4 / 5, ratio))) } : undefined}
    >
      <video
        ref={ref}
        src={`${src}#t=0.1`}
        preload="metadata"
        poster={poster}
        playsInline
        controls={started}
        aria-label={title}
        className="absolute inset-0 size-full object-contain"
        onLoadedMetadata={(e) => {
          const v = e.currentTarget;
          if (v.videoWidth && v.videoHeight) setRatio(v.videoWidth / v.videoHeight);
        }}
        onPlay={(e) => {
          const me = e.currentTarget;
          setStarted(true);
          setPaused(false);
          document.querySelectorAll("video").forEach((other) => {
            if (other !== me && !other.paused) other.pause();
          });
        }}
        onPause={() => setPaused(true)}
        onEnded={() => setPaused(true)}
      />
      {paused && (
        <button
          type="button"
          onClick={play}
          aria-label={`Play ${title}`}
          className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-lime text-[#141414] outline-none transition-transform duration-300 hover:scale-105 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414] lg:size-[72px]"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden className="ml-1">
            <path d="M7 4.8v14.4c0 .8.9 1.3 1.6.9l11.3-7.2a1 1 0 0 0 0-1.8L8.6 3.9C7.9 3.5 7 4 7 4.8Z" />
          </svg>
        </button>
      )}
    </div>
  );
}
