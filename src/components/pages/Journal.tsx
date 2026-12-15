import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PageHero } from '../PageHero';
import { journal } from '../../content/data';
import { useNav } from '../../lib/router';
import { useGsapScope } from '../../lib/hooks';
import { gsap } from '../../lib/gsap';

const categories = ['All', 'Research', 'Design', 'Engineering', 'Opinion'];

export const Journal: React.FC = () => {
  const go = useNav();
  const [filter, setFilter] = useState('All');

  const ref = useGsapScope(
    (scope) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      gsap.from(scope.querySelectorAll('[data-post]'), {
        y: 28,
        opacity: 0,
        duration: 0.8,
        ease: 'expo.out',
        stagger: 0.06,
      });
    },
    [filter],
  );

  const posts = filter === 'All' ? journal : journal.filter((p) => p.category === filter);

  return (
    <>
      <PageHero
        index="04 / journal"
        lines={['Notes on money,', 'made readable.']}
        lede="Research, design rationale and engineering write-ups from the team. No thought leadership, no listicles."
        meta={[
          { label: 'posts', value: `${journal.length} published` },
          { label: 'cadence', value: 'Roughly monthly' },
          { label: 'topics', value: 'Research · Design · Engineering' },
          { label: 'contact', value: 'press@credix.bank' },
        ]}
      />

      <section ref={ref} className="pb-24">
        <div className="shell">
          <div className="flex flex-wrap gap-2 border-b border-white/[0.08] pb-6">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                aria-pressed={filter === c}
                className={`rounded-full border px-3.5 py-1.5 text-[0.75rem] font-medium transition-colors ${
                  filter === c
                    ? 'border-transparent bg-paper text-ink'
                    : 'border-white/10 text-[#9aa0b3] hover:border-white/25 hover:text-paper'
                }`}
              >
                {c}
              </button>
            ))}
            <span className="ml-auto self-center font-mono text-[0.62rem] text-[#4b5163]">
              {posts.length} {posts.length === 1 ? 'entry' : 'entries'}
            </span>
          </div>

          <div className="mt-2">
            {posts.map((post, i) => (
              <article key={post.id} data-post className="border-b border-white/[0.08]">
                <a
                  href={`/journal/${post.id}`}
                  onClickCapture={(e) => {
                    e.preventDefault();
                    go(`/journal/${post.id}`);
                  }}
                  className="group grid gap-4 py-9 sm:grid-cols-[auto_1fr_auto] sm:items-baseline sm:gap-8"
                >
                  <span className="font-mono text-[0.62rem] text-[#4b5163]">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <span>
                    <span className="flex items-center gap-3">
                      <span className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[0.55rem] uppercase tracking-[0.12em] text-[#7cf0c0]/80">
                        {post.category}
                      </span>
                      <span className="font-mono text-[0.6rem] text-[#4b5163]">{post.readTime}</span>
                    </span>
                    <span className="mt-3 block max-w-2xl text-[clamp(1.1rem,2.1vw,1.55rem)] font-semibold leading-snug tracking-[-0.025em] transition-colors group-hover:text-white">
                      {post.title}
                    </span>
                    <span className="mt-2.5 block max-w-xl text-[0.84rem] leading-relaxed text-[#8f95a8]">
                      {post.excerpt}
                    </span>
                  </span>

                  <span className="flex items-center gap-4 font-mono text-[0.62rem] text-[#6f7589] sm:flex-col sm:items-end sm:gap-2">
                    <span>
                      {new Date(post.date).toLocaleDateString('en-GB', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#7cf0c0]" />
                  </span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
