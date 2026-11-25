"use client";

import * as React from "react";
import Link from "next/link";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

// Based on the pricing-module component, adapted for Webixus: one-time project
// prices (so no monthly / yearly switch), three plans, site colours and fonts,
// a quiet hover, and an optional style per card so the parent can stagger them in.

export interface PlanFeature {
  label: string;
  included: boolean;
}

/** One way to take a plan, shown as its own portion of the card (with an optional price and its own button). */
export interface PlanOption {
  title: string;
  text: string;
  price?: string;
  priceNote?: string;
  cta: { label: string; href: string };
  /** Draws a darker border around this portion so it clearly reads as its own section. */
  outlined?: boolean;
}

export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  /** Display price, e.g. "$3,500". */
  price: string;
  /** Small line under the price, e.g. "one-time project". */
  priceNote?: string;
  /** The single "Overview" line. */
  overview: string;
  features: PlanFeature[];
  /** Alternative ways to take this plan, shown as headings (replaces Overview / Highlights). */
  options?: PlanOption[];
  recommended?: boolean;
}

export interface PricingModuleProps {
  title?: string;
  subtitle?: string;
  buttonLabel?: string;
  buttonHref?: string;
  plans: PricingPlan[];
  className?: string;
  /** Extra classes / inline style for each card wrapper (e.g. an entrance animation). */
  cardWrapperClassName?: string;
  cardWrapperStyle?: (index: number) => React.CSSProperties;
}

export function PricingModule({
  title,
  subtitle,
  buttonLabel = "Get started",
  buttonHref = "/contact",
  plans,
  className,
  cardWrapperClassName,
  cardWrapperStyle,
}: PricingModuleProps) {
  return (
    <div className={cn("w-full text-foreground", className)}>
      {(title || subtitle) && (
        <div className="mb-8 text-center">
          {title && <h2 className="mb-2 font-display text-4xl tracking-tight">{title}</h2>}
          {subtitle && <p className="text-muted-foreground">{subtitle}</p>}
        </div>
      )}

      {/* Pricing cards: one column on phones, three from tablets up */}
      <div className="mx-auto grid max-w-[620px] grid-cols-1 gap-6 pt-3 lg:max-w-none lg:grid-cols-3 lg:gap-6">
        {plans.map((plan, i) => (
          <div key={plan.id} className={cn("flex", cardWrapperClassName)} style={cardWrapperStyle?.(i)}>
            <Card
              className={cn(
                "relative flex w-full flex-col rounded-[20px] border border-border bg-white/80 shadow-none transition-all duration-300 hover:border-primary hover:shadow-md lg:rounded-[24px]",
                plan.recommended && "border-primary bg-white ring-1 ring-primary/30 lg:scale-[1.03]",
              )}
            >
              {plan.recommended && (
                <div className="absolute -top-3 left-0 right-0 mx-auto w-fit rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                  Recommended
                </div>
              )}

              <CardHeader className="items-center px-6 pb-4 pt-9 text-center lg:px-8">
                <div className="mb-3 flex size-12 items-center justify-center rounded-full bg-accent text-black">
                  {plan.icon}
                </div>
                <CardTitle className="text-[13px] font-semibold uppercase tracking-[0.14em] lg:text-[14px]">
                  {plan.name}
                </CardTitle>
                <CardDescription className="text-[15px] leading-[23px] lg:text-[16px] lg:leading-[25px]">
                  {plan.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex flex-1 flex-col px-6 pb-7 text-center lg:px-8 lg:pb-8">
                {!plan.options?.length && (
                  <>
                    <div className="mb-1 font-display text-[44px] leading-none text-black lg:text-[56px]">{plan.price}</div>
                    <p className="mb-5 text-sm text-muted-foreground">{plan.priceNote ?? "one-time project"}</p>

                    <Button
                      asChild
                      variant={plan.recommended ? "default" : "outline"}
                      className="btn-hover mb-6 h-12 w-full rounded-full text-[15px] font-semibold lg:text-[16px]"
                    >
                      <Link href={buttonHref}>{buttonLabel}</Link>
                    </Button>
                  </>
                )}

                {plan.options?.length ? (
                  // Two portions inside the card, each with its own price / button.
                  <div className="flex flex-1 flex-col gap-4">
                    {plan.options.map((o) => (
                      <div
                        key={o.title}
                        className={cn(
                          "flex flex-1 flex-col rounded-[18px] border-[1.5px] bg-accent px-5 py-5 text-center lg:px-6 lg:py-6",
                          o.outlined ? "border-black/35" : "border-transparent",
                        )}
                      >
                        <p className="font-display text-[24px] leading-tight text-black lg:text-[28px]">{o.title}</p>
                        <p className="mt-2 text-sm leading-[21px] text-muted-foreground lg:text-[15px] lg:leading-[23px]">{o.text}</p>
                        {o.price && (
                          <div className="mt-4">
                            <div className="font-display text-[40px] leading-none text-black lg:text-[52px]">{o.price}</div>
                            {o.priceNote && <p className="mt-1 text-sm text-muted-foreground">{o.priceNote}</p>}
                          </div>
                        )}
                        <div className="mt-auto pt-5">
                          <Button
                            asChild
                            variant={o.price ? "default" : "outline"}
                            className="btn-hover h-12 w-full rounded-full text-[15px] font-semibold lg:text-[16px]"
                          >
                            <Link href={o.cta.href}>{o.cta.label}</Link>
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="border-t border-border pt-5 text-left text-sm lg:text-[15px]">
                    <h4 className="mb-2 font-semibold text-black">Overview</h4>
                    <p className="mb-4 flex items-center gap-2 text-muted-foreground">
                      <Check className="size-4 shrink-0 text-[#8bc43d]" />
                      {plan.overview}
                    </p>
  
                    <h4 className="mb-2 font-semibold text-black">Highlights</h4>
                    <ul className="space-y-2">
                      {plan.features.map((f) => (
                        <li key={f.label} className="flex items-center gap-2">
                          {f.included ? (
                            <Check className="size-4 shrink-0 text-[#8bc43d]" />
                          ) : (
                            <X className="size-4 shrink-0 text-muted-foreground/60" />
                          )}
                          <span className={f.included ? "text-muted-foreground" : "text-muted-foreground/60 line-through"}>
                            {f.label}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}
