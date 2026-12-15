import React, { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useNav, useRouter } from '../lib/router';
import { Wordmark } from './Wordmark';
import type { AccountTier } from '../types';

const links = [
  { label: 'Home', href: '/' },
  { label: 'Product', href: '/product' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Company', href: '/company' },
  { label: 'Journal', href: '/journal' },
  { label: 'Contact', href: '/contact' },
];

const isActive = (path: string, href: string) =>
  href === '/' ? path === '/' : path === href || path.startsWith(`${href}/`);

export const Navbar: React.FC<{ onOpenAccount: (tier?: AccountTier) => void }> = ({
  onOpenAccount,
}) => {
  const { path } = useRouter();
  const go = useNav();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="border-b border-white/[0.07] bg-ink/72 backdrop-blur-xl backdrop-saturate-150">
        <div className="shell flex h-16 items-center justify-between gap-4">
          <a
            href="/"
            aria-label="Credix home"
            onClickCapture={(e) => {
              e.preventDefault();
              setOpen(false);
              go('/');
            }}
          >
            <Wordmark />
          </a>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {links.map((link) => {
              const active = isActive(path, link.href);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  onClickCapture={(e) => {
                    e.preventDefault();
                    go(link.href);
                  }}
                  className={`rounded-full px-3.5 py-2 text-[0.83rem] font-medium transition-colors ${
                    active ? 'bg-white/[0.07] text-paper' : 'text-[#9aa0b3] hover:text-paper'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2 sm:flex">
            <a
              href="/contact"
              onClickCapture={(e) => {
                e.preventDefault();
                go('/contact');
              }}
              className="btn btn-ghost px-4 py-2 text-[0.83rem]"
            >
              Talk to us
            </a>
            <button
              onClick={() => onOpenAccount()}
              className="btn btn-primary px-4 py-2 text-[0.83rem]"
            >
              Open account
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="rounded-full border border-white/15 p-2 sm:hidden"
          >
            {open ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {/* mobile drawer */}
      <div
        className="grid overflow-hidden border-b border-white/10 bg-ink/95 backdrop-blur-xl transition-[grid-template-rows,opacity] duration-[420ms] ease-out sm:hidden"
        style={{ gridTemplateRows: open ? '1fr' : '0fr', opacity: open ? 1 : 0 }}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="px-5 py-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClickCapture={(e) => {
                  e.preventDefault();
                  setOpen(false);
                  go(link.href);
                }}
                className={`block border-b border-white/[0.06] py-3 text-[0.95rem] ${
                  isActive(path, link.href) ? 'font-semibold text-paper' : 'text-[#9aa0b3]'
                }`}
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => {
                setOpen(false);
                onOpenAccount();
              }}
              className="btn btn-primary mt-5 w-full"
            >
              Open account
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
