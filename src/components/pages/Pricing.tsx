import React, { useState } from 'react';
import { Check, ArrowUpRight } from 'lucide-react';
import { PageHero } from '../PageHero';
import { FAQ } from '../FAQ';
import { CtaBanner } from '../CtaBanner';
import { plans, faqs } from '../../content/data';
import { useOpenAccount } from '../AppShell';
import { useGsapScope } from '../../lib/hooks';
import { gsap } from '../../lib/gsap';
import type { AccountTier } from '../../types';

const comparison: { label: string; values: [string, string, string] }[] = [
  { label: 'Monthly fee', values: ['Free', '$29', '$79'] },
  { label: 'Multi-currency account', values: ['4 currencies', '12 currencies', '12 currencies'] },
  { label: 'Virtual cards', values: ['Unlimited', 'Unlimited', 'Unlimited'] },
  { label: 'Team members', values: ['1', 'Up to 50', 'Up to 10'] },
  { label: 'FX markup', values: ['0%', '0%', '0%'] },
  { label: 'Automated investing', values: ['—', 'Basic', 'Full portfolios'] },
  { label: 'Support', values: ['24/7 chat', 'Priority line', 'Dedicated advisor'] },
  { label: 'FDIC insurance', values: ['$250k', '$250k', '$250k'] },
];

export const Pricing: React.FC = () => {
  const openAccount = useOpenAccount();
  const [annual, setAnnual] = useState(false);

  const plansRef = useGsapScope((scope) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.from(scope.querySelectorAll('[data-plan]'), {
      y: 44,
      opacity: 0,
      duration: 0.95,
      ease: 'expo.out',
      stagger: 0.09,
      scrollTrigger: { trigger: scope, start: 'top 84%', once: true },
    });
  });

  return (
    <>
      <PageHero
        index="02 / pricing"
        lines={['Transparent by', 'default.']}
        lede="Three plans, no maintenance fee on the entry tier, no FX markup on any of them. Switch or cancel whenever, from the app."
      />

      {/* Toggle + cards */}
      <section ref={plansRef} className="pb-24">
        <div className="shell">
          <div className="mb-10 inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1">
            {[
              { id: 'monthly', label: 'Monthly' },
              { id: 'annual', label: 'Annual · save 20%' },
            ].map((opt) => {
              const active = (opt.id === 'annual') === annual;
              return (
                <button
                  key={opt.id}
                  onClick={() => setAnnual(opt.id === 'annual')}
                  aria-pressed={active}
                  className={`rounded-full px-4 py-1.5 text-[0.78rem] font-medium transition-colors ${
                    active ? 'bg-paper text-ink' : 'text-[#9aa0b3] hover:text-paper'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {plans.map((plan) => {
              const price = annual ? Math.round(plan.price * 0.8) : plan.price;
              return (
                <div
                  key={plan.id}
                  data-plan
                  className={`relative flex flex-col rounded-[22px] border p-7 transition-colors sm:p-8 ${
                    plan.featured
                      ? 'border-[#3b6dff]/45 bg-gradient-to-b from-[#14203f] to-[#0b0e18]'
                      : 'border-white/[0.09] bg-white/[0.018] hover:border-white/[0.18]'
                  }`}
                >
                  {plan.featured && (
                    <span className="absolute right-6 top-7 rounded-full bg-[#3b6dff]/20 px-2.5 py-1 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-[#9db6ff]">
                      most popular
                    </span>
                  )}
                  <h2 className="text-[1.05rem] font-bold tracking-tight">{plan.name}</h2>
                  <p className="mt-1.5 text-[0.8rem] text-[#8f95a8]">{plan.tagline}</p>

                  <div className="mt-7 flex items-baseline gap-1.5">
                    <span className="text-[2.6rem] font-extrabold leading-none tracking-[-0.04em] tabular-nums">
                      ${price}
                    </span>
                    <span className="text-[0.75rem] text-[#6f7589]">
                      {plan.price === 0 ? plan.unit : annual ? 'per month, billed yearly' : plan.unit}
                    </span>
                  </div>

                  <button
                    onClick={() => openAccount(plan.id as AccountTier)}
                    className={`btn mt-7 w-full ${plan.featured ? 'btn-signal' : 'btn-ghost'}`}
                  >
                    {plan.price === 0 ? 'Get started free' : `Choose ${plan.name}`}
                    <ArrowUpRight className="h-4 w-4" />
                  </button>

                  <ul className="mt-8 space-y-3 border-t border-white/[0.08] pt-7">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-[0.82rem] text-[#b3b8c8]">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7cf0c0]" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="border-y border-white/[0.07] bg-white/[0.012] py-24">
        <div className="shell">
          <p className="mono-label">side by side</p>
          <h2 className="display-md mt-4 max-w-lg">The full comparison.</h2>

          <div className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr>
                  <th className="w-1/3 pb-5 font-mono text-[0.62rem] font-normal uppercase tracking-[0.16em] text-[#6f7589]">
                    feature
                  </th>
                  {plans.map((p) => (
                    <th key={p.id} className="pb-5 text-[0.85rem] font-semibold">
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.label} className="border-t border-white/[0.07]">
                    <th scope="row" className="py-4 text-[0.82rem] font-normal text-[#8f95a8]">
                      {row.label}
                    </th>
                    {row.values.map((v, i) => (
                      <td key={i} className="py-4 text-[0.84rem] text-[#c3c8d6]">
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <FAQ items={faqs} id="faq" index="pricing faq" />
      <CtaBanner onGetStarted={() => openAccount()} />
    </>
  );
};
