'use client';

import {motion, useScroll, useTransform} from 'motion/react';
import {useRef} from 'react';
import {asset} from '@/lib/asset';
import {Desktop} from '../Desktop';
import {Controls} from '../Controls';
import {Island} from '../island/Island';
import {Icon} from '../island/widgets';
import {Reveal} from '../Reveal';

export function Hero() {
  const demo = useRef<HTMLDivElement>(null);
  // The desktop grows into place as it scrolls up into view.
  const {scrollYProgress} = useScroll({target: demo, offset: ['start end', 'start 0.25']});
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const lift = useTransform(scrollYProgress, [0, 1], [40, 0]);

  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[1100px]">
        <div className="absolute inset-0 bg-cover bg-center opacity-55" style={{backgroundImage: `url(${asset('/wallpapers/isle-dusk.webp')})`}} />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,.35),rgba(0,0,0,.2)_30%,rgba(0,0,0,.85)_62%,#000_80%)]" />
      </div>

      <div className="mx-auto max-w-[1200px] px-4 pt-36 sm:px-6 sm:pt-44">
        <Reveal className="mx-auto max-w-4xl text-center">
          <p className="inline-flex items-center gap-2 text-[14px] font-medium text-white/70">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset('/icon.svg')} width={18} height={18} alt="" className="rounded-[5px]" />
            A dynamic island for GNOME
          </p>
          <h1 className="mt-6 text-[60px] font-bold leading-[0.95] tracking-[-0.055em] text-white sm:text-[104px]">
            Everything,
            <span className="block font-serif text-[64px] font-normal italic tracking-[-0.02em] sm:text-[112px]">one hover away.</span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-[16.5px] leading-relaxed text-white/70 sm:text-[18px]">
            Music with synced lyrics, calls, a focus timer, reminders, a calendar, a clipboard shelf, your coding agents asking right there,
            and an assistant that installs and fixes things with the AI you already use. In a notch at the top of your screen.
          </p>
        </Reveal>
        <Reveal delay={120} className="mt-9">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a href="#install" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[15px] font-semibold text-black transition-opacity hover:opacity-85">
              <Icon name="isle-terminal-symbolic" size={15} /> Try Isle
            </a>
            <a href="#demo" className="inline-flex items-center gap-2 rounded-full bg-white/[.08] px-6 py-3 text-[15px] font-semibold text-white backdrop-blur transition-colors hairline hover:bg-white/[.14]">
              Try the live demo <Icon name="isle-chevron-down-symbolic" size={12} />
            </a>
          </div>
          <p className="mt-5 text-center text-[13px] text-white/45">
            <span className="whitespace-nowrap">Works on <span className="text-white/70">Linux</span> with GNOME 46–51</span>
            <span className="hidden sm:inline"> · </span>
            <span className="block whitespace-nowrap sm:inline"><span className="text-white/70">Windows</span> coming soon</span>
          </p>
        </Reveal>
      </div>

      <div id="demo" ref={demo} className="mx-auto mt-20 max-w-[1240px] scroll-mt-20 px-4 sm:mt-24 sm:px-6">
        <motion.div style={{scale, y: lift}} className="origin-top">
          <Desktop>
            <Island areaHeight={300} />
          </Desktop>
        </motion.div>
        <p className="mt-6 text-center text-[14px] text-white/45">
          The real island, running in your browser. <span className="text-white/80">Rest the pointer on it</span> to open it, or tap it.
        </p>
        <div className="mx-auto mt-12 max-w-[1000px]">
          <Controls />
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
