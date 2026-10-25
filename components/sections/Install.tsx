'use client';

// How to install: the one command, large enough to read and copy, and the three steps after it.

import {useState, type ReactNode} from 'react';
import {INSTALL} from '../InstallCommand';
import {Icon} from '../island/widgets';
import {Reveal} from '../Reveal';
import {Headline} from './Features';

const REPO = 'https://github.com/zickrian/isle';

const STEPS: {title: string; body: ReactNode}[] = [
  {title: 'Run it', body: <>As yourself, not with sudo. It downloads the latest release, checks it, and installs it for you only.</>},
  {title: 'Log out and back in', body: <>GNOME Shell loads a new extension at login. On X11 with GNOME 46–48, Alt+F2, r and Enter works too.</>},
  {title: 'Rest the pointer on the notch', body: <>That&rsquo;s all. Run the same command again to update; your settings stay as you set them.</>},
];

const OTHER = [
  {label: '.deb for Ubuntu and Debian', href: `${REPO}/releases`},
  {label: '.rpm for Fedora', href: `${REPO}/releases`},
  {label: 'Arch PKGBUILD', href: `${REPO}/tree/main/packaging/aur`},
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
            No root, no compiler, nothing to clone. For GNOME Shell 46 to 51 on a 64-bit Intel or AMD PC.
          </p>
        </Reveal>

        <Reveal delay={100} className="mt-12"><Command /></Reveal>

        <ol className="mx-auto mt-16 grid max-w-[960px] gap-10 sm:grid-cols-3 sm:gap-12">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 90}>
              <span className="block font-serif text-[44px] italic leading-none text-white/35">{i + 1}.</span>
              <span className="mt-4 block text-[18px] font-semibold tracking-[-0.02em] text-white">{s.title}</span>
              <span className="mt-2 block text-[14.5px] leading-relaxed text-white/55">{s.body}</span>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-16 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[14px]">
          <span className="text-white/40">Also as</span>
          {OTHER.map(o => (
            <a key={o.label} href={o.href} className="text-white/70 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white hover:decoration-white/60">{o.label}</a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
