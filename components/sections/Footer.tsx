import type {ReactNode} from 'react';
import {InstallCommand} from '../InstallCommand';
import {Reveal} from '../Reveal';
import {GitHubMark} from './Hero';

const REPO = 'https://github.com/zickrian/isle';

const COLUMNS: {title: string; links: {label: string; href: string}[]}[] = [
  {title: 'Product', links: [
    {label: 'Live demo', href: '#demo'},
    {label: 'Features', href: '#features'},
    {label: 'FAQ', href: '#faq'},
    {label: 'Install', href: '#install'},
  ]},
  {title: 'Resources', links: [
    {label: 'Installation guide', href: `${REPO}/blob/main/docs/install.md`},
    {label: 'Releases', href: `${REPO}/releases`},
    {label: 'Changelog', href: `${REPO}/blob/main/CHANGELOG.md`},
    {label: 'D-Bus API', href: `${REPO}/blob/main/docs/dbus-api.md`},
  ]},
  {title: 'Project', links: [
    {label: 'Source code', href: REPO},
    {label: 'Report an issue', href: `${REPO}/issues`},
    {label: 'Contributing', href: `${REPO}/blob/main/CONTRIBUTING.md`},
    {label: 'Security', href: `${REPO}/blob/main/SECURITY.md`},
  ]},
];

export function Footer() {
  return (
    <footer className="mt-32 sm:mt-40">
      <section id="install" className="mx-auto max-w-[1200px] scroll-mt-24 px-4 sm:px-6">
        <Reveal className="grid gap-10 rounded-[32px] bg-[#0c0c0e] p-7 hairline sm:p-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-ink-4">Install</p>
            <h2 className="mt-4 text-[36px] font-semibold leading-[1.05] tracking-[-0.04em] text-ink sm:text-[48px]">Put it at the top of your screen.</h2>
            <p className="mt-4 max-w-md text-[16px] leading-relaxed text-ink-3">
              One command, installed for you only: no root, no compiler, nothing to clone. Run it again to update.
            </p>
          </div>
          <div className="flex min-w-0 flex-col gap-5">
            <Step n={1} title="Run this in a terminal">
              <InstallCommand />
            </Step>
            <Step n={2} title="Log out and back in">
              <p className="text-[14px] leading-relaxed text-ink-4">GNOME Shell loads a new extension at login. On X11 with GNOME 46–48, <span className="text-ink-3">Alt+F2</span>, <span className="text-ink-3">r</span> and Enter works too.</p>
            </Step>
          </div>
        </Reveal>
      </section>

      <div className="relative mt-28 border-t border-white/[.08] bg-[#09090b]">
        <Notch />
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid gap-12 pb-14 pt-20 md:grid-cols-[1.3fr_2fr]">
            <div className="max-w-sm">
              <a href="#" className="inline-flex items-center gap-2.5 text-[20px] font-semibold tracking-[-0.045em] text-ink">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/icon.svg" width={26} height={26} alt="" />
                Isle.
              </a>
              <p className="mt-4 text-[14px] leading-relaxed text-ink-4">
                A notch-style island for the GNOME desktop, with the AI you already use.
              </p>
              <a href={REPO} className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/[.06] px-4 py-2 text-[13px] font-semibold text-ink-2 transition-colors hairline hover:bg-white/[.1] hover:text-white">
                <GitHubMark size={14} /> zickrian/isle
              </a>
            </div>
            <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
              {COLUMNS.map(col => (
                <div key={col.title}>
                  <h3 className="text-[12px] font-semibold uppercase tracking-[0.1em] text-ink-4">{col.title}</h3>
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {col.links.map(l => (
                      <li key={l.label}>
                        <a href={l.href} className="text-[14px] text-ink-3 transition-colors hover:text-white">{l.label}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-3 border-t border-white/[.06] py-7 text-[12.5px] text-ink-4 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 zickrian · GPL-3.0-or-later</p>
            <p>Inter (OFL) · Logos via Simple Icons (CC0) · Bot after bloub (MIT)</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function Step({n, title, children}: {n: number; title: string; children: ReactNode}) {
  return (
    <div className="flex gap-4">
      <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1c1c1e] text-[13px] font-semibold text-ink-2 hairline">{n}</span>
      <div className="min-w-0 flex-1">
        <p className="mb-2.5 text-[15px] font-semibold text-ink">{title}</p>
        {children}
      </div>
    </div>
  );
}

/** Isle's notch hanging from the footer's top edge, as it hangs from the top bar. */
function Notch() {
  return (
    <div aria-hidden className="absolute -top-px left-1/2 -translate-x-1/2">
      <svg width="246" height="33" viewBox="0 0 246 33" className="block">
        <path d="M0 0H246A7 7 0 0 0 239 7V22A10 10 0 0 1 229 32H17A10 10 0 0 1 7 22V7A7 7 0 0 0 0 0Z" fill="#000" />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center pb-px text-[14px] font-semibold tracking-[-0.02em] text-white">Isle.</span>
    </div>
  );
}
