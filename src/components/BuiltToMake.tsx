import Image from "next/image";

const TILES = [
  {
    title: "Digital Experience",
    titleSize: "text-[36px]",
    text: "From branding and UI/UX to high-performing websites and e-commerce experiences, we create digital touchpoints that build trust, communicate clearly, and convert.",
    textClass: "top-[574px] w-[539px] text-[16px] leading-6",
    cta: "Shop MagWearapy",
    base: "db46f",
    overlay: "9d714",
    left: "lg:left-[200px]",
  },
  {
    title: "Growth & Technology",
    titleSize: "text-[32px]",
    text: "We combine software development, AI, automation, marketing, and client acquisition systems to help businesses operate smarter and create new opportunities for growth.",
    textClass: "top-[580px] w-[620px] text-[17px] leading-[28px]",
    cta: "Explore Solutions",
    base: "a4599",
    overlay: "5205a",
    left: "lg:left-[990px]",
  },
] as const;

export default function BuiltToMake() {
  return (
    <section className="relative w-full px-6 py-16 lg:h-[1182px] lg:p-0">
      <h2 className="font-display text-[clamp(34px,2.9vw,56px)] leading-[1.07] lg:absolute lg:left-[200px] lg:top-[150px] lg:w-[616px]">
        Built to Make
        <br />
        Your Business Better.
      </h2>
      <p className="mt-6 max-w-[467px] text-[16px] leading-[25px] text-[#191a16] lg:absolute lg:left-[1232px] lg:top-[160px] lg:mt-0">
        From building a strong digital presence to creating smarter systems, Webixus helps
        businesses turn ideas into meaningful digital experiences and sustainable growth.
      </p>

      <div className="mt-12 flex flex-col gap-8 lg:mt-0 lg:block">
        {TILES.map((t) => (
          <article
            key={t.title}
            className={`relative h-[700px] w-full max-w-[729px] overflow-hidden rounded-[12.9px] lg:absolute lg:top-[331px] lg:w-[729px] ${t.left}`}
          >
            <Image
              src={`/assets/work/${t.base}.png`}
              alt=""
              fill
              sizes="729px"
              className="object-cover"
            />
            <Image
              src={`/assets/work/${t.overlay}.png`}
              alt=""
              fill
              sizes="729px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent from-[42.4%] to-black/80" />
            <h3 className={`absolute left-[30px] top-[490px] font-serif ${t.titleSize} font-normal leading-[32px] text-white`}>
              {t.title}
            </h3>
            <p className={`absolute left-[30px] -translate-y-1/2 text-white ${t.textClass}`}>{t.text}</p>
            <a
              href="/contact"
              className="absolute left-[30px] top-[626px] flex h-[44px] w-[173px] items-center justify-center rounded-[40px] bg-lime text-[16px] leading-4 tracking-[-0.05em] text-black"
            >
              {t.cta}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
