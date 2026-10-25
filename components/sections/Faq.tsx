'use client';

import {useState, type ReactNode} from 'react';
import {INSTALL} from '../InstallCommand';
import {Icon} from '../island/widgets';
import {Reveal} from '../Reveal';
import {Headline} from './Features';
import {SUPPORT} from './Footer';

const Code = ({children}: {children: ReactNode}) => (
  <code className="rounded-md bg-white/[.07] px-1.5 py-0.5 font-mono text-[13px] text-ink-2">{children}</code>
);

const QUESTIONS: {q: string; a: ReactNode}[] = [
  {q: 'What is Isle?', a: <>A GNOME Shell extension that turns the centre of the top bar into a black notch. At rest it shows the time and what is going on: a song, a timer, a call or a recording. Rest the pointer on it and it opens into pages for music, notifications, focus, reminders, the shelf, the calendar and AI usage.</>},
  {q: 'Which computers does it work on?', a: <>GNOME Shell 46 to 51 on a 64-bit Intel or AMD PC: Ubuntu 24.04 to 26.10, Fedora 40 to 45, Debian 13 and Arch, among others. Check yours with <Code>gnome-shell --version</Code>.</>},
  {q: 'How do I install it?', a: <>Run <Code>{INSTALL}</Code> in a terminal as yourself (not with sudo), then log out and back in. No root, no compiler and no cloning. Each release also has a .deb, an .rpm and an Arch PKGBUILD.</>},
  {q: 'Is it free?', a: <>Yes. Isle is free and open source under the GPL-3.0-or-later licence. The code is on GitHub. If you would like to give something back, you can <a className="text-ink-2 underline decoration-white/20 underline-offset-4 hover:decoration-white/60" href={SUPPORT}>buy me a coffee</a>.</>},
  {q: 'Which AI does the assistant use?', a: <>The one you already use: Claude Code, Codex or Antigravity, signed in with your own account. Isle finds whichever is installed, and one you install later too. Speech is recognised on your computer, in English or Indonesian.</>},
  {q: 'Will the assistant change things without asking?', a: <>No. The AI only answers. Anything that changes your computer is a command you see in full, with what to know about it (your password, a script from the web, removing files), and it runs only when you press Run. Hidden folders like <Code>.ssh</Code> are never read.</>},
  {q: 'Does it send my data anywhere?', a: <>There is no server and no telemetry. Your clipboard, reminders, events and chats stay in <Code>~/.local/share/isle</Code>. It goes online only for lyrics and cover art, your Claude plan&rsquo;s usage, a daily check for a new version, the speech model (once), and the AI you picked.</>},
  {q: 'Will it slow my computer down?', a: <>Its service uses about 10 MB of memory and no CPU while idle, with no polling. Closed and idle, the island draws no frames at all.</>},
  {q: 'How do I update or remove it?', a: <>Run the install command again to update; your settings stay. To remove it, run <Code>~/.local/bin/isle-uninstall</Code> rather than the Extensions app&rsquo;s Remove button, so its service and hooks go too.</>},
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="scroll-mt-20 pt-32 sm:pt-40">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <Reveal>
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-ink-4">FAQ</p>
          <Headline plain="Questions," italic="answered." className="mt-4 text-[44px] sm:text-[60px]" />
          <p className="mt-5 max-w-sm text-[16px] leading-relaxed text-ink-3">
            Something else? Open an issue on <a className="text-ink-2 underline decoration-white/20 underline-offset-4 hover:decoration-white/60" href="https://github.com/zickrian/isle/issues">GitHub</a>.
          </p>
        </Reveal>
        <Reveal delay={100} className="divide-y divide-white/[.08] border-y border-white/[.08]">
          {QUESTIONS.map((item, i) => {
            const on = open === i;
            return (
              <div key={item.q}>
                <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left text-[17px] font-semibold tracking-[-0.01em] text-ink transition-colors hover:text-white">
                  {item.q}
                  <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/[.06] transition-transform duration-300 ${on ? 'rotate-45' : ''}`}>
                    <Icon name="isle-plus-symbolic" size={12} />
                  </span>
                </button>
                <div className="grid transition-[grid-template-rows] duration-300 ease-out" style={{gridTemplateRows: on ? '1fr' : '0fr'}}>
                  <div className="overflow-hidden">
                    <p className="pb-6 pr-10 text-[15px] leading-relaxed text-ink-3">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
