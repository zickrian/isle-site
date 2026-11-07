'use client';

// The promise in one line, and the island itself to prove it: live, under the visitor's pointer.

import {motion, useScroll, useTransform} from 'motion/react';
import {useRef, useState, type CSSProperties} from 'react';
import {asset} from '@/lib/asset';
import {REPO, RELEASE} from '@/lib/site';
import {formatStars, useStars} from '@/lib/stars';
import {useSeen} from '@/lib/useSeen';
import {Desktop} from '../Desktop';
import {Controls} from '../Controls';
import {Island} from '../island/Island';
import {useIsleApi, type IsleStore} from '../island/store';
import {AppIcon} from '../AppIcon';
import {Icon} from '../island/widgets';
import {StarMark} from '../Marks';
import {Reveal, Stagger} from '../Reveal';
import {Words} from '../Type';

/** The AIs Isle's assistant and agent alerts work with, shown by their logos alone. */
const AIS = [
  {name: 'Claude', icon: 'isle-claude'},
  {name: 'GPT', icon: 'isle-openai'},
  {name: 'Gemini', icon: 'isle-gemini'},
  {name: 'Grok', icon: 'isle-grok'},
  {name: 'opencode', icon: 'isle-opencode'},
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
  const [title, titleIn] = useSeen<HTMLHeadingElement>({margin: '0px'});
  const stars = useStars();
  // The desktop grows into place as it scrolls up into view.
  const {scrollYProgress} = useScroll({target: demo, offset: ['start end', 'start 0.25']});
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const lift = useTransform(scrollYProgress, [0, 1], [60, 0]);
  const tilt = useTransform(scrollYProgress, [0, 1], [14, 0]);
  // The wallpaper drifts more slowly than the page, and the words fade as they leave.
  const {scrollY} = useScroll();
  const drift = useTransform(scrollY, [0, 900], [0, 260]);
  const fade = useTransform(scrollY, [0, 520], [1, 0.25]);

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
        <motion.div className="absolute inset-0 bg-cover bg-center opacity-50" style={{y: drift, backgroundImage: `url(${asset('/wallpapers/isle-dusk.webp')})`}} />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,.4),rgba(0,0,0,.25)_28%,rgba(0,0,0,.88)_60%,#000_78%)]" />
      </div>

      <div className="mx-auto max-w-[1200px] px-4 pt-32 sm:px-6 sm:pt-40">
        <motion.div style={{opacity: fade}} className="mx-auto max-w-4xl text-center">
          <Reveal from="down">
            <a href="#new"
              className="group inline-flex items-center gap-2 rounded-full bg-white/[.07] py-1.5 pl-1.5 pr-3.5 text-[13px] text-white/75 backdrop-blur transition-colors hairline hover:bg-white/[.12] hover:text-white">
              <span className="rounded-full bg-white px-2 py-0.5 text-[11.5px] font-semibold text-black">New in {RELEASE.version.replace(/\.\d+$/, '')}</span>
              Clear glass, a pill, every display
              <span className="inline-flex transition-transform duration-300 group-hover:translate-x-0.5"><Icon name="isle-chevron-right-symbolic" size={10} /></span>
            </a>
          </Reveal>
          <h1 ref={title} className={`words ${titleIn ? 'in' : ''} mt-8 text-balance text-[clamp(44px,13vw,96px)] font-semibold leading-[0.98] tracking-[-0.055em] text-white`}
            style={{'--delay': '150ms'} as CSSProperties}>
            <Words text="The notch Linux" /> <Words text="never had." start={3} className="text-white/45" />
          </h1>
          <Reveal delay={550} from="blur">
            <p className="mx-auto mt-7 max-w-[600px] text-pretty text-[17px] leading-[1.6] text-white/65 sm:text-[19px]">
              Your music, calls and AI agents, alive at the top of your screen.
              Hover to see everything. Ask, and it gets it done.
            </p>
          </Reveal>
        </motion.div>
        <Reveal delay={750} className="mt-10">
          {/* Both buttons on one line, even on a phone. */}
          <div className="flex items-center justify-center gap-2.5 sm:gap-3">
            <a href="#install" className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-white px-5 py-3 text-[14.5px] font-semibold text-black shadow-[0_0_0_0_rgba(255,255,255,.4)] transition-[opacity,box-shadow] hover:shadow-[0_0_0_6px_rgba(255,255,255,.12)] sm:px-6 sm:text-[15px]">
              Get Isle free
            </a>
            <a href="#features" className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-white/[.08] px-5 py-3 text-[14.5px] font-semibold text-white backdrop-blur transition-colors hairline hover:bg-white/[.14] sm:px-6 sm:text-[15px]">
              See it in action <Icon name="isle-chevron-down-symbolic" size={12} />
            </a>
          </div>
          {/* Two clean lines on a phone, one on a wider screen; never a dot left at a line's end. */}
          <p className="mt-6 flex flex-col items-center gap-1 text-[13px] text-white/45 sm:flex-row sm:justify-center sm:gap-0">
            <span className="whitespace-nowrap">Free and open source<span aria-hidden className="mx-2.5 text-white/20">·</span>GNOME 46–51</span>
            <span className="whitespace-nowrap">
              <span aria-hidden className="mx-2.5 hidden text-white/20 sm:inline">·</span>
              <a href={REPO} className="inline-flex items-center gap-1 transition-colors hover:text-white">
                <StarMark size={11} className="text-[#ffd60a]" />
                {stars === null ? 'Star on GitHub' : `${formatStars(stars)} stars on GitHub`}
              </a>
              <span aria-hidden className="mx-2.5 text-white/20">·</span>Windows planned
            </span>
          </p>
        </Reveal>

        <div className="mt-14 text-center sm:mt-16">
          <Reveal delay={900} from="fade">
            <p className="text-[15px] font-medium text-white/70 sm:text-[17px]">Works with the AI you already use.</p>
          </Reveal>
          <Stagger as="ul" from="scale" delay={1000} step={90} className="mx-auto mt-6 grid max-w-[420px] grid-cols-5 gap-2 sm:max-w-[480px] sm:gap-4">
            {AIS.map(ai => (
              <li key={ai.name} title={ai.name} className="flex justify-center">
                <span className="inline-flex transition-transform duration-300 hover:-translate-y-1 hover:scale-105">
                  <span className="sm:hidden"><AppIcon icon={ai.icon} tint="dark" size={56} label={ai.name} /></span>
                  <span className="hidden sm:inline-flex"><AppIcon icon={ai.icon} tint="dark" size={68} label={ai.name} /></span>
                </span>
              </li>
            ))}
          </Stagger>
        </div>
      </div>

      <div id="demo" ref={demo} className="mx-auto mt-16 max-w-[1240px] scroll-mt-20 px-4 [perspective:1800px] sm:mt-20 sm:px-6">
        <motion.div style={{scale, y: lift, rotateX: tilt}} className="origin-top">
          <Desktop mobileHeight={340}>
            <Island areaHeight={300} />
          </Desktop>
        </motion.div>

        <Reveal from="up" className="mx-auto mt-7 flex max-w-[1000px] flex-col items-center gap-5">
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
        </Reveal>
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
