"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import ServiceToy from "@/components/ServiceToy";
import type { CritterApi } from "@/components/ui/fuzzy-critter";

/**
 * One service card on the About page with its real fuzzy toy (the same toy as on its service page and in the Services
 * menu). The toy is only a picture inside the link: its eyes follow the pointer and it hops when the card is hovered or
 * focused. big: The Growth Blueprint, full width and marked Start here.
 */
export default function AboutServiceCard({
  slug,
  href,
  name,
  line,
  wash,
  big = false,
  delay = 0,
}: {
  slug: string;
  href: string;
  name: string;
  line: string;
  wash: string;
  big?: boolean;
  delay?: number;
}) {
  const api = useRef<CritterApi | null>(null);
  const hop = () => api.current?.hop(0.6);
  const size = big ? 170 : 120;
  const toy = (
    <span aria-hidden className="relative block shrink-0" style={{ width: size, height: Math.round(size * 1.3) }}>
      <ServiceToy slug={slug} size={size} strands={big ? 3800 : 3000} decorative api={api} className="left-0 top-0" />
    </span>
  );

  if (big) {
    return (
      <Link
        href={href}
        onMouseEnter={hop}
        onFocus={hop}
        data-reveal
        style={{ backgroundColor: wash }}
        className="group flex flex-col-reverse items-start gap-2 rounded-[24px] border border-black/10 p-7 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between lg:col-span-4 lg:px-12 lg:py-4"
      >
        <div>
          <span className="inline-block rounded-full bg-lime px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.14em]">Start here</span>
          <h3 className="mt-5 font-serif text-[30px] font-medium leading-[36px] tracking-[-0.012em] lg:text-[44px] lg:leading-[52px]">{name}</h3>
          <p className="mt-2 text-[18px] leading-[28px] text-[#191a16] lg:text-[20px]">{line}</p>
        </div>
        <span className="self-center sm:mr-6 lg:mr-16">{toy}</span>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      onMouseEnter={hop}
      onFocus={hop}
      data-reveal
      data-reveal-delay={delay}
      className="group flex flex-col overflow-hidden rounded-[24px] border border-black/10 bg-white"
    >
      {/* The toy sits in the middle of its coloured panel */}
      <span className="flex h-[190px] items-center justify-center" style={{ backgroundColor: wash }}>
        {toy}
      </span>
      <div className="flex flex-1 flex-col p-7">
        <h3 className="font-serif text-[24px] font-medium leading-[30px] tracking-[-0.012em] lg:text-[26px] lg:leading-[32px]">{name}</h3>
        <p className="mt-2 flex-1 text-[17px] leading-[26px] text-black/65">{line}</p>
        <ArrowUpRight className="mt-6 size-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
      </div>
    </Link>
  );
}
