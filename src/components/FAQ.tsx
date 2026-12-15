import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import type { FaqItem } from '../types';
import { useGsapScope } from '../lib/hooks';
import { gsap } from '../lib/gsap';

export const FAQ: React.FC<{ items: FaqItem[]; id?: string; title?: string; index?: string }> = ({
  items,
  id = 'faq',
  title = 'Questions, answered plainly.',
  index = 'faq',
}) => {
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);

  const ref = useGsapScope((scope) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.from(scope.querySelectorAll('[data-faq-row]'), {
      y: 24,
      opacity: 0,
      duration: 0.8,
      ease: 'expo.out',
      stagger: 0.06,
      scrollTrigger: { trigger: scope, start: 'top 82%', once: true },
    });
  });

  return (
    <section id={id} ref={ref} className="py-24 sm:py-28">
      <div className="shell grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="mono-label">{index}</p>
          <h2 className="display-md mt-4 max-w-xs">{title}</h2>
          <p className="mt-4 text-[0.85rem] text-[#8f95a8]">
            Still stuck? <a href="mailto:support@credix.bank" className="link-underline text-paper">support@credix.bank</a> answers
            around the clock.
          </p>
        </div>

        <div className="border-t border-white/[0.08]">
          {items.map((item) => {
            const isOpen = open === item.id;
            return (
              <div key={item.id} data-faq-row className="border-b border-white/[0.08]">
                <h3>
                  <button
                    onClick={() => setOpen(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-white"
                  >
                    <span className="text-[0.95rem] font-medium">{item.question}</span>
                    <Plus
                      className={`h-4 w-4 shrink-0 text-[#6f7589] transition-transform duration-300 ${
                        isOpen ? 'rotate-45 text-[#7cf0c0]' : ''
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={`faq-panel-${item.id}`}
                  className="grid transition-all duration-[400ms] ease-out"
                  style={{
                    gridTemplateRows: isOpen ? '1fr' : '0fr',
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-6 text-[0.88rem] leading-relaxed text-[#8f95a8]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
