/**
 * The label over an About section: the same lime pill the site uses for section labels (like "Our Faqs"), with plain
 * words and no number.
 */
export default function SectionPill({ children, className = "" }: { children: string; className?: string }) {
  return (
    <p data-reveal className={`inline-flex h-14 items-center rounded-[40px] bg-lime px-7 text-[18px] leading-5 text-[#0a0a0a] lg:h-16 lg:px-8 lg:text-[20px] ${className}`}>
      {children}
    </p>
  );
}
