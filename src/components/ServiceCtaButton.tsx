"use client";

import Link from "next/link";
import { openWalkthrough } from "@/lib/walkthrough";
import { primaryTarget } from "@/data/booking";
import type { ServiceCta } from "@/data/service-pages";

/**
 * The main button of a service page: a link, the button that opens the site walkthrough, or the button that
 * opens the Free Growth Check (src/components/GrowthCheck.tsx listens for clicks on [data-growth-check]).
 * Once BOOKING_URL in src/data/booking.ts is set, the Growth Check buttons go to that link instead.
 */
export default function ServiceCtaButton({ cta, className = "" }: { cta: ServiceCta; className?: string }) {
  const cls = `btn-hover inline-flex h-[52px] items-center justify-center rounded-[80px] bg-lime px-8 text-[16px] font-semibold tracking-[0.01em] text-black ${className}`;
  if (cta.action === "walkthrough") {
    return (
      <button type="button" onClick={openWalkthrough} className={cls}>
        {cta.label}
      </button>
    );
  }
  if (cta.action === "growth-check") {
    const t = primaryTarget();
    return t.growthCheck ? (
      <Link href={t.href} data-growth-check className={cls}>
        {cta.label}
      </Link>
    ) : (
      <a href={t.href} className={cls}>
        {cta.label}
      </a>
    );
  }
  return (
    <Link href={cta.href ?? "/contact"} className={cls}>
      {cta.label}
    </Link>
  );
}
