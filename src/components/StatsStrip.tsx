import React from 'react';
import { useGsapScope } from '../lib/hooks';
import { gsap } from '../lib/gsap';
import { Counter } from './Counter';
import { stats } from '../content/data';

export const StatsStrip: React.FC = () => {
  const ref = useGsapScope((scope) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.from(scope.querySelectorAll('[data-stat]'), {
      y: 34,
      opacity: 0,
      duration: 1,
      ease: 'expo.out',
      stagger: 0.09,
      scrollTrigger: { trigger: scope, start: 'top 82%', once: true },
    });
  });

  return (
    <section ref={ref} className="border-y border-white/[0.07] bg-white/[0.012]">
      <div className="shell grid grid-cols-2 gap-y-10 py-14 sm:grid-cols-4 sm:gap-8">
        {stats.map((s) => (
          <div key={s.label} data-stat>
            <div className="flex items-baseline gap-0.5 text-[clamp(1.8rem,4vw,2.9rem)] font-extrabold leading-none tracking-[-0.04em] tabular-nums">
              <Counter value={s.value} suffix={s.suffix} />
            </div>
            <p className="mt-3 text-[0.86rem] font-medium text-paper">{s.label}</p>
            <p className="mt-1 text-[0.74rem] leading-relaxed text-[#6f7589]">{s.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
