import Link from "next/link";
import ClientProjects, { projectsLgHeight } from "@/components/ClientProjects";

/** The home page shows only the first four projects. */
const HOME_COUNT = 4;

export default function Work() {
  return (
    <section
      className="relative w-full rounded-t-[100px] bg-white px-6 py-16 shadow-[0px_1px_75px_rgba(0,0,0,0.05)] lg:h-[var(--sec-h)] lg:overflow-hidden lg:p-0"
      style={{ ["--sec-h" as string]: `${projectsLgHeight(HOME_COUNT)}px` }}
    >
      <Link href="/portfolio" data-reveal className="flex h-16 w-[225px] items-center justify-center rounded-[40px] bg-lime text-[20px] leading-5 text-[#0a0a0a] shadow-[inset_0px_0px_2px_1px_rgba(255,255,255,0.68)] lg:absolute lg:left-[100px] lg:top-[180px] btn-hover">
        Proven Results
      </Link>

      <h2 data-reveal data-reveal-delay="100" className="mt-8 font-display text-[clamp(34px,2.9vw,56px)] lg:text-[55.68px] capitalize leading-[1.107] tracking-[-0.036em] lg:absolute lg:left-[100px] lg:top-[288px] lg:mt-0 lg:whitespace-nowrap">
        How We&apos;ve Helped Clients Thrive
      </h2>
      <p data-reveal data-reveal-delay="200" className="mt-4 text-[20px] leading-[30px] tracking-[-0.006em] lg:absolute lg:left-[100px] lg:top-[370px] lg:mt-0 lg:w-[819px] lg:text-[28px] lg:leading-[36px]">
        A selection of projects where strategy, design and technology came together to deliver
        real, measurable results for the businesses we work with.
      </p>

      <ClientProjects limit={HOME_COUNT} still className="mt-12 lg:mt-0" />
    </section>
  );
}
