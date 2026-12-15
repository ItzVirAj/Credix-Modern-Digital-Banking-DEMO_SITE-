import React from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Coffee,
  Gift,
  HelpCircle,
  Music2,
  Plane,
  RotateCcw,
  ShoppingBag,
  Users,
  Wallet,
  Zap,
} from 'lucide-react';

export const BalanceCard: React.FC<{ className?: string }> = ({ className }) => (
  <div
    className={`relative overflow-hidden rounded-[22px] p-5 text-white ${className ?? ''}`}
    style={{
      background:
        'radial-gradient(120% 140% at 12% 8%, #4a7bff 0%, #2b47c9 42%, #131a3c 100%)',
      boxShadow: '0 28px 60px -24px rgba(30,60,200,0.75)',
    }}
  >
    <div
      aria-hidden
      className="pointer-events-none absolute -right-14 -top-16 h-44 w-44 rounded-full opacity-30"
      style={{ background: 'radial-gradient(circle, #cfe0ff 0%, transparent 65%)' }}
    />
    <div className="flex items-start justify-between">
      <div>
        <p className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-blue-100/70">
          total balance
        </p>
        <p className="mt-1.5 text-[1.7rem] font-bold leading-none tracking-tight tabular-nums">
          $48,219<span className="text-blue-200/60">.40</span>
        </p>
      </div>
      <span className="rounded-full bg-white/15 px-2.5 py-1 text-[0.6rem] font-semibold tracking-wide backdrop-blur">
        USD
      </span>
    </div>

    <div className="mt-6 flex items-end justify-between">
      <div>
        <p className="font-mono text-[0.58rem] tracking-[0.18em] text-blue-100/60">
          •••• •••• •••• 8842
        </p>
        <p className="mt-1 text-[0.7rem] font-semibold tracking-wide text-blue-50/90">ALEX MORGAN</p>
      </div>
      <svg width="34" height="22" viewBox="0 0 34 22" aria-hidden>
        <circle cx="12" cy="11" r="9" fill="#fff" opacity=".9" />
        <circle cx="22" cy="11" r="9" fill="#fff" opacity=".55" />
      </svg>
    </div>
  </div>
);

const txs = [
  { id: 1, name: 'Blue Bottle Coffee', cat: 'Food & drink', amount: -6.5, icon: Coffee },
  { id: 2, name: 'Spotify', cat: 'Subscription', amount: -11.99, icon: Music2 },
  { id: 3, name: 'Salary · Northwind', cat: 'Income', amount: 6400, icon: ArrowDownLeft },
  { id: 4, name: 'Muji', cat: 'Shopping', amount: -42.1, icon: ShoppingBag },
  { id: 5, name: 'Lufthansa', cat: 'Travel', amount: -318.4, icon: Plane },
];

const fmt = (n: number) =>
  `${n < 0 ? '−' : '+'}$${Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2 })}`;

