'use client';

// Getting it, on either system: on Linux one command, a log out and a look up; on Windows a setup, run, and a look
// up. The visitor's own system is the tab first shown.

import {useEffect, useState, type ReactNode} from 'react';
import {usePlatform} from '@/lib/platform';
import {REPO, RELEASE} from '@/lib/site';
import {INSTALL} from '../InstallCommand';
import {LinuxMark, WindowsMark} from '../Marks';
import {Icon} from '../island/widgets';
import {Reveal, Stagger, type From} from '../Reveal';
import {Chapter, Glow, Headline, Lede} from '../Type';

const OTHER = [
  {label: '.deb · Ubuntu, Debian', href: RELEASE.linux?.deb ?? RELEASE.download},
  {label: '.rpm · Fedora', href: RELEASE.linux?.rpm ?? RELEASE.download},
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
      className="group flex w-full flex-col items-stretch gap-3 rounded-[14px] bg-black p-3 text-left ring-1 ring-white/10 transition-colors hover:ring-white/20 sm:flex-row sm:items-center sm:py-2 sm:pl-4 sm:pr-2">
      <code className="min-w-0 flex-1 whitespace-pre-wrap break-all font-mono text-[12.5px] leading-relaxed text-white/85 sm:overflow-x-auto sm:whitespace-nowrap sm:break-normal sm:text-[13.5px] sm:[scrollbar-width:none]">
        <span className="text-white/35">$ </span>{INSTALL}
      </code>
      <span className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-[10px] px-3 py-2 sm:py-1.5 text-[12.5px] font-semibold transition-colors ${copied ? 'bg-[#30d158] text-black' : 'bg-white text-black'}`}>
        <Icon name={copied ? 'isle-check-symbolic' : 'isle-clipboard'} size={12} />
        {copied ? 'Copied' : 'Copy'}
      </span>
    </button>
  );
}

type Step = {title: string; body: string; extra?: ReactNode; from: From};

const LINUX_STEPS: Step[] = [
  {title: 'Run one command', body: 'No root, no compiler, nothing to clone.', extra: <Command />, from: 'up'},
  {title: 'Log out and back in', body: 'GNOME loads new extensions at login.', from: 'left'},
  {title: 'Look up', body: 'Hover the clock. Super+I to ask, Super+V for your calendar.', from: 'right'},
];

/** The Windows setup's button: its file, or word that it comes with Isle's next release while none is out. */
function Setup() {
  const setup = RELEASE.windows?.setup;
  return setup ? (
    <a href={setup}
      className="inline-flex items-center justify-center gap-2 self-start justify-self-start rounded-full bg-white px-5 py-3 text-[14.5px] font-semibold text-black transition-opacity hover:opacity-90 lg:self-center lg:justify-self-end">
      <WindowsMark size={14} /> Download Isle {RELEASE.windows?.version} for Windows
    </a>
  ) : (
    <span className="inline-flex items-center justify-center gap-2 self-start justify-self-start rounded-full bg-white/[.06] px-5 py-3 text-[14.5px] font-semibold text-white/55 hairline lg:self-center lg:justify-self-end">
      <WindowsMark size={14} /> Isle for Windows is coming soon
    </span>
  );
}

const WINDOWS_STEPS: Step[] = [
  {title: 'Download the setup', body: 'For Windows 11, 64-bit. About 4 MB.', extra: <Setup />, from: 'up'},
  {title: 'Open it', body: 'It installs for you alone, with no administrator, and starts Isle. While Isle is not signed yet, Windows may ask first: More info, then Run anyway.', from: 'left'},
  {title: 'Look up', body: 'Point at the top of the screen. Win+Alt+I to ask. Isle updates itself from then on.', from: 'right'},
];

const SYSTEMS = [
  {key: 'linux', label: 'Linux', mark: <LinuxMark size={14} />},
  {key: 'windows', label: 'Windows', mark: <WindowsMark size={13} />},
] as const;

export function Install() {
  const {os} = usePlatform();
  const [system, setSystem] = useState<'linux' | 'windows'>('linux');
  // The visitor's own system first, once the browser has said which.
  useEffect(() => {
    if (os === 'windows')
      setSystem('windows');
  }, [os]);
  const steps = system === 'windows' ? WINDOWS_STEPS : LINUX_STEPS;
  return (
    <section className="pt-24 sm:pt-44">
      <Chapter id="install" label="Get Isle" />
      <div className="mx-auto max-w-[1100px] px-4 pt-14 sm:px-6 sm:pt-24">
        <div className="mx-auto max-w-[860px] text-center">
          <Headline lead="Up and running" dim="in a minute." className="text-[40px] sm:text-[60px]" />
          <Reveal from="blur" delay={300}>
            <Lede className="mx-auto mt-5 max-w-[520px]">
              On Linux with GNOME 46 to 51, and on Windows 11.
            </Lede>
            <div role="tablist" aria-label="Your system" className="mt-7 inline-flex rounded-full bg-white/[.05] p-1 hairline">
              {SYSTEMS.map(s => (
                <button key={s.key} type="button" role="tab" aria-selected={system === s.key} onClick={() => setSystem(s.key)}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-[14px] font-semibold transition-colors ${system === s.key ? 'bg-white text-black' : 'text-white/65 hover:text-white'}`}>
                  {s.mark} {s.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <ol key={system} className="relative isolate mt-14 grid grid-cols-1 gap-4 md:grid-cols-2">
          <Glow className="inset-x-[15%] -inset-y-10" />
          {steps.map((s, i) => (
            <Reveal as="li" from={s.from} key={s.title} delay={i * 100}
              className={`pane flex min-w-0 flex-col rounded-[24px] p-6 sm:p-7 ${s.extra ? 'md:col-span-2' : ''}`}>
              <div className={s.extra ? 'grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)] lg:items-center lg:gap-10' : ''}>
                <div>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/[.08] text-[13px] font-semibold text-white/80">{i + 1}</span>
                  <h3 className="mt-4 text-[20px] font-semibold tracking-[-0.03em] text-white">{s.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-white/55">{s.body}</p>
                </div>
                {s.extra}
              </div>
            </Reveal>
          ))}
        </ol>

        {system === 'linux' && (
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Reveal from="fade" delay={200} as="span" className="text-[13px] text-white/40">Also as</Reveal>
            <Stagger from="scale" delay={250} step={70} className="flex flex-wrap justify-center gap-2">
              {OTHER.map(o => (
                <a key={o.label} href={o.href}
                  className="rounded-full bg-white/[.05] px-3.5 py-1.5 text-[13px] font-medium text-white/75 transition-colors hairline hover:bg-white/[.1] hover:text-white">{o.label}</a>
              ))}
            </Stagger>
          </div>
        )}
      </div>
    </section>
  );
}
