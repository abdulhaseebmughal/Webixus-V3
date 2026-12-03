"use client";

import { useMemo, useState } from "react";
import { SERVICE_LABELS, TYPE_LABELS, type ServiceSlug, type VoiceType, type VoiceUpdate } from "@/data/client-voices";
import VoiceCard from "@/components/client-voices/VoiceCard";

const PAGE = 4;

const chip = (active: boolean) =>
  `shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-[15px] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 ${
    active ? "border-black bg-black text-white" : "border-black/20 bg-transparent text-black hover:border-black/60"
  }`;

/**
 * The feed with its filters. Service and content type combine, the count and the Load more button follow the current
 * filter, and the selection stays when more entries are loaded. Only services and kinds that have entries are offered.
 */
export default function VoicesFeed({ items }: { items: VoiceUpdate[] }) {
  const [service, setService] = useState<ServiceSlug | "all">("all");
  const [type, setType] = useState<VoiceType | "all">("all");
  const [shown, setShown] = useState(PAGE);

  const services = useMemo(() => (Object.keys(SERVICE_LABELS) as ServiceSlug[]).filter((s) => items.some((i) => i.serviceCategories.includes(s))), [items]);
  const types = useMemo(() => (Object.keys(TYPE_LABELS) as VoiceType[]).filter((t) => items.some((i) => i.contentType === t)), [items]);

  const filtered = useMemo(
    () => items.filter((i) => (service === "all" || i.serviceCategories.includes(service)) && (type === "all" || i.contentType === type)),
    [items, service, type],
  );
  const visible = filtered.slice(0, shown);
  const active = service !== "all" || type !== "all";

  const pick = <T,>(set: (v: T) => void) => (v: T) => {
    set(v);
    setShown(PAGE); // a new filter starts from the top of its own results
  };
  const reset = () => {
    setService("all");
    setType("all");
    setShown(PAGE);
  };

  return (
    <div>
      {/* Filters: one row per dimension, each scrolls sideways on small screens */}
      <div className="sticky top-[100px] z-20 -mx-6 border-b border-black/10 bg-cream/95 px-6 py-4 backdrop-blur-sm md:-mx-10 md:px-10 lg:-mx-[200px] lg:px-[200px]">
        <div className="flex flex-col gap-3">
          {services.length > 0 && (
            <div role="group" aria-label="Filter by service" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <button type="button" aria-pressed={service === "all"} onClick={() => pick(setService)("all")} className={chip(service === "all")}>
                All updates
              </button>
              {services.map((s) => (
                <button key={s} type="button" aria-pressed={service === s} onClick={() => pick(setService)(s)} className={chip(service === s)}>
                  {SERVICE_LABELS[s]}
                </button>
              ))}
            </div>
          )}
          {types.length > 1 && (
            <div role="group" aria-label="Filter by type" className="-mx-1 flex items-center gap-2 overflow-x-auto px-1 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <button type="button" aria-pressed={type === "all"} onClick={() => pick(setType)("all")} className={chip(type === "all")}>
                All types
              </button>
              {types.map((t) => (
                <button key={t} type="button" aria-pressed={type === t} onClick={() => pick(setType)(t)} className={chip(type === t)}>
                  {TYPE_LABELS[t]}
                </button>
              ))}
              {active && (
                <button type="button" onClick={reset} className="ml-2 shrink-0 whitespace-nowrap text-[15px] font-semibold underline decoration-black/30 underline-offset-4 hover:decoration-black">
                  Clear filters
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <p className="mt-8 text-[14px] text-[#5f645e]" role="status" aria-live="polite">
        {filtered.length === 0 ? "No updates match these filters." : `Showing ${visible.length} of ${filtered.length} ${filtered.length === 1 ? "update" : "updates"}`}
      </p>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-[24px] border border-border bg-white p-8 text-center lg:p-14">
          <p className="font-display text-[28px] leading-[1.2] lg:text-[36px]">Nothing here yet.</p>
          <p className="mx-auto mt-3 max-w-[460px] text-[17px] leading-[27px] text-[#4b4f4a]">There are no published updates for this combination. Try another service or type.</p>
          <button type="button" onClick={reset} className="btn-hover mt-6 inline-flex h-12 items-center rounded-full bg-black px-7 text-[16px] font-semibold text-white">
            Show all updates
          </button>
        </div>
      ) : (
        <ul className="mx-auto mt-6 flex max-w-[860px] flex-col gap-6">
          {visible.map((v) => (
            <li key={v.id} className="voice-in">
              <VoiceCard v={v} />
            </li>
          ))}
        </ul>
      )}

      {filtered.length > visible.length && (
        <div className="mt-10 flex justify-center">
          <button type="button" onClick={() => setShown((n) => n + PAGE)} className="btn-hover inline-flex h-[54px] items-center rounded-full bg-black px-8 text-[16px] font-semibold text-white">
            Load more ({filtered.length - visible.length} more)
          </button>
        </div>
      )}
    </div>
  );
}
