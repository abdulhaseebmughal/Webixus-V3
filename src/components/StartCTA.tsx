"use client";

import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { sendInquiry } from "@/app/contact/actions";
import { SERVICE_PAGES } from "@/data/service-pages";

/**
 * The last section of the home page: one container. On the left a short pitch and the promises that matter; on the
 * right a small form on a soft lime graph paper panel. The form sends through the same server action as the contact
 * page (src/app/contact/actions.ts): straight to the inbox, with a hidden field for bots and the visitor's own email
 * app as the fallback while mail is not set up. The Free Growth Check stays one click away for anyone not ready to write.
 * Visible copy follows the site rule: no commas, dashes, quotation marks or exclamation marks.
 */

const TOPICS = ["What do you need help with?", ...SERVICE_PAGES.map((s) => s.name), "Not sure yet"];
const PROMISES = ["A reply within one business day", "Your first call is with the founder", "No sales team and no pitch"];

type Status = "idle" | "sending" | "sent" | "mail-app" | "invalid" | "error";
const MESSAGES: Record<Exclude<Status, "idle" | "sending">, string> = {
  sent: "Thank you. Your message is with us. We reply within one business day.",
  "mail-app": "Your email app has opened with your message ready to send.",
  invalid: "Please add your name and a valid email address.",
  error: "We could not send it. Please try again or email haseeb@webixus.com",
};

const FIELD =
  "block h-[52px] w-full rounded-[14px] bg-[#f6f4f0] px-4 text-[16px] text-[#1f2328] outline-none transition-colors placeholder:text-[#9a9ea3] focus:bg-white focus:ring-2 focus:ring-lime focus-visible:outline-none";

export default function StartCTA() {
  const [status, setStatus] = useState<Status>("idle");
  const [topic, setTopic] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await sendInquiry(new FormData(form));
      if (res.ok) {
        form.reset();
        setTopic("");
        setStatus("sent");
      } else if (res.reason === "not-configured") {
        window.location.href = res.mailto;
        setStatus("mail-app");
      } else {
        setStatus(res.reason === "invalid" ? "invalid" : "error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section data-tour="cta" className="relative w-full px-6 py-20 md:px-10 md:py-24 lg:px-[200px] lg:py-[150px]">
      <div data-reveal="fade" className="grid overflow-hidden rounded-[28px] bg-white lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:rounded-[36px]">
        {/* The pitch */}
        <div className="flex flex-col justify-center px-7 py-12 sm:px-10 lg:px-[64px] lg:py-[72px]">
          <span className="inline-flex h-12 w-fit items-center rounded-[40px] bg-lime px-6 text-[17px] text-[#0a0a0a] lg:h-14 lg:px-7 lg:text-[18px]">Ways to Start</span>
          <h2 className="mt-7 text-balance font-display text-[clamp(38px,3.6vw,64px)] leading-[1.04] tracking-[-0.03em] text-[#0a0a0a] lg:mt-9 lg:text-[64px]">
            Ready to grow with AI on your side?
          </h2>
          <p className="mt-5 max-w-[520px] text-[18px] leading-[28px] text-black/70 lg:mt-6 lg:text-[21px] lg:leading-[32px]">
            Tell us what you do and where you want to go. We read every message and answer with a clear next step.
          </p>
          <ul className="mt-8 flex flex-col gap-3 lg:mt-10">
            {PROMISES.map((p) => (
              <li key={p} className="flex items-center gap-3 text-[16px] text-[#1f2328] lg:text-[18px]">
                <span className="flex size-6 items-center justify-center rounded-full bg-lime text-black">
                  <Check className="size-3.5" strokeWidth={2.6} aria-hidden />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <button
            type="button"
            data-growth-check
            className="mt-10 inline-flex w-fit items-center gap-2 text-[16px] font-semibold text-[#1f2328] transition-opacity duration-200 hover:opacity-60 lg:mt-12 lg:text-[17px]"
          >
            Not ready to write? Take the Free Growth Check
            <ArrowUpRight className="size-4" strokeWidth={2} aria-hidden />
          </button>
        </div>

        {/* The form, on a soft lime graph paper panel */}
        <div
          className="m-3 flex items-center rounded-[22px] p-4 sm:p-8 lg:m-4 lg:rounded-[28px] lg:p-[52px]"
          style={{
            backgroundColor: "rgba(188,234,62,0.24)",
            backgroundImage: "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        >
          <form onSubmit={onSubmit} className="w-full rounded-[20px] bg-white p-6 shadow-[0_1px_2px_rgba(20,25,20,0.05),0_24px_60px_-34px_rgba(20,25,20,0.4)] sm:p-8" noValidate>
            <p className="font-display text-[26px] leading-[1.15] text-[#0a0a0a] lg:text-[30px]">Tell us about you</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="sr-only">Your name</span>
                <input name="name" required autoComplete="name" placeholder="Your name" className={FIELD} />
              </label>
              <label className="block">
                <span className="sr-only">Your email</span>
                <input name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={FIELD} />
              </label>
            </div>

            <label className="mt-3 block">
              <span className="sr-only">What do you need help with?</span>
              <select name="topic" value={topic} onChange={(e) => setTopic(e.target.value)} className={`${FIELD} appearance-none`}>
                {TOPICS.map((t) => (
                  <option key={t} value={t === TOPICS[0] ? "" : t}>
                    {t}
                  </option>
                ))}
              </select>
            </label>
            {topic === "Not sure yet" && (
              <p className="demo-in mt-2.5 px-1 text-[14px] leading-[21px] text-[#5b5f63]">
                That is where we start. Tell us where you want to be or{" "}
                <button type="button" data-growth-check className="font-semibold text-black transition-opacity duration-200 hover:opacity-60">
                  take the Free Growth Check
                </button>{" "}
                first.
              </p>
            )}

            <label className="mt-5 block">
              <span className="sr-only">Your message</span>
              <textarea
                name="message"
                rows={3}
                placeholder="Where do you want your business to be in a year?"
                className="block w-full resize-none rounded-[14px] bg-[#f6f4f0] px-4 py-3.5 text-[16px] leading-[24px] text-[#1f2328] outline-none transition-colors placeholder:text-[#9a9ea3] focus:bg-white focus:ring-2 focus:ring-lime focus-visible:outline-none"
              />
            </label>
            {/* Bots fill this field, people never see it */}
            <input type="text" name="company_site" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={status === "sending"}
                aria-busy={status === "sending"}
                className="btn-hover group inline-flex h-[54px] items-center gap-3 rounded-[80px] bg-black pl-7 pr-2 text-[16px] font-semibold text-white disabled:opacity-70"
              >
                {status === "sending" ? "Sending" : "Send"}
                <span className="flex size-[40px] items-center justify-center rounded-full bg-lime text-black transition-colors duration-300 group-hover:bg-black group-hover:text-lime">
                  <ArrowUpRight className="size-4" aria-hidden />
                </span>
              </button>
              <p role="status" className={`text-[14px] leading-[21px] ${status === "error" || status === "invalid" ? "text-[#8a2c1f]" : "text-black/60"}`}>
                {status !== "idle" && status !== "sending" ? MESSAGES[status] : ""}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
