/**
 * The About page uses one eyebrow and one H2 for every section, so only the layout tells sections apart.
 * tone: "light" on white or cream, "dark" on black, "lime" on the lime band.
 */
export const H2 = "font-display text-[clamp(34px,2.9vw,56px)] leading-[1.1] tracking-[-0.03em] lg:text-[56px]";

const TONE = {
  light: "text-[#5d7f45]",
  dark: "text-lime",
  lime: "text-black/60",
} as const;

export default function Eyebrow({ children, tone = "light", className = "" }: { children: string; tone?: keyof typeof TONE; className?: string }) {
  return (
    <p data-reveal className={`text-[13px] font-semibold uppercase tracking-[0.18em] ${TONE[tone]} ${className}`}>
      {children}
    </p>
  );
}
