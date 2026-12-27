/**
 * How hard the moving 3D and shader pieces may work on this device. Every one of them asks here, so the whole site
 * follows one budget: desktops keep the full look, while phones, tablets and slower computers get the same pieces
 * drawn a little softer and a little less often. Nothing is ever switched off here.
 *
 * "Lite" is chosen from the device (touch screen, few processor cores, little memory, data saver). A desktop that
 * still struggles is caught by a short check after the page opens: if the browser cannot keep a smooth frame rate,
 * the site moves to lite for the rest of the visit and tells the pieces through onPerfChange.
 */

type Nav = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };

let lite: boolean | null = null;
const subs = new Set<() => void>();

function detect() {
  const nav = navigator as Nav;
  const touch = window.matchMedia("(pointer: coarse)").matches;
  const cores = nav.hardwareConcurrency || 8;
  const memory = nav.deviceMemory ?? 8;
  return touch || cores <= 4 || memory <= 4 || !!nav.connection?.saveData;
}

/** Watches the frame rate for a short while after the page opens (only while the tab is in view) */
function watch() {
  let frames = 0, from = 0, slow = 0, rounds = 0, raf = 0;
  const tick = (now: number) => {
    if (document.hidden) {
      from = 0;
      raf = requestAnimationFrame(tick);
      return;
    }
    if (!from) {
      from = now;
      frames = 0;
    }
    frames++;
    if (now - from >= 2000) {
      const fps = (frames * 1000) / (now - from);
      slow = fps < 42 ? slow + 1 : 0;
      from = 0;
      rounds++;
      if (slow >= 2) {
        setLite();
        return;
      }
      if (rounds >= 8) return;
    }
    raf = requestAnimationFrame(tick);
  };
  // Give the page time to load its pieces first: the first seconds are busy on every machine
  window.setTimeout(() => (raf = requestAnimationFrame(tick)), 4000);
  return () => cancelAnimationFrame(raf);
}

function setLite() {
  if (lite) return;
  lite = true;
  subs.forEach((cb) => cb());
}

/** True on phones, tablets and slower computers */
export function isLite() {
  if (typeof window === "undefined") return false;
  if (lite === null) {
    lite = detect();
    if (!lite) watch();
  }
  return lite;
}

/** Called once if the site moves to lite during the visit (for pieces that size their canvas once) */
export function onPerfChange(cb: () => void) {
  subs.add(cb);
  return () => {
    subs.delete(cb);
  };
}

/** Pixel ratio for crisp 3D: the screen's own, but never more than the cap (a lower cap on lite) */
export function crispDpr(full = 1.5, liteCap = 1.25) {
  return Math.min(window.devicePixelRatio || 1, isLite() ? liteCap : full);
}

type Job = { draw: (now: number) => void; fps: () => number; last: number };
const jobs = new Set<Job>();
let pumpRaf = 0;
let pumpTimer = 0;

function pump(now: number) {
  pumpRaf = 0;
  let wait = Infinity;
  for (const j of [...jobs]) {
    const gap = 1000 / j.fps();
    if (now - j.last >= gap - 4) {
      j.last = now;
      j.draw(now);
    }
    if (jobs.has(j)) wait = Math.min(wait, j.last + gap - now);
  }
  plan(wait);
}

function plan(wait: number) {
  if (pumpRaf || pumpTimer || !jobs.size) return;
  if (wait <= 12) pumpRaf = requestAnimationFrame(pump);
  else
    pumpTimer = window.setTimeout(() => {
      pumpTimer = 0;
      pumpRaf = requestAnimationFrame(pump);
    }, wait - 8);
}

/**
 * A moving piece's drawing loop on the site's one shared clock. Pieces that draw 30 or 24 times a second are woken
 * together by a timer, instead of each asking the browser for every screen refresh only to skip most of them, so a
 * resting page wakes up about half as often. draw gets the frame time; fps is asked again before every frame.
 */
export function frameJob(draw: (now: number) => void, fps: () => number) {
  const job: Job = { draw, fps, last: -1e9 };
  const now = () => {
    if (pumpTimer) {
      window.clearTimeout(pumpTimer);
      pumpTimer = 0;
    }
    plan(0);
  };
  return {
    start() {
      if (jobs.has(job)) return;
      jobs.add(job);
      now();
    },
    stop() {
      jobs.delete(job);
    },
    get running() {
      return jobs.has(job);
    },
    /** Call when the rate may have gone up (the pointer moved), so a waiting timer does not hold the next frame back */
    wake() {
      if (jobs.has(job)) now();
    },
  };
}

/**
 * Frame limiter for a requestAnimationFrame loop. Call it with the frame time and the frames per second wanted; it
 * says whether to draw this frame. A small allowance keeps 30 from falling to 20 on a 60 Hz screen.
 */
export function frameLimiter() {
  let last = -1e9;
  return (now: number, fps: number) => {
    if (now - last < 1000 / fps - 4) return false;
    last = now;
    return true;
  };
}