export const TransactionList: React.FC<{ compact?: boolean }> = ({ compact }) => (
  <ul className={compact ? 'divide-y divide-white/[0.06]' : 'space-y-2'}>
    {txs.slice(0, compact ? 4 : 5).map((t) => {
      const Icon = t.icon;
      const positive = t.amount > 0;
      return (
        <li
          key={t.id}
          className="group flex items-center gap-3 rounded-xl px-1 py-2.5 transition-colors hover:bg-white/[0.035]"
        >
          <span
            className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border ${
              positive
                ? 'border-[#7cf0c0]/25 bg-[#7cf0c0]/10 text-[#7cf0c0]'
                : 'border-white/10 bg-white/[0.05] text-[#b3b8c8]'
            }`}
          >
            <Icon className="h-4 w-4" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[0.82rem] font-medium text-paper">{t.name}</span>
            <span className="block text-[0.68rem] text-[#6f7589]">{t.cat}</span>
          </span>
          <span
            className={`shrink-0 font-mono text-[0.74rem] tabular-nums ${
              positive ? 'text-[#7cf0c0]' : 'text-[#b3b8c8]'
            }`}
          >
            {fmt(t.amount)}
          </span>
        </li>
      );
    })}
  </ul>
);

/** Inline SVG area chart with a gradient fill. */
export const SpendChart: React.FC<{ height?: number; className?: string }> = ({
  height = 96,
  className,
}) => {
  const gradientId = React.useId();
  const points = [18, 32, 26, 44, 38, 58, 50, 72, 62, 84, 76, 96];
  const w = 240;
  const h = 100;
  const step = w / (points.length - 1);
  const path = points
    .map((p, i) => {
      const x = i * step;
      const y = h - (p / 100) * h;
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="none"
      className={className}
      style={{ height }}
      aria-hidden
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b6dff" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#3b6dff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${path} L${w},${h} L0,${h} Z`} fill={`url(#${gradientId})`} />
      <path d={path} fill="none" stroke="#7fa2ff" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
};

/** A browser-chrome framed app window used as the hero/product mockup. */
export const AppWindow: React.FC<{ children: React.ReactNode; className?: string; title?: string }> = ({
  children,
  className,
  title = 'credix.app / overview',
}) => (
  <div
    className={`overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0d0f16] ${
      className ?? ''
    }`}
    style={{ boxShadow: '0 40px 90px -30px rgba(0,0,0,0.9)' }}
  >
    <div className="flex items-center gap-2 border-b border-white/[0.07] bg-white/[0.02] px-3.5 py-2.5">
      <span className="h-2 w-2 rounded-full bg-[#ff5f57]/70" />
      <span className="h-2 w-2 rounded-full bg-[#febc2e]/70" />
      <span className="h-2 w-2 rounded-full bg-[#28c840]/70" />
      <span className="ml-3 truncate font-mono text-[0.62rem] text-[#5f6577]">{title}</span>
    </div>
    {children}
  </div>
);

/** Compact "quick actions" strip used inside dashboard mocks. */
export const QuickActions: React.FC = () => (
  <div className="grid grid-cols-4 gap-2">
    {[
      { label: 'Send', icon: ArrowUpRight },
      { label: 'Request', icon: ArrowDownLeft },
      { label: 'Top up', icon: Zap },
      { label: 'Shop', icon: ShoppingBag },
    ].map(({ label, icon: Icon }) => (
      <button
        key={label}
        type="button"
        tabIndex={-1}
        className="flex flex-col items-center gap-1.5 rounded-xl border border-white/[0.07] bg-white/[0.03] py-2.5 text-[0.62rem] text-[#9aa0b3] transition-colors hover:bg-white/[0.07] hover:text-paper"
      >
        <Icon className="h-3.5 w-3.5" />
        {label}
      </button>
    ))}
  </div>
);

/** A phone bezel with a status bar and dynamic island. Content goes inside. */
export const PhoneFrame: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className,
}) => (
  <div
    className={`relative rounded-[46px] border border-white/[0.16] bg-[#05060a] p-[9px] ${
      className ?? ''
    }`}
    style={{ boxShadow: '0 50px 100px -40px rgba(0,0,0,0.95), 0 0 0 1px rgba(255,255,255,0.05) inset' }}
  >
    <div className="relative overflow-hidden rounded-[38px] bg-[#08090e]">
      {/* status bar */}
      <div className="relative z-10 flex items-center justify-between px-6 pt-3 pb-1 font-mono text-[0.58rem] font-semibold text-paper/90">
        <span>9:41</span>
        <span className="flex items-center gap-1">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-paper/80" />
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-paper/50" />
          <span aria-hidden className="h-2.5 w-4 rounded-[2px] border border-paper/70 p-px">
            <span className="block h-full w-2/3 rounded-[1px] bg-paper/80" />
          </span>
        </span>
      </div>
      {/* dynamic island */}
      <div aria-hidden className="absolute left-1/2 top-2.5 z-20 h-[20px] w-[74px] -translate-x-1/2 rounded-full bg-black" />
      {children}
    </div>
  </div>
);

/** Mini avatar cluster used by social-proof chips. */
export const AvatarStack: React.FC<{ count?: number }> = ({ count = 3 }) => {
  const people = [
    { i: 'MK', c: '#3b6dff' },
    { i: 'RS', c: '#7cf0c0' },
    { i: 'AO', c: '#f0a3c0' },
    { i: 'JD', c: '#f0c37c' },
  ].slice(0, count);

  return (
    <div className="flex -space-x-2">
      {people.map((p) => (
        <span
          key={p.i}
          className="grid h-6 w-6 place-items-center rounded-full border border-[#12141d] text-[0.5rem] font-bold text-ink"
          style={{ background: p.c }}
        >
          {p.i}
        </span>
      ))}
    </div>
  );
};

/** The phone screen shown in the hero: greeting, limit card, shortcuts. */
export const PhoneScreen: React.FC = () => (
  <div className="px-4 pb-5 pt-3">
    <div className="text-center">
      <h3 className="text-[0.98rem] font-extrabold leading-tight tracking-[-0.02em] text-paper">
        Quick &amp; easy to fund
        <br />
        your dreams
      </h3>
      <p className="mt-1 text-[0.6rem] text-[#8a90a6]">We’re ready to set you up in no time.</p>
    </div>

    {/* limit card */}
    <div
      className="relative mt-4 overflow-hidden rounded-[20px] p-3.5"
      style={{
        background: 'radial-gradient(130% 130% at 20% 0%, #2f56e8 0%, #16225a 46%, #0a0d1c 100%)',
        boxShadow: '0 20px 40px -18px rgba(30,60,200,0.8)',
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-40"
        style={{ background: 'radial-gradient(circle, #8fb0ff 0%, transparent 68%)' }}
      />
      <p className="text-center font-mono text-[0.48rem] uppercase tracking-[0.16em] text-blue-100/60">
        available to spend
      </p>
      <p className="mt-1 text-center text-[1.42rem] font-extrabold leading-none tracking-tight text-white tabular-nums">
        $10,000,000
      </p>

      <div className="mt-3 grid grid-cols-3 gap-1.5 border-t border-white/[0.12] pt-2.5">
        {[
          { icon: Users, k: '3–12', v: 'month terms' },
          { icon: Wallet, k: 'Easy', v: 'access' },
          { icon: Zap, k: 'Instant', v: 'decision' },
        ].map(({ icon: Icon, k, v }) => (
          <div key={k} className="text-center">
            <Icon className="mx-auto h-3 w-3 text-blue-200/70" />
            <p className="mt-1 text-[0.52rem] font-semibold leading-none text-white">{k}</p>
            <p className="mt-0.5 text-[0.42rem] leading-none text-blue-100/50">{v}</p>
          </div>
        ))}
      </div>
      <p className="mt-2 text-center text-[0.4rem] leading-tight text-blue-100/35">
        No hidden fees · cancel anytime
      </p>
    </div>

    {/* shortcuts */}
    <div className="mt-4 grid grid-cols-4 gap-1">
      {[
        { icon: Gift, label: 'Referral' },
        { icon: RotateCcw, label: 'Redeem' },
        { icon: Wallet, label: 'Cash' },
        { icon: HelpCircle, label: 'Help' },
      ].map(({ icon: Icon, label }) => (
        <div key={label} className="flex flex-col items-center gap-1.5">
          <span className="grid h-8 w-8 place-items-center rounded-full border border-white/[0.08] bg-white/[0.04]">
            <Icon className="h-3.5 w-3.5 text-[#f0a3c0]" />
          </span>
          <span className="text-[0.46rem] text-[#7f8598]">{label}</span>
        </div>
      ))}
    </div>

    <p className="mt-4 text-center text-[0.46rem] leading-tight text-[#5a6073]">
      Log in to get exclusive offers for you
    </p>

    <button
      type="button"
      tabIndex={-1}
      className="mt-2.5 w-full rounded-full bg-paper py-2 text-[0.6rem] font-bold text-ink"
    >
      Apply now
    </button>
  </div>
);

/** Small glassy pill used by the hero for live-status captions. */
export const StatusPill: React.FC<{ label: string; children: React.ReactNode }> = ({
  label,
  children,
}) => (
  <div className="rounded-xl border border-white/[0.12] bg-[#12141d]/90 px-3.5 py-2.5 backdrop-blur-md">
    <p className="font-mono text-[0.52rem] uppercase tracking-[0.16em] text-[#5f6577]">{label}</p>
    <div className="mt-0.5 text-[0.7rem] font-semibold text-paper">{children}</div>
  </div>
);
