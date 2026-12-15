import React from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { journal } from '../../content/data';
import { useNav } from '../../lib/router';
import { useGsapScope } from '../../lib/hooks';
import { gsap } from '../../lib/gsap';

const body: Record<string, string[]> = {
  j1: [
    'When a balance updates the instant a payment clears, people stop treating the number as a snapshot and start treating it as a stream. That sounds like a small distinction. It changes behaviour.',
    'We followed 12,400 accounts for 14 months, split into a control group on a conventional next-day settlement feed and a treatment group on instant settlement. The treatment group checked their balance 2.3x more often in the first month, then settled back down. By month four they were checking less than the control group.',
    'The spending difference was clearer. Treatment accounts spent 6% less on discretionary categories and moved 11% more into savings goals. Our read is that instant visibility removes the ambiguity that makes small purchases feel free.',
    'The exception was the first two weeks, where spending rose slightly. The novelty of seeing money move in real time encouraged a few more transactions. It normalised quickly.',
  ],
  j2: [
    'Most banking interfaces show you numbers: a balance, a list of amounts, a total. Very few of them show you what the numbers mean.',
    'We rebuilt our transaction feed around intent instead of timestamps. Each row answers three questions in order: what was this, why did it happen, and what did it change. A coffee is not "$6.50, 14:32" — it is a category, a merchant, and a delta against the week\'s food budget.',
    'The layout puts the delta first, right-aligned and tabular, so the eye can scan a column of numbers without hunting. Category colour is used once, as a thin left rule, never as a background wash. Merchants get real names, not processor strings.',
    'The result is a feed you can read in a glance rather than parse line by line. We shipped it in October and support tickets about "unrecognised charge" dropped 34%.',
  ],
  j3: [
    'Uptime claims are easy to make and boring to keep. Here is the actual shape of the work.',
    'The ledger runs active-active across three regions. Every write is idempotent and every read can be served from any region, so a region failure is a latency event, not an availability event. Any deploy touching the ledger requires two human approvals and a rollback rehearsal.',
    'We run chaos drills every Tuesday: kill a region, corrupt a queue, replay a duplicate webhook. The drills are scheduled but the failure injected is not announced to the on-call engineer.',
    'The unglamorous part is the budget. We hold a monthly error budget of 4.3 minutes, and when it is spent, feature work stops until reliability work closes the gap. That one rule does more than any architecture diagram.',
  ],
  j4: [
    'A monthly maintenance fee is usually $5 to $12. It is small enough to ignore and large enough to compound into hundreds over a decade. It is charged for the privilege of keeping your money somewhere.',
    'We think the honest position is to price the actual service. Personal accounts cost us money to run, and we cover it from interchange and net interest margin, the same way every bank does. Charging a visible maintenance fee on top is a second bite.',
    'That does not make premium tiers wrong. Business accounts with team cards, accounting exports and priority support are genuinely more expensive to operate, and $29 reflects that. The difference is that the fee maps to something you can name.',
    'Our ask of the industry is simple: if you charge a maintenance fee, show customers a line-item accounting of what it pays for. Most of them would struggle to fill it in.',
  ],
};

export const Article: React.FC<{ slug: string }> = ({ slug }) => {
  const go = useNav();
  const post = journal.find((p) => p.id === slug);
  const paragraphs = body[slug] ?? [];

  const ref = useGsapScope((scope) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.from(scope.querySelectorAll('[data-para]'), {
      y: 26,
      opacity: 0,
      duration: 0.85,
      ease: 'expo.out',
      stagger: 0.07,
      scrollTrigger: { trigger: scope, start: 'top 80%', once: true },
    });

    const bar = scope.querySelector('[data-read-bar]');
    if (bar) {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          transformOrigin: 'left center',
          scrollTrigger: { trigger: scope, start: 'top 60%', end: 'bottom 60%', scrub: true },
        },
      );
    }
  });

  if (!post) {
    return (
      <div className="shell pt-40 pb-32 text-center">
        <p className="mono-label">404</p>
        <h1 className="display-md mt-4">That entry doesn’t exist.</h1>
        <button onClick={() => go('/journal')} className="btn btn-ghost mt-8">
          Back to journal
        </button>
      </div>
    );
  }

  const others = journal.filter((p) => p.id !== post.id).slice(0, 2);

  return (
    <article ref={ref} className="pt-32 sm:pt-40">
      <div className="fixed left-0 top-0 z-[60] h-[2px] w-full bg-transparent">
        <div data-read-bar className="h-full w-full origin-left bg-gradient-to-r from-[#3b6dff] to-[#7cf0c0]" />
      </div>

      <div className="shell max-w-3xl">
        <button
          onClick={() => go('/journal')}
          className="inline-flex items-center gap-2 font-mono text-[0.68rem] text-[#6f7589] transition-colors hover:text-paper"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          journal
        </button>

        <div className="mt-8 flex items-center gap-3">
          <span className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[0.55rem] uppercase tracking-[0.12em] text-[#7cf0c0]/80">
            {post.category}
          </span>
          <span className="font-mono text-[0.62rem] text-[#4b5163]">
            {new Date(post.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })}
          </span>
          <span className="font-mono text-[0.62rem] text-[#4b5163]">· {post.readTime} read</span>
        </div>

        <h1 className="display-md mt-6">{post.title}</h1>
        <p className="lede mt-5">{post.excerpt}</p>

        <div className="mt-12 space-y-6 border-t border-white/[0.08] pt-12">
          {paragraphs.map((p, i) => (
            <p
              key={i}
              data-para
              className={`text-[1rem] leading-[1.75] text-[#b3b8c8] ${
                i === 0
                  ? 'first-letter:float-left first-letter:mr-2 first-letter:text-[3.4rem] first-letter:font-bold first-letter:leading-[0.85] first-letter:text-paper'
                  : ''
              }`}
            >
              {p}
            </p>
          ))}
        </div>

        <div className="mt-16 flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/[0.06] text-[0.7rem] font-semibold">
            CR
          </span>
          <div>
            <p className="text-[0.85rem] font-semibold">Written by the Credix team</p>
            <p className="mt-0.5 text-[0.75rem] text-[#8f95a8]">
              Feedback?{' '}
              <a href="mailto:press@credix.bank" className="link-underline text-[#b3b8c8]">
                press@credix.bank
              </a>
            </p>
          </div>
        </div>

        <div className="mt-16 border-t border-white/[0.08] pt-10">
          <p className="mono-label mb-6">keep reading</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {others.map((p) => (
              <a
                key={p.id}
                href={`/journal/${p.id}`}
                onClickCapture={(e) => {
                  e.preventDefault();
                  go(`/journal/${p.id}`);
                }}
                className="group rounded-2xl border border-white/[0.08] p-5 transition-colors hover:border-white/[0.2] hover:bg-white/[0.03]"
              >
                <span className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[#6f7589]">
                  {p.category}
                </span>
                <span className="mt-2 block text-[0.92rem] font-medium leading-snug">{p.title}</span>
                <span className="mt-3 inline-flex items-center gap-1 text-[0.7rem] text-[#7cf0c0]/80">
                  Read <ArrowUpRight className="h-3 w-3" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};
