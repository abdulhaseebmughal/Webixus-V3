"use client";

import { useEffect, useMemo, useState } from "react";
import type { VoiceUpdate } from "@/data/client-voices";
import FeedCard from "@/components/client-voices/FeedCard";
import { FILTERS } from "@/components/client-voices/text";

const pill = (active: boolean) =>
  `shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-[14px] font-medium outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-[#141414] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F7F5] lg:text-[15px] ${
    active ? "border-[#141414] bg-[#141414] text-white" : "border-[#E5E5E0] bg-white text-[#141414] hover:border-[#C9C9C2]"
  }`;

/** The feed and its filters. Only filters with entries are offered, and the feed updates as soon as one is picked. */
export default function VoicesFeed({ items }: { items: VoiceUpdate[] }) {
  const [filter, setFilter] = useState("all");
  const filters = useMemo(() => FILTERS.filter((f) => f.key === "all" || items.some(f.match)), [items]);
  const current = filters.find((f) => f.key === filter) ?? filters[0];
  const shown = useMemo(() => items.filter(current.match), [items, current]);

  // A shared link opens on its entry: if a filter hides it, go back to All first.
  useEffect(() => {
    const go = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id || !items.some((i) => i.id === id)) return;
      setFilter("all");
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "start" }));
    };
    go();
    window.addEventListener("hashchange", go);
    return () => window.removeEventListener("hashchange", go);
  }, [items]);

  return (
    <div>
      <div role="group" aria-label="Filter client voices" className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0 [&::-webkit-scrollbar]:hidden">
        {filters.map((f) => (
          <button key={f.key} type="button" aria-pressed={current.key === f.key} onClick={() => setFilter(f.key)} className={pill(current.key === f.key)}>
            {f.label}
          </button>
        ))}
      </div>
      <div className="mt-6 h-px w-full bg-[#E5E5E0]" aria-hidden />

      <p className="sr-only" role="status" aria-live="polite">
        {`${shown.length} ${shown.length === 1 ? "entry" : "entries"} shown`}
      </p>

      <ul className="mx-auto mt-8 flex max-w-[680px] flex-col gap-6 lg:mt-10">
        {shown.map((v) => (
          <li key={v.id}>
            <FeedCard v={v} />
          </li>
        ))}
      </ul>
    </div>
  );
}
