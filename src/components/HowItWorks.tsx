import React from 'react';
import { useGsapScope } from '../lib/hooks';
import { gsap } from '../lib/gsap';
import { onboardingSteps } from '../content/data';

export const HowItWorks: React.FC = () => {
  const ref = useGsapScope((scope) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.from(scope.querySelectorAll('[data-step]'), {
      y: 46,
      opacity: 0,
      duration: 0.9,
      ease: 'expo.out',
      stagger: 0.1,
      scrollTrigger: { trigger: scope.querySelector('[data-steps]'), start: 'top 82%', once: true },
    });

    gsap.fromTo(
      scope.querySelector('[data-progress]'),
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        transformOrigin: 'top center',
        scrollTrigger: {
          trigger: scope.querySelector('[data-steps]'),
          start: 'top 70%',
          end: 'bottom 70%',
          scrub: true,
        },
      },
    );
  });

  return (
    <section id="how" ref={ref} className="py-24 sm:py-32">
      <div className="shell grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="mono-label">03 / getting started</p>
          <h2 className="display-md mt-4 max-w-sm">Four steps from here to your first payment.</h2>
          <p className="lede mt-5 text-[0.95rem]">
            Most people finish the whole thing in under six minutes. No branch, no printer, no
            waiting on hold.
          </p>
          <div className="mt-8 flex items-center gap-6">
            {[
              ['6 min', 'median setup'],
              ['4 min', 'verification'],
              ['2 days', 'physical card'],
            ].map(([v, k]) => (
              <div key={k}>
                <p className="text-lg font-bold tracking-tight">{v}</p>
                <p className="text-[0.68rem] text-[#6f7589]">{k}</p>
              </div>
            ))}
          </div>
        </div>

        <div data-steps className="relative pl-0">
          <div className="absolute left-[13px] top-2 bottom-2 hidden w-px bg-white/[0.08] sm:block">
            <div data-progress className="h-full w-px origin-top bg-gradient-to-b from-[#7cf0c0] to-[#3b6dff]" />
          </div>

          <ol className="space-y-3">
            {onboardingSteps.map((s, i) => (
              <li
                key={s.id}
                data-step
                className="group relative rounded-2xl border border-white/[0.08] bg-white/[0.018] p-6 transition-colors hover:border-white/[0.16] hover:bg-white/[0.035] sm:ml-10 sm:p-7"
              >
                <span className="absolute -left-10 top-7 hidden h-[27px] w-[27px] place-items-center rounded-full border border-white/12 bg-ink font-mono text-[0.6rem] text-[#8f95a8] transition-colors group-hover:border-[#7cf0c0]/40 group-hover:text-[#7cf0c0] sm:grid">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-[1.05rem] font-bold tracking-tight">{s.title}</h3>
                  <span className="sm:hidden font-mono text-[0.6rem] text-[#4b5163]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <p className="mt-2 text-[0.86rem] leading-relaxed text-[#8f95a8]">{s.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
