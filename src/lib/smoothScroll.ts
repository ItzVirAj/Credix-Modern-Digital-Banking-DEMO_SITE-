import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsap';

let lenis: Lenis | null = null;

/** Creates the single Lenis instance for the site and keeps GSAP in sync with it. */
export function initSmoothScroll(): Lenis {
  if (lenis) return lenis;

  // Respect the OS setting: no smoothing when the person asked for less motion.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    lenis = new Lenis({ smoothWheel: false, autoRaf: true });
    return lenis;
  }

  lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, smoothWheel: true });

  // Drive Lenis from GSAP's ticker so scroll and ScrollTrigger share one clock.
  lenis.on('scroll', () => ScrollTrigger.update());
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  return lenis;
}

/** Smooth-scrolls to a selector or pixel offset. */
export function scrollTo(target: string | number, offset = 0) {
  if (lenis) {
    lenis.scrollTo(target, { offset, duration: 1.4 });
    return;
  }
  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'smooth' });
  } else {
    document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
  }
}

/** Jumps to the top instantly (used on route change, behind the curtain). */
export function jumpToTop() {
  if (lenis) {
    lenis.scrollTo(0, { immediate: true });
  } else {
    window.scrollTo(0, 0);
  }
}

/** Freezes page scrolling while a modal or overlay is open. */
export function lockScroll(locked: boolean) {
  if (lenis) {
    if (locked) lenis.stop();
    else lenis.start();
    return;
  }
  document.documentElement.style.overflow = locked ? 'hidden' : '';
}
