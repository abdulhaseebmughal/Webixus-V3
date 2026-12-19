"use client";

import * as React from "react";
import { motion, useMotionValue, useTransform, animate, type PanInfo, type MotionValue } from "motion/react";
import { ArrowLeft, ArrowRight, Play } from "@/components/icons";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

// Stacked carousel (carousel-07). Webixus changes: slides come in as props,
// Tailwind 3 class names, site colours, vertical (short-form) cards, and a tap on
// the front card calls onOpen so a video can play. The drag physics are unchanged.

export interface StackedSlide {
  image: string;
  title: string;
  description: string;
  badge: string;
}

interface CarouselConfig {
  distanceDivisor: number;
  velocityDivisor: number;
  sensitivity: number;
  xMultiplier: number;
  yMultiplier: number;
  rotationMultiplier: number;
  scaleReduction: number;
}

const getCarouselConfig = (width: number): CarouselConfig => {
  if (width < 640) {
    return {
      distanceDivisor: 120,
      velocityDivisor: 500,
      sensitivity: 180,
      xMultiplier: 90,
      yMultiplier: 20,
      rotationMultiplier: 8,
      scaleReduction: 0.06,
    };
  }
  if (width < 1024) {
    return {
      distanceDivisor: 160,
      velocityDivisor: 650,
      sensitivity: 220,
      xMultiplier: 130,
      yMultiplier: 30,
      rotationMultiplier: 10,
      scaleReduction: 0.09,
    };
  }
  return {
    distanceDivisor: 200,
    velocityDivisor: 800,
    sensitivity: 250,
    xMultiplier: 170,
    yMultiplier: 40,
    rotationMultiplier: 12,
    scaleReduction: 0.12,
  };
};

const mod = (n: number, m: number) => ((n % m) + m) % m;

