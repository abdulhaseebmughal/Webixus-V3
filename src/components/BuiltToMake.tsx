import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";

/**
 * The last section of the home page: ways to start. AI comes first because it is the main offer, so it gets
 * the full width in black. Below it The Growth Plan (the website path is hidden for now). The Growth Plan is for people who
 * want to grow but do not know where to start: a free call with the founder, then a growth plan built for them and walked
 * through in person. It costs $500, paid only after the walkthrough and only if it is worth it to them, and the $500 counts
 * toward the project if they build with us.
 * Calm layout: no numbers, no divider lines, no boxes inside boxes and no outline buttons. Spacing and three flat surfaces
 * carry the structure. List bullets are plain lime dots: the Webixus logo is not used as a bullet.
 */
const AI_PATH = {
  title: "AI Growth System",
  text: "An AI trained on your knowledge and tone. It gets you found on Google and ChatGPT and answers visitors and books calls for you.",
  items: ["An AI assistant trained on your voice", "Follow up that runs by itself", "Video and content every week"],
  cta: "Get Your AI Plan",
};

/* Secondary for now: the website path (its card is hidden below)
const WEB_PATH = {
  title: "Websites and Brands",
  text: "A clear brand and a fast website that earns trust in seconds and gives every visitor one obvious next step.",
  items: ["Business websites", "Personal brand sites", "Logo and brand identity"],
  cta: "Start Your Website",
  href: "/services/web-solutions",
};
*/

const PLAN_STEPS = [
  { title: "A free call with our founder", text: "You talk with Abdul Haseeb himself. No sales team and no pitch. Just your business and your goals." },
  { title: "Your growth plan", text: "We study your business and your market and build a clear plan for what to do first and why." },
  { title: "A walkthrough in person", text: "Haseeb walks you through the whole plan and answers every question." },
];

/** A plain round lime dot for list items. No logo. */
function Mark() {
  return <span aria-hidden className="size-2 shrink-0 rounded-full bg-lime lg:size-2.5" />;
}

/** A filled pill with the round arrow at its end. `lime` is for the black block, `dark` for the light ones. */
function PathButton({ href, label, tone, growth = false }: { href: string; label: string; tone: "lime" | "dark"; growth?: boolean }) {
  const lime = tone === "lime";
  return (
    <a
      href={href}
      data-growth-check={growth ? true : undefined}
      // On the black block the lime button sweeps to white, so it never disappears into the black
      style={lime ? { ["--sweep" as string]: "#ffffff", ["--sweep-text" as string]: "#0a0a0a" } : undefined}
      className={`btn-hover group inline-flex h-[56px] w-fit shrink-0 items-center gap-3 whitespace-nowrap rounded-[80px] pl-7 pr-2 text-[16px] font-semibold lg:h-[60px] lg:pl-8 lg:text-[17px] ${
        lime ? "bg-lime text-black" : "bg-black text-white"
      }`}
    >
      {label}
      <span
        className={`flex size-[42px] items-center justify-center rounded-full transition-colors duration-300 lg:size-[44px] ${
          lime ? "bg-black text-lime" : "bg-lime text-black group-hover:bg-black group-hover:text-lime"
        }`}
      >
        <ArrowUpRight className="size-[18px]" strokeWidth={1.8} aria-hidden />
      </span>
    </a>
  );
}

