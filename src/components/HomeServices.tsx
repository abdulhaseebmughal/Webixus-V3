import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  BookOpen,
  CalendarCheck,
  ClipboardList,
  FileText,
  Flag,
  LayoutList,
  Map,
  MessageCircle,
  ScanSearch,
  Search,
  Sparkles,
  Target,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { IconFolder, type FolderIcon } from "@/components/ui/icon-folder";
import { SERVICE_PAGES, servicePageHref, type ServicePageData } from "@/data/service-pages";

/**
 * Home: the five services as five glass folders in one row on the black block, the same folder look the home page had
 * before. Each folder holds only its own service: the tiles that fan out are that service's three parts (its chips in
 * src/data/service-pages.ts). Every tile and the title open the service page. It joins the Why Choose section below as
 * one dark block. The earlier flat cards are kept in git history.
 */

// One icon per part of a service, by the chip's words
const ICONS: Record<string, LucideIcon> = {
  "Found by AI and Google": Search,
  "Answers in your voice": MessageCircle,
  "Booked calls": CalendarCheck,
  "Visibility check": ScanSearch,
  "Content AI understands": FileText,
  "Measured every month": BarChart3,
  "Trained on your work": BookOpen,
  "Answers you approve": BadgeCheck,
  "Guides to a booked call": CalendarCheck,
  Vision: Flag,
  Friction: Zap,
  Solution: Map,
  "Section by section": LayoutList,
  "Short form first": ClipboardList,
  "Only what fits them": Target,
};

// Lime and cream tiles with a black icon: both stand out against the black section
const tile = (s: ServicePageData, label: string, i: number): FolderIcon => {
  const Icon = ICONS[label] ?? Sparkles;
  return {
    label,
    href: servicePageHref(s),
    background: i % 2 === 1 ? "linear-gradient(135deg,#d4f56b,#bcea3e)" : "linear-gradient(135deg,#faf6f3,#f0e9e4)",
    node: <Icon className="size-[42%]" color="#0a0a0a" strokeWidth={1.6} aria-hidden="true" />,
  };
};

/** Home only: the plan comes first, for people who do not know where to start yet. /services keeps its own order. */
const HOME_ORDER = [...SERVICE_PAGES].sort((a, b) => Number(b.slug === "growth-blueprint") - Number(a.slug === "growth-blueprint"));

export default function HomeServices() {
  return (
    <section data-tour="solutions" className="relative w-full rounded-t-[50px] bg-black px-6 pb-10 pt-16 md:px-10 lg:px-[100px] lg:pb-[70px] lg:pt-[90px]">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <h2 data-reveal className="font-display text-[clamp(34px,2.9vw,56px)] leading-[1.08] tracking-[-0.03em] text-white lg:text-[56px]">
          Five ways we help you grow.
        </h2>
        <Link href="/services" className="inline-flex items-center gap-2 text-[16px] font-semibold text-white/80 transition-opacity duration-200 hover:opacity-60 lg:text-[17px]">
          See all services
          <ArrowUpRight className="size-4" aria-hidden />
        </Link>
      </div>

      <div className="mt-12 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5 lg:gap-x-4">
        {HOME_ORDER.map((s) => (
          <div key={s.slug} data-svc={s.slug} className="relative">
            {s.slug === "growth-blueprint" && (
              <span className="absolute -top-5 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-lime px-4 py-1.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-black">
                Start here
              </span>
            )}
            <IconFolder
              theme="dark"
              title={s.name}
              description={s.card.subline}
              href={servicePageHref(s)}
              tags={s.card.chips}
              icons={s.card.chips.map((chip, i) => tile(s, chip, i))}
              spread={56}
              showPill={false}
              height={310}
              pocketHeight={204}
              className="mx-auto"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
