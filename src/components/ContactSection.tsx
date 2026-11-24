"use client";

import { useState } from "react";
import Image from "next/image";
import { ScrollText } from "@/components/ScrollWords";
import Link from "next/link";

// Inquiries are sent by opening the visitor's email app addressed here.
const INBOX = "abdulhaseebmughal2006@gmail.com";

const PILL =
  "flex h-16 w-[217px] items-center justify-center rounded-[40px] border border-[#161a18] bg-white text-[20px] leading-5 text-[#0a0a0a] shadow-[inset_0px_0px_2px_1px_rgba(255,255,255,0.68)]";
const LABEL = "block text-[16px] uppercase leading-[21px] text-black";
const FIELD =
  "block h-[68px] w-full rounded-[118px] border-[1.18px] border-black/15 bg-transparent px-[28px] text-[18.85px] text-black outline-none placeholder:text-black/45 focus:border-black/40";

const OPTIONS = [
  "Technical SEO audit",
  "New website",
  "Branding & design",
  "Software development",
  "Automation & AI",
  "Something else",
];

const CARDS = [
  {
    label: "Email us",
    value: "Haseeb@webixus.com",
    note: "We reply to every message within one business day.",
    top: 341,
    h: 200,
    cls: "bg-[#f5f0ed]",
  },
  {
    label: "Talk to sales",
    value: "+92 333 1355286",
    note: "We typically respond within 24 hours.",
    top: 563,
    h: 200,
    cls: "border border-black/10 bg-white",
  },
  {
    label: "Support",
    value: "dev@webixus.com",
    note: "Existing customer? Reach the team that ships the fixes.",
    top: 785,
    h: 230,
    cls: "bg-[#f0f1fe]",
  },
];

