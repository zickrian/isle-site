'use client';

// How to install: the one command, large enough to read and copy, and the other ways to get it.

import {useState} from 'react';
import {INSTALL} from '../InstallCommand';
import {Icon} from '../island/widgets';
import {Reveal} from '../Reveal';
import {Headline} from './Features';

const REPO = 'https://github.com/zickrian/isle';

const OTHER = [
  {label: '.deb · Ubuntu, Debian', href: `${REPO}/releases`},
  {label: '.rpm · Fedora', href: `${REPO}/releases`},
  {label: 'PKGBUILD · Arch', href: `${REPO}/tree/main/packaging/aur`},
  {label: 'From source', href: `${REPO}/blob/main/docs/install.md`},
];

function Command() {
  const [copied, setCopied] = useState(false);
  const copy = () => navigator.clipboard?.writeText(INSTALL).then(() => {
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }).catch(() => {});
  return (
    <button type="button" onClick={copy} aria-label="Copy the install command"
      className="group mx-auto flex w-full max-w-[860px] items-center gap-4 rounded-full bg-white/[.06] py-2.5 pl-6 pr-2.5 text-left transition-colors hairline hover:bg-white/[.09]">
      <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-[13px] text-white/85 [scrollbar-width:none] sm:text-[15px]">
        <span className="text-white/35">$ </span>{INSTALL}
      </code>
      <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${copied ? 'bg-[#30d158] text-black' : 'bg-white text-black'}`}>
        <Icon name={copied ? 'isle-check-symbolic' : 'isle-clipboard'} size={13} />
        {copied ? 'Copied' : 'Copy'}
      </span>
    </button>
  );
}

export function Install() {
  return (
    <section id="install" className="scroll-mt-20 pt-32 sm:pt-44">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Headline plain="One command" italic="away." className="text-[48px] sm:text-[80px]" />
          <p className="mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-white/60">
            Run it as yourself, then log out and back in. No root, no compiler, nothing to clone. For GNOME Shell 46 to 51 on a 64-bit Intel or AMD PC.
          </p>
        </Reveal>

        <Reveal delay={100} className="mt-12"><Command /></Reveal>

        <Reveal delay={160} className="mx-auto mt-8 flex max-w-[860px] flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <span className="text-[13px] text-white/40">Also available as</span>
          <div className="flex flex-wrap justify-center gap-2">
            {OTHER.map(o => (
              <a key={o.label} href={o.href}
                className="rounded-full bg-white/[.05] px-3.5 py-1.5 text-[13px] font-medium text-white/75 transition-colors hairline hover:bg-white/[.1] hover:text-white">{o.label}</a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
