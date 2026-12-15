import React from 'react';
import { PageHero } from '../PageHero';
import { scrollTo } from '../../lib/smoothScroll';

const sections = [
  {
    title: 'Privacy',
    updated: '12 Nov 2026',
    body: [
      'We collect what an account needs to exist: your name, contact details, identity documents and the transaction records the law requires us to keep. We do not sell personal data, and we do not share it with advertising networks.',
      'Data is stored encrypted at rest in EU and US regions and retained for seven years after account closure, which is the statutory minimum in our operating markets. You can request an export or deletion of non-statutory data at any time from the app settings.',
    ],
  },
  {
    title: 'Terms of service',
    updated: '12 Nov 2026',
    body: [
      'Credix is a financial technology company, not a bank. Banking services are provided by partner institutions. By opening an account you agree to their deposit agreement in addition to these terms.',
      'Accounts may be closed by either party with no notice period. Funds are returned to a verified external account within three business days. Fees, where they exist, are listed on the pricing page and never charged retroactively.',
    ],
  },
  {
    title: 'Licensing',
    updated: '12 Nov 2026',
    body: [
      'Credix Financial Inc. operates under money transmitter licences in the jurisdictions it serves, with partner-bank sponsorship for deposit-taking. A current licence list is available on request from legal@credix.bank.',
      'Investment products in Investor vaults are offered through a registered broker-dealer, are not FDIC insured, and may lose value.',
    ],
  },
  {
    title: 'Accessibility',
    updated: '12 Nov 2026',
    body: [
      'We target WCAG 2.2 AA across the web app and documentation. Keyboard navigation, visible focus states and reduced-motion support are treated as baseline requirements, not enhancements.',
      'If something is unusable for you, tell us at support@credix.bank and we will treat it as a bug, not a feature request.',
    ],
  },
];

export const Legal: React.FC = () => (
  <>
    <PageHero
      index="06 / legal"
      lines={['The fine print,', 'fine.']}
      lede="Privacy, terms, licensing and accessibility, written to be read rather than survived."
      meta={[
        { label: 'last updated', value: '12 Nov 2026' },
        { label: 'entity', value: 'Credix Financial Inc.' },
        { label: 'questions', value: 'legal@credix.bank' },
        { label: 'version', value: 'v4.2' },
      ]}
    />

    <section className="pb-24">
      <div className="shell grid gap-12 lg:grid-cols-[220px_1fr]">
        <nav aria-label="On this page" className="hidden lg:block">
          <div className="sticky top-28 border-l border-white/[0.08]">
            {sections.map((s) => (
              <a
                key={s.title}
                href={`#${s.title.toLowerCase().replace(/\s+/g, '-')}`}
                onClickCapture={(e) => {
                  e.preventDefault();
                  scrollTo(`#${s.title.toLowerCase().replace(/\s+/g, '-')}`, -110);
                }}
                className="block border-l border-transparent py-2 pl-4 text-[0.8rem] text-[#8f95a8] transition-colors hover:border-[#7cf0c0] hover:text-paper"
              >
                {s.title}
              </a>
            ))}
          </div>
        </nav>

        <div className="max-w-2xl space-y-16">
          {sections.map((s) => (
            <section key={s.title} id={s.title.toLowerCase().replace(/\s+/g, '-')} className="scroll-mt-28">
              <div className="flex items-baseline justify-between gap-4 border-b border-white/[0.08] pb-3">
                <h2 className="text-[1.15rem] font-bold tracking-tight">{s.title}</h2>
                <span className="font-mono text-[0.6rem] text-[#4b5163]">{s.updated}</span>
              </div>
              <div className="mt-5 space-y-4">
                {s.body.map((p, i) => (
                  <p key={i} className="text-[0.9rem] leading-[1.75] text-[#a8adbe]">
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}

          <p className="mono-label border-t border-white/[0.08] pt-6">
            demo site · not a real financial institution · all content is illustrative
          </p>
        </div>
      </div>
    </section>
  </>
);
