import React from 'react';
import { useGsapScope } from '../lib/hooks';
import { gsap } from '../lib/gsap';

/**
 * Scroll-driven word reveal: a paragraph whose words light up
 * from dim to full brightness as it moves through the viewport.
 */
export const ScrollStatement: React.FC<{
  text: string;
  className?: string;
  id?: string;
}> = ({ text, className, id }) => {
  const words = text.split(' ');

  const ref = useGsapScope<HTMLParagraphElement>((scope) => {
    const targets = scope.querySelectorAll('[data-stmt-word]');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(targets, { opacity: 1 });
      return;
    }
    gsap.fromTo(
      targets,
      { opacity: 0.14 },
      {
        opacity: 1,
        stagger: 0.12,
        ease: 'none',
        scrollTrigger: {
          trigger: scope,
          start: 'top 78%',
          end: 'bottom 55%',
          scrub: 0.6,
        },
      },
    );
  });

  return (
    <section id={id} className="py-24 sm:py-36">
      <div className="shell">
        <p
          ref={ref}
          className={`mx-auto max-w-4xl text-balance text-center text-[clamp(1.4rem,3.4vw,2.6rem)] font-semibold leading-[1.3] tracking-[-0.03em] ${className ?? ''}`}
        >
          {words.map((w, i) => (
            <span key={i} data-stmt-word className="inline-block">
              {w}
              {i < words.length - 1 ? ' ' : ''}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
};
