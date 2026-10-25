'use client';

import {Desktop} from '../Desktop';
import {Controls} from '../Controls';
import {InstallCommand} from '../InstallCommand';
import {Island} from '../island/Island';
import {Reveal} from '../Reveal';

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-36">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[900px] opacity-70"
        style={{background: 'radial-gradient(60% 50% at 50% 20%, rgba(107,77,255,.28), transparent 70%), radial-gradient(40% 40% at 75% 35%, rgba(63,182,255,.16), transparent 70%)'}} />
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h1 className="text-[56px] font-semibold leading-[1.02] tracking-[-0.045em] text-ink sm:text-[88px]">Meet Isle.</h1>
          <p className="mt-4 text-[22px] font-medium tracking-[-0.02em] text-ink-2 sm:text-[28px]">A dynamic island for GNOME.</p>
          <p className="mx-auto mt-5 max-w-2xl text-[16px] leading-relaxed text-ink-3 sm:text-[17px]">
            Music with synced lyrics, calls, notifications, a focus timer, reminders, a calendar, a clipboard shelf,
            your coding agents asking right there, and an assistant that installs and fixes things with the AI you already use.
            All in a notch at the top of your screen.
          </p>
        </Reveal>
        <Reveal delay={120} className="mx-auto mt-9 flex max-w-2xl flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          <InstallCommand className="flex-1" />
          <a href="https://github.com/zickrian/isle" className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-semibold text-ink hairline transition-colors hover:bg-white/[.06]">
            <GitHubMark /> GitHub
          </a>
        </Reveal>
      </div>

      <div>
        <div id="demo" className="mx-auto mt-16 max-w-[1200px] scroll-mt-24 px-4 sm:mt-20 sm:px-6">
          <Reveal delay={200}>
            <Desktop>
              <Island areaHeight={300} />
            </Desktop>
          </Reveal>
          <p className="mt-5 text-center text-[14px] text-ink-4">
            This is the real island, running in your browser. <span className="text-ink-2">Rest the pointer on it</span> to open it, or tap it.
          </p>
          <div className="mx-auto mt-10 max-w-[1000px] rounded-[28px] bg-white/[.03] p-5 hairline sm:p-7">
            <Controls />
          </div>
        </div>
      </div>
    </section>
  );
}

export function GitHubMark({size = 16}: {size?: number}) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}
