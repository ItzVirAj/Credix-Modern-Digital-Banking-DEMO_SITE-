import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Wordmark } from './Wordmark';
import { useNav } from '../lib/router';

const columns: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: 'Product',
    links: [
      { label: 'Overview', href: '/product' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Security', href: '/product#security' },
      { label: 'Wearables', href: '/product#wearables' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/company' },
      { label: 'Careers', href: '/company#careers' },
      { label: 'Press', href: '/company#press' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Journal', href: '/journal' },
      { label: 'FAQ', href: '/pricing#faq' },
      { label: 'Status', href: '/product#status' },
      { label: 'Legal', href: '/legal' },
    ],
  },
];

export const Footer: React.FC = () => {
  const go = useNav();
  const [clock, setClock] = useState('');

  useEffect(() => {
    const tick = () =>
      setClock(
        new Date().toLocaleTimeString('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          timeZone: 'UTC',
        }),
      );
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <footer className="relative mt-32 border-t border-white/[0.08] bg-[#08090d]">
      <div className="shell pt-16 pb-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Wordmark />
            <p className="mt-5 max-w-xs text-[0.9rem] leading-relaxed text-[#8f95a8]">
              Modern banking for people who move between countries, currencies and devices
              without thinking about it.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-2">
              <a
                href="/contact"
                onClickCapture={(e) => {
                  e.preventDefault();
                  go('/contact');
                }}
                className="btn btn-ghost py-2 px-4 text-[0.8rem]"
              >
                Contact us
              </a>
              <a
                href="mailto:hello@credix.bank"
                className="btn btn-ghost py-2 px-4 text-[0.8rem]"
              >
                hello@credix.bank
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="mono-label mb-4">{col.title.toLowerCase()}</h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        onClickCapture={(e) => {
                          e.preventDefault();
                          go(link.href);
                        }}
                        className="link-underline text-[0.87rem] text-[#b3b8c8] hover:text-paper transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 overflow-hidden select-none" aria-hidden="true">
          <div className="text-[clamp(4.5rem,18vw,15rem)] font-extrabold leading-[0.8] tracking-[-0.06em] text-white/[0.055]">
            credix
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/[0.07] pt-6 text-[0.73rem] text-[#6f7589] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>© {new Date().getFullYear()} Viraj Mane. All rights reserved.</span>
            <a
              href="/legal"
              onClickCapture={(e) => {
                e.preventDefault();
                go('/legal');
              }}
              className="hover:text-[#b3b8c8] transition-colors"
            >
              Privacy & terms
            </a>
            <span className="hidden sm:inline">FDIC insured up to $250,000</span>
          </div>
          <div className="flex items-center gap-5">
            <span className="font-mono tabular-nums">{clock} UTC</span>
            <a
              href="/journal"
              onClickCapture={(e) => {
                e.preventDefault();
                go('/journal');
              }}
              className="inline-flex items-center gap-1 hover:text-[#b3b8c8] transition-colors"
            >
              Journal
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
