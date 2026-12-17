import { CHAPTERS, type ChapterId } from "@/data/about";

/**
 * The label of one About chapter (src/data/about.ts CHAPTERS): its number in a small black circle, then its name, on
 * the lime pill the site uses for section labels. dark: on a black section.
 */
export default function ChapterPill({ id, className = "" }: { id: ChapterId; className?: string }) {
  const c = CHAPTERS.find((x) => x.id === id);
  if (!c) return null;
  return (
    <p data-reveal className={`inline-flex h-12 items-center gap-3 rounded-[40px] bg-lime pl-2 pr-6 text-[18px] text-[#0a0a0a] ${className}`}>
      <span aria-hidden className="flex size-8 items-center justify-center rounded-full bg-black text-[13px] font-semibold tracking-[0.04em] text-lime">
        {c.n}
      </span>
      <span>{c.label}</span>
    </p>
  );
}
