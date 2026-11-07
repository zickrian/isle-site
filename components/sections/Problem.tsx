'use client';

// Why Isle: the same desktop without it and with it. Without, everything that wants you lands
// somewhere else, over something else; with it, all of it comes from the notch.

import {useEffect, useRef, useState, type ReactNode} from 'react';
import {asset} from '@/lib/asset';
import {Desktop} from '../Desktop';
import {Icon} from '../island/widgets';
import {Reveal} from '../Reveal';
import {Scene} from '../Scene';
import {Chapter, Glow, Headline, Lede} from '../Type';

/** What each numbered thing on the cluttered desktop is. */
const PAINS = ['Volume blocks your video', 'Messages cover your work', 'Music hides a window away', 'Agents wait in a terminal'];

/** Where each window sits, and how much larger it is drawn, on a wide screen and on a phone. */
type Spot = {left: number; top: number; scale?: number};
const LAYOUT: Record<'wide' | 'narrow', {film: Spot & {w: number; video: number}; banner: Spot & {w: number}; player: Spot & {w: number}; terminal: Spot & {w: number}}> = {
  wide: {
    film: {left: 170, top: 80, w: 580, video: 270},
    banner: {left: 370, top: 44, w: 380},
    player: {left: 790, top: 104, w: 300},
    terminal: {left: 60, top: 362, w: 440},
  },
  narrow: {
    film: {left: 24, top: 96, w: 480, video: 190, scale: 1.25},
    banner: {left: 155, top: 44, w: 360, scale: 1.25},
    player: {left: 470, top: 214, w: 220, scale: 1.25},
    terminal: {left: 24, top: 330, w: 360, scale: 1.25},
  },
};

/** A window on the desktop, with its number at its corner; it lands after `delay`. */
function Place({spot, n, z, delay, children}: {spot: Spot; n: number; z: number; delay?: number; children: ReactNode}) {
  return (
    // The scale sits on the outside and the landing on the inside, as the landing sets its own transform.
    <div className="absolute" style={{left: spot.left, top: spot.top, zIndex: z, transform: `scale(${spot.scale ?? 1})`, transformOrigin: 'top left'}}>
      <div className={`relative ${delay === undefined ? '' : 'before-pop'}`} style={{animationDelay: `${delay ?? 0}ms`}}>
        {children}
        <span className="absolute -left-2.5 -top-2.5 flex h-[22px] w-[22px] items-center justify-center rounded-full bg-white text-[12px] font-bold text-black shadow-[0_0_0_4px_rgba(255,255,255,.18),0_4px_12px_rgba(0,0,0,.4)]">{n}</span>
      </div>
    </div>
  );
}

const WINDOW = 'overflow-hidden rounded-[12px] shadow-[0_24px_60px_rgba(0,0,0,.5)] ring-1 ring-white/10';

