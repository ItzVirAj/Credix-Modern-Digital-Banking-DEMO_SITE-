import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, MessageSquare } from 'lucide-react';
import { PageHero } from '../PageHero';
import { FAQ } from '../FAQ';
import { contactChannels, faqs, offices } from '../../content/data';
import { useGsapScope } from '../../lib/hooks';
import { gsap } from '../../lib/gsap';

export const Contact: React.FC = () => {
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', topic: 'Support', message: '' });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    window.setTimeout(() => {
      setBusy(false);
      setSent(true);
    }, 700);
  };

  const ref = useGsapScope((scope) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.from(scope.querySelectorAll('[data-channel]'), {
      x: -18,
      opacity: 0,
      duration: 0.8,
      ease: 'expo.out',
      stagger: 0.08,
      scrollTrigger: { trigger: scope, start: 'top 78%', once: true },
    });
    gsap.from(scope.querySelector('[data-form]'), {
      y: 36,
      opacity: 0,
      duration: 1,
      ease: 'expo.out',
      scrollTrigger: { trigger: scope, start: 'top 78%', once: true },
    });
  });

  const field =
    'w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[0.88rem] text-paper placeholder:text-[#5f6577] transition-colors focus:border-[#3b6dff] focus:outline-none';

  return (
    <>
      <PageHero
        index="05 / contact"
        lines={['Talk to a', 'person.']}
        lede="No ticket maze. Support replies around the clock, and the people who answer can actually fix things."
        meta={[
          { label: 'support hours', value: '24/7, all regions' },
          { label: 'median first reply', value: 'Under 4 minutes' },
          { label: 'offices', value: 'NYC · Berlin · SG' },
          { label: 'press', value: 'press@credix.bank' },
        ]}
      />

      <section ref={ref} className="pb-24">
        <div className="shell grid gap-12 lg:grid-cols-[0.82fr_1.18fr]">
          {/* Left: channels */}
          <div>
            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {contactChannels.map((c) => (
                <a
                  key={c.id}
                  data-channel
                  href={c.href}
                  className="group flex items-center justify-between gap-4 py-5"
                >
                  <span>
                    <span className="block font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#6f7589]">
                      {c.label}
                    </span>
                    <span className="mt-1 block text-[0.92rem] text-[#c3c8d6] transition-colors group-hover:text-white">
                      {c.value}
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#4b5163] transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#7cf0c0]" />
                </a>
              ))}
            </div>

            <div className="mt-10">
              <p className="mono-label mb-5">offices</p>
              <ul className="space-y-4">
                {offices.map((o) => (
                  <li key={o.id} className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6f7589]" />
                    <span>
                      <span className="block text-[0.86rem] font-medium">{o.city}</span>
                      <span className="block text-[0.76rem] text-[#8f95a8]">{o.address}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
              <div className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#7cf0c0]" />
                <p className="text-[0.8rem] font-medium">Support desk is open</p>
              </div>
              <p className="mt-1.5 text-[0.76rem] text-[#8f95a8]">
                Current median first reply: 3m 41s. Emergency card freeze: instant, in the app.
              </p>
            </div>
          </div>

          {/* Right: form */}
          <div data-form className="panel p-6 sm:p-9">
            {sent ? (
              <div className="flex min-h-[380px] flex-col items-center justify-center text-center">
                <CheckCircle2 className="h-10 w-10 text-[#7cf0c0]" />
                <h2 className="mt-5 text-xl font-bold tracking-tight">Message sent</h2>
                <p className="mt-2 max-w-xs text-[0.86rem] leading-relaxed text-[#8f95a8]">
                  Thanks {form.name.split(' ')[0] || 'there'} — we’ll reply to{' '}
                  <span className="text-paper">{form.email}</span> shortly.
                </p>
                <p className="mono-label mt-5">demo only · nothing was really sent</p>
                <button
                  onClick={() => {
                    setSent(false);
                    setForm({ name: '', email: '', topic: 'Support', message: '' });
                  }}
                  className="btn btn-ghost mt-7"
                >
                  Write another
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-5">
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-3.5 w-3.5 text-[#7cf0c0]" />
                  <h2 className="text-[1.05rem] font-bold tracking-tight">Send us a message</h2>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="mono-label mb-1.5 block">
                      your name
                    </label>
                    <input id="c-name" required value={form.name} onChange={set('name')} placeholder="Alex Morgan" className={field} />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="mono-label mb-1.5 block">
                      email
                    </label>
                    <input id="c-email" type="email" required value={form.email} onChange={set('email')} placeholder="alex@example.com" className={field} />
                  </div>
                </div>

                <div>
                  <label htmlFor="c-topic" className="mono-label mb-1.5 block">
                    topic
                  </label>
                  <select id="c-topic" value={form.topic} onChange={set('topic')} className={field}>
                    {['Support', 'Business account', 'Press', 'Careers', 'Something else'].map((t) => (
                      <option key={t} value={t} className="bg-[#0e1017]">
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="c-msg" className="mono-label mb-1.5 block">
                    message
                  </label>
                  <textarea
                    id="c-msg"
                    required
                    rows={6}
                    value={form.message}
                    onChange={set('message')}
                    placeholder="What can we help with?"
                    className={`${field} resize-none`}
                  />
                </div>

                <button type="submit" disabled={busy} className="btn btn-signal w-full py-3 disabled:opacity-70">
                  {busy ? (
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  ) : (
                    <>
                      Send message
                      <ArrowUpRight className="h-4 w-4" />
                    </>
                  )}
                </button>

                <p className="flex items-center justify-center gap-2 text-[0.7rem] text-[#6f7589]">
                  <Mail className="h-3 w-3" />
                  This is a demo form — no data leaves your browser.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      <FAQ items={faqs.slice(0, 4)} id="contact-faq" index="before you write" title="Might already be answered." />
    </>
  );
};
