import Link from "next/link";
import {
  AppWindow,
  BarChart3,
  Bot,
  Clapperboard,
  Filter,
  Globe,
  Megaphone,
  Palette,
  PenTool,
  Scissors,
  Search,
  ShoppingCart,
  Sparkles,
  Target,
  Video,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import ServiceGuide from "@/components/ServiceGuide";
import { IconFolder, type FolderIcon } from "@/components/ui/icon-folder";
import { SERVICES, serviceHref, subHref, type Service, type ServiceSub } from "@/data/services";

/**
 * Webixus Solutions as four glass folders in one row (an alternative to Services.tsx).
 * Titles, lines and items come from src/data/services.ts; each fanned tile is one item.
 */
const ICONS: Record<string, LucideIcon> = {
  "AI client system": Target,
  "AI assistants & chatbots": Bot,
  "Workflow automation": Workflow,
  "CRM & lead funnels": Filter,
  "Reels & short videos": Clapperboard,
  "Promo & product videos": Video,
  "AI-powered content": Sparkles,
  "Video editing": Scissors,
  "Business websites": Globe,
  "E-commerce": ShoppingCart,
  "Web apps & SaaS": AppWindow,
  "UI/UX design": PenTool,
  "Brand identity & strategy": Palette,
  "SEO & AI search (AEO)": Search,
  "Paid ads": Megaphone,
  "Lead generation & analytics": BarChart3,
};

const tile = (service: Service, sub: ServiceSub, i: number): FolderIcon => {
  const label = sub.label;
  const Icon = ICONS[label] ?? Sparkles;
  // Lime and cream tiles with a black icon: both stand out against the black section.
  const lime = i % 2 === 1;
  return {
    label,
    href: subHref(service, sub), // the matching section on the service page, opened
    background: lime ? "linear-gradient(135deg,#d4f56b,#bcea3e)" : "linear-gradient(135deg,#faf6f3,#f0e9e4)",
    node: <Icon className="size-[42%]" color="#0a0a0a" strokeWidth={1.6} aria-hidden="true" />,
  };
};

export default function ServicesFolders() {
  return (
    <section data-mascot="solutions" className="relative w-full rounded-[50px] bg-black px-6 py-16 md:px-10 lg:px-[100px] lg:py-[80px]">
      <div className="lg:flex lg:items-start lg:justify-between">
        <Link href="/services" data-reveal className="flex h-16 w-[250px] shrink-0 items-center justify-center rounded-[40px] bg-lime text-[20px] leading-5 text-[#0a0a0a] btn-hover">
          Webixus Solutions
        </Link>
        <h2 data-reveal data-reveal-delay="100" className="mt-8 font-display text-[clamp(34px,2.9vw,56px)] capitalize leading-[1.107] tracking-[-0.036em] text-white lg:mt-0 lg:w-[843px] lg:text-[55.68px]">
          Digital solutions that help businesses{" "}
          <span className="text-[#cbcbcb]">turn online traffic into qualified leads and customers.</span>
        </h2>
      </div>

      <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-[72px] lg:grid-cols-4 lg:gap-x-5">
        {SERVICES.map((s) => (
          <div key={s.slug} data-svc={s.slug}>
          <IconFolder
            theme="dark"
            title={s.title}
            description={s.short}
            href={serviceHref(s)}
            tags={s.subs.map((sub) => sub.label)}
            icons={s.subs.map((sub, i) => tile(s, sub, i))}
            spread={64}
            showPill={false}
            height={310}
            pocketHeight={204}
            className="mx-auto"
          />
          </div>
        ))}
      </div>

      <ServiceGuide />
    </section>
  );
}
