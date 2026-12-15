import React from 'react';
import { ArrowUpRight, Blocks, Gauge, SlidersHorizontal, ChartPie, Globe2, Wand2 } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useGsapScope } from '../lib/hooks';
import { gsap } from '../lib/gsap';
import { features } from '../content/data';
import { useNav } from '../lib/router';

const icons: Record<string, LucideIcon> = {
  integrations: Blocks,
  performance: Gauge,
  customizable: SlidersHorizontal,
  insights: ChartPie,
  analytics: Globe2,
  automation: Wand2,
};

export const FeatureGrid: React.FC = () => {
  const go = useNav();

  const ref = useGsapScope((scope) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.from(scope.querySelectorAll('[data-card]'), {
      y: 40,
      opacity: 0,
      duration: 1,
      ease: 'expo.out',
      stagger: 0.07,
      scrollTrigger: { trigger: scope.querySelector('[data-grid]'), start: 'top 85%', once: true },
    });
  });

  return (
    <section id="features" ref={ref} className="py-24 sm:py-32">
      <div className="shell">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mono-label">01 / what you get</p>
            <h2 className="display-md mt-4 max-w-xl">Everything a modern account should have, nothing it shouldn’t.</h2>
          </div>
          <button onClick={() => go('/product')} className="btn btn-ghost self-start sm:self-auto">
            All features
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        <div data-grid className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/[0.09] bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => {
            const Icon = icons[f.id] ?? Blocks;
            return (
            <article
              key={f.id}
              data-card
              className="group relative bg-[#0b0c10] p-7 transition-colors duration-300 hover:bg-[#0f1118] sm:p-8"
            >
              <div className="mb-8 flex items-start justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-[#b3b8c8] transition-all duration-300 group-hover:border-[#7cf0c0]/30 group-hover:bg-[#7cf0c0]/8 group-hover:text-[#7cf0c0]">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.6} />
                </span>
                <span className="font-mono text-[0.62rem] text-[#4b5163]">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>

              <h3 className="text-[1.05rem] font-bold tracking-tight text-paper">{f.title}</h3>
              <p className="mt-2.5 text-[0.85rem] leading-relaxed text-[#8f95a8]">{f.description}</p>

              <span className="mt-6 inline-flex items-center gap-1 text-[0.72rem] font-medium text-[#5f6577] transition-colors group-hover:text-[#7cf0c0]">
                Learn more
                <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
