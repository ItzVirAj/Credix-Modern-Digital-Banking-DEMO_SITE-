import React, { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '../lib/gsap';
import { jumpToTop } from '../lib/smoothScroll';
import { normalizePath } from '../lib/router';

const captionFor = (path: string) => {
  if (path === '/') return 'home';
  if (path.startsWith('/journal/')) return 'journal · entry';
  return path.replace(/^\//, '').split('/')[0];
};

const depthOf = (path: string) => normalizePath(path).split('/').filter(Boolean).length;

/**
 * Route transition: a full-bleed curtain wipes across, the page swaps behind
 * it, then the curtain wipes away in the same direction. The outgoing page is
 * kept on screen until the curtain is fully closed, so its scroll triggers
 * never fire against a half-torn-down layout.
 */
export const PageTransition: React.FC<{ path: string; children: React.ReactNode }> = ({
  path,
  children,
}) => {
  const [shown, setShown] = useState({ path, node: children });
  const curtain = useRef<HTMLDivElement>(null);
  const caption = useRef<HTMLSpanElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const reduced = useRef(
    typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  ).current;

  useEffect(() => {
    if (path === shown.path) return;

    const forward = depthOf(path) >= depthOf(shown.path);

    if (reduced || !curtain.current) {
      setShown({ path, node: children });
      jumpToTop();
      requestAnimationFrame(() => ScrollTrigger.refresh());
      return;
    }

    if (caption.current) caption.current.textContent = captionFor(path);

    // a fast double-click shouldn't leave two curtains mid-swipe
    tl.current?.kill();

    const el = curtain.current;
    tl.current = gsap
      .timeline()
      .set(el, { display: 'flex', yPercent: forward ? 100 : -100 })
      .to(el, { yPercent: 0, duration: 0.6, ease: 'expo.inOut' })
      .add(() => {
        setShown({ path, node: children });
        jumpToTop();
        // re-measure once React has committed the new page
        requestAnimationFrame(() => ScrollTrigger.refresh());
      })
      .to(el, { yPercent: forward ? -100 : 100, duration: 0.68, ease: 'expo.inOut' }, '+=0.2')
      .set(el, { display: 'none' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path]);

  // Mid-transition we show the captured old page; otherwise the live tree.
  const node = shown.path === path ? children : shown.node;

  return (
    <>
      <div key={shown.path}>{node}</div>

      <div
        ref={curtain}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[80] hidden items-center justify-center bg-[#0b0c10]"
      >
        <span
          ref={caption}
          className="font-mono text-[0.66rem] uppercase tracking-[0.34em] text-[#5f6577]"
        />
      </div>
    </>
  );
};
