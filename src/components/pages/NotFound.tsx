import React from 'react';
import { useNav } from '../../lib/router';

export const NotFound: React.FC = () => {
  const go = useNav();

  return (
    <section className="relative flex min-h-[80svh] items-center overflow-hidden pt-24">
      <div aria-hidden className="absolute inset-0 -z-10 grid-lines opacity-60" />
      <div className="shell text-center">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.3em] text-[#6f7589]">404</p>
        <h1 className="display-xl mt-6">
          Off the
          <br />
          <span className="bg-gradient-to-r from-[#7fa2ff] to-[#7cf0c0] bg-clip-text text-transparent">
            ledger.
          </span>
        </h1>
        <p className="lede mx-auto mt-6 text-center">
          This page doesn’t exist, or it moved without telling us. Either way, your money is still
          where you left it.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button onClick={() => go('/')} className="btn btn-primary w-full sm:w-auto">
            Back home
          </button>
          <button onClick={() => go('/contact')} className="btn btn-ghost w-full sm:w-auto">
            Report a broken link
          </button>
        </div>
      </div>
    </section>
  );
};
