"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * A LinkedIn post or video that loads only when asked for. Until then it shows a light preview, so a page with several
 * embeds stays fast and nothing from LinkedIn runs until the visitor chooses. The original link always sits next to it
 * (see VoiceCard), for posts that cannot be embedded or when the embed is blocked.
 */
export default function EmbedFrame({
  src,
  height,
  title,
  kind,
  poster,
  posterAlt,
}: {
  src: string;
  height: number;
  title: string;
  kind: "video" | "post";
  /** Client photo shown behind the play button of a video */
  poster?: string;
  posterAlt?: string;
}) {
  const [on, setOn] = useState(false);

  if (on) {
    return (
      <iframe
        src={src}
        title={title}
        loading="lazy"
        allowFullScreen
        className="block w-full rounded-[16px] border-0 bg-white"
        style={{ height }}
      />
    );
  }

  if (kind === "video") {
    return (
      <button
        type="button"
        onClick={() => setOn(true)}
        aria-label={`Play ${title}`}
        className="group relative block aspect-video w-full overflow-hidden rounded-[16px] bg-[#0f1a10] outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2"
      >
        {poster && <Image src={poster} alt={posterAlt ?? ""} fill sizes="(min-width: 1280px) 600px, 100vw" className="object-cover object-[50%_22%] opacity-55" />}
        <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white">
          <span className="flex size-16 items-center justify-center rounded-full bg-lime text-black transition-colors group-hover:bg-white lg:size-20">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M8 5.5v13l11-6.5z" />
            </svg>
          </span>
          <span className="text-[14px] font-semibold uppercase tracking-[0.12em]">Play the testimonial</span>
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setOn(true)}
      className="inline-flex h-11 items-center gap-2 rounded-full border border-black/80 px-5 text-[15px] font-semibold outline-none transition-colors hover:bg-black hover:text-white focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2"
    >
      Show the post here
    </button>
  );
}
