import React, { useRef } from 'react';
import { useGsapScope } from '../lib/hooks';
import { gsap } from '../lib/gsap';
import { BalanceCard, SpendChart, TransactionList } from './Mocks';
import { Fingerprint, Globe2, LineChart, Watch } from 'lucide-react';

interface Panel {
  id: string;
  kicker: string;
  title: string;
  body: string;
  points: string[];
  icon: React.ElementType;
  visual: React.ReactNode;
}

const panels: Panel[] = [
  {
    id: 'move',
    kicker: '01 · move',
    title: 'Send money like a message.',
    body: 'Transfers settle instantly across 34 countries. No cut-off times, no waiting three business days for your own money to arrive.',
    points: ['Instant domestic & cross-border', 'Zero FX markup on 12 currencies', 'Scheduled and recurring transfers'],
    icon: Globe2,
    visual: (
      <div className="space-y-4">
        <BalanceCard />
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
          <TransactionList compact />
        </div>
      </div>
    ),
  },
  {
    id: 'see',
    kicker: '02 · see',
    title: 'Your money, finally legible.',
    body: 'Every transaction is categorised in real time and folded into a running picture of where you stand. Budgets that adjust themselves, forecasts you can act on.',
    points: ['Auto-categorised spending', '30-day balance forecast', 'Weekly digest, no noise'],
    icon: LineChart,
    visual: (
      <div className="space-y-4">
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
          <div className="flex items-baseline justify-between">
            <div>
              <p className="mono-label">net worth</p>
              <p className="mt-1 text-2xl font-bold tabular-nums">$128,904.12</p>
            </div>
            <span className="rounded-full bg-[#7cf0c0]/10 px-2.5 py-1 font-mono text-[0.6rem] text-[#7cf0c0]">
              +8.2% YTD
            </span>
          </div>
          <SpendChart height={130} className="mt-4 w-full" />
          <div className="mt-4 grid grid-cols-3 gap-3 border-t border-white/[0.07] pt-4">
            {[
              ['Spent', '$3,184'],
              ['Saved', '$1,240'],
              ['Invested', '$680'],
            ].map(([k, v]) => (
              <div key={k}>
                <p className="mono-label">{k.toLowerCase()}</p>
                <p className="mt-1 text-[0.88rem] font-semibold tabular-nums">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'protect',
    kicker: '03 · protect',
    title: 'Security you never have to configure.',
    body: 'Biometric approval on every sensitive action, tokenised card details, and anomaly screening that runs day and night against your normal pattern of life.',
    points: ['One-tap freeze & reissue', 'Device-bound encryption', '24/7 anomaly screening'],
    icon: Fingerprint,
    visual: (
      <div className="space-y-4">
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-gradient-to-br from-[#161a26] to-[#0c0e15] p-5">
          <div className="flex items-center justify-between">
            <p className="mono-label">card controls</p>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7cf0c0]/10 px-2 py-0.5 font-mono text-[0.55rem] text-[#7cf0c0]">
              <span className="h-1 w-1 rounded-full bg-[#7cf0c0]" /> active
            </span>
          </div>
          <div className="mt-4 space-y-2.5">
            {[
              ['Online payments', true],
              ['Contactless', true],
              ['ATM withdrawals', false],
              ['International', true],
            ].map(([label, on]) => (
              <div key={String(label)} className="flex items-center justify-between">
                <span className="text-[0.8rem] text-[#b3b8c8]">{label}</span>
                <span
                  className={`relative rounded-full transition-colors ${
                    on ? 'bg-[#7cf0c0]/80' : 'bg-white/15'
                  }`}
                  style={{ height: 18, width: 32 }}
                >
                  <span
                    className="absolute top-0.5 h-3.5 w-3.5 rounded-full bg-[#0b0c10] transition-all"
                    style={{ left: on ? 15 : 3 }}
                  />
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
          <span className="grid h-9 w-9 place-items-center rounded-full border border-[#7cf0c0]/25 bg-[#7cf0c0]/10">
            <Watch className="h-4 w-4 text-[#7cf0c0]" />
          </span>
          <div>
            <p className="text-[0.82rem] font-semibold">Apple Watch ready</p>
            <p className="text-[0.7rem] text-[#6f7589]">Contactless checkout, live alerts.</p>
          </div>
        </div>
      </div>
    ),
  },
];

/**
 * Pinned, scroll-scrubbed product showcase.
 * The section holds while three panels cross-fade; a progress rail tracks position.
 */
export const ShowcasePinned: React.FC = () => {
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);

  const ref = useGsapScope((scope) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const els = panelRefs.current.filter(Boolean) as HTMLDivElement[];
    if (!els.length) return;

    // Pinning a tall section on small screens fights the browser chrome,
    // so below lg the panels simply stack and fade in as they arrive.
    const mm = gsap.matchMedia();
    const rail = scope.querySelector('[data-rail-fill]');

    mm.add('(min-width: 1024px)', () => {
      gsap.set(els.slice(1), { autoAlpha: 0, y: 60 });
      gsap.set(rail, { scaleX: 0, transformOrigin: 'left center' });

      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        scrollTrigger: {
          trigger: scope,
          start: 'top top',
          end: '+=300%',
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      els.forEach((el, i) => {
        if (i === 0) return;
        tl.to(els[i - 1], { autoAlpha: 0, y: -50, duration: 1 }, `step${i}`)
          .fromTo(el, { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 1 }, `step${i}`)
          .to(rail, { scaleX: i / (els.length - 1), duration: 1 }, `step${i}`);
      });
    });

    mm.add('(max-width: 1023px)', () => {
      els.forEach((el) => {
        gsap.from(el, {
          y: 50,
          autoAlpha: 0,
          duration: 0.9,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        });
      });
    });

    return () => mm.revert();
  });

  return (
    <section ref={ref} className="relative">
      <div data-pin className="flex min-h-[100svh] flex-col justify-center overflow-hidden py-16">
        <div className="shell w-full">
          <div className="mb-12 flex items-end justify-between gap-6">
            <div>
              <p className="mono-label">02 / in practice</p>
              <h2 className="display-md mt-4 max-w-lg">Three things it does better than your bank.</h2>
            </div>
            <div className="hidden sm:block w-40">
              <div className="h-px w-full bg-white/12">
                <div data-rail-fill className="h-px w-full bg-[#7cf0c0]" />
              </div>
              <div className="mt-2 flex justify-between font-mono text-[0.58rem] text-[#4b5163]">
                <span>move</span>
                <span>protect</span>
              </div>
            </div>
          </div>

          <div className="relative min-h-[520px] lg:min-h-[540px]">
            {panels.map((p, i) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.id}
                  ref={(el) => {
                    panelRefs.current[i] = el;
                  }}
                  className="grid gap-10 py-10 first:pt-0 lg:absolute lg:inset-0 lg:grid-cols-2 lg:gap-16 lg:items-center lg:py-0"
                >
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-[#8f95a8]">
                      <Icon className="h-3 w-3 text-[#7cf0c0]" />
                      {p.kicker}
                    </span>
                    <h3 className="mt-5 text-[clamp(1.6rem,3vw,2.5rem)] font-bold leading-[1.08] tracking-[-0.035em]">
                      {p.title}
                    </h3>
                    <p className="mt-4 max-w-md text-[0.92rem] leading-relaxed text-[#8f95a8]">
                      {p.body}
                    </p>
                    <ul className="mt-6 space-y-2.5">
                      {p.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-2.5 text-[0.84rem] text-[#b3b8c8]">
                          <span className="h-1 w-1 shrink-0 rounded-full bg-[#7cf0c0]" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mx-auto w-full max-w-sm lg:max-w-md">{p.visual}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
