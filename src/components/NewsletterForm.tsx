"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * Newsletter sign-up. There is no mailing-list backend yet, so submitting opens the
 * visitor's email app with a ready-to-send subscription request to `to`.
 */
export default function NewsletterForm({ to }: { to: string }) {
  const [sent, setSent] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const email = String(new FormData(e.currentTarget).get("email") || "").trim();
        if (!email) return;
        const subject = encodeURIComponent("Newsletter subscription");
        const body = encodeURIComponent(`Please add ${email} to the Webixus newsletter.`);
        window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
        setSent(true);
      }}
      className="relative mt-6 h-[46px] max-w-[404px] lg:absolute lg:left-[99px] lg:top-[466px] lg:mt-0 lg:w-[404px]"
    >
      <input
        type="email"
        name="email"
        required
        placeholder="E-mail"
        aria-label="E-mail"
        className="h-full w-full border-0 border-b-2 border-white/10 bg-transparent pr-12 text-[20px] tracking-[-0.04em] text-white transition-colors duration-200 placeholder:text-white/40 focus:border-white/40 focus:outline-none"
      />
      <button
        type="submit"
        aria-label="Subscribe"
        className="btn-hover absolute right-0 top-[2px] flex size-[27px] items-center justify-center rounded-[27px] bg-lime transition-transform duration-200 hover:translate-x-[3px] lg:left-[377px] lg:right-auto"
      >
        <Image src="/assets/footer/1d424.svg" alt="" width={10.16} height={8.53} unoptimized />
      </button>
      {sent && (
        <p role="status" className="absolute left-0 top-[56px] text-[14px] text-white/60">
          Your email app has opened with the request ready to send.
        </p>
      )}
    </form>
  );
}