const CarouselStacked = ({
  slides,
  onOpen,
  className,
}: {
  slides: StackedSlide[];
  /** Called with the front slide's index when it is tapped (not dragged). */
  onOpen?: (index: number) => void;
  className?: string;
}) => {
  const scrollProgress = useMotionValue(0);
  const startProgress = React.useRef(0);
  // Where the stack is heading; buttons and keys step from here so quick repeated clicks all count.
  const target = React.useRef(0);
  const tapStart = React.useRef<{ x: number; y: number } | null>(null);
  const [windowWidth, setWindowWidth] = React.useState(0);

  const total = slides.length;

  React.useEffect(() => {
    setWindowWidth(window.innerWidth);
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const config = React.useMemo(() => getCarouselConfig(windowWidth), [windowWidth]);

  const goTo = (to: number) => {
    target.current = to;
    animate(scrollProgress, to, { type: "spring", stiffness: 200, damping: 30, mass: 1 });
  };

  const handleDragStart = () => {
    startProgress.current = scrollProgress.get();
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const dragDistance = info.offset.x;
    const velocity = info.velocity.x;

    const distanceShift = -dragDistance / config.distanceDivisor;
    const velocityShift = -velocity / config.velocityDivisor;

    let totalShift = Math.round(distanceShift + velocityShift);
    totalShift = Math.max(-3, Math.min(3, totalShift));

    goTo(Math.round(startProgress.current) + totalShift);
  };

  const front = () => mod(Math.round(scrollProgress.get()), total);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") goTo(target.current + 1);
    else if (e.key === "ArrowLeft") goTo(target.current - 1);
    else if (e.key === "Enter" || e.key === " ") onOpen?.(front());
    else return;
    e.preventDefault();
  };

  return (
    <div className={cn("flex w-full select-none flex-col items-center justify-center overflow-hidden py-6", className)}>
      {/* Controls above the videos: previous, play the front video, next */}
      <div className="relative z-[60] flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => goTo(target.current - 1)}
          aria-label="Previous video"
          className="btn-hover flex size-11 items-center justify-center rounded-full border border-black/80 bg-white/60 text-black lg:size-12"
        >
          <ArrowLeft className="size-5" />
        </button>
        <button
          type="button"
          onClick={() => onOpen?.(front())}
          className="btn-hover flex h-11 items-center gap-2 rounded-full bg-lime px-6 text-[15px] font-semibold text-black lg:h-12 lg:px-7 lg:text-[16px]"
        >
          <Play className="size-4 fill-black" />
          Play video
        </button>
        <button
          type="button"
          onClick={() => goTo(target.current + 1)}
          aria-label="Next video"
          className="btn-hover flex size-11 items-center justify-center rounded-full border border-black/80 bg-white/60 text-black lg:size-12"
        >
          <ArrowRight className="size-5" />
        </button>
      </div>

      <div className="relative flex h-[25rem] w-full max-w-7xl items-center justify-center sm:h-[32rem] lg:h-[42rem]">
        {/* Transparent drag surface: drag to move through the stack, tap to play the front video */}
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          onDragStart={handleDragStart}
          onDrag={(_, info) => {
            const delta = -info.delta.x / config.sensitivity;
            scrollProgress.set(scrollProgress.get() + delta);
          }}
          onDragEnd={handleDragEnd}
          onPointerDown={(e) => {
            tapStart.current = { x: e.clientX, y: e.clientY };
          }}
          onPointerUp={(e) => {
            const s = tapStart.current;
            tapStart.current = null;
            if (s && Math.hypot(e.clientX - s.x, e.clientY - s.y) < 6) onOpen?.(front());
          }}
          role="button"
          tabIndex={0}
          aria-label="Short form videos. Drag or use the arrow keys to browse press Enter to play the front video."
          onKeyDown={onKey}
          className="absolute inset-0 z-50 cursor-grab touch-pan-y outline-none active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
        />

        {slides.map((slide, i) => (
          <Card key={i} slide={slide} index={i} total={total} progress={scrollProgress} config={config} />
        ))}
      </div>
    </div>
  );
};

interface CardProps {
  slide: StackedSlide;
  index: number;
  total: number;
  progress: MotionValue<number>;
  config: CarouselConfig;
}

const Card = ({ slide, index, total, progress, config }: CardProps) => {
  const offset = useTransform(progress, (p) => {
    let diff = (index - p) % total;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  });

  const x = useTransform(offset, (o) => o * config.xMultiplier);
  const rotate = useTransform(offset, (o) => {
    const absO = Math.abs(o);
    if (absO < 0.05) return 0;
    return o * config.rotationMultiplier;
  });
  const y = useTransform(offset, (o) => {
    const absO = Math.abs(o);
    if (absO < 0.05) return 0;
    return absO * config.yMultiplier;
  });
  const scale = useTransform(offset, (o) => 1 - Math.abs(o) * config.scaleReduction);
  const opacity = useTransform(offset, [-total / 2, -total / 2 + 0.5, 0, total / 2 - 0.5, total / 2], [0, 1, 1, 1, 0]);
  const zIndex = useTransform(offset, (o) => Math.round(100 - Math.abs(o) * 10));
  const shade = useTransform(offset, [-2, -0.5, 0, 0.5, 2], [0.5, 0.2, 0, 0.2, 0.5]);
  const frontOnly = useTransform(offset, [-0.5, 0, 0.5], [0, 1, 0]);

  return (
    <motion.div
      style={{ x, rotate, y, scale, opacity, zIndex }}
      className={cn(
        "group pointer-events-none absolute overflow-hidden rounded-2xl bg-muted shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)]",
        "h-[19rem] w-[10.7rem] sm:h-[26rem] sm:w-[14.6rem] lg:h-[36rem] lg:w-[20.25rem]",
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={slide.image}
        alt={slide.title}
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />

      <motion.div style={{ opacity: shade }} className="pointer-events-none absolute inset-0 bg-black" />

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      <Badge className="absolute right-3 top-3 rounded-full bg-white/95 px-2 py-0.5 text-xs font-bold uppercase tracking-widest text-black hover:bg-white/95 sm:right-5 sm:top-5 sm:px-3 sm:py-1 lg:right-6 lg:top-6">
        {slide.badge}
      </Badge>

      {/* Play hint on the front card */}
      <motion.span
        style={{ opacity: frontOnly }}
        className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-black lg:size-[72px]"
      >
        <Play className="ml-1 size-6 fill-black lg:size-7" />
      </motion.span>

      <div className="absolute bottom-5 left-3 right-3 text-center text-white sm:bottom-8 sm:left-5 sm:right-5 sm:text-left lg:bottom-10 lg:left-6 lg:right-6">
        <motion.p style={{ opacity: frontOnly }} className="mb-0.5 text-sm font-bold leading-tight drop-shadow-md sm:mb-1 sm:text-lg lg:text-xl">
          {slide.title}
        </motion.p>
        <motion.p style={{ opacity: frontOnly }} className="line-clamp-2 hidden text-xs font-medium italic text-white/70 sm:block">
          {slide.description}
        </motion.p>
      </div>
    </motion.div>
  );
};

export default CarouselStacked;
