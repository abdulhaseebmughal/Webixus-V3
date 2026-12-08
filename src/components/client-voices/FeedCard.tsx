"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LinkedInMark } from "@/components/case-studies/CaseParts";
import type { VoiceUpdate } from "@/data/client-voices";
import EmbedFrame from "@/components/client-voices/EmbedFrame";
import SharePopover from "@/components/client-voices/SharePopover";
import VoiceAvatar from "@/components/client-voices/VoiceAvatar";
import VoiceVideo from "@/components/client-voices/VoiceVideo";
import { bodyText, clean, dateLabel, isLinkedIn, subline, tagLabel } from "@/components/client-voices/text";


/** One entry of the feed, laid out like a post: who, what they said, the media, then what you can do with it. */
export default function FeedCard({ v }: { v: VoiceUpdate }) {
  const [more, setMore] = useState(false);
  const [long, setLong] = useState(false);
  const para = useRef<HTMLParagraphElement>(null);
  const text = bodyText(v);

  // "Show more" only when four lines really cut the text, at the width the card has now
  useEffect(() => {
    const p = para.current;
    if (!p) return;
    const check = () => {
      if (more) return;
      setLong(p.scrollHeight > p.clientHeight + 2);
    };
    check();
    const ro = new ResizeObserver(check);
    ro.observe(p);
    return () => ro.disconnect();
  }, [more, text]);
  const date = dateLabel(v);
  const sub = subline(v);
  const linkedIn = isLinkedIn(v.originalPostUrl) ? v.originalPostUrl : isLinkedIn(v.linkedinPostUrl) ? v.linkedinPostUrl : undefined;
  const source = v.sourcePlatform === "LinkedIn" || (v.sourcePlatform === "Client video" && linkedIn) ? "LinkedIn" : clean(v.sourcePlatform);
  const isQuote = !!v.quote;

  return (
    <article id={v.id} data-reveal className="scroll-mt-[120px] overflow-hidden rounded-[20px] border border-[#E5E5E0] bg-white">
      <header className="flex items-start gap-3 px-5 pt-5 lg:px-6 lg:pt-6">
        <VoiceAvatar v={v} size={48} />
        <div className="min-w-0 flex-1">
          <p className="text-[16px] font-semibold leading-snug text-[#141414] sm:truncate">{clean(v.clientName)}</p>
          {sub && <p className="line-clamp-2 text-[14px] leading-snug text-[#6B6B66] sm:line-clamp-1">{sub}</p>}
          <p className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-[13px] text-[#8A8A84]">
            {source === "LinkedIn" && <LinkedInMark className="size-3.5 shrink-0" />}
            <span className="whitespace-nowrap">{source}</span>
            {date && (
              <>
                <span aria-hidden>·</span>
                <time dateTime={v.publishedAt} className="whitespace-nowrap">{date}</time>
              </>
            )}
          </p>
        </div>
        <span className="shrink-0 whitespace-nowrap rounded-full border border-[#E5E5E0] px-2.5 py-1 text-[11px] font-medium text-[#55554F] sm:px-3 sm:text-[12px]">{tagLabel(v)}</span>
      </header>

      {text && (
        <div className="px-5 pt-4 lg:px-6">
          <p
            ref={para}
            className={`whitespace-pre-line text-[#141414] ${isQuote ? "font-display text-[19px] leading-[1.45] lg:text-[21px]" : "text-[15px] leading-[1.6] lg:text-[16px]"} ${more ? "" : "line-clamp-4"}`}
          >
            {text}
          </p>
          {(long || more) && (
            <button type="button" onClick={() => setMore((m) => !m)} aria-expanded={more} className="mt-1 text-[14px] font-medium text-[#6B6B66] transition-colors hover:text-[#141414]">
              {more ? "Show less" : "Show more"}
            </button>
          )}
        </div>
      )}

      {v.mediaType === "video" && v.mediaUrl && (
        <div className="mt-4">
          <VoiceVideo src={v.mediaUrl} poster={v.posterImage} title={`${clean(v.clientName)} video testimonial`} />
        </div>
      )}

      {v.mediaType === "image" && v.mediaUrl && (
        <div className="mt-4 flex justify-center bg-[#F5F5F3]">
          <Image
            src={v.mediaUrl}
            alt={v.contentType === "partnership" ? "The signed declaration of partnership between Team Webixus and Stallyckan i Mark" : clean(v.clientName)}
            width={1654}
            height={2339}
            sizes="(min-width: 768px) 680px, 100vw"
            className="h-auto max-h-[560px] w-auto max-w-full object-contain"
          />
        </div>
      )}

      {v.mediaType === "linkedin-embed" && v.mediaUrl && (
        <div className="px-5 pt-4 lg:px-6">
          <EmbedFrame kind="post" src={v.mediaUrl} height={v.embedHeight ?? 640} title={`${clean(v.clientName)} on LinkedIn`} />
        </div>
      )}

      <footer className={`flex flex-wrap items-center gap-1 px-3 py-2 lg:px-4 ${v.mediaType === "video" || v.mediaType === "image" ? "" : "mt-4 border-t border-[#EFEFEA]"}`}>
        {linkedIn && (
          <a
            href={linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-2 rounded-full px-3 text-[14px] font-medium text-[#141414] transition-colors hover:bg-[#F0F0EC]"
          >
            <LinkedInMark className="size-4" />
            LinkedIn
            <span className="sr-only">opens in a new tab</span>
          </a>
        )}
        {v.caseStudyUrl && (
          <Link href={v.caseStudyUrl} className="inline-flex h-9 items-center gap-2 rounded-full px-3 text-[14px] font-medium text-[#141414] transition-colors hover:bg-[#F0F0EC]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5" />
            </svg>
            Case Study
          </Link>
        )}
        <div className="ml-auto">
          <SharePopover id={v.id} title={`${clean(v.clientName)} on Webixus Client Voices`} summary={text.length > 180 ? `${text.slice(0, 177).trimEnd()}...` : text} />
        </div>
      </footer>
    </article>
  );
}
