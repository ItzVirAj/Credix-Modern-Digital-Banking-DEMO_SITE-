import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { useGsapScope } from '../lib/hooks';
import { gsap } from '../lib/gsap';
import { AvatarStack, PhoneFrame, PhoneScreen, StatusPill } from './Mocks';
import { useNav } from '../lib/router';
import type { AccountTier } from '../types';

const proofs = ['FDIC insured to $250k', '0% FX markup', 'No monthly fee'];

export const Hero: React.FC<{ onOpenAccount: (tier?: AccountTier) => void }> = ({
  onOpenAccount,
}) => {
  const go = useNav();

  const ref = useGsapScope((scope) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap
      .timeline({ defaults: { ease: 'expo.out' } })
      .from('[data-hero-kicker]', { opacity: 0, y: 14, duration: 0.7 })
      .from('[data-hero-line]', { yPercent: 130, duration: 1.2, stagger: 0.1 }, 0.1)
      .from('[data-hero-fade]', { opacity: 0, y: 18, duration: 0.85, stagger: 0.09 }, 0.4)
      .from(
        '[data-hero-phone]',
        { opacity: 0, y: 70, rotateX: 12, transformPerspective: 1400, duration: 1.5 },
        0.25,
      )
      .from('[data-hero-chip]', { opacity: 0, scale: 0.94, duration: 0.9, stagger: 0.14 }, 0.85);

    // Idle float runs on `y` only; the entrance touched opacity/scale, so the
    // two never compete for the same transform channel.
    scope.querySelectorAll('[data-float]').forEach((el, i) => {
      gsap.to(el, {
        y: gsap.utils.random(-12, -5),
        duration: gsap.utils.random(3.2, 4.8),
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        delay: 1.5 + i * 0.3,
      });
    });

    // Parallax uses yPercent while the entrance used y, so the two don't
    // overwrite each other on the same transform component.
    gsap.to('[data-hero-phone]', {
      yPercent: -9,
      ease: 'none',
      scrollTrigger: { trigger: scope, start: 'top top', end: 'bottom top', scrub: true },
    });

    gsap.to('[data-hero-copy]', {
      opacity: 0.12,
      yPercent: -8,
      ease: 'none',
      scrollTrigger: { trigger: scope, start: 'top top', end: '62% top', scrub: true },
    });
  });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden pt-32 pb-20 lg:flex lg:min-h-[100svh] lg:items-center lg:pt-28 lg:pb-24"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-lines opacity-60" />
        <div className="absolute right-[-10%] top-[6%] h-[620px] w-[620px] rounded-full bg-[#2a49d6]/20 blur-[140px]" />
        <div className="absolute bottom-[-24%] left-[-8%] h-[380px] w-[380px] rounded-full bg-[#7cf0c0]/6 blur-[120px]" />
      </div>

      <div className="shell grid w-full items-center gap-16 lg:grid-cols-12 lg:gap-8">
        {/* ── Copy column ───────────────────────────────────────────── */}
        <div className="lg:col-span-6 xl:col-span-6" data-hero-copy>
          <div
            data-hero-kicker
            className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-white/[0.035] py-1.5 pl-2 pr-3.5 text-[0.72rem] backdrop-blur"
          >
            <span className="grid h-5 w-5 place-items-center rounded-full bg-[#7cf0c0]/15">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7cf0c0]" />
            </span>
            <span className="text-[#a8adbe]">Credix 2.0</span>
            <span aria-hidden className="h-3 w-px bg-white/12" />
            <span className="font-medium text-paper">Instant global accounts</span>
          </div>

          <h1 className="mt-8 text-[clamp(2.6rem,5.6vw,5rem)] font-extrabold leading-[0.98] tracking-[-0.045em]">
            {/* The visual lines are split for the mask reveal, so screen readers
                (and copied text) get one clean sentence instead of fragments. */}
            <span className="sr-only">Banking at the speed of you.</span>
            <span aria-hidden="true">
              {/* pb keeps g/y descenders inside the clip; the negative margin
                  cancels the extra height so the lines still sit tight. */}
              <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                <span data-hero-line className="block will-change-transform">
                  Banking at the
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                <span data-hero-line className="block will-change-transform">
                  speed of you.
                </span>
              </span>
            </span>
          </h1>

          <p
            data-hero-fade
            className="mt-7 max-w-[46ch] text-[1.02rem] leading-[1.65] text-[#a8adbe]"
          >
            Instant transfers, twelve currencies and a ledger you can actually read — on web, on
            iOS, and on your wrist.
          </p>

          <div data-hero-cta className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button onClick={() => onOpenAccount()} className="btn btn-primary">
              Open an account
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <button onClick={() => go('/product')} className="btn btn-ghost">
              See how it works
            </button>
          </div>

          {/* proof row — hairline separated, no icons competing with the CTAs */}
          <ul
            data-hero-fade
            className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[0.76rem] text-[#8a90a6]"
          >
            {proofs.map((p, i) => (
              <li key={p} className="flex items-center gap-5">
                {i > 0 && <span aria-hidden className="h-3 w-px bg-white/12" />}
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3 w-3 text-[#7cf0c0]" strokeWidth={3} />
                  {p}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Device column ─────────────────────────────────────────── */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto w-full max-w-[320px] sm:max-w-[340px] lg:max-w-none">
            {/* glow + dot field */}
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-square w-[125%] -translate-x-1/2 -translate-y-1/2 rounded-full lg:w-[115%]"
              style={{
                background:
                  'radial-gradient(circle, rgba(59,109,255,0.5) 0%, rgba(59,109,255,0.16) 44%, transparent 70%)',
                filter: 'blur(52px)',
              }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-square w-[104%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40"
              style={{
                backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.55) 1px, transparent 1px)',
                backgroundSize: '15px 15px',
                maskImage: 'radial-gradient(circle, black 12%, transparent 66%)',
                WebkitMaskImage: 'radial-gradient(circle, black 12%, transparent 66%)',
              }}
            />

            <div
              data-hero-phone
              className="relative mx-auto w-[268px] will-change-transform sm:w-[300px]"
            >
              <PhoneFrame>
                <PhoneScreen />
              </PhoneFrame>
            </div>

            {/* Chips only appear once the column is wide enough to hold them
                beside the device instead of on top of its screen. */}
            <div
              data-hero-chip
              data-float
              className="absolute left-0 top-16 hidden items-center gap-2.5 rounded-xl border border-white/[0.12] bg-[#12141d]/92 px-3 py-2 backdrop-blur-md lg:flex"
              style={{ boxShadow: '0 20px 44px -20px rgba(0,0,0,0.9)' }}
            >
              <AvatarStack />
              <div>
                <p className="text-[0.64rem] font-semibold leading-none text-paper">5K+ users</p>
                <p className="mt-1 text-[0.6rem] leading-none text-[#8a90a6]">rated 4.9</p>
              </div>
            </div>

            {/* approval chip — right, lower */}
            <div
              data-hero-chip
              data-float
              className="absolute right-0 top-[44%] hidden w-[150px] rounded-xl border border-white/[0.12] bg-[#12141d]/92 p-3 backdrop-blur-md lg:block"
              style={{ boxShadow: '0 20px 44px -20px rgba(0,0,0,0.9)' }}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-[0.6rem] font-medium leading-snug text-[#b3b8c8]">
                  Account approved
                </p>
                <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#7cf0c0]">
                  <Check className="h-2.5 w-2.5 text-ink" strokeWidth={3.5} />
                </span>
              </div>
              <p className="mt-4 text-[1rem] font-bold leading-none tracking-tight tabular-nums">
                $2,000
              </p>
              <p className="mt-1 text-[0.54rem] text-[#6f7589]">instant limit</p>
            </div>

            {/* transfer chip — left, lower */}
            <div
              data-hero-chip
              data-float
              className="absolute bottom-12 left-0 hidden lg:block"
              style={{ filter: 'drop-shadow(0 20px 44px rgba(0,0,0,0.9))' }}
            >
              <StatusPill label="instant transfer">
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#7cf0c0]" />
                  Settled in 0ms
                </span>
              </StatusPill>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
