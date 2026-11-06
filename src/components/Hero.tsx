import Image from "next/image";
import Link from "next/link";

const STATS = [
  { value: "20+", label: "Years Experience", w: 241 },
  { value: "150+", label: "Projects Delivered", w: 249 },
  { value: "98%", label: "Client Satisfaction", w: 0 },
];

export default function Hero() {
  return (
    <section className="relative h-[1000px] w-full overflow-hidden text-white">
      <Image
        src="/assets/hero/hero-bg.png"
        alt=""
        fill
        priority
        sizes="1920px"
        className="object-cover object-top"
      />

      <div className="absolute left-6 top-[120px] w-[calc(100%-48px)] max-w-[650px] lg:left-[150px]">
        <h1 className="font-display text-[clamp(48px,4.7vw,90px)] leading-[1] tracking-[0.02px]">
          Building Brands for What&rsquo;s Next.
        </h1>
        <p className="mt-[40px] max-w-[650px] text-[17px] leading-[25px]">
          We build distinctive brands, high-performing websites, intelligent digital products and
          growth systems designed to turn ideas into measurable business results.
        </p>
        <div className="mt-[20px] flex gap-5">
          <Link
            href="/contact"
            className="flex h-[46px] w-[200px] items-center justify-center rounded-[80px] bg-white text-[16px] font-semibold capitalize tracking-[0.16px] text-black"
          >
            Start a Project
          </Link>
          <Link
            href="/portfolio"
            className="flex h-[46px] w-[200px] items-center justify-center rounded-[80px] bg-lime text-[16px] font-semibold capitalize tracking-[0.16px] text-black"
          >
            View Our Works
          </Link>
        </div>
      </div>

      <dl className="absolute left-6 top-[705px] flex lg:left-[150px]">
        {STATS.map((s) => (
          <div key={s.label} style={{ width: s.w || undefined }} className="pr-8 lg:pr-0">
            <dt className="sr-only">{s.label}</dt>
            <dd className="text-[56px] font-semibold leading-[56px] tracking-[-1.5px]">{s.value}</dd>
            <p className="text-[18px] font-medium leading-[27px]">{s.label}</p>
          </div>
        ))}
      </dl>
    </section>
  );
}
