import Image from "next/image";
import Link from "next/link";
import ReviewMarquee from "@/components/ReviewMarquee";
import StoryVideo from "@/components/StoryVideo";
import { VOICES } from "@/data/client-voices";

/** The client's own video from Client Voices, found by its entry id */
const videoOf = (id: string) => VOICES.find((v) => v.id === id && v.mediaType === "video")?.mediaUrl;

/** One review card, shared with the About results (AboutResults.tsx) */
export type Review = {
  quote: string;
  name: string;
  role: string;
  avatar: string;
  rating?: string;
  /** The client's video, played from the button at the bottom of the card */
  video?: string;
  theme: {
    card: string;
    text: string;
    name: string;
    role: string;
    icon: string;
    bg?: string;
  };
};

const IMG = "/Offers%20images/web%20solution";

// Real client reviews (taken word for word from their LinkedIn reviews and messages).
const REVIEWS: Review[] = [
  {
    quote:
      "Abdul is a very kind helpful and humble person who has helped me a lot. He is good at explaining things and making them simple for me since I do not know much about the web. Together with his team he is now helping me build a new website for Stallyckan so we can be free of all the trouble with texts and pictures that are not where they should be. I warmly recommend Abdul Haseeb and Webixus.",
    name: "Jeanette Kobilsek",
    role: "Founder · Stallyckan i Mark",
    avatar: `${IMG}/jenne.jpg`,
    video: videoOf("stallyckan-video-review"),
    theme: {
      card: "bg-black",
      text: "text-white",
      name: "text-white font-semibold",
      role: "text-white/60",
      icon: "quote-light.svg",
      bg: "card1-bg.jpg",
    },
  },
  {
    quote:
      "When Abdul offered to build my portfolio my first instinct was caution. I think before I click. But he answered every question directly and delivered with integrity from start to finish. Full project documentation before a single line of code. Communication was clear at every stage. On time. No shortcuts. The final site captures exactly who I am and what I do. If you need someone who builds with intention Abdul is your person.",
    name: "Tabiri Augustus",
    role: "AI Learning Strategist · UENR Ghana",
    avatar: `${IMG}/tabiri.jpg`,
    video: videoOf("tabiri-video"),
    rating: "5.0",
    theme: {
      card: "bg-white shadow-[0px_28px_32px_rgba(0,0,0,0.04)]",
      text: "text-[#080d0d]",
      name: "text-[#080d0d] font-semibold",
      role: "text-[#6f7781]",
      icon: "quote-dark-a.svg",
    },
  },
  {
    quote:
      "I had the pleasure of working with Abdul Haseeb who designed my business website and I can confidently say the experience exceeded my expectations. If you are looking for someone reliable skilled and easy to work with for your website I highly recommend Abdul Haseeb.",
    name: "Rachel Edionwele",
    role: "Skills & Entrepreneurship Advocate · Bakery Founder",
    avatar: `${IMG}/rach.jpg`,
    video: videoOf("rachel-video-testimonial"),
    rating: "5.0",
    theme: {
      card: "bg-[#f0f1fe]",
      text: "text-[#111616]",
      name: "text-[#111616] font-semibold",
      role: "text-[#576739]",
      icon: "quote-dark-b.svg",
    },
  },
];

export function ReviewCard({ r, copy }: { r: Review; copy: number }) {
  return (
    <figure
      className={`review-card relative flex w-[82vw] max-w-[440px] shrink-0 flex-col overflow-hidden rounded-[20px] p-7 sm:w-[440px] sm:p-10 lg:w-[864px] lg:max-w-none lg:rounded-[25.78px] lg:p-[54px] ${r.theme.card}`}
    >
      {r.theme.bg && <Image src={`/assets/stories/${r.theme.bg}`} alt="" fill sizes="(min-width: 1280px) 864px, 440px" className="object-cover" />}
      <Image
        src={`/assets/stories/${r.theme.icon}`}
        alt=""
        width={58}
        height={50}
        unoptimized
        className="relative h-[38px] w-[44px] object-contain lg:h-[50px] lg:w-[58px]"
      />
      <blockquote className={`relative mt-6 flex-1 text-[16px] leading-[26px] sm:text-[18px] sm:leading-[29px] lg:mt-8 lg:text-[25px] lg:leading-[38px] ${r.theme.text}`}>
        <p>{r.quote}</p>
      </blockquote>
      <figcaption className="relative mt-7 flex flex-wrap items-center gap-x-4 gap-y-4 lg:mt-9">
        <Image src={r.avatar} alt={r.name} width={64} height={64} className="size-[52px] shrink-0 rounded-full object-cover object-[50%_20%] lg:size-[64px]" />
        <span className="flex flex-col">
          <span className={`text-[18px] leading-[24px] lg:text-[24px] lg:leading-[30px] ${r.theme.name}`}>{r.name}</span>
          <span className={`text-[14px] leading-[20px] lg:text-[17px] lg:leading-[24px] ${r.theme.role}`}>
            {r.role}
            {r.rating && <span aria-label={`Rated ${r.rating} out of 5`}> · ★ {r.rating}</span>}
          </span>
        </span>
        {r.video && <StoryVideo src={r.video} name={r.name} tone={r.theme.card.includes("bg-black") ? "light" : "dark"} hidden={copy === 1} />}
      </figcaption>
    </figure>
  );
}

export default function ClientStories() {
  return (
    <section data-tour="stories" className="relative w-full overflow-hidden pt-20 md:pt-24 lg:pb-[118px] lg:pt-[150px]">
      {/* Header: the pill and the heading on the left, the line under the heading on the right, bottoms aligned. No empty column */}
      <div className="px-6 md:px-10 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,760px)] lg:items-end lg:gap-[100px] lg:px-[200px]">
        <div>
          <Link href="/client-voices" data-reveal className="flex h-16 w-[200px] items-center justify-center rounded-[40px] bg-lime text-[20px] leading-5 text-[#0a0a0a] btn-hover">
            Client Stories
          </Link>
          <h2 data-reveal data-reveal-delay="100" className="mt-8 font-display text-[clamp(34px,2.9vw,56px)] capitalize leading-[1.107] tracking-[-0.036em] lg:mt-10 lg:text-[55.68px]">
            What Our Clients Say
          </h2>
        </div>
        <p data-reveal data-reveal-delay="200" className="mt-4 text-[18px] leading-[28px] text-[#2b2b2b] md:text-[20px] md:leading-[30px] lg:mt-0 lg:text-[24px] lg:leading-[36px]">
          Real feedback from founders and experts we have worked with. How the project went and what
          changed for them.
        </p>
      </div>

      {/* One review after another in a steady, endless row (the second copy makes the loop seamless) */}
      <div className="mt-6 lg:mt-[60px]">
      <ReviewMarquee>
        {[0, 1].map((copy) => (
          <div key={copy} aria-hidden={copy === 1 ? true : undefined} className="review-copy flex shrink-0 gap-12 pr-12 lg:gap-[72px] lg:pr-[72px]">
            {REVIEWS.map((r) => (
              <ReviewCard key={r.name} r={r} copy={copy} />
            ))}
          </div>
        ))}
      </ReviewMarquee>
      </div>
    </section>
  );
}
