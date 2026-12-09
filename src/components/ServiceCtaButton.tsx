"use client";

import Link from "next/link";
import { openWalkthrough } from "@/lib/walkthrough";
import type { ServiceCta } from "@/data/service-pages";

/** The main button of a service page: a link, or the button that opens the site walkthrough. */
export default function ServiceCtaButton({ cta, className = "" }: { cta: ServiceCta; className?: string }) {
  const cls = `btn-hover inline-flex h-[52px] items-center justify-center rounded-[80px] bg-lime px-8 text-[16px] font-semibold tracking-[0.01em] text-black ${className}`;
  if (cta.action === "walkthrough") {
    return (
      <button type="button" onClick={openWalkthrough} className={cls}>
        {cta.label}
      </button>
    );
  }
  return (
    <Link href={cta.href ?? "/contact"} className={cls}>
      {cta.label}
    </Link>
  );
}
