import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useGsapScope } from '../lib/hooks';
import { gsap } from '../lib/gsap';
import { useNav } from '../lib/router';

export const CtaBanner: React.FC<{ onGetStarted: () => void }> = ({ onGetStarted }) => {
  const go = useNav();

  const ref = useGsapScope((scope) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.from(scope.querySelectorAll('[data-cta-el]'), {
      y: 30,
      opacity: 0,
      duration: 1,
      ease: 'expo.out',
      stagger: 0.08,
      scrollTrigger: { trigger: scope, start: 'top 80%', once: true },
    });
  });

  return (
    <section ref={ref} className="py-20">
      <div className="shell">
        <div className="relative overflow-hidden rounded-[26px] border border-white/[0.12] bg-[#0e1017] px-7 py-14 sm:px-14 sm:py-20">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-0 h-[300px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2a49d6]/30 blur-[110px]" />
            <div className="absolute inset-0 grid-lines opacity-50" />
          </div>

          <div className="relative mx-auto max-w-2xl text-center">
            <p data-cta-el className="mono-label">
              ready when you are
            </p>
            <h2 data-cta-el className="display-md mt-5">
              Open an account in the time it takes to make coffee.
            </h2>
            <p data-cta-el className="lede mx-auto mt-5 text-center text-[0.95rem]">
              Free Personal plan, no maintenance fee, cancel any time. Business and Investor tiers
              add team cards and automated wealth vaults.
            </p>
            <div
              data-cta-el
              className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
            >
              <button onClick={onGetStarted} className="btn btn-primary w-full sm:w-auto">
                Get started
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <a
                href="/pricing"
                onClickCapture={(e) => {
                  e.preventDefault();
                  go('/pricing');
                }}
                className="btn btn-ghost w-full sm:w-auto"
              >
                Compare plans
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
