'use client';

// The promise in one line, and the island itself to prove it: live, under the visitor's pointer.

import {motion, useScroll, useTransform} from 'motion/react';
import {useRef, useState} from 'react';
import {asset} from '@/lib/asset';
import {Desktop} from '../Desktop';
import {Controls} from '../Controls';
import {Island} from '../island/Island';
import {useIsleApi, type IsleStore} from '../island/store';
import {Icon} from '../island/widgets';
import {Reveal} from '../Reveal';

const REPO = 'https://github.com/zickrian/isle';

/** The AIs Isle's assistant and agent alerts work with, shown by their logos alone. */
const AIS = [
  {name: 'Claude', icon: 'isle-claude'},
  {name: 'GPT', icon: 'isle-openai'},
  {name: 'Gemini', icon: 'isle-gemini'},
  {name: 'Grok', icon: 'isle-grok'},
];

const QUICK: {icon: string; label: string; act: (s: IsleStore) => void}[] = [
  {icon: 'isle-sparkle-symbolic', label: 'Ask the assistant', act: s => { s.openVoice(); setTimeout(() => s.ask('Install VLC'), 1200); }},
  {icon: 'isle-claude', label: 'Claude Code asks', act: s => s.showAlert('approval', {project: 'shop', agent: 'Claude Code', command: 'git push origin main'})},
  {icon: 'isle-lyrics', label: 'Sing along', act: s => { s.set({musicMode: 'lyrics', playing: true}); s.open('music'); }},
  {icon: 'isle-video-symbolic', label: 'Meeting in 5', act: s => s.showAlert('meeting')},
  {icon: 'isle-bolt', label: 'Plug in', act: s => s.showAlert('charging')},
];

