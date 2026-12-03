'use client';

// Getting Isle in one click: the download for the visitor's own system, and the others under the arrow beside it.

import {useEffect, useRef, useState, type ReactNode} from 'react';
import {RELEASE} from '@/lib/site';
import {usePlatform, type Platform} from '@/lib/platform';
import {Icon} from './island/widgets';
import {LinuxMark, WindowsMark} from './Marks';

type Choice = {key: string; mark: ReactNode; title: string; note: string; href?: string};

const LINUX = <LinuxMark size={15} />;
const WINDOWS = <WindowsMark size={14} />;

/** Every way to get Isle, each with its file's link (none while that system has no release out yet). */
const CHOICES: Choice[] = [
  {key: 'deb', mark: LINUX, title: 'Linux · .deb', note: 'Ubuntu, Debian', href: RELEASE.linux?.deb},
  {key: 'rpm', mark: LINUX, title: 'Linux · .rpm', note: 'Fedora', href: RELEASE.linux?.rpm},
  {key: 'command', mark: <Icon name="isle-terminal-symbolic" size={14} />, title: 'Linux · one command',
    note: 'Any distribution, GNOME 46–51', href: '#install'},
  {key: 'windows', mark: WINDOWS, title: 'Windows · setup', note: 'Windows 11, 64-bit', href: RELEASE.windows?.setup},
];

/** The button's own choice for the visitor's system: the file it takes, or none when there is no build for it. */
function own({os, fedora}: Platform): {mark: ReactNode; label: string; href: string} | null {
  if (os === 'windows' && RELEASE.windows?.setup)
    return {mark: WINDOWS, label: 'Download for Windows', href: RELEASE.windows.setup};
  const file = fedora ? RELEASE.linux?.rpm : RELEASE.linux?.deb;
  if (os === 'linux' && file)
    return {mark: LINUX, label: 'Download for Linux', href: file};
  return null;
}

export function Download() {
  const platform = usePlatform();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const mine = own(platform);

  // Closed by a press anywhere else, and by Esc.
  useEffect(() => {
    if (!open)
      return;
    const away = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node))
        setOpen(false);
    };
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('pointerdown', away);
      document.removeEventListener('keydown', key);
    };
  }, [open]);

  return (
    <div ref={box} className="relative inline-flex shrink-0">
      <a href={mine?.href ?? '#install'}
        className="inline-flex items-center gap-2 whitespace-nowrap rounded-l-full bg-white py-3 pl-5 pr-4 text-[14.5px] font-semibold text-black transition-opacity hover:opacity-90">
        {mine?.mark}
        {mine?.label ?? 'Get Isle free'}
      </a>
      <button type="button" aria-expanded={open} aria-label="Every download" onClick={() => setOpen(o => !o)}
        className="inline-flex items-center rounded-r-full border-l border-black/10 bg-white py-3 pl-3 pr-4 text-black transition-opacity hover:opacity-90">
        <span className={`inline-flex transition-transform duration-300 ${open ? 'rotate-180' : ''}`}>
          <Icon name="isle-chevron-down-symbolic" size={11} />
        </span>
      </button>
      {open && (
        <div className="absolute left-1/2 top-full z-30 mt-2 w-[min(360px,calc(100vw-32px))] -translate-x-1/2 rounded-[18px] bg-[#1c1c1f]/95 p-1.5 text-left shadow-[0_20px_60px_rgba(0,0,0,.55)] backdrop-blur-xl hairline">
          <ul>
            {CHOICES.map(c => {
              const body = (
                <>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center text-white/85">{c.mark}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[14px] font-medium text-white">{c.title}</span>
                    <span className="block text-[12.5px] text-white/50">{c.note}</span>
                  </span>
                  <span className={`shrink-0 text-[10.5px] font-semibold uppercase tracking-[0.08em] ${c.href ? 'text-white/45' : 'text-[#ffb44d]'}`}>
                    {c.href ? 'Available' : 'Soon'}
                  </span>
                </>
              );
              return (
                <li key={c.key}>
                  {c.href ? (
                    <a href={c.href} onClick={() => setOpen(false)}
                      className="flex items-center gap-3 rounded-[12px] px-2.5 py-2 transition-colors hover:bg-white/[.07]">{body}</a>
                  ) : (
                    <span aria-disabled className="flex items-center gap-3 rounded-[12px] px-2.5 py-2 opacity-60">{body}</span>
                  )}
                </li>
              );
            })}
          </ul>
          <p className="border-t border-white/[.08] px-2.5 pb-1.5 pt-2.5 text-[12px] text-white/40">
            Isle {RELEASE.version} · free and open source
          </p>
        </div>
      )}
    </div>
  );
}
