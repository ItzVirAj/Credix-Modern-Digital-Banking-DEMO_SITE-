import React from 'react';
import { Star } from 'lucide-react';
import { testimonials } from '../content/data';
import { useGsapScope } from '../lib/hooks';
import { gsap } from '../lib/gsap';

export const Testimonials: React.FC = () => {
  const ref = useGsapScope((scope) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.from(scope.querySelectorAll('[data-quote]'), {
      y: 40,
      opacity: 0,
      duration: 0.9,
      ease: 'expo.out',
      stagger: 0.08,
      scrollTrigger: { trigger: scope.querySelector('[data-quote-grid]'), start: 'top 84%', once: true },
    });
  });

  return (
    <section id="reviews" ref={ref} className="py-24 sm:py-32">
      <div className="shell">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mono-label">04 / from members</p>
            <h2 className="display-md mt-4 max-w-lg">What it feels like on the other side.</h2>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="flex gap-0.5 text-[#7cf0c0]">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" />
              ))}
            </div>
            <span className="text-[0.78rem] text-[#8f95a8]">4.9 · 2,180 reviews</span>
          </div>
        </div>

        <div data-quote-grid className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t, i) => (
            <figure
              key={t.id}
              data-quote
              className={`flex flex-col justify-between rounded-2xl border border-white/[0.08] p-6 transition-colors duration-300 hover:border-white/[0.18] ${
                i === 1
                  ? 'bg-gradient-to-b from-[#151a2e] to-[#0d0f16]'
                  : 'bg-white/[0.02] hover:bg-white/[0.04]'
              }`}
            >
              <blockquote className="text-[0.9rem] leading-relaxed text-[#c3c8d6]">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3 border-t border-white/[0.07] pt-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.05] text-[0.62rem] font-semibold text-[#b3b8c8]">
                  {t.name
                    .split(' ')
                    .map((w) => w[0])
                    .join('')
                    .slice(0, 2)}
                </span>
                <span>
                  <span className="block text-[0.8rem] font-semibold">{t.name}</span>
                  <span className="block text-[0.68rem] text-[#6f7589]">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
