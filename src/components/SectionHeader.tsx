import React from 'react';

export const SectionHeader: React.FC<{
  index?: string;
  title: string;
  lede?: string;
  align?: 'left' | 'center';
  children?: React.ReactNode;
}> = ({ index, title, lede, align = 'left', children }) => (
  <div
    className={
      align === 'center' ? 'mx-auto max-w-2xl text-center' : 'flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between'
    }
  >
    <div className={align === 'center' ? '' : 'max-w-xl'}>
      {index && <p className="mono-label">{index}</p>}
      <h2 className="display-md mt-4">{title}</h2>
      {lede && <p className="lede mt-4 text-[0.95rem]">{lede}</p>}
    </div>
    {children}
  </div>
);
