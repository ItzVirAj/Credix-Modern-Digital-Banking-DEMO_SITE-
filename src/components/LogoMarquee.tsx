import React from 'react';
import { partners } from '../content/data';

export const LogoMarquee: React.FC<{ label?: string }> = ({
  label = 'Trusted by teams at',
}) => {
  const row = [...partners, ...partners];

  return (
    <div className="relative overflow-hidden border-b border-white/[0.06] py-10">
      <p className="mono-label mb-7 text-center">{label}</p>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent sm:w-40" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent sm:w-40" />
      <div className="flex overflow-hidden">
        <div className="animate-marquee items-center gap-14 sm:gap-20">
          {row.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="whitespace-nowrap text-[1.05rem] font-semibold tracking-[-0.02em] text-white/25 transition-colors duration-300 hover:text-white/70"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
