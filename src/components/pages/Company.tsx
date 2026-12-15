import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PageHero } from '../PageHero';
import { ScrollStatement } from '../ScrollStatement';
import { StatsStrip } from '../StatsStrip';
import { SectionHeader } from '../SectionHeader';
import { team, press, jobs, offices } from '../../content/data';
import { useGsapScope } from '../../lib/hooks';
import { gsap } from '../../lib/gsap';

export const Company: React.FC = () => {
  const ref = useGsapScope<HTMLDivElement>((scope) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.from(scope.querySelectorAll('[data-team]'), {
      y: 36,
      opacity: 0,
      duration: 0.85,
      ease: 'expo.out',
      stagger: 0.07,
      scrollTrigger: { trigger: scope.querySelector('[data-team-grid]'), start: 'top 85%', once: true },
    });

    const rows = scope.querySelectorAll('[data-press-row]');
    rows.forEach((row) => {
      gsap.from(row, {
        y: 20,
        opacity: 0,
        duration: 0.7,
        ease: 'expo.out',
        scrollTrigger: { trigger: row, start: 'top 92%', once: true },
      });
    });

    // Image-free "office" markers drift in.
    gsap.from(scope.querySelectorAll('[data-office]'), {
      x: -20,
      opacity: 0,
      duration: 0.8,
      ease: 'expo.out',
      stagger: 0.1,
      scrollTrigger: { trigger: scope.querySelector('[data-offices]'), start: 'top 85%', once: true },
    });
  });

  return (
    <>
      <PageHero
        index="03 / company"
        lines={['We build the', 'boring parts well.']}
        lede="Credix started in 2022 with a simple frustration: moving your own money between countries felt harder than buying almost anything else. We are 180 people across three offices, mostly engineers and risk operators."
        meta={[
          { label: 'founded', value: '2022, Berlin' },
          { label: 'team', value: '180 people' },
          { label: 'offices', value: 'NYC · Berlin · SG' },
          { label: 'customers', value: '2.4M accounts' },
        ]}
      />

      <div ref={ref}>
        <StatsStrip />

        <ScrollStatement text="A bank is a promise about the future of your money. We take that promise literally: every ledger entry is auditable, every outage is published, and every fee has to justify itself in plain language." />

        {/* Team */}
        <section className="py-24 sm:py-28">
          <div className="shell">
            <SectionHeader
              index="people"
              title="Small team, long tenure."
              lede="The people making the decisions, listed so you can hold us to them."
            />
            <div data-team-grid className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((m) => (
                <div
                  key={m.id}
                  data-team
                  className="group rounded-2xl border border-white/[0.08] bg-white/[0.018] p-6 transition-colors hover:border-white/[0.18] hover:bg-white/[0.04]"
                >
                  <div className="mb-6 grid h-14 w-14 place-items-center rounded-full border border-white/10 bg-gradient-to-br from-white/[0.1] to-transparent text-[0.8rem] font-semibold text-[#b3b8c8]">
                    {m.name
                      .split(' ')
                      .map((w) => w[0])
                      .join('')}
                  </div>
                  <h3 className="text-[0.95rem] font-bold tracking-tight">{m.name}</h3>
                  <p className="mt-0.5 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-[#7cf0c0]/80">
                    {m.role}
                  </p>
                  <p className="mt-3 text-[0.8rem] leading-relaxed text-[#8f95a8]">{m.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Offices */}
        <section className="border-y border-white/[0.07] bg-white/[0.012] py-24">
          <div className="shell grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="mono-label">where we are</p>
              <h2 className="display-md mt-4 max-w-xs">Three offices, one shift pattern.</h2>
              <p className="lede mt-5 text-[0.95rem]">
                Support and fraud operations follow the sun, so someone awake is always watching.
              </p>
            </div>
            <div data-offices className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {offices.map((o) => (
                <div key={o.id} data-office className="flex items-baseline justify-between gap-6 py-6">
                  <div>
                    <p className="text-[1.05rem] font-semibold tracking-tight">{o.city}</p>
                    <p className="mt-1 text-[0.8rem] text-[#8f95a8]">{o.address}</p>
                  </div>
                  <span className="shrink-0 font-mono text-[0.65rem] text-[#4b5163]">{o.timezone}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Press */}
        <section id="press" className="py-24 sm:py-28">
          <div className="shell">
            <SectionHeader index="press" title="Announcements and coverage.">
              <a
                href="mailto:press@credix.bank"
                className="btn btn-ghost self-start sm:self-auto"
              >
                Press kit
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </SectionHeader>

            <div className="mt-12 border-t border-white/[0.09]">
              {press.map((p) => (
                <article
                  key={p.id}
                  data-press-row
                  className="group grid items-baseline gap-2 border-b border-white/[0.09] py-5 sm:grid-cols-[110px_1fr_auto] sm:gap-6"
                >
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-[#6f7589]">
                    {p.kind === 'release' ? 'release' : p.outlet}
                  </span>
                  <h3 className="text-[0.92rem] font-medium text-[#c3c8d6] transition-colors group-hover:text-white">
                    {p.title}
                  </h3>
                  <span className="font-mono text-[0.65rem] text-[#4b5163]">
                    {new Date(p.date).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Careers */}
        <section id="careers" className="border-t border-white/[0.07] py-24 sm:py-28">
          <div className="shell">
            <SectionHeader
              index="careers"
              title="Five roles open right now."
              lede="Remote-friendly, competitive equity, and a rule against meetings before 10am local."
            />
            <div className="mt-12 border-t border-white/[0.09]">
              {jobs.map((j) => (
                <a
                  key={j.id}
                  href="mailto:talent@credix.bank"
                  className="group flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.09] py-5 transition-colors hover:bg-white/[0.02]"
                >
                  <span className="text-[0.92rem] font-medium transition-colors group-hover:text-white">
                    {j.title}
                  </span>
                  <span className="flex items-center gap-4 font-mono text-[0.62rem] text-[#6f7589]">
                    <span>{j.team}</span>
                    <span className="hidden sm:inline">{j.location}</span>
                    <span>{j.type}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#7cf0c0]" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};
