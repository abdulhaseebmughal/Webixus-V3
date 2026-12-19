"use client"

import * as React from "react"
import Image from "next/image"
import { motion, AnimatePresence, MotionConfig, useMotionValue, useTransform, animate, type PanInfo } from "motion/react"
import { ArrowLeft, ArrowRight } from "@/components/icons";
import { cn } from "@/lib/utils"

/**
 * A deck of photos with text beside it: the top card swipes away (drag, arrows or the keyboard) and the next one
 * comes forward while its title and line rise in. Adapted for Webixus from a 21st.dev component:
 * - site fonts and colours, round arrow buttons with the site hover
 * - `reverse` puts the photos on the left and the text on the right
 * - no 01 02 counter (no numbers on cards, site rule): the step names at the top show where you are, and each
 *   one can be clicked
 */

export interface DeckPhoto {
  src: string
  title: string
  /** The line under the title */
  place: string
  note?: string
}

export interface PhotoDeckProps {
  photos: DeckPhoto[]
  /** Read by screen readers as the name of the deck */
  heading?: string
  /** Photos on the left and text on the right */
  reverse?: boolean
  className?: string
}

const tilt = [-2.5, 3, -4, 2]

export function PhotoDeck({ photos, heading = "Photos", reverse = false, className }: PhotoDeckProps) {
  const [order, setOrder] = React.useState(() => photos.map((_, i) => i))
  const [leaving, setLeaving] = React.useState<{ id: number; dir: 1 | -1 } | null>(null)
  const x = useMotionValue(0)
  const rotate = useTransform(x, [-300, 0, 300], [-14, 0, 14])
  const busy = React.useRef(false)
  const entering = React.useRef(false)

  const next = React.useCallback(
    (dir: 1 | -1 = 1) => {
      if (busy.current) return
      busy.current = true
      const top = order[0]
      setLeaving({ id: top, dir })
      animate(x, dir * 520, { duration: 0.5, ease: [0.42, 0, 1, 1] }).then(() => {
        setOrder((o) => [...o.slice(1), o[0]])
        x.set(0)
        setLeaving(null)
        busy.current = false
      })
    },
    [order, x],
  )

  const prev = React.useCallback(() => {
    if (busy.current) return
    busy.current = true
    entering.current = true
    setLeaving({ id: order[order.length - 1], dir: -1 })
    setOrder((o) => [o[o.length - 1], ...o.slice(0, -1)])
  }, [order])

  // A step name was clicked: the next one swipes away as usual, any other one comes straight to the top
  const goTo = React.useCallback(
    (id: number) => {
      if (busy.current || id === order[0]) return
      if (id === order[1]) return next(1)
      const at = order.indexOf(id)
      setOrder((o) => [...o.slice(at), ...o.slice(0, at)])
    },
    [order, next],
  )

  // the previous card flies back in from the left, the reverse of next
  React.useLayoutEffect(() => {
    if (!entering.current) return
    entering.current = false
    x.set(-520)
    animate(x, 0, { duration: 0.65, ease: [0.16, 1, 0.3, 1] }).then(() => {
      setLeaving(null)
      busy.current = false
    })
  }, [order, x])

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const { x: dx } = info.offset
    const v = info.velocity.x
    const flick = Math.abs(v) > 600 && Math.abs(dx) > 40 && Math.sign(v) === Math.sign(dx)
    if (Math.abs(dx) > 120 || flick) next(dx > 0 ? 1 : -1)
    else animate(x, 0, { type: "spring", stiffness: 420, damping: 32 })
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault()
      next(1)
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault()
      prev()
    }
  }

  const current = photos[order[0]]
  const visible = order.slice(0, 4)

  const copy = (
    <div className="flex h-full flex-col justify-between gap-7 md:gap-10 md:py-4">
      {/* Where you are: the step names, the current one in black */}
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        {photos.map((p, i) => (
          <button
            key={p.title}
            type="button"
            onClick={() => goTo(i)}
            aria-current={i === order[0] ? "step" : undefined}
            // Soft green to black ink sweep on hover; the current step is solid black (globals.css .ink-sweep)
            className="ink-sweep text-[15px] [--ink-rest:rgba(10,10,10,0.35)] lg:text-[17px]"
          >
            {p.title}
          </button>
        ))}
      </div>

      <div className="min-h-[190px] lg:min-h-[230px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={order[0]}
            initial="hidden"
            animate="show"
            exit="exit"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } }, exit: {} }}
          >
            <div className="overflow-hidden pb-2">
              <motion.h3
                className="font-display text-[44px] font-normal leading-[1.05] tracking-[-0.03em] text-black lg:text-[68px]"
                variants={{
                  hidden: { y: "100%" },
                  show: { y: "0%", transition: { duration: 0.7, ease: [0.42, 0, 0, 1] } },
                  exit: { y: "-100%", transition: { duration: 0.3, ease: [0.42, 0, 1, 1] } },
                }}
              >
                {current.title}
              </motion.h3>
            </div>
            <motion.p
              className="mt-4 max-w-[30ch] text-[18px] leading-[28px] text-black/80 lg:mt-6 lg:text-[24px] lg:leading-[36px]"
              variants={{
                hidden: { opacity: 0, y: 12 },
                show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.42, 0, 0, 1] } },
                exit: { opacity: 0, transition: { duration: 0.2 } },
              }}
            >
              {current.place}
            </motion.p>
            {current.note && (
              <motion.p
                className="mt-3 max-w-[38ch] text-[15px] leading-relaxed text-black/55"
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.42, 0, 0, 1] } },
                  exit: { opacity: 0, transition: { duration: 0.2 } },
                }}
              >
                {current.note}
              </motion.p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous step"
          className="btn-hover grid size-12 place-items-center rounded-full border border-black/15 bg-white text-black lg:size-14"
        >
          <ArrowLeft className="size-[18px]" strokeWidth={1.6} />
        </button>
        <button
          type="button"
          onClick={() => next(1)}
          aria-label="Next step"
          className="btn-hover grid size-12 place-items-center rounded-full bg-black text-white lg:size-14"
        >
          <ArrowRight className="size-[18px]" strokeWidth={1.6} />
        </button>
      </div>
    </div>
  )

  const deck = (
    <div className="relative mx-auto mt-4 aspect-[4/5] w-full max-w-[340px] select-none md:mt-6 lg:max-w-[440px]">
      {visible
        .slice()
        .reverse()
        .map((id) => {
          const depth = visible.indexOf(id)
          const isTop = depth === 0
          const p = photos[id]
          return (
            <motion.div
              key={id}
              className={cn("absolute inset-0", !isTop && "pointer-events-none")}
              style={{ zIndex: 10 - depth }}
              initial={false}
              animate={{
                scale: 1 - depth * 0.045,
                y: depth * -18,
                rotate: isTop ? 0 : tilt[depth % tilt.length],
                opacity: depth > 2 ? 0 : 1,
              }}
              transition={{ duration: 0.7, ease: [0.42, 0, 0, 1] }}
            >
              <motion.div
                className={cn(
                  "relative h-full w-full overflow-hidden rounded-[16px] border-[6px] border-white bg-white shadow-[0_18px_40px_-24px_rgba(40,35,25,0.35)]",
                  isTop && "cursor-grab touch-pan-y active:cursor-grabbing",
                )}
                style={isTop ? { x, rotate } : undefined}
                drag={isTop && !leaving ? "x" : false}
                dragMomentum={false}
                onDragEnd={isTop ? onDragEnd : undefined}
              >
                <Image
                  src={p.src}
                  alt={p.title}
                  fill
                  sizes="(min-width: 1280px) 440px, 340px"
                  draggable={false}
                  className="rounded-[10px] object-cover"
                />
              </motion.div>
            </motion.div>
          )
        })}
    </div>
  )

  return (
    <MotionConfig reducedMotion="user">
      <div
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label={heading}
        onKeyDown={onKeyDown}
        className={cn(
          "grid w-full grid-cols-1 items-center gap-10 rounded-[20px] border border-black/[0.06] bg-[#fbfaf6] p-6 outline-none focus-visible:ring-2 focus-visible:ring-black/15 md:grid-cols-[1fr_1fr] md:px-14 md:py-10 lg:gap-16 lg:px-20 lg:py-16",
          className,
        )}
      >
        {reverse ? (
          <>
            {deck}
            {copy}
          </>
        ) : (
          <>
            {copy}
            {deck}
          </>
        )}
      </div>
    </MotionConfig>
  )
}

export default PhotoDeck
