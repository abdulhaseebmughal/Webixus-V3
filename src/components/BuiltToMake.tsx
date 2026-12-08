import { ArrowRight } from "lucide-react";

/**
 * The last section of the home page: three clear ways to start. AI comes first because it is the main offer. The
 * website path is second. The Growth Plan is for people who want to grow but do not know where to start: a free call
 * with the founder, then a growth plan built for them and walked through in person. It costs $500, paid only after
 * the walkthrough and only if it is worth it to them, and the $500 counts toward the project if they build with us.
 * Calm layout: no numbers and no divider lines. Spacing and two card colors carry the structure. The list bullets are
 * the Webixus mark itself (a transparent copy of public/assets/bullets logos/logo.png), with nothing behind it.
 */
const PATHS = [
  {
    title: "AI Growth System",
    text: "An AI trained on your knowledge and tone. It gets you found on Google and ChatGPT and answers visitors and books calls for you.",
    items: ["An AI assistant trained on your voice", "Follow up that runs by itself", "Video and content every week"],
    cta: "Get Your AI Plan",
    href: "/contact",
    growth: true,
    dark: true,
  },
  {
    title: "Websites and Brands",
    text: "A clear brand and a fast website that earns trust in seconds and gives every visitor one obvious next step.",
    items: ["Business websites", "Personal brand sites", "Logo and brand identity"],
    cta: "Start Your Website",
    href: "/services/web-solutions",
    growth: false,
    dark: false,
  },
] as const;

const PLAN_STEPS = [
  { title: "A free call with our founder", text: "You talk with Abdul Haseeb himself. No sales team and no pitch. Just your business and your goals." },
  { title: "Your growth plan", text: "We study your business and your market and build a clear plan for what to do first and why." },
  { title: "A walkthrough in person", text: "Haseeb walks you through the whole plan and answers every question." },
];

export default function BuiltToMake() {
  return (
    <section data-tour="cta" className="relative w-full px-6 py-16 sm:py-20 lg:px-[200px] lg:pb-[150px] lg:pt-[50px]">
      <div className="flex flex-col gap-5 lg:gap-6">
        <h2 data-reveal className="font-display text-[clamp(34px,2.9vw,56px)] leading-[1.07] lg:w-[616px] lg:text-[55.68px]">
          Ready to Grow
          <br />
          With AI on Your Side?
        </h2>
        <p data-reveal data-reveal-delay="100" className="max-w-[520px] text-[17px] leading-[27px] text-black/70 lg:text-[19px] lg:leading-[30px]">
          Pick the way that fits you. Every path starts with a real conversation and never with a sales pitch.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-[64px] lg:gap-6">
        {PATHS.map((p, i) => (
          <article
            key={p.title}
            data-reveal
            data-reveal-delay={i * 150}
            className={`flex flex-col rounded-[12px] p-7 sm:p-10 lg:min-h-[500px] lg:p-[50px] ${p.dark ? "bg-[#0a0a0a] text-white" : "bg-white text-[#0a0a0a]"}`}
          >
            <h3 className="font-display text-[32px] leading-[1.1] lg:text-[44px]">{p.title}</h3>
            <p className={`mt-4 max-w-[560px] text-[16px] leading-[26px] lg:text-[18px] lg:leading-[29px] ${p.dark ? "text-white/75" : "text-black/70"}`}>{p.text}</p>
            <ul className="mb-10 mt-8 space-y-3">
              {p.items.map((it) => (
                <li key={it} className="flex items-center gap-3 text-[16px] lg:gap-3.5 lg:text-[17px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/bullets%20logos/logo-mark.png"
                    alt=""
                    aria-hidden
                    width={74}
                    height={130}
                    className="h-[18px] w-auto shrink-0 lg:h-[21px]"
                  />
                  {it}
                </li>
              ))}
            </ul>
            <a
              href={p.href}
              data-growth-check={p.growth ? true : undefined}
              className={`btn-hover inline-flex h-[48px] w-fit items-center gap-2 rounded-[40px] px-7 text-[16px] lg:mt-auto ${
                p.dark ? "bg-lime text-black" : "border border-black text-black"
              }`}
            >
              {p.cta}
              <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden />
            </a>
          </article>
        ))}
      </div>

      {/* For people who want to grow but do not know where to start. Its text carries the slow green wave (globals.css .ink-flow) */}
      <article data-reveal className="mt-5 rounded-[12px] bg-[#e3e8d7] p-7 sm:p-10 lg:mt-6 lg:p-[50px]">
        <div className="lg:flex lg:items-start lg:justify-between lg:gap-16">
          <div className="lg:w-[520px] lg:shrink-0">
            <h3 className="ink-flow font-display text-[32px] leading-[1.1] lg:text-[44px]">The Growth Plan</h3>
            <p className="ink-flow mt-4 text-[16px] leading-[26px] text-black/70 lg:text-[18px] lg:leading-[29px]" style={{ animationDelay: "0.35s" }}>
              You want to grow but you do not know what to build first. We find out together and you get a plan made only for
              your business.
            </p>
          </div>
          <ul className="mt-10 grid gap-8 sm:grid-cols-3 lg:mt-2 lg:flex-1">
            {PLAN_STEPS.map((s, i) => (
              <li key={s.title}>
                {/* The wave moves on from column to column */}
                <p className="ink-flow text-[18px] font-semibold leading-[25px]" style={{ animationDelay: `${0.9 + i * 0.5}s` }}>
                  {s.title}
                </p>
                <p className="ink-flow mt-2 text-[16px] leading-[25px] text-black/70" style={{ animationDelay: `${1.05 + i * 0.5}s` }}>
                  {s.text}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col gap-6 rounded-[10px] bg-[#fbfaf6] p-6 text-[#0a0a0a] sm:p-8 lg:mt-14 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
            <p className="text-[44px] font-semibold leading-none tracking-[-0.03em] text-[#8bc43d] lg:text-[52px]">$500</p>
            <p className="ink-flow max-w-[640px] text-[16px] leading-[25px] text-[#0a0a0a] lg:text-[17px] lg:leading-[27px]" style={{ animationDelay: "2.6s" }}>
              You pay only after the walkthrough and only if the plan is worth it to you. Build it with us and the full $500
              goes toward your project.
            </p>
          </div>
          <a
            href="/contact"
            className="btn-hover inline-flex h-[48px] w-fit shrink-0 items-center gap-2 rounded-[40px] bg-black px-7 text-[16px] text-white"
          >
            Book Your Free Call
            <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden />
          </a>
        </div>
      </article>
    </section>
  );
}