/** GNOME as it ships: a clock in the middle of the bar, and everything else wherever it lands. */
function Clutter({narrow}: {narrow: boolean}) {
  const l = LAYOUT[narrow ? 'narrow' : 'wide'];
  return (
    <div className="relative h-[560px] text-white">
      <div className="panel-text absolute inset-x-0 top-0 flex h-8 items-center justify-center text-[13px] font-semibold">Wed 29 Oct&ensp;14:20</div>

      <Place spot={l.film} n={1} z={1}>
        <div className={`${WINDOW} bg-[#202024]`} style={{width: l.film.w}}>
          <div className="flex h-8 items-center px-3">
            <span className="h-[18px] flex-1 rounded-full bg-white/[.07] px-3 text-[10.5px] leading-[18px] text-white/40">youtube.com/watch</span>
          </div>
          <div className="relative bg-[radial-gradient(ellipse_at_30%_40%,#4a3378,#140f22_72%)]" style={{height: l.film.video}}>
            <div className="absolute inset-x-4 bottom-3 h-1 rounded-full bg-white/20"><div className="h-1 w-[38%] rounded-full bg-white/80" /></div>
            <div className="before-pop absolute left-1/2 top-1/2 flex w-[230px] -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-full bg-[#2b2b2f]/95 px-5 py-3.5 shadow-[0_8px_30px_rgba(0,0,0,.5)] [animation-delay:500ms]">
              <Icon name="isle-speaker-2-symbolic" size={18} />
              <div className="h-1.5 flex-1 rounded-full bg-white/20"><div className="h-1.5 w-[55%] rounded-full bg-white" /></div>
            </div>
          </div>
        </div>
      </Place>

      <Place spot={l.terminal} n={4} z={2} delay={1300}>
        <div className={`${WINDOW} bg-[#1e1e22] font-mono text-[11.5px]`} style={{width: l.terminal.w}}>
          <div className="flex h-8 items-center justify-center text-[11px] font-semibold text-white/55">~/shop — claude</div>
          <div className="space-y-1 px-4 pb-4 leading-5">
            <div className="text-white/45">● Bash(git push origin main)</div>
            <div className="text-white/85">Do you want to proceed?</div>
            <div className="text-white/70">❯ 1. Yes&ensp;2. Yes, always&ensp;3. No</div>
            <div className="text-white/30">waiting for you · 23 min</div>
          </div>
        </div>
      </Place>

      <Place spot={l.player} n={3} z={2} delay={1000}>
        <div className={`${WINDOW} bg-[#121212]`} style={{width: l.player.w}}>
          <div className="flex h-8 items-center px-3 text-[11px] font-semibold text-white/60">Spotify</div>
          <div className="flex gap-3 px-3 pb-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset('/covers/tide.webp')} alt="Album cover" className="h-14 w-14 shrink-0 rounded-[6px]" />
            <div className="min-w-0 pt-0.5">
              <div className="truncate text-[13px] font-semibold">Low Tide</div>
              <div className="truncate text-[11px] text-white/50">Harbour Lights</div>
              <div className="mt-2.5 flex items-center gap-3 text-white/80"><Icon name="isle-backward-symbolic" size={12} /><Icon name="isle-pause-symbolic" size={14} /><Icon name="isle-forward-symbolic" size={12} /></div>
            </div>
          </div>
        </div>
      </Place>

      <Place spot={l.banner} n={2} z={3} delay={750}>
        <div className="flex items-start gap-3 rounded-[16px] bg-[#2b2b2f]/97 p-3.5 shadow-[0_12px_40px_rgba(0,0,0,.5)] ring-1 ring-white/10" style={{width: l.banner.w}}>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15"><Icon name="isle-bell" size={15} /></span>
          <div className="min-w-0">
            <div className="text-[12.5px] font-semibold">Ana</div>
            <div className="truncate text-[12px] text-white/60">Lunch at 12? I booked the place by the park.</div>
          </div>
          <span className="ml-auto text-[10.5px] text-white/40">now</span>
        </div>
      </Place>
    </div>
  );
}

export function Problem() {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const [isle, setIsle] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, {threshold: 0.3});
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);

  return (
    <section className="pt-24 sm:pt-44">
      <Chapter id="why" label="Why Isle" />
      <div className="mx-auto max-w-[1200px] px-4 pt-14 sm:px-6 sm:pt-24">
        <div className="mx-auto max-w-[760px] text-center">
          <Headline lead="Everything that needs you," dim="in one place." className="text-[40px] sm:text-[60px]" />
          <Reveal from="blur" delay={300}>
            <Lede className="mx-auto mt-5 max-w-[520px]">
              No more pop-ups over your work. Isle brings it all to the notch, where you already look.
            </Lede>
          </Reveal>
        </div>

        <Reveal from="scale" delay={200} className="mt-10 flex justify-center">
          <div role="radiogroup" aria-label="Show the desktop" className="seg inline-flex gap-1 rounded-full p-1">
            {([['Without Isle', false], ['With Isle', true]] as const).map(([label, on]) => (
              <button key={label} type="button" role="radio" aria-checked={isle === on} onClick={() => setIsle(on)}
                className={`rounded-full px-5 py-2 text-[14px] font-semibold transition-colors ${isle === on ? 'seg-on' : 'text-white/60 hover:text-white'}`}>
                {label}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal from="up" className="mt-10">
        <div ref={ref} className={`relative isolate ${shown ? 'clutter-in' : ''}`}>
          <Glow className="inset-x-[10%] -inset-y-16" />
          {isle
            ? <div key="with" className="page-in"><Scene kind="alerts" height={560} mobileHeight={500} /></div>
            : <div key="without" className="page-in">
                <Desktop window={false} mobileHeight={500} wallpaper={asset('/wallpapers/isle-dusk.webp')}>
                  {mobile => <Clutter narrow={mobile} />}
                </Desktop>
              </div>}
        </div>
        </Reveal>

        {/* What the numbers are, or, with Isle, where it all went. */}
        <div className="mx-auto mt-8 max-w-[960px]">
          {isle
            ? <p key="with" className="page-in text-center text-[15px] text-white/55">The same four things, each in the notch, and only while they matter.</p>
            : <ol key="without" className="page-in grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4 sm:gap-6">
                {PAINS.map((p, i) => (
                  <li key={p} className="flex items-start gap-2.5 text-[14px] leading-snug text-white/60">
                    <span className="mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[11px] font-bold text-black">{i + 1}</span>
                    {p}
                  </li>
                ))}
              </ol>}
        </div>
      </div>
    </section>
  );
}
