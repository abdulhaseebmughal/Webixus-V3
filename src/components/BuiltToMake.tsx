import Image from "next/image";

const TILES = [
  {
    title: "Digital Experience",
    titleSize: "lg:text-[36px]",
    text: "From branding and UI/UX to high-performing websites and e-commerce experiences, we create digital touchpoints that build trust, communicate clearly, and convert.",
    textClass: "text-[16px] leading-6 lg:top-[574px] lg:w-[539px]",
    cta: "Shop MagWearapy",
    base: "db46f",
    overlay: "9d714",
    left: "lg:left-[200px]",
  },
  {
    title: "Growth & Technology",
    titleSize: "lg:text-[32px]",
    text: "We combine software development, AI, automation, marketing, and client acquisition systems to help businesses operate smarter and create new opportunities for growth.",
    textClass: "text-[16px] leading-6 lg:top-[580px] lg:w-[620px] lg:text-[17px] lg:leading-[28px]",
    cta: "Explore Solutions",
    base: "a4599",
    overlay: "5205a",
    left: "lg:left-[990px]",
  },
] as const;

export default function BuiltToMake() {
  return (
    <section className="relative w-full px-6 py-16 lg:h-[1182px] lg:p-0">
      <h2 data-reveal className="font-display text-[clamp(34px,2.9vw,56px)] lg:text-[55.68px] leading-[1.07] lg:absolute lg:left-[200px] lg:top-[150px] lg:w-[616px]">
        Built to Make
        <br />
        Your Business Better.
      </h2>
      <p data-reveal data-reveal-delay="100" className="mt-6 max-w-[467px] text-[16px] leading-[25px] text-[#191a16] lg:absolute lg:left-[1232px] lg:top-[160px] lg:mt-0">
        From building a strong digital presence to creating smarter systems, Webixus helps
        businesses turn ideas into meaningful digital experiences and sustainable growth.
      </p>

      <div className="mt-12 flex flex-col gap-8 lg:mt-0 lg:block">
        {TILES.map((t, i) => (
          <article
            key={t.title}
            data-reveal
            data-reveal-delay={i * 150}
            className={`group relative mx-auto h-[520px] w-full max-w-[729px] overflow-hidden sm:h-[640px] lg:mx-0 lg:h-[700px] rounded-[12.9px] lg:absolute lg:top-[331px] lg:w-[729px] ${t.left}`}
          >
            <Image
              src={`/assets/work/${t.base}.png`}
              alt=""
              fill
              sizes="729px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <Image
              src={`/assets/work/${t.overlay}.png`}
              alt=""
              fill
              sizes="729px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent from-[25%] to-black/90 lg:from-[42.4%] lg:to-black/80" />
            <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-3 p-6 sm:p-[30px] lg:contents">
            <h3 className={`font-serif text-[28px] font-normal leading-[32px] text-white lg:absolute lg:left-[30px] lg:top-[490px] ${t.titleSize}`}>
              {t.title}
            </h3>
            <p className={`text-white lg:absolute lg:left-[30px] lg:-translate-y-1/2 ${t.textClass}`}>{t.text}</p>
            <a
              href="/contact"
              className="btn-hover mt-2 flex h-[44px] lg:absolute lg:left-[30px] lg:top-[626px] lg:mt-0 w-[173px] items-center justify-center rounded-[40px] bg-lime text-[16px] leading-4 tracking-[-0.05em] text-black"
            >
              {t.cta}
            </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
