import Image from "next/image";
import Link from "next/link";
import { LinkedInMark } from "@/components/case-studies/CaseParts";
import { SERVICE_LABELS, TYPE_LABELS, formatVoiceDate, type VoiceUpdate } from "@/data/client-voices";
import EmbedFrame from "@/components/client-voices/EmbedFrame";

/** Who said it: photo, name, role and business, date and where it was published. */
export function VoiceByline({ v, size = "md" }: { v: VoiceUpdate; size?: "md" | "lg" }) {
  const date = formatVoiceDate(v.publishedAt);
  const sub = [v.clientRole, v.businessName].filter(Boolean).join(" · ");
  return (
    <div className="flex items-center gap-4">
      {v.profileImage && (
        <Image src={v.profileImage} alt="" width={64} height={64} className={`shrink-0 rounded-full object-cover ${size === "lg" ? "size-14 lg:size-16" : "size-12 lg:size-14"}`} />
      )}
      <div className="min-w-0">
        <p className="truncate text-[17px] font-semibold leading-tight text-black lg:text-[19px]">{v.clientName}</p>
        {sub && <p className="truncate text-[14px] leading-tight text-[#5f645e] lg:text-[15px]">{sub}</p>}
        <p className="mt-1 flex items-center gap-2 text-[13px] text-[#8a8f88]">
          {v.sourcePlatform === "LinkedIn" && <LinkedInMark className="size-3.5" />}
          <span>{v.sourcePlatform}</span>
          {date && (
            <>
              <span aria-hidden>·</span>
              <time dateTime={v.publishedAt}>{date}</time>
            </>
          )}
        </p>
      </div>
    </div>
  );
}

/** Links to the original and, where there is one, the case study. The original is always offered. */
export function VoiceLinks({ v }: { v: VoiceUpdate }) {
  const profile = v.originalPostUrl?.includes("/in/");
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] font-semibold">
      {v.originalPostUrl && (
        <a href={v.originalPostUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 underline decoration-black/25 underline-offset-4 transition-colors hover:decoration-black">
          {v.sourcePlatform === "LinkedIn" && <LinkedInMark className="size-4" />}
          {profile ? "View the recommendation on LinkedIn" : v.sourcePlatform === "LinkedIn" ? "View original post" : "View original"}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      )}
      {v.caseStudyUrl && (
        <Link href={v.caseStudyUrl} className="underline decoration-black/25 underline-offset-4 transition-colors hover:decoration-black">
          Read the case study
        </Link>
      )}
    </div>
  );
}

/**
 * One entry of the feed. The treatment follows the kind of content: a video is led by its player, a written
 * recommendation by its words, a post by a labelled preview, and a partnership by its document.
 */
export default function VoiceCard({ v }: { v: VoiceUpdate }) {
  const tags = v.serviceCategories.map((s) => SERVICE_LABELS[s]);
  return (
    <article id={v.id} className="scroll-mt-[140px] rounded-[24px] border border-border bg-white p-6 lg:p-9">
      <VoiceByline v={v} />

      <p className="mt-5 flex flex-wrap items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em]">
        <span className="rounded-full bg-lime px-3 py-1 text-black">{TYPE_LABELS[v.contentType]}</span>
        {tags.map((t) => (
          <span key={t} className="rounded-full bg-black/5 px-3 py-1 text-[#4b4f4a]">
            {t}
          </span>
        ))}
      </p>

      {(v.contentType === "recommendation" || v.contentType === "review") && v.quote && (
        <blockquote className="mt-6 font-display text-[24px] italic leading-[1.3] text-black lg:text-[30px]">“{v.quote}”</blockquote>
      )}

      {v.contentType === "video" && v.mediaUrl && (
        <div className="mt-6">
          {v.description && <p className="mb-5 text-[17px] leading-[27px] text-[#2b2e2a] lg:text-[19px]">{v.description}</p>}
          <EmbedFrame kind="video" src={v.mediaUrl} height={v.embedHeight ?? 675} title={`${v.clientName} video testimonial`} poster={v.profileImage} posterAlt={v.clientName} />
        </div>
      )}

      {v.contentType === "post" && (
        <div className="mt-6">
          {v.description && <p className="text-[18px] leading-[28px] text-[#2b2e2a] lg:text-[21px] lg:leading-[32px]">{v.description}</p>}
          {v.mediaUrl && (
            <div className="mt-5">
              <EmbedFrame kind="post" src={v.mediaUrl} height={v.embedHeight ?? 640} title={`${v.clientName} on LinkedIn`} />
            </div>
          )}
        </div>
      )}

      {v.contentType === "partnership" && (
        <div className="mt-6 grid items-center gap-6 sm:grid-cols-[minmax(0,200px)_1fr] lg:gap-10">
          {v.mediaUrl && (
            <span className="relative block aspect-[1654/2339] w-full max-w-[220px] overflow-hidden rounded-[12px] bg-[#f3f1ec] ring-1 ring-black/10">
              <Image src={v.mediaUrl} alt="The signed declaration of partnership between Team Webixus and Stallyckan i Mark" fill sizes="220px" className="object-contain" />
            </span>
          )}
          <p className="font-display text-[24px] leading-[1.25] text-black lg:text-[30px]">{v.description}</p>
        </div>
      )}

      <div className="mt-7 border-t border-border pt-5">
        <VoiceLinks v={v} />
      </div>
    </article>
  );
}
