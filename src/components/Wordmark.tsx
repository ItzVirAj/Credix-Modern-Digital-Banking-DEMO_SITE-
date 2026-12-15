import React from 'react';

export const Wordmark: React.FC<{ compact?: boolean; className?: string }> = ({
  compact,
  className,
}) => (
  <span className={`flex items-center gap-2.5 ${className ?? ''}`}>
    <span className="relative grid h-7 w-7 place-items-center overflow-hidden rounded-[9px] bg-paper">
      <span className="absolute inset-x-[-20%] top-1/2 h-[1.5px] -translate-y-1/2 rotate-[-38deg] bg-ink" />
      <span className="absolute inset-x-[-20%] top-1/2 h-[1.5px] -translate-y-1/2 rotate-[38deg] bg-ink" />
    </span>
    {!compact && (
      <span className="text-[1.05rem] font-extrabold tracking-[-0.03em] text-paper">credix</span>
    )}
  </span>
);