export default function ContactSection() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) || "").trim();
    const subject = `New project inquiry from ${get("name")}`;
    const body = [
      `Name: ${get("name")}`,
      `Email: ${get("email")}`,
      `Website: ${get("website") || "-"}`,
      `Company: ${get("company") || "-"}`,
      `Needs help with: ${get("topic")}`,
      `Monthly digest: ${d.get("digest") ? "Yes" : "No"}`,
      "",
      get("message"),
    ].join("\n");
    window.location.href = `mailto:${INBOX}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section className="relative z-10 -mt-[66px] w-full rounded-t-[50px] bg-[#fefefe] px-6 pb-16 pt-[60px] lg:h-[1635px] lg:p-0">
      <Link href="/offers" data-reveal className={`${PILL} lg:absolute lg:left-[200px] lg:top-[151px] btn-hover`}>A project in mind</Link>
      <ScrollText data-reveal data-reveal-delay="100" className="mt-10 text-[clamp(24px,2.3vw,44px)] lg:text-[44px] leading-[1.364] tracking-[-0.045em] text-black lg:absolute lg:left-[701px] lg:top-[151px] lg:mt-0 lg:w-[1019px]" text="We're here to help with your next project, partnership, or just a friendly conversation." />

      <form
        className="relative mt-12 overflow-hidden rounded-[20px] bg-[#f2f2f2] p-6 lg:absolute lg:left-[200px] lg:top-[341px] lg:mt-0 lg:h-[1143px] lg:w-[1020px] lg:p-0"
        onSubmit={onSubmit}
        data-reveal
      >
        <h2 className="text-[37.7px] leading-[45px] text-black lg:absolute lg:left-[56.56px] lg:top-[56px]">
          Get In Touch
        </h2>
        <p className="mt-3 text-[18.85px] leading-[28px] text-black/60 lg:absolute lg:left-[56.56px] lg:top-[135px] lg:mt-0">
          We&apos;re here to help with your next project, partnership, or just a friendly
          conversation.
        </p>

        <div className="mt-8 grid gap-6 lg:contents">
          <label className="block lg:absolute lg:left-[56.56px] lg:top-[215px] lg:w-[444px]">
            <span className={LABEL}>Full name</span>
            <input name="name" required placeholder="Enter your full name" className={`${FIELD} mt-[14px]`} />
          </label>
          <label className="block lg:absolute lg:left-[519.63px] lg:top-[215px] lg:w-[444px]">
            <span className={LABEL}>Work email</span>
            <input name="email" type="email" required placeholder="you@company.com" className={`${FIELD} mt-[14px]`} />
          </label>
          <label className="block lg:absolute lg:left-[56.56px] lg:top-[346px] lg:w-[907px]">
            <span className={LABEL}>Website URL</span>
            <input name="website" placeholder="https://yoursite.com" className={`${FIELD} mt-[14px]`} />
          </label>
          <label className="block lg:absolute lg:left-[56.56px] lg:top-[478px] lg:w-[907px]">
            <span className={LABEL}>Company</span>
            <input name="company" placeholder="Company name" className={`${FIELD} mt-[14px]`} />
          </label>
          <label className="block lg:absolute lg:left-[56.56px] lg:top-[610px] lg:w-[907px]">
            <span className={LABEL}>What do you need help with?</span>
            <span className="relative mt-[14px] block">
              <select name="topic" className={`${FIELD} appearance-none pr-[70px]`}>
                {OPTIONS.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
              <Image
                src="/assets/contact/chevron.svg"
                alt=""
                width={59}
                height={68}
                unoptimized
                className="pointer-events-none absolute right-[28px] top-0"
              />
            </span>
          </label>
          <label className="block lg:absolute lg:left-[56.56px] lg:top-[742px] lg:w-[907px]">
            <span className={LABEL}>Tell us about your site</span>
            <textarea
              name="message"
              placeholder="Write your message here..."
              className="mt-[14px] block h-[189px] w-full resize-none rounded-[28px] border-[1.18px] border-black/15 bg-transparent px-[28px] py-[23px] text-[18.85px] leading-[28px] text-black outline-none placeholder:text-black/45 focus:border-black/40"
            />
          </label>
        </div>

        <label className="mt-6 flex items-center gap-[14px] text-[18.85px] leading-[28px] text-black/60 lg:absolute lg:left-[56.56px] lg:top-[997px] lg:mt-0">
          <input type="checkbox" name="digest" className="size-[21px] rounded-[5px] accent-black" />
          Send me the monthly technical SEO digest
        </label>
        <button
          type="submit"
          className="btn-hover mt-6 flex h-[46px] w-[200px] items-center justify-center rounded-[80px] bg-lime text-[16px] font-semibold capitalize tracking-[0.16px] text-black lg:absolute lg:left-[53px] lg:top-[1060px] lg:mt-0"
        >
          Send Message
        </button>
        {sent && (
          <p
            role="status"
            className="mt-3 text-[16px] leading-6 text-black/60 lg:absolute lg:left-[278px] lg:top-[1071px] lg:mt-0"
          >
            Your email app has opened with your message ready to send.
          </p>
        )}
      </form>

      <div className="mt-8 flex flex-col gap-6 lg:mt-0 lg:block">
        {CARDS.map((c, i) => (
          <div
            key={c.label}
            data-reveal
            data-reveal-delay={i * 120}
            className={`lift tint-card rounded-[28px] px-[37px] py-8 lg:absolute lg:left-[1249px] lg:top-[var(--t)] lg:h-[var(--h)] lg:w-[471px] lg:py-0 ${c.cls}`}
            style={{
              ["--t" as string]: `${c.top}px`,
              ["--h" as string]: `${c.h}px`,
              // Soft colour on hover: green, blue, yellow.
              ["--tint" as string]: ["#eaf6e0", "#eaf2fb", "#fdf6dc"][i % 3],
              ["--tint-line" as string]: ["#d3ebbf", "#d3e3f5", "#f4e6b0"][i % 3],
            }}
          >
            <p className="text-[16.5px] leading-[25px] text-[#1a1a1c]/60 lg:absolute lg:top-[52px]">{c.label}</p>
            <p className="mt-1 text-[23.6px] leading-[28px] text-[#1a1a1c] lg:absolute lg:top-[86px] lg:mt-0">
              {c.value}
            </p>
            <p className="mt-2 max-w-[380px] text-[16.5px] leading-[25px] text-[#1a1a1c]/60 lg:absolute lg:top-[124px] lg:mt-0">
              {c.note}
            </p>
          </div>
        ))}
        <div data-reveal className="relative h-[330px] w-full overflow-hidden rounded-[28px] lg:absolute lg:left-[1249px] lg:top-[1036px] lg:w-[471px]">
          <Image src="/assets/contact/team.png" alt="" fill sizes="471px" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
