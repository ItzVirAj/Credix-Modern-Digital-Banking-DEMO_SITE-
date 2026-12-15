import React, { useEffect, useRef } from 'react';
import { X, CheckCircle2, ShieldCheck, CreditCard, ArrowRight, ArrowUpRight } from 'lucide-react';
import type { AccountTier } from '../types';
import { plans } from '../content/data';
import { lockScroll } from '../lib/smoothScroll';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  initialEmail?: string;
  initialTier?: AccountTier;
}

const tierLabels: Record<AccountTier, string> = {
  personal: 'Personal',
  business: 'Business',
  investor: 'Investor',
};

const tierBlurb: Record<AccountTier, string> = {
  personal: 'Everyday spending, saving and sending.',
  business: 'Global treasury for teams that move fast.',
  investor: 'Wealth vaults and automated portfolios.',
};

export const AccountModal: React.FC<Props> = ({ isOpen, onClose, initialEmail = '', initialTier }) => {
  const [step, setStep] = React.useState<'form' | 'success'>('form');
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState(initialEmail);
  const [tier, setTier] = React.useState<AccountTier>(initialTier ?? 'personal');
  const [busy, setBusy] = React.useState(false);

  const cardRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setEmail(initialEmail);
    if (initialTier) setTier(initialTier);
    lockScroll(true);

    returnFocus.current = document.activeElement as HTMLElement;
    const focusTimer = window.setTimeout(() => firstFieldRef.current?.focus(), 80);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      // keep Tab inside the dialog
      if (e.key === 'Tab' && cardRef.current) {
        const focusables = cardRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);

    return () => {
      document.removeEventListener('keydown', onKey);
      window.clearTimeout(focusTimer);
      lockScroll(false);
      returnFocus.current?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, initialEmail, initialTier]);

  if (!isOpen) return null;

  const close = () => {
    onClose();
    window.setTimeout(() => setStep('form'), 220);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    window.setTimeout(() => {
      setBusy(false);
      setStep('success');
    }, 750);
  };

  const plan = plans.find((p) => p.id === tier)!;
  const field =
    'w-full rounded-xl border border-white/[0.1] bg-white/[0.04] px-4 py-3 text-[0.88rem] text-paper placeholder:text-[#5f6577] transition-colors focus:border-[#3b6dff] focus:bg-white/[0.06] focus:outline-none';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-modal-title"
      className="fixed inset-0 z-[70] flex items-end justify-center bg-black/75 backdrop-blur-md sm:items-center sm:p-4"
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div
        ref={cardRef}
        className="relative flex max-h-[92svh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-white/[0.13] bg-[#0c0e14] shadow-[0_40px_100px_-24px_rgba(0,0,0,0.95)] sm:max-h-[88svh] sm:rounded-3xl"
      >
        {/* top hairline highlight */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />

        <button
          onClick={close}
          aria-label="Close dialog"
          className="absolute right-4 top-4 z-20 rounded-full border border-white/[0.08] bg-white/[0.05] p-2 text-[#9aa0b3] transition-colors hover:bg-white/[0.12] hover:text-paper"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid flex-1 overflow-y-auto sm:grid-cols-[0.85fr_1.15fr]">
          {/* ── summary rail ─────────────────────────────────────── */}
          <aside className="relative hidden flex-col justify-between overflow-hidden border-r border-white/[0.07] p-8 sm:flex">
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
              <div className="absolute -left-16 top-0 h-64 w-64 rounded-full bg-[#2a49d6]/25 blur-[80px]" />
              <div className="absolute bottom-0 right-0 h-40 w-40 rounded-full bg-[#7cf0c0]/8 blur-[70px]" />
            </div>

            <div>
              <p className="mono-label">open an account</p>
              <h3 className="mt-4 text-[1.6rem] font-extrabold leading-[1.05] tracking-[-0.035em]">
                A minute now,
                <br />
                a bank account
                <br />
                after.
              </h3>
              <p className="mt-4 text-[0.82rem] leading-relaxed text-[#8f95a8]">
                {tierBlurb[tier]}
              </p>

              <div className="mt-7 flex items-baseline gap-1.5 border-t border-white/[0.08] pt-6">
                <span className="text-[2rem] font-extrabold leading-none tracking-[-0.04em] tabular-nums">
                  ${plan.price}
                </span>
                <span className="text-[0.72rem] text-[#6f7589]">
                  {plan.price === 0 ? 'forever' : plan.unit}
                </span>
              </div>

              <ul className="mt-5 space-y-2.5">
                {plan.features.slice(0, 4).map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[0.76rem] text-[#b3b8c8]">
                    <CheckCircle2 className="mt-px h-3.5 w-3.5 shrink-0 text-[#7cf0c0]" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-8 flex items-center gap-2 text-[0.68rem] text-[#6f7589]">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#7cf0c0]" />
              FDIC insured to $250,000
            </p>
          </aside>

          {/* ── form / success ───────────────────────────────────── */}
          <div className="p-6 sm:p-8">
            {step === 'form' ? (
              <>
                <h2
                  id="account-modal-title"
                  className="text-[1.45rem] font-bold tracking-[-0.025em]"
                >
                  Open your account
                </h2>
                <p className="mt-1.5 text-[0.82rem] leading-relaxed text-[#8f95a8]">
                  Two fields and you’re in. No branch visit, no paperwork to print.
                </p>

                <form onSubmit={submit} className="mt-7 space-y-6">
                  <fieldset>
                    <legend className="mono-label mb-2.5">account type</legend>
                    <div className="grid grid-cols-3 gap-2">
                      {(Object.keys(tierLabels) as AccountTier[]).map((t) => {
                        const p = plans.find((pl) => pl.id === t)!;
                        const active = tier === t;
                        return (
                          <button
                            type="button"
                            key={t}
                            onClick={() => setTier(t)}
                            aria-pressed={active}
                            className={`relative rounded-xl border p-3 text-left transition-all ${
                              active
                                ? 'border-[#3b6dff]/70 bg-[#3b6dff]/12 shadow-[0_0_0_3px_rgba(59,109,255,0.09)]'
                                : 'border-white/[0.1] bg-white/[0.025] hover:border-white/[0.22]'
                            }`}
                          >
                            <span
                              className={`block text-[0.76rem] font-semibold ${
                                active ? 'text-paper' : 'text-[#b3b8c8]'
                              }`}
                            >
                              {tierLabels[t]}
                            </span>
                            <span className="mt-0.5 block text-[0.62rem] text-[#6f7589]">
                              {p.price === 0 ? 'Free' : `$${p.price}/mo`}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="space-y-4">
                    <div>
                      <label htmlFor="acct-name" className="mono-label mb-1.5 block">
                        full legal name
                      </label>
                      <input
                        ref={firstFieldRef}
                        id="acct-name"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Morgan"
                        className={field}
                      />
                    </div>

                    <div>
                      <label htmlFor="acct-email" className="mono-label mb-1.5 block">
                        email address
                      </label>
                      <input
                        id="acct-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@example.com"
                        className={field}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={busy}
                    className="btn btn-primary w-full py-3 disabled:opacity-70"
                  >
                    {busy ? (
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink border-t-transparent" />
                    ) : (
                      <>
                        Create account
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>

                  <p className="text-center text-[0.68rem] leading-relaxed text-[#5f6577]">
                    Demo only. Nothing is submitted anywhere and no real account is created.
                  </p>
                </form>
              </>
            ) : (
              <div className="flex h-full flex-col justify-center py-4 text-center">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-[#7cf0c0]/30 bg-[#7cf0c0]/12">
                  <CheckCircle2 className="h-7 w-7 text-[#7cf0c0]" />
                </div>

                <h2 id="account-modal-title" className="mt-5 text-[1.45rem] font-extrabold tracking-tight">
                  You’re in
                </h2>
                <p className="mx-auto mt-2 max-w-sm text-[0.84rem] leading-relaxed text-[#a8adbe]">
                  Welcome to Credix, <strong className="text-paper">{name || 'Member'}</strong>. Your{' '}
                  {tierLabels[tier]} card is live and ready for Apple Pay.
                </p>

                <div className="relative mx-auto mt-7 w-full max-w-[280px] overflow-hidden rounded-2xl bg-gradient-to-tr from-[#1d2f7a] via-[#2b4bd0] to-[#63b8ff] p-5 text-left text-white shadow-xl">
                  <div className="mb-9 flex items-center justify-between">
                    <span className="text-[0.68rem] font-extrabold tracking-[0.24em]">CREDIX</span>
                    <CreditCard className="h-5 w-5 opacity-80" />
                  </div>
                  <div className="mb-4 font-mono text-[0.78rem] tracking-[0.18em]">
                    •••• •••• •••• 8842
                  </div>
                  <div className="flex justify-between text-[0.6rem] uppercase tracking-wider text-blue-100">
                    <span className="max-w-[60%] truncate">{name || 'Alex Morgan'}</span>
                    <span>exp 09/31</span>
                  </div>
                </div>

                <div className="mt-7 flex flex-col gap-2">
                  <button onClick={close} className="btn btn-primary w-full">
                    Back to the site
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setStep('form')}
                    className="text-[0.72rem] text-[#6f7589] transition-colors hover:text-paper"
                  >
                    Open another account
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