export function Hero() {
  const api = useIsleApi();
  const demo = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState(false);
  // The desktop grows into place as it scrolls up into view.
  const {scrollYProgress} = useScroll({target: demo, offset: ['start end', 'start 0.25']});
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const lift = useTransform(scrollYProgress, [0, 1], [40, 0]);

  const act = (fn: (s: IsleStore) => void) => {
    const s = api.getState();
    if (s.presentation === 'voice')
      s.closeVoice();
    fn(api.getState());
  };

  return (
    <section className="relative isolate overflow-hidden">
      {/* The wallpaper, no taller than the hero, fading out before its end so no edge ever shows. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[1200px] max-h-full [mask-image:linear-gradient(#000_55%,transparent)]">
        <div className="absolute inset-0 bg-cover bg-center opacity-50" style={{backgroundImage: `url(${asset('/wallpapers/isle-dusk.webp')})`}} />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,.4),rgba(0,0,0,.25)_28%,rgba(0,0,0,.88)_60%,#000_78%)]" />
      </div>

      <div className="mx-auto max-w-[1200px] px-4 pt-32 sm:px-6 sm:pt-40">
        <Reveal className="mx-auto max-w-4xl text-center">
          <a href={REPO}
            className="group inline-flex items-center gap-2 rounded-full bg-white/[.07] py-1.5 pl-2 pr-3.5 text-[13px] text-white/75 backdrop-blur transition-colors hairline hover:bg-white/[.12] hover:text-white">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-black"><Icon name="isle-sparkle-symbolic" size={11} /></span>
            The dynamic island, now on Linux
            <Icon name="isle-chevron-right-symbolic" size={10} />
          </a>
          <h1 className="mt-8 text-balance text-[clamp(44px,13vw,96px)] font-semibold leading-[0.98] tracking-[-0.055em] text-white">
            The notch Linux <span className="text-white/45">never had.</span>
          </h1>
          <p className="mx-auto mt-7 max-w-[600px] text-pretty text-[17px] leading-[1.6] text-white/65 sm:text-[19px]">
            Your music, calls and AI agents, alive at the top of your screen.
            Hover to see everything. Ask, and it gets it done.
          </p>
        </Reveal>
        <Reveal delay={120} className="mt-10">
          {/* Both buttons on one line, even on a phone. */}
          <div className="flex items-center justify-center gap-2.5 sm:gap-3">
            <a href="#install" className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-white px-5 py-3 text-[14.5px] font-semibold text-black transition-opacity hover:opacity-85 sm:px-6 sm:text-[15px]">
              Get Isle free
            </a>
            <a href="#features" className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-white/[.08] px-5 py-3 text-[14.5px] font-semibold text-white backdrop-blur transition-colors hairline hover:bg-white/[.14] sm:px-6 sm:text-[15px]">
              See it in action <Icon name="isle-chevron-down-symbolic" size={12} />
            </a>
          </div>
          {/* Two clean lines on a phone, one on a wider screen; never a dot left at a line's end. */}
          <p className="mt-6 flex flex-col items-center gap-1 text-[13px] text-white/45 sm:flex-row sm:justify-center sm:gap-0">
            <span className="whitespace-nowrap">Free and open source<span aria-hidden className="mx-2.5 text-white/20">·</span>GNOME 46–51</span>
            <span className="whitespace-nowrap"><span aria-hidden className="mx-2.5 hidden text-white/20 sm:inline">·</span>Windows soon</span>
          </p>
        </Reveal>

        <Reveal delay={200} className="mt-14 text-center sm:mt-16">
          <p className="text-[15px] font-medium text-white/70 sm:text-[17px]">Works with the AI you already use.</p>
          <ul className="mx-auto mt-6 grid max-w-[460px] grid-cols-4 gap-3 sm:gap-4">
            {AIS.map(ai => (
              <li key={ai.name} title={ai.name} className="flex justify-center">
                <span className="flex aspect-square w-full max-w-[76px] items-center justify-center rounded-[20px] bg-white/[.05] text-white ring-1 ring-inset ring-white/[.09] backdrop-blur">
                  <Icon name={ai.icon} size={30} />
                  <span className="sr-only">{ai.name}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <div id="demo" ref={demo} className="mx-auto mt-16 max-w-[1240px] scroll-mt-20 px-4 sm:mt-20 sm:px-6">
        <motion.div style={{scale, y: lift}} className="origin-top">
          <Desktop mobileHeight={340}>
            <Island areaHeight={300} />
          </Desktop>
        </motion.div>

        <div className="mx-auto mt-7 flex max-w-[1000px] flex-col items-center gap-5">
          <p className="text-center text-[14px] text-white/50">
            The real island, live in your browser.{' '}
            <span className="text-white/85"><span className="sm:hidden">Tap it.</span><span className="hidden sm:inline">Rest your pointer on it.</span></span>
          </p>
          {/* Two even columns on a phone, so nothing runs off the screen; one row on a wider screen. */}
          <div className="grid w-full max-w-[420px] grid-cols-2 gap-2 sm:flex sm:w-auto sm:max-w-none sm:flex-wrap sm:justify-center">
            {QUICK.map(q => (
              <button key={q.label} type="button" onClick={() => act(q.act)}
                className="inline-flex min-w-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white/[.07] px-3 py-2 text-[13px] font-medium text-ink-2 transition-colors hover:bg-white/[.13] hover:text-white">
                <Icon name={q.icon} size={14} /> {q.label}
              </button>
            ))}
            <button type="button" aria-expanded={more} onClick={() => setMore(m => !m)}
              className="inline-flex min-w-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-medium text-white/50 ring-1 ring-inset ring-white/[.08] sm:ring-0 transition-colors hover:text-white">
              {more ? 'Less' : 'More'}
              <span className={`inline-flex transition-transform duration-300 ${more ? 'rotate-180' : ''}`}><Icon name="isle-chevron-down-symbolic" size={10} /></span>
            </button>
          </div>
        </div>
        <div className="grid transition-[grid-template-rows] duration-500 ease-out" style={{gridTemplateRows: more ? '1fr' : '0fr'}}>
          <div className="overflow-hidden">
            <div className="mx-auto mt-8 max-w-[1000px] rounded-[24px] bg-white/[.03] p-5 hairline sm:p-7">
              <Controls />
            </div>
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
