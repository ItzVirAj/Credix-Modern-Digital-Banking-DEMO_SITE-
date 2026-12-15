import React from 'react';
import { useGsapScope } from '../lib/hooks';
import { gsap } from '../lib/gsap';

interface CounterProps {
  value: number;
  suffix?: string;
  decimals?: number;
  className?: string;
}

/** Counts up once when scrolled into view. */
export const Counter: React.FC<CounterProps> = ({ value, suffix = '', decimals, className }) => {
  const dp = decimals ?? (Number.isInteger(value) ? 0 : String(value).split('.')[1]?.length || 1);

  const ref = useGsapScope<HTMLSpanElement>(
    (el) => {
      const node = el as HTMLElement;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        node.textContent = value.toFixed(dp) + suffix;
        return;
      }
      const obj = { n: 0 };
      node.textContent = (0).toFixed(dp) + suffix;
      gsap.to(obj, {
        n: value,
        duration: 1.9,
        ease: 'power2.out',
        scrollTrigger: { trigger: node, start: 'top 88%', once: true },
        onUpdate: () => {
          node.textContent = obj.n.toFixed(dp) + suffix;
        },
      });
    },
    [value, suffix, dp],
  );

  return <span ref={ref} className={className} aria-label={`${value}${suffix}`} />;
};
