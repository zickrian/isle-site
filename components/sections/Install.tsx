'use client';

// How to install: a terminal running the one command, as Isle's installer prints it, beside the steps.

import {useEffect, useRef, useState, type ReactNode} from 'react';
import {INSTALL} from '../InstallCommand';
import {Icon} from '../island/widgets';
import {Reveal} from '../Reveal';
import {AppIcon, type Tint} from '../AppIcon';

const REPO = 'https://github.com/zickrian/isle';

/** What get.sh and install.sh print, line by line, after the command. */
const OUTPUT: {text: string; kind: 'step' | 'plain' | 'gap' | 'done'}[] = [
  {text: '==> Finding the release', kind: 'step'},
  {text: '==> Downloading isle-1.2.1-x86_64-linux.tar.gz', kind: 'step'},
  {text: 'Log out and back in once so GNOME Shell loads the new extension.', kind: 'done'},
  {text: '', kind: 'gap'},
  {text: 'Voice assistant (optional): press Super+I and Set up, or run ~/.local/bin/isle-setup-voice once.', kind: 'plain'},
  {text: 'To check it, run ~/.local/bin/isled --doctor; to remove Isle, run ~/.local/bin/isle-uninstall.', kind: 'plain'},
];

function Terminal() {
  const ref = useRef<HTMLDivElement>(null);
  const [typed, setTyped] = useState(0);
  const [lines, setLines] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const el = ref.current!;
    let timers: ReturnType<typeof setTimeout>[] = [];
    const run = () => {
      timers.forEach(clearTimeout);
      timers = [];
      setTyped(0);
      setLines(0);
      for (let i = 1; i <= INSTALL.length; i++)
        timers.push(setTimeout(() => setTyped(i), 400 + i * 22));
      const typedAt = 400 + INSTALL.length * 22;
      OUTPUT.forEach((_, i) => timers.push(setTimeout(() => setLines(i + 1), typedAt + 500 + i * (i < 2 ? 700 : 260))));
    };
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        run();
        io.disconnect();
      }
    }, {threshold: 0.4});
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  const copy = () => navigator.clipboard?.writeText(INSTALL).then(() => {
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }).catch(() => {});

  return (
    <div ref={ref} className="overflow-hidden rounded-[18px] bg-[#0a0a0c] shadow-[0_30px_80px_rgba(0,0,0,.5)] hairline">
      <div className="flex h-11 items-center justify-between border-b border-white/[.06] bg-[#141416] px-4">
        <div className="flex gap-2">
          {[0, 1, 2].map(i => <span key={i} className="h-3 w-3 rounded-full bg-white/[.12]" />)}
        </div>
        <span className="text-[12.5px] font-semibold text-ink-3">you@gnome: ~</span>
        <button type="button" onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[12px] font-semibold text-black transition-opacity hover:opacity-85">
          <Icon name={copied ? 'isle-check-symbolic' : 'isle-clipboard'} size={12} />
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <div className="min-h-[268px] overflow-x-auto px-6 py-5 font-mono text-[12.5px] leading-[1.75] [scrollbar-width:none]">
        <div className="whitespace-pre-wrap break-all">
          <span className="text-[#30d158]">you@gnome</span><span className="text-ink-4">:</span><span className="text-[#0a84ff]">~</span><span className="text-ink-4">$ </span>
          <span className="text-ink">{INSTALL.slice(0, typed)}</span>
          {typed < INSTALL.length && <span className="ml-px inline-block h-[15px] w-[7px] translate-y-[3px] animate-pulse bg-white/80" />}
        </div>
        {OUTPUT.slice(0, lines).map((l, i) => (
          <div key={i} className={`whitespace-pre-wrap ${l.kind === 'step' ? 'font-bold text-ink' : l.kind === 'done' ? 'text-[#30d158]' : 'text-ink-4'}`}>
            {l.text || ' '}
          </div>
        ))}
        {lines >= OUTPUT.length && (
          <div>
            <span className="text-[#30d158]">you@gnome</span><span className="text-ink-4">:</span><span className="text-[#0a84ff]">~</span><span className="text-ink-4">$ </span>
            <span className="inline-block h-[15px] w-[7px] translate-y-[3px] animate-pulse bg-white/80" />
          </div>
        )}
      </div>
    </div>
  );
}

const STEPS: {icon: string; tint: Tint; title: string; body: ReactNode}[] = [
  {icon: 'isle-terminal-symbolic', tint: 'dark', title: 'Run the command', body: <>As yourself, not with sudo. It downloads the latest release, checks it, and installs it for you only.</>},
  {icon: 'isle-reset', tint: 'blue', title: 'Log out and back in', body: <>GNOME Shell loads a new extension at login. On X11 with GNOME 46–48, Alt+F2, <span className="text-ink-2">r</span> and Enter works too.</>},
  {icon: 'isle-sparkle-symbolic', tint: 'indigo', title: 'Rest the pointer on the notch', body: <>That&rsquo;s all. Run the same command again to update; your settings stay as you set them.</>},
];

const OTHER = [
  {label: '.deb for Ubuntu and Debian', href: `${REPO}/releases`},
  {label: '.rpm for Fedora', href: `${REPO}/releases`},
  {label: 'Arch PKGBUILD', href: `${REPO}/tree/main/packaging/aur`},
  {label: 'From source', href: `${REPO}/blob/main/docs/install.md`},
];

export function Install() {
  return (
    <section id="install" className="scroll-mt-20 pt-32 sm:pt-40">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-ink-4">Install</p>
          <h2 className="mt-4 text-[40px] font-semibold leading-[1.05] tracking-[-0.04em] text-ink sm:text-[60px]">One command away.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-[17px] leading-relaxed text-ink-3">
            No root, no compiler, nothing to clone. For GNOME Shell 46 to 51 on a 64-bit Intel or AMD PC.
          </p>
        </Reveal>

        <Reveal className="mx-auto mt-14 max-w-[880px]"><Terminal /></Reveal>

        <ol className="mx-auto mt-12 grid max-w-[880px] gap-8 sm:grid-cols-3 sm:gap-0">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 90} className={`sm:px-7 ${i ? 'sm:border-l sm:border-white/[.08]' : 'sm:pl-0'} ${i === STEPS.length - 1 ? 'sm:pr-0' : ''}`}>
              <AppIcon icon={s.icon} tint={s.tint} size={40} />
              <span className="mt-4 block text-[12px] font-semibold uppercase tracking-[0.1em] text-ink-4">Step {i + 1}</span>
              <span className="mt-1 block text-[17px] font-semibold tracking-[-0.01em] text-ink">{s.title}</span>
              <span className="mt-2 block text-[14px] leading-relaxed text-ink-3">{s.body}</span>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mx-auto mt-12 flex max-w-[880px] flex-wrap items-center justify-center gap-x-2 gap-y-3 border-t border-white/[.06] pt-8">
          <span className="mr-2 text-[13px] text-ink-4">Also as</span>
          {OTHER.map(o => (
            <a key={o.label} href={o.href} className="rounded-full bg-white/[.05] px-3.5 py-1.5 text-[13px] font-medium text-ink-2 transition-colors hairline hover:bg-white/[.1] hover:text-white">{o.label}</a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