export default function BuiltToMake() {
  return (
    <section data-tour="cta" className="relative w-full px-6 py-20 md:px-10 md:py-24 lg:px-[200px] lg:py-[150px]">
      <div className="flex flex-col gap-5 lg:gap-6">
        <Link
          href="/contact"
          data-reveal
          className="btn-hover mb-3 flex h-16 w-fit items-center justify-center rounded-[40px] bg-lime px-8 text-[20px] leading-5 text-[#0a0a0a] lg:mb-4"
        >
          Ways to Start
        </Link>
        <h2 data-reveal data-reveal-delay="100" className="font-display text-[clamp(34px,2.9vw,56px)] leading-[1.07] lg:w-[616px] lg:text-[55.68px]">
          Ready to Grow
          <br />
          With AI on Your Side?
        </h2>
        <p data-reveal data-reveal-delay="200" className="max-w-[520px] text-[17px] leading-[27px] text-black/70 lg:text-[19px] lg:leading-[30px]">
          Pick the way that fits you. Every path starts with a real conversation and never with a sales pitch.
        </p>
      </div>

      {/* The main offer: full width in black. The words and the button on the left, what is inside on the right */}
      <article
        data-reveal
        className="mt-10 rounded-[24px] bg-[#0a0a0a] p-7 text-white sm:p-10 lg:mt-[64px] lg:rounded-[32px] lg:px-[70px] lg:py-[72px]"
      >
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_480px] lg:items-center lg:gap-[90px]">
          <div>
            <h3 className="font-display text-[34px] leading-[1.08] tracking-[-0.02em] lg:text-[56px]">{AI_PATH.title}</h3>
            <p className="mt-4 max-w-[640px] text-[16px] leading-[26px] text-white/70 lg:mt-5 lg:text-[20px] lg:leading-[31px]">
              {AI_PATH.text}
            </p>
            <div className="mt-8 lg:mt-10">
              <PathButton href="/contact" label={AI_PATH.cta} tone="lime" growth />
            </div>
          </div>
          {/* What is inside: three soft tiles, a shade lighter than the block, so the right side carries its own weight */}
          <ul className="mt-10 flex flex-col gap-3 lg:mt-0">
            {AI_PATH.items.map((it) => (
              <li
                key={it}
                className="flex items-center gap-4 rounded-[18px] bg-white/[0.07] px-5 py-4 text-[17px] leading-[26px] lg:gap-5 lg:rounded-[20px] lg:px-7 lg:py-6 lg:text-[20px] lg:leading-[30px]"
              >
                <Mark />
                {it}
              </li>
            ))}
          </ul>
        </div>
      </article>

      {/* With the website card hidden the Growth Plan takes the full row. To bring the card back restore it below and
          use lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] again. */}
      <div className="mt-4 grid gap-4 lg:mt-6 lg:gap-6">
        {/* Secondary for now: websites and brands (the older Web Solutions area)
        <article
          data-reveal
          className="flex flex-col rounded-[24px] bg-white p-7 sm:p-10 lg:rounded-[32px] lg:p-[56px]"
        >
          <h3 className="font-display text-[30px] leading-[1.1] tracking-[-0.01em] lg:text-[44px]">{WEB_PATH.title}</h3>
          <p className="mt-4 text-[16px] leading-[26px] text-black/70 lg:text-[18px] lg:leading-[29px]">{WEB_PATH.text}</p>
          <ul className="mb-10 mt-8 flex flex-col gap-4 lg:mt-10 lg:gap-5">
            {WEB_PATH.items.map((it) => (
              <li key={it} className="flex items-center gap-4 text-[17px] leading-[26px] lg:text-[20px] lg:leading-[30px]">
                <Mark />
                {it}
              </li>
            ))}
          </ul>
          <div className="mt-auto">
            <PathButton href={WEB_PATH.href} label={WEB_PATH.cta} tone="dark" />
          </div>
        </article>
        */}

        {/* The Growth Plan: for people who want to grow but do not know where to start */}
        <article
          data-reveal
          data-reveal-delay="120"
          className="flex flex-col rounded-[24px] bg-[#e3e8d7] p-7 sm:p-10 lg:rounded-[32px] lg:p-[56px]"
        >
          <div className="flex items-start justify-between gap-6">
            <h3 className="font-display text-[30px] leading-[1.1] tracking-[-0.01em] lg:text-[44px]">The Growth Plan</h3>
            <p className="text-[36px] font-semibold leading-none tracking-[-0.03em] text-[#5b8a1f] lg:text-[48px]">$500</p>
          </div>
          <p className="mt-4 max-w-[640px] text-[16px] leading-[26px] text-black/70 lg:text-[18px] lg:leading-[29px]">
            You want to grow but you do not know what to build first. We find out together and you get a plan made only for your
            business.
          </p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-3 sm:gap-8 lg:mt-10">
            {PLAN_STEPS.map((s) => (
              <li key={s.title}>
                <p className="text-[17px] font-semibold leading-[24px] lg:text-[18px] lg:leading-[25px]">{s.title}</p>
                <p className="mt-2 text-[16px] leading-[25px] text-black/70 lg:text-[17px] lg:leading-[27px]">{s.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-6 lg:mt-auto lg:flex-row lg:items-end lg:justify-between lg:gap-10 lg:pt-12">
            <p className="max-w-[460px] text-[16px] leading-[25px] text-black/80 lg:text-[17px] lg:leading-[27px]">
              You pay only after the walkthrough and only if the plan is worth it to you. Build it with us and the full $500 goes
              toward your project.
            </p>
            <PathButton href="/contact" label="Book Your Free Call" tone="dark" />
          </div>
        </article>
      </div>
    </section>
  );
}
