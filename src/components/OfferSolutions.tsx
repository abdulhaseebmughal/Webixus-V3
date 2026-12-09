"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PricingModule } from "@/components/ui/pricing-module";
import { PLANS, type Project } from "@/lib/offers";
import type { Showcase, Solution } from "@/lib/offers";
import Logo3D from "@/components/Logo3D";
import Book3D from "@/components/Book3D";
import CarouselStacked from "@/components/ui/carousel-07";
import VideoLightbox from "@/components/VideoLightbox";
import CardCritter from "@/components/CardCritter";
import type { ShowcaseVideo } from "@/lib/offers";

/** Expandable solution cards for an offer page: project preview, live link and the three plans. */
export default function OfferSolutions({ solutions }: { solutions: Solution[] }) {
  const [open, setOpen] = useState<string | null>(null);

  // Arriving with #anchor (from the folders, the menu or a shared link) opens that card and brings it into view.
  useEffect(() => {
    const openFromHash = (hash: string) => {
      const id = decodeURIComponent(hash.replace(/^#/, ""));
      const target = solutions.find((s) => s.anchor && s.anchor === id);
      if (!target) return;
      setOpen(target.id);
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }), 200);
    };
    openFromHash(window.location.hash);
    const onHash = () => openFromHash(window.location.hash);
    // Links to another card on the same page change the address without a hashchange event.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (!a) return;
      const u = new URL(a.href, window.location.href);
      if (u.pathname === window.location.pathname && u.hash) openFromHash(u.hash);
    };
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick);
    };
  }, [solutions]);

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      {solutions.map((s, index) => {
        const isOpen = open === s.id;
        const panelId = `${s.id}-panel`;
        const projects = s.projects ?? [];
        // Stagger order inside the opened card: projects first, then the pricing label and plans.
        const pricingStep = Math.max(1, projects.length);
        return (
          <article
            key={s.id}
            id={s.anchor}
            data-reveal
            data-reveal-delay={Math.min(index, 3) * 120}
            className={`solution-card relative scroll-mt-[120px] overflow-hidden rounded-[24px] bg-gradient-to-br lg:rounded-[32px] ${s.tint}`}
            data-open={isOpen ? "true" : "false"}
          >
            <CardCritter open={isOpen} variant={index} seed={index + 1} solution={{ id: s.id, title: s.title, label: s.label }} tint={s.tint} chatText={s.chat} />
            {/* Summary: label, title, description and goal. The whole row toggles the details. */}
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpen(isOpen ? null : s.id)}
              className="group relative block w-full p-6 pr-20 text-left md:p-10 md:pr-28 pt-[76px] md:pt-[84px] lg:px-[60px] lg:py-[56px] lg:pr-[160px]"
            >
              {!s.hideLabel && (
                <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-black lg:text-[14px]">
                  {s.label}
                </span>
              )}
              <h3 className={`${s.hideLabel ? "" : "mt-3 lg:mt-4"} font-display text-[32px] leading-[1.1] tracking-[-0.02em] text-black md:text-[40px] lg:text-[56px]`}>
                {s.title}
              </h3>
              <p className="mt-3 max-w-[760px] text-[16px] leading-[26px] text-[#4b4f4a] lg:mt-4 lg:text-[20px] lg:leading-[32px]">
                {s.description}
              </p>
              <div className="mt-6 flex max-w-[760px] flex-col gap-1 sm:flex-row sm:gap-4 lg:mt-9">
                <span className="shrink-0 pt-[2px] text-[12px] font-semibold uppercase tracking-[0.1em] text-black lg:text-[13px]">
                  {s.metaLabel}
                </span>
                <span className="text-[15px] leading-[24px] text-[#4b4f4a] lg:text-[17px] lg:leading-[27px]">{s.meta}</span>
              </div>

              <span
                aria-hidden
                className="solution-arrow absolute bottom-6 right-6 flex size-12 items-center justify-center rounded-full border border-black/15 bg-white/70 text-black md:bottom-10 md:right-10 lg:bottom-[56px] lg:right-[60px] lg:size-[64px]"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v14M5 12l7 7 7-7" />
                </svg>
              </span>
            </button>

            {/* Details: grows open smoothly; its parts rise in one after another. */}
            <div id={panelId} role="region" aria-label={`${s.title} details`} className="solution-panel" inert={!isOpen}>
              <div className="min-h-0 overflow-hidden">
                <div className="px-6 pb-8 md:px-10 md:pb-10 lg:px-[60px] lg:pb-[64px]">
                  {/* Projects: each one shows its screenshot, a short note and its live link */}
                  {s.details ? (
                    <div className="solution-rise" style={{ ["--i" as string]: 0 }}>
                      {s.details}
                    </div>
                  ) : s.showcase ? (
                    <div className="solution-rise" style={{ ["--i" as string]: 0 }}>
                      <ShowcaseBlock showcase={s.showcase} active={isOpen} />
                    </div>
                  ) : projects.length ? (
                    projects.map((project, pi) => (
                      <div key={project.title} className={`solution-rise ${pi > 0 ? "mt-14 lg:mt-20" : ""}`} style={{ ["--i" as string]: pi }}>
                        {pi === 0 && (
                          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-black lg:text-[14px]">
                            {projects.length > 1 ? "Projects" : "Project"}
                          </p>
                        )}
                        <div className="mt-5 grid gap-6 lg:mt-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-end lg:gap-12">
                          <ProjectShot project={project} />
                          <div>
                            <h4 {...(pi === 0 ? { "data-critter-ledge": "" } : {})} className="font-display text-[30px] leading-[1.1] text-black lg:text-[44px]">{project.title}</h4>
                            <p className="mt-3 text-[16px] leading-[26px] text-[#4b4f4a] lg:text-[18px] lg:leading-[29px]">{project.text}</p>
                            {(project.url || project.caseStudy) && (
                              <div className="mt-6 flex flex-wrap gap-3 lg:mt-8">
                                {project.url && (
                                  <a
                                    href={project.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-hover inline-flex h-[50px] items-center gap-3 rounded-[80px] bg-black pl-7 pr-2 text-[16px] font-semibold text-white lg:h-[56px]"
                                  >
                                    Visit Live Project
                                    <span className="flex size-[38px] items-center justify-center rounded-full bg-lime text-black lg:size-[42px]">
                                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M7 17 17 7M8 7h9v9" />
                                      </svg>
                                    </span>
                                  </a>
                                )}
                                {project.caseStudy && (
                                  <Link
                                    href={project.caseStudy}
                                    className="btn-hover inline-flex h-[50px] items-center rounded-[80px] border border-black/80 px-7 text-[16px] font-semibold text-black lg:h-[56px]"
                                  >
                                    View Case Study
                                  </Link>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="solution-rise" style={{ ["--i" as string]: 0 }}>
                      <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-black lg:text-[14px]">Project Preview</p>
                      {/* Empty frame, ready for a project screenshot later. */}
                      <div className="mt-5 aspect-[16/7] rounded-[18px] border border-black/10 bg-white/50 lg:mt-6 lg:rounded-[24px]" />
                    </div>
                  )}

                  {/* Pricing: only the cards that have plans */}
                  {s.showPricing && (
                    <>
                      <div className="solution-rise mt-10 lg:mt-16" style={{ ["--i" as string]: pricingStep }}>
                        <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-black lg:text-[14px]">Pricing</p>
                      </div>
                      <PricingModule
                        plans={PLANS}
                        buttonLabel="Get Started"
                        buttonHref="/contact"
                        className="mt-5 lg:mt-6"
                        cardWrapperClassName="solution-rise"
                        cardWrapperStyle={(i) => ({ ["--i" as string]: pricingStep + 1 + i })}
                      />
                    </>
                  )}
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

function ProjectShot({ project }: { project: Project }) {
  const frame = (
    <>
      <span className="flex items-center gap-[6px] px-2 pb-2 lg:pb-3">
        <span className="size-[9px] rounded-full bg-black/10" />
        <span className="size-[9px] rounded-full bg-black/10" />
        <span className="size-[9px] rounded-full bg-black/10" />
        {project.domain && <span className="ml-3 truncate text-[12px] text-[#8a8f88]">{project.domain}</span>}
      </span>
      <span className="relative block overflow-hidden rounded-[12px] lg:rounded-[16px]" style={{ aspectRatio: project.ratio ?? "16/9" }}>
        <Image
          src={project.image}
          alt={project.alt}
          fill
          sizes="(min-width: 1280px) 900px, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover/shot:scale-[1.03]"
        />
      </span>
    </>
  );
  const cls =
    "solution-shot group/shot block overflow-hidden rounded-[18px] bg-white p-2 shadow-[0_24px_60px_-34px_rgba(0,0,0,0.35)] lg:rounded-[24px] lg:p-3";
  return project.url ? (
    <a href={project.url} target="_blank" rel="noopener noreferrer" className={cls}>
      {frame}
    </a>
  ) : (
    <div className={cls}>{frame}</div>
  );
}

/** Brand work: turnable 3D logos, or a gallery of brand pieces with the 3D guidelines book below it. */
function ShowcaseBlock({ showcase, active }: { showcase: Showcase; active: boolean }) {
  const label = "text-[12px] font-semibold uppercase tracking-[0.14em] text-black lg:text-[14px]";
  if (showcase.kind === "videos") return <VideoList showcase={showcase} active={active} label={label} />;
  if (showcase.kind === "carousel") return <ShortFormCarousel title={showcase.title} items={showcase.items} label={label} />;
  if (showcase.kind === "logos") {
    return (
      <div>
        <p className={label}>{showcase.title}</p>
        <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3 lg:mt-6 lg:gap-6">
          {showcase.items.map((item) => (
            <Logo3D key={item.src} src={item.src} alt={item.alt} cover={item.cover} />
          ))}
        </div>
        <p className="mt-4 text-center text-[14px] text-[#5f645e] lg:mt-6 lg:text-[16px]">Drag any logo to turn it around</p>
      </div>
    );
  }
  return (
    <div>
      <p className={label}>{showcase.title}</p>
      <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4 lg:mt-6 lg:gap-5">
        {showcase.items.map((item, i) => (
          <div key={item.src} className="solution-shot group/shot overflow-hidden rounded-[16px] bg-white p-[6px] shadow-[0_20px_50px_-36px_rgba(0,0,0,0.35)] lg:rounded-[20px] lg:p-2">
            <span className="relative block aspect-square overflow-hidden rounded-[12px] lg:rounded-[14px]">
              <Image
                src={item.src}
                alt={`${item.alt} ${i + 1}`}
                fill
                sizes="(min-width: 1280px) 360px, (min-width: 768px) 25vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover/shot:scale-[1.03]"
              />
            </span>
          </div>
        ))}
      </div>
      {showcase.book && (
        <div className="mt-10 lg:mt-16">
          <Book3D />
        </div>
      )}
    </div>
  );
}

/** Drive videos played in place. They only load once their card is opened. */
function VideoList({
  showcase,
  active,
  label,
}: {
  showcase: { title: string; layout: "stack" | "grid"; items: ShowcaseVideo[] };
  active: boolean;
  label: string;
}) {
  const grid = showcase.layout === "grid";
  return (
    <div>
      <p className={label}>{showcase.title}</p>
      <div
        className={
          grid
            ? "mx-auto mt-5 grid max-w-[900px] grid-cols-1 items-start gap-5 sm:grid-cols-2 lg:mt-6 lg:gap-8"
            : "mx-auto mt-5 flex max-w-[1100px] flex-col gap-6 lg:mt-6 lg:gap-10"
        }
      >
        {showcase.items.map((v) => (
          <figure key={v.id} className="rounded-[20px] bg-white p-2 shadow-[0_24px_60px_-36px_rgba(0,0,0,0.35)] lg:rounded-[24px] lg:p-3">
            <div className="relative overflow-hidden rounded-[14px] bg-black lg:rounded-[16px]" style={{ aspectRatio: v.ratio }}>
              {active && (
                <iframe
                  src={`https://drive.google.com/file/d/${v.id}/preview`}
                  title={v.title}
                  loading="lazy"
                  allow="autoplay; fullscreen"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0"
                />
              )}
            </div>
            <figcaption className="px-2 pb-1 pt-3 text-[14px] text-[#5f645e] lg:text-[15px]">{v.title}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

/** Short-form videos in the stacked drag carousel; tapping the front card plays it in an overlay. */
function ShortFormCarousel({ title, items, label }: { title: string; items: ShowcaseVideo[]; label: string }) {
  const [playing, setPlaying] = useState<ShowcaseVideo | null>(null);
  return (
    <div>
      <p className={label}>{title}</p>
      <CarouselStacked
        className="mt-2"
        slides={items.map((v) => ({ image: v.thumb ?? "", title: v.title, description: v.description ?? "", badge: v.badge ?? "Short" }))}
        onOpen={(i) => setPlaying(items[i])}
      />
      <p className="text-center text-[14px] text-[#5f645e] lg:text-[16px]">Drag to browse tap the front video to play</p>
      <VideoLightbox video={playing} onClose={() => setPlaying(null)} />
    </div>
  );
}
