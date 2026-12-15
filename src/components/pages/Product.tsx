import React from 'react';
import { useOpenAccount } from '../AppShell';
import { PageHero } from '../PageHero';
import { ScrollStatement } from '../ScrollStatement';
import { StatsStrip } from '../StatsStrip';
import { CtaBanner } from '../CtaBanner';
import { AppWindow, BalanceCard, SpendChart, TransactionList, QuickActions } from '../Mocks';
import { SectionHeader } from '../SectionHeader';
import { useGsapScope } from '../../lib/hooks';
import { gsap } from '../../lib/gsap';
import { FAQ } from '../FAQ';
import { faqs } from '../../content/data';
import { ShieldCheck, Smartphone, Watch, Globe2, Lock, Zap } from 'lucide-react';
import { useNav } from '../../lib/router';

const capabilities = [
  { icon: Globe2, title: 'Multi-currency', body: 'Hold and convert 12 currencies with zero markup on the first four.' },
  { icon: Zap, title: 'Instant settlement', body: 'Domestic transfers clear in under a second, cross-border in minutes.' },
  { icon: ShieldCheck, title: 'FDIC insured', body: 'Deposits held at partner banks, insured up to $250,000.' },
  { icon: Lock, title: 'Tokenised cards', body: 'Card numbers never touch a merchant. Apple Pay ready on day one.' },
  { icon: Smartphone, title: 'Mobile first', body: 'Native-feeling web app, full iOS and Android clients.' },
  { icon: Watch, title: 'Wearable ready', body: 'Apple Watch contactless checkout and glanceable balances.' },
];

