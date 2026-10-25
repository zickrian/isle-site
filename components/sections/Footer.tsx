import {GitHubMark} from './Hero';
import {asset} from '@/lib/asset';
import {Icon} from '../island/widgets';

const REPO = 'https://github.com/zickrian/isle';
/** Where people can buy Isle's maker a coffee. */
export const SUPPORT = 'https://sociabuzz.com/zickrian/tribe';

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
      <div className="relative border-t border-white/[.08] bg-[#09090b]">
        <Notch />
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid gap-12 pb-14 pt-20 md:grid-cols-[1.3fr_2fr]">
            <div className="max-w-sm">
              <a href="#" className="inline-flex items-center gap-2.5 text-[20px] font-semibold tracking-[-0.045em] text-ink">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset('/icon.svg')} width={26} height={26} alt="" />
                Isle.
              </a>
              <p className="mt-4 text-[14px] leading-relaxed text-ink-4">
                A notch-style island for the GNOME desktop, with the AI you already use.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <a href={REPO} className="inline-flex items-center gap-2 rounded-full bg-white/[.06] px-4 py-2 text-[13px] font-semibold text-ink-2 transition-colors hairline hover:bg-white/[.1] hover:text-white">
                  <GitHubMark size={14} /> zickrian/isle
                </a>
                <a href={SUPPORT} className="inline-flex items-center gap-2 rounded-full bg-white/[.06] px-4 py-2 text-[13px] font-semibold text-ink-2 transition-colors hairline hover:bg-white/[.1] hover:text-white">
                  <Icon name="isle-coffee-symbolic" size={14} /> Buy me a coffee
                </a>
              </div>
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
