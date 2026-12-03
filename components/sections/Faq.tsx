'use client';

import {useState, type ReactNode} from 'react';
import {REPO, SUPPORT} from '@/lib/site';
import {INSTALL} from '../InstallCommand';
import {Icon} from '../island/widgets';
import {Reveal, Stagger} from '../Reveal';
import {Chapter, Headline} from '../Type';

const LINK = 'text-ink-2 underline decoration-white/20 underline-offset-4 hover:decoration-white/60';

const Code = ({children}: {children: ReactNode}) => (
  <code className="rounded-md bg-white/[.07] px-1.5 py-0.5 font-mono text-[13px] text-ink-2">{children}</code>
);

const QUESTIONS: {q: string; a: ReactNode}[] = [
  {q: 'What is Isle?', a: <>A black notch at the top of your screen: on Linux a GNOME Shell extension in the centre of the top bar, on Windows 11 an app hanging from the top edge. At rest it shows the time and what is going on: a song, a timer, a call or a recording. Rest the pointer on it and it opens into pages for music, notifications, focus, reminders, the shelf, the calendar, your Bluetooth devices and AI usage.</>},
  {q: 'How do I get the glass look, or the pill?', a: <>In Settings → Island → Look, slide Glass to the clear end for clear glass, and set Shape to Pill for a pill that floats below the top. The black notch stays the default.</>},
  {q: 'Which computers does it work on?', a: <>A 64-bit Intel or AMD PC with Windows 11, or with Linux and GNOME Shell 46 to 51: Ubuntu 24.04 to 26.10, Fedora 40 to 45, Debian 13 and Arch, among others. Check GNOME&rsquo;s with <Code>gnome-shell --version</Code>.</>},
  {q: 'How do I install it?', a: <>On Windows, download the setup from the top of this page and open it: it installs for you alone, no administrator needed. On Linux, run <Code>{INSTALL}</Code> in a terminal as yourself (not with sudo), then log out and back in; each release also has a .deb, an .rpm and an Arch PKGBUILD.</>},
  {q: 'Is it free?', a: <>Yes. Isle is free and open source under the GPL-3.0-or-later licence. The code is on GitHub. If you would like to give something back, you can <a className={LINK} href={SUPPORT}>buy me a coffee</a>.</>},
  {q: 'Which AI does the assistant use?', a: <>The one you already use: Claude Code, Codex (GPT), Grok, opencode, Antigravity (Gemini) or Pi, signed in with your own account; on Windows, Claude Code, Codex or Antigravity. Isle finds whichever is installed, and one you install later too. On Linux, speech is recognised on your computer, in English or Indonesian.</>},
  {q: 'Will the assistant change things without asking?', a: <>No. The AI only answers. Anything that changes your computer is a command you see in full, with what to know about it (your password, a script from the web, removing files), and it runs only when you press Run. Hidden folders like <Code>.ssh</Code> are never read.</>},
  {q: 'Does it send my data anywhere?', a: <>There is no server and no telemetry. Your clipboard, reminders, events and chats stay in <Code>~/.local/share/isle</Code> (on Windows, <Code>%APPDATA%\Isle</Code>). It goes online only for lyrics and cover art, your AI plans&rsquo; usage, a daily check for a new version, the speech model (once), and the AI you picked. <a className={LINK} href={`${REPO}/blob/main/SECURITY.md#what-leaves-your-computer`}>The full list</a>.</>},
  {q: 'Will it slow my computer down?', a: <>No. On Linux its service uses about 11 MB of memory, on Windows the whole app about 15 MB, and neither uses CPU while idle. Closed and idle, the island draws no frames at all.</>},
  {q: 'How do I update or remove it?', a: <>Isle tells you when a new version is out, and Settings → About updates it; your settings stay. On Windows, remove it from Settings → Apps. On Linux, run <Code>~/.local/bin/isle-uninstall</Code> rather than the Extensions app&rsquo;s Remove button, so its service and hooks go too.</>},
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="pt-24 sm:pt-44">
      <Chapter id="faq" label="FAQ" />
      <div className="mx-auto grid max-w-[1200px] gap-10 px-4 pt-14 sm:px-6 sm:pt-24 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Headline lead="Questions," dim="answered." className="text-[40px] sm:text-[56px]" />
          <Reveal from="left" delay={250}>
            <p className="mt-5 max-w-sm text-[16px] leading-relaxed text-ink-3">
              Something else? Open an issue on <a className={LINK} href={`${REPO}/issues`}>GitHub</a>.
            </p>
          </Reveal>
        </div>
        <Stagger from="right" step={60} className="pane divide-y divide-white/[.07] rounded-[24px] px-5 sm:px-6">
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
        </Stagger>
      </div>
    </section>
  );
}
