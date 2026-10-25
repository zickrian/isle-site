'use client';

import {useEffect, useState} from 'react';
import {GitHubMark} from './Hero';
import {asset} from '@/lib/asset';

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener('scroll', on, {passive: true});
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled ? 'border-b border-white/[.06] bg-black/60 backdrop-blur-xl' : 'border-b border-transparent'}`}>
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between px-4 sm:px-6">
        <a href="#" className="flex items-center gap-2 text-[19px] font-semibold tracking-[-0.045em] text-ink">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset('/icon.svg')} width={22} height={22} alt="" className="rounded-[6px]" />
          Isle.
        </a>
        <nav className="flex items-center gap-1 text-[14px] text-ink-3">
          <a href="#demo" className="hidden rounded-full px-3 py-1.5 transition-colors hover:text-white sm:inline">Demo</a>
          <a href="#features" className="hidden rounded-full px-3 py-1.5 transition-colors hover:text-white sm:inline">Features</a>
          <a href="#faq" className="hidden rounded-full px-3 py-1.5 transition-colors hover:text-white sm:inline">FAQ</a>
          <a href="#install" className="rounded-full px-3 py-1.5 transition-colors hover:text-white">Install</a>
          <a href="https://github.com/zickrian/isle" aria-label="Isle on GitHub"
            className="ml-1 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-black transition-opacity hover:opacity-85">
            <GitHubMark size={14} /> GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}
