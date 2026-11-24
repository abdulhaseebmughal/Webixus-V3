import Image from "next/image";
import { ScrollText } from "@/components/ScrollWords";
import Link from "next/link";

const PILL =
  "flex h-16 w-[217px] items-center justify-center rounded-[40px] border border-[#161a18] bg-white text-[20px] leading-5 text-[#0a0a0a] shadow-[inset_0px_0px_2px_1px_rgba(255,255,255,0.68)]";

const ROWS = [
  {
    title: "How to Build a Website That Converts",
    date: "February 21, 2018",
    img: "t1.png",
    text: "Discover how strategic layouts, compelling content, and intuitive navigation can transform your website into a powerful business tool. Learn how clear messaging, engaging visuals, and well-placed calls to action help capture attention, build trust, and turn visitors into valuable customers.",
  },
  {
    title: "Building a Brand That Stands Out",
    date: "February 21, 2018",
    img: "t2.png",
    text: "Learn how a consistent visual identity, clear messaging, and thoughtful design help your business stand out in a competitive market. Discover how strong branding builds recognition, creates meaningful connections with your audience, and establishes lasting trust that supports long-term business growth.",
  },
  {
    title: "How AI Automation Transforms Business",
    date: "February 21, 2018",
    img: "t3.png",
    text: "Discover how AI-powered tools and intelligent automation can simplify everyday tasks, improve operational efficiency, and reduce repetitive work. Explore how businesses can streamline workflows, make smarter decisions, and free up valuable time to focus on innovation, customer relationships, and sustainable growth.",
  },
];

const CARDS = [
  {
    title: "Building a Digital Presence That Stands Out",
    date: "October 16, 2026",
    img: "c1.png",
    left: 198.22,
    text: "Explore expert insights, practical strategies, and fresh perspectives on branding, web design, AI, and digital marketing to help your business grow.",
  },
  {
    title: "Discover New Opportunities Through Innovation",
    date: "October 16, 2026",
    img: "c2.png",
    left: 717.55,
    text: "Explore how embracing new technologies, creative thinking, and smarter digital strategies can help your business reach new audiences, adapt to changing markets",
  },
  {
    title: "How Fresh Perspectives Inspire Better Ideas",
    date: "October 16, 2026",
    img: "c3.png",
    left: 1236.88,
    text: "Great ideas begin with curiosity and a willingness to explore new perspectives. Learn how creative collaboration, audience insights, and innovative approaches can help",
  },
];

export default function BlogList() {
  return (
    <section className="relative z-10 -mt-[66px] w-full rounded-t-[50px] bg-[#fefefe] px-6 pb-16 pt-[60px] lg:h-[2144px] lg:p-0">
      <Link href="/resources" data-reveal className={`${PILL} lg:absolute lg:left-[197px] lg:top-[151px] btn-hover`}>Our Latest Blogs</Link>
      <ScrollText data-reveal data-reveal-delay="100" className="mt-10 text-[clamp(24px,2.3vw,44px)] lg:text-[44px] leading-[1.364] tracking-[-0.045em] text-black lg:absolute lg:left-[698px] lg:top-[151px] lg:mt-0 lg:w-[1019px]" text="Discover our latest insights, expert strategies, and practical ideas to help your business grow through better design, technology, and digital marketing." />

      {/* Featured post */}
      <article data-reveal className="mt-12 lg:mt-0">
        <div className="relative h-[360px] w-full overflow-hidden rounded-[20px] lg:absolute lg:left-[197px] lg:top-[411px] lg:h-[604px] lg:w-[740px]">
          <Image src="/assets/blog/featured.png" alt="" fill sizes="740px" className="object-cover" />
        </div>
        <h2 className="mt-6 font-display text-[clamp(28px,2.1vw,40px)] lg:text-[40px] capitalize leading-[1.1] text-black lg:absolute lg:left-[217px] lg:top-[1045px] lg:mt-0 lg:w-[652px]">
          Ideas That Move Your Business Forward.
        </h2>
        <ScrollText className="mt-4 text-[20px] leading-8 text-black lg:absolute lg:left-[217px] lg:top-[1149px] lg:mt-0 lg:w-[720px] lg:text-[24px]" text="Explore expert insights, practical strategies, and fresh perspectives on branding, web design, AI, and digital marketing to help your business grow." />
      </article>

      {/* Latest posts list */}
      <div className="mt-12 flex flex-col gap-10 lg:mt-0 lg:block">
        {ROWS.map((r, i) => (
          <article
            key={r.title}
            data-reveal
            data-reveal-delay={i * 120}
            className="group relative border-b border-black/20 pb-8 lg:absolute lg:left-[976px] lg:top-[var(--t)] lg:h-[270px] lg:w-[739px] lg:pb-0"
            style={{ ["--t" as string]: `${411 + i * 282.15}px` }}
          >
            <time className="block text-[16px] text-black lg:absolute lg:left-0 lg:top-[21px]">
              {r.date}
            </time>
            <h3 className="mt-2 font-display text-[24px] capitalize leading-[28px] text-black lg:absolute lg:left-0 lg:top-[56px] lg:mt-0 lg:w-[410px]">
              {r.title}
            </h3>
            <p className="mt-3 text-[16px] leading-6 text-black lg:absolute lg:left-0 lg:top-[105px] lg:mt-0 lg:w-[430px]">
              {r.text}
            </p>
            <div className="relative mt-4 h-[228px] w-full overflow-hidden rounded-[10px] lg:absolute lg:left-[479px] lg:top-[21px] lg:mt-0 lg:w-[257px]">
              <Image src={`/assets/blog/${r.img}`} alt="" fill sizes="257px" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
            </div>
          </article>
        ))}
      </div>

      {/* Cards */}
      <div className="mt-12 grid gap-10 md:grid-cols-3 lg:mt-0 lg:block">
        {CARDS.map((c, i) => (
          <article
            key={c.title}
            data-reveal
            data-reveal-delay={i * 120}
            className="group lg:absolute lg:left-[var(--l)] lg:top-[1316px] lg:w-[481px]"
            style={{ ["--l" as string]: `${c.left}px` }}
          >
            <div className="relative h-[360px] w-full overflow-hidden rounded-[13px] lg:h-[493px]">
              <Image src={`/assets/blog/${c.img}`} alt="" fill sizes="481px" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
            </div>
            <time className="mt-4 block text-[16px] text-black lg:mt-[25px]">{c.date}</time>
            <h3 className="mt-3 font-display text-[24px] capitalize leading-[36px] text-black">
              {c.title}
            </h3>
            <p className="mt-3 text-[16px] leading-6 text-black">{c.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