export const Product: React.FC = () => {
  const openAccount = useOpenAccount();
  const go = useNav();

  const dashboardRef = useGsapScope<HTMLDivElement>((scope) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(
      scope.querySelector('[data-tilt]'),
      { rotateX: 14, y: 70, opacity: 0, transformPerspective: 1300 },
      {
        rotateX: 0,
        y: 0,
        opacity: 1,
        ease: 'none',
        scrollTrigger: { trigger: scope, start: 'top 85%', end: 'top 30%', scrub: 0.7 },
      },
    );
    gsap.from(scope.querySelectorAll('[data-cap]'), {
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'expo.out',
      stagger: 0.06,
      scrollTrigger: { trigger: scope.querySelector('[data-caps]'), start: 'top 84%', once: true },
    });
  });

  return (
    <>
      <PageHero
        index="01 / product"
        lines={['One account.', 'Everything in it.']}
        lede="Payments, savings, investing and real-time insight in a single ledger. The same API behind the app powers every surface, from wrist to web."
        meta={[
          { label: 'currencies', value: '12 supported' },
          { label: 'countries', value: '34 live' },
          { label: 'uptime', value: '99.99% trailing' },
          { label: 'settlement', value: 'Instant' },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <button onClick={() => openAccount()} className="btn btn-primary">
            Open an account
          </button>
          <a
            href="/pricing"
            onClickCapture={(e) => {
              e.preventDefault();
              go('/pricing');
            }}
            className="btn btn-ghost"
          >
            See pricing
          </a>
        </div>
      </PageHero>

      <div ref={dashboardRef}>
        {/* Parallax dashboard */}
        <section className="relative overflow-hidden pb-10">
          <div className="shell">
            <div data-tilt className="mx-auto max-w-4xl will-change-transform">
              <AppWindow title="credix.app / overview">
                <div className="grid gap-5 p-4 sm:p-6 md:grid-cols-[1.1fr_1fr]">
                  <div className="space-y-4">
                    <BalanceCard />
                    <QuickActions />
                    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
                      <p className="mono-label mb-2">goals</p>
                      {[
                        ['Emergency fund', 78],
                        ['Tokyo trip', 46],
                        ['Home deposit', 22],
                      ].map(([label, pct]) => (
                        <div key={String(label)} className="mb-3 last:mb-0">
                          <div className="flex justify-between text-[0.72rem]">
                            <span className="text-[#b3b8c8]">{label}</span>
                            <span className="font-mono text-[#6f7589]">{pct}%</span>
                          </div>
                          <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/[0.07]">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#3b6dff] to-[#7cf0c0]"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
                      <p className="mono-label">spending</p>
                      <p className="mt-1 text-lg font-semibold tabular-nums">$3,184.20</p>
                      <SpendChart className="mt-2 w-full" />
                    </div>
                    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
                      <p className="mono-label mb-1">activity</p>
                      <TransactionList compact />
                    </div>
                  </div>
                </div>
              </AppWindow>
            </div>
          </div>
        </section>

        <StatsStrip />

        <ScrollStatement text="The interface is only half the product. The other half is a settlement engine that never sleeps, an audit trail you could hand to a regulator, and a support desk staffed by people who can actually fix things." />

        {/* Capability grid */}
        <section id="security" className="py-24 sm:py-32">
          <div className="shell">
            <SectionHeader
              index="capabilities"
              title="Built like infrastructure, shaped like an app."
              lede="Every feature below ships on all platforms at once. There is no premium tier hiding the good parts."
            />
            <div data-caps className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {capabilities.map(({ icon: Icon, title, body }) => (
                <div
                  key={title}
                  data-cap
                  className="group rounded-2xl border border-white/[0.08] bg-white/[0.018] p-6 transition-colors hover:border-white/[0.18] hover:bg-white/[0.04]"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-[#7cf0c0] transition-transform duration-300 group-hover:-translate-y-0.5">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="mt-5 text-[0.98rem] font-bold tracking-tight">{title}</h3>
                  <p className="mt-2 text-[0.83rem] leading-relaxed text-[#8f95a8]">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Wearables */}
        <section id="wearables" className="border-y border-white/[0.07] bg-white/[0.012] py-24 sm:py-32">
          <div className="shell grid items-center gap-14 lg:grid-cols-2">
            <div>
              <p className="mono-label">wearables</p>
              <h2 className="display-md mt-4">Pay from your wrist, check from your glance.</h2>
              <p className="lede mt-5 text-[0.95rem]">
                The Apple Watch app does two things extremely well: contactless checkout with haptic
                confirmation, and a balance glance that updates the moment money moves.
              </p>
              <ul className="mt-7 space-y-3">
                {[
                  'Haptic feedback on every confirmed payment',
                  'Live balances and monthly spending targets',
                  'Apple Pay and Google Wallet in one tap',
                ].map((p) => (
                  <li key={p} className="flex items-center gap-3 text-[0.88rem] text-[#b3b8c8]">
                    <span className="h-1 w-1 rounded-full bg-[#7cf0c0]" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            {/* Watch mock */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 -z-10 rounded-full bg-[#3b6dff]/25 blur-3xl" />
                <div className="rounded-[44px] border border-white/15 bg-[#0a0b0f] p-3 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.9)]">
                  <div className="relative h-64 w-48 overflow-hidden rounded-[36px] bg-gradient-to-b from-[#141827] to-[#07080c] p-4">
                    <div className="flex items-center justify-between font-mono text-[0.5rem] text-[#6f7589]">
                      <span>09:41</span>
                      <span>● LTE</span>
                    </div>
                    <div className="mt-6 text-center">
                      <p className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-[#6f7589]">
                        balance
                      </p>
                      <p className="mt-1 text-[1.35rem] font-bold leading-none tracking-tight tabular-nums">
                        $48,219
                      </p>
                      <p className="mt-1 text-[0.6rem] text-[#7cf0c0]">+$6,400 today</p>
                    </div>
                    <div className="mt-5 h-16">
                      <SpendChart height={60} className="w-full" />
                    </div>
                    <div className="mt-4 rounded-full bg-white py-2 text-center text-[0.62rem] font-semibold text-ink">
                      Tap to pay
                    </div>
                    <div className="mt-2 rounded-full border border-white/12 py-2 text-center text-[0.62rem] text-[#b3b8c8]">
                      Freeze card
                    </div>
                    <div className="absolute -right-8 -bottom-8 h-24 w-24 rounded-full border border-white/[0.06]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Status block */}
        <section id="status" className="py-24 sm:py-32">
          <div className="shell">
            <SectionHeader index="status" title="All systems, all the time." lede="Public status is real, not decorative. The numbers below are the trailing twelve months." />
            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {[
                ['API', '99.99%', 'Operational'],
                ['Payments', '100%', 'Operational'],
                ['Card issuing', '99.98%', 'Operational'],
              ].map(([name, pct, state]) => (
                <div key={name} className="rounded-2xl border border-white/[0.08] bg-white/[0.018] p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-[0.85rem] font-semibold">{name}</span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[0.6rem] text-[#7cf0c0]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#7cf0c0]" />
                      {state}
                    </span>
                  </div>
                  <p className="mt-3 text-2xl font-bold tabular-nums">{pct}</p>
                  <div className="mt-4 flex gap-[3px]">
                    {Array.from({ length: 30 }).map((_, i) => (
                      <span
                        key={i}
                        className={`h-6 flex-1 rounded-sm ${
                          i === 12 ? 'bg-[#7cf0c0]/45' : 'bg-[#7cf0c0]/80'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <FAQ items={faqs.slice(0, 3)} id="product-faq" />
      <CtaBanner onGetStarted={() => openAccount()} />
    </>
  );
};
