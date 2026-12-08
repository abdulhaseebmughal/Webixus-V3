"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * A client video file shown the same way as the LinkedIn video embeds (EmbedFrame): the client photo with a play button
 * until it is asked for, then the video itself in the same frame. Nothing is downloaded before the visitor presses play.
 */
export default function TestimonialVideo({ src, poster, name }: { src: string; poster: string; name: string }) {
  const [on, setOn] = useState(false);

  if (on) {
    return (
      <video
        src={src}
        controls
        autoPlay
        playsInline
        preload="auto"
        aria-label={`Video testimonial from ${name}`}
        className="block aspect-video w-full rounded-[16px] bg-black object-contain"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setOn(true)}
      aria-label={`Play ${name} video testimonial`}
      className="group relative block aspect-video w-full overflow-hidden rounded-[16px] bg-[#0f1a10] outline-none focus-visible:ring-2 focus-visible:ring-black/25 focus-visible:ring-offset-2"
    >
      <Image src={poster} alt={name} fill sizes="(min-width: 1280px) 600px, 100vw" className="object-cover object-[50%_22%] opacity-55" />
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
