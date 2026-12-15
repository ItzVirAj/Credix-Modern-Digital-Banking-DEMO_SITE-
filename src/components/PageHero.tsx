import React from 'react';
import { useGsapScope } from '../lib/hooks';
import { gsap } from '../lib/gsap';

export interface PageHeroProps {
  index: string;
  /** One entry per headline line. */
  lines: string[];
  lede: string;
  meta?: { label: string; value: string }[];
  children?: React.ReactNode;
}

/** Shared opening block for interior pages, with a line-mask headline reveal. */
export const PageHero: React.FC<PageHeroProps> = ({ index, lines, lede, meta, children }) => {
  const ref = useGsapScope((scope) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from(scope.querySelectorAll('[data-hero-line]'), {
      yPercent: 130,
      duration: 1.15,
      stagger: 0.08,
    })
      .from(
        scope.querySelectorAll('[data-hero-fade]'),
        { opacity: 0, y: 18, duration: 0.9, stagger: 0.07 },
        0.25,
      )
      .from(
        scope.querySelectorAll('[data-hero-meta] > *'),
        { opacity: 0, y: 12, duration: 0.7, stagger: 0.06 },
        0.45,
      );
  });

  return (
    <section ref={ref} className="relative pt-32 pb-14 sm:pt-40 sm:pb-20 overflow-hidden">
      <div className="absolute inset-0 -z-10 grid-lines opacity-60" />
      <div className="shell">
        <div className="flex items-baseline gap-4" data-hero-fade>
          <span className="mono-label">{index}</span>
          <span className="h-px flex-1 bg-white/10" />
        </div>

        <h1 className="display-lg mt-7 max-w-4xl">
          {/* one readable sentence for assistive tech; the split lines are visual only */}
          <span className="sr-only">{lines.join(' ')}</span>
          <span aria-hidden="true">
            {lines.map((line, i) => (
              // pb keeps descenders (g, y, p) inside the clip while the
              // negative margin cancels the added height.
              <span key={i} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                <span data-hero-line className="block will-change-transform">
                  {line}
                </span>
              </span>
            ))}
          </span>
        </h1>

        <p className="lede mt-7" data-hero-fade>
          {lede}
        </p>

        {children && (
          <div className="mt-9" data-hero-fade>
            {children}
          </div>
        )}

        {meta && meta.length > 0 && (
          <dl
            data-hero-meta
            className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/[0.08] pt-8 sm:grid-cols-4"
          >
            {meta.map((m) => (
              <div key={m.label}>
                <dt className="mono-label mb-2">{m.label}</dt>
                <dd className="text-[0.95rem] text-paper">{m.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
};
