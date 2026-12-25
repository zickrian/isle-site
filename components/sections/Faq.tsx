import type {ReactNode} from 'react';
import {INSTALL, REPO, SUPPORT} from '@/lib/site';
import {Reveal} from '../Reveal';
import {Opening} from '../Type';

const Code = ({children}: {children: ReactNode}) => (
  <code className="code">{children}</code>
);

const QUESTIONS: {q: string; a: ReactNode}[] = [
  {q: 'What is Isle?', a: <>A black notch at the top of your screen: on Linux a GNOME Shell extension in the centre of the top bar, on Windows an app hanging from the top edge. At rest it shows the time and what is going on: a song, a timer, a call or a recording. Rest the pointer on it and it opens into pages for music, notifications, a timer, reminders, the shelf, the calendar, your Bluetooth devices, AI usage and a system monitor.</>},
  {q: 'How do I get the glass look, or the pill?', a: <>In Settings → Island, pick a glass theme and slide Glass from dark to clear. Set Shape to Pill for a pill that floats below the top. It starts out as a black notch.</>},
  {q: 'Does it have a dock?', a: <>On GNOME, yes, with the apps from your dash. Turn it on in Settings → Bar and Dock → Dock. With Auto-hide it slides away when a window covers it, or always, and comes back when you rest the pointer on the bottom edge. On Windows, the taskbar stays as it is.</>},
  {q: 'Which computers does it work on?', a: <>A 64-bit Intel or AMD PC with Windows, or with Linux and GNOME Shell 46 to 51: Ubuntu 24.04 to 26.10, Fedora 40 to 45, Debian 13 and Arch, among others. Check GNOME&rsquo;s with <Code>gnome-shell --version</Code>.</>},
  {q: 'How do I install it?', a: <>On Windows, download the setup from this page and open it: it installs for you alone, no administrator needed. On Linux, run <Code>{INSTALL}</Code> in a terminal as yourself (not with sudo), then log out and back in; each release also has a .deb, an .rpm and an Arch PKGBUILD.</>},
  {q: 'Is it free?', a: <>Yes. Isle is free and open source under the GPL-3.0-or-later licence. The code is on GitHub. If you would like to give something back, you can <a className="link" href={SUPPORT}>buy me a coffee</a>.</>},
  {q: 'Which AI does the assistant use?', a: <>The one you already use: Claude Code, Codex (GPT), Grok, opencode, Antigravity (Gemini) or Pi, signed in with your own account; on Windows, Claude Code, Codex or Antigravity. Isle finds whichever is installed, and one you install later too. On Linux, speech is recognised on your computer, in English or Indonesian.</>},
  {q: 'Will the assistant change things without asking?', a: <>No. The AI only answers. Anything that changes your computer is a command you see in full, with what to know about it (your password, a script from the web, removing files), and it runs only when you press Run. Hidden folders like <Code>.ssh</Code> are never read.</>},
  {q: 'Does it send my data anywhere?', a: <>There is no server and no telemetry. Your clipboard, reminders, events and chats stay in <Code>~/.local/share/isle</Code> (on Windows, <Code>%APPDATA%\Isle</Code>). It goes online only for lyrics and cover art, your AI plans&rsquo; usage, a daily check for a new version, the speech model (once), and the AI you picked. <a className="link" href={`${REPO}/blob/main/SECURITY.md#what-leaves-your-computer`}>The full list</a>.</>},
  {q: 'Will it slow my computer down?', a: <>No. On Linux its service takes about 8 MB of memory, on Windows the whole app under 20 MB, and idle neither uses any CPU to speak of. Closed and idle, the island draws no frames at all.</>},
  {q: 'How do I update or remove it?', a: <>Isle tells you when a new version is out, and Settings → About updates it; your settings stay. On Windows, remove it from Settings → Apps. On Linux, run <Code>~/.local/bin/isle-uninstall</Code> rather than the Extensions app&rsquo;s Remove button, so its service and hooks go too.</>},
];

export function Faq() {
  return (
    <section id="faq" className="wrap section">
      <Opening lead="Questions," dim="answered.">Something else? Ask on <a className="link" href={`${REPO}/issues`}>GitHub</a>.</Opening>
      <Reveal className="mx-auto mt-12 max-w-[900px] sm:mt-16">
        <div className="faqs panel px-5 py-2 sm:px-10 sm:py-4">
          {QUESTIONS.map((item, i) => (
            <details key={item.q} name="faq" open={i === 0} className="faq">
              <summary className="text-[17px] font-semibold tracking-[-0.015em] sm:text-[18px]">
                {item.q}
                <span aria-hidden className="shrink-0 font-mono text-[22px] font-medium leading-none text-tide">+</span>
              </summary>
              <p className="max-w-[44em] pb-7 text-[16px] leading-relaxed text-soft">{item.a}</p>
            </details>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
