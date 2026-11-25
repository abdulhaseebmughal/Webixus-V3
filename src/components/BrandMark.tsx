/** The Webixus brand mark: faint at first, it fills with the brand green as it scrolls into view. */
export default function BrandMark({ className = "" }: { className?: string }) {
  return (
    <div className={`float-slow pointer-events-none ${className}`}>
      <svg data-scroll-progress width="217.28" height="377.904" viewBox="0 0 217.28 377.904" fill="#8BC43D" aria-hidden className="scroll-brand block">
        <path d="M83.0434 302.626L65.459 377.904H130.12L217.28 0.117188H169.559L99.9748 302.626H83.0434Z" />
        <path d="M45.5521 0H107.282L61.7298 194.832H0L45.5521 0Z" />
        <path d="M48.0839 210.911L30.5078 286.189H95.1684L162.274 0.126221H114.553L65.0236 210.911H48.0839Z" />
      </svg>
    </div>
  );
}
