'use client';

// What's new in 1.7, shown with Isle's own screenshots: a screen that tilts up into view and drifts in on the
// island, shot after shot, then every new thing in a card of its own, sliding in from the sides.

import {motion, useScroll, useTransform} from 'motion/react';
import {useEffect, useState, type CSSProperties, type ReactNode} from 'react';
import {asset} from '@/lib/asset';
import {RELEASE} from '@/lib/site';
import {useInView} from '@/lib/useSeen';
import {AppIcon, type Tint} from '../AppIcon';
import {Icon} from '../island/widgets';
import {Reveal, Stagger, type From} from '../Reveal';
import {Chapter, Glow, Headline, Lede} from '../Type';

/** Whole desktops, and how close each drifts in on the island while it shows. */
const SHOTS = [
  {key: 'rest', label: 'At rest', zoom: 1.9, text: 'Closed, a slim pill: the time, and what’s playing.'},
  {key: 'lyrics', label: 'Lyrics', zoom: 1.5, text: 'Open, the glass takes the colour of the cover.'},
  {key: 'assistant', label: 'Assistant', zoom: 1.45, text: 'A whole conversation, on the glass.'},
  {key: 'devices', label: 'Devices', zoom: 1.5, text: 'New: each Bluetooth device, with its battery.'},
  {key: 'charging', label: 'Alerts', zoom: 1.9, text: 'Alerts grow out of the pill, then fold away.'},
];
const SHOT_MS = 6500;

function Showcase() {
  const [at, setAt] = useState(0);
  const [paused, setPaused] = useState(false);
  const [ref, inView] = useInView(0.3);
  // The screen lies back and tilts up to face you as it scrolls into view.
  const {scrollYProgress} = useScroll({target: ref, offset: ['start end', 'start 0.3']});
  const rotateX = useTransform(scrollYProgress, [0, 1], [26, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.84, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [90, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [0.2, 1]);
  const running = inView && !paused;

  useEffect(() => {
    if (!running)
      return;
    const t = setTimeout(() => setAt(i => (i + 1) % SHOTS.length), SHOT_MS);
    return () => clearTimeout(t);
  }, [at, running]);

  const shot = SHOTS[at];
  return (
    <div ref={ref} className="relative isolate mx-auto max-w-[1060px] [perspective:2000px]">
      <Glow tone="forest" className="inset-x-[6%] -inset-y-10" />
      <motion.div style={{rotateX, scale, y, opacity}} className="origin-bottom"
        onPointerEnter={e => e.pointerType === 'mouse' && setPaused(true)} onPointerLeave={() => setPaused(false)}>
        <div className="rounded-[26px] bg-[#0b0b0d] p-[6px] shadow-[0_40px_120px_-20px_rgba(0,0,0,.9)] ring-1 ring-white/[.12] sm:p-2">
          <div className="relative aspect-video overflow-hidden rounded-[20px] bg-[#0d2a26]">
            {SHOTS.map((s, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={s.key} src={asset(`/shots/desktop-${s.key}.webp`)} alt={`Isle 1.7 on a desktop. ${s.label}: ${s.text}`} aria-hidden={i !== at}
                loading={i === 0 ? 'eager' : 'lazy'} decoding="async"
                className={`kb absolute inset-0 h-full w-full object-cover ${i === at ? 'on' : ''}`}
                style={{'--zoom': running ? s.zoom : 1, '--zoom-ms': `${SHOT_MS + 1000}ms`} as CSSProperties} />
            ))}
            <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[20px] shadow-[inset_0_0_0_1px_rgba(255,255,255,.08)]" />
          </div>
        </div>
      </motion.div>

      <div className="mt-6 flex flex-col gap-4 sm:mt-7 md:flex-row md:items-center md:justify-between">
        <p key={shot.key} className="page-in min-h-[1.5em] text-center text-[15px] text-white/60 md:text-left">
          <span className="font-semibold text-white">{shot.label}.</span> {shot.text}
        </p>
        <div role="tablist" aria-label="Screenshots" className="seg grid grid-cols-5 gap-1 rounded-full p-1 md:flex">
          {SHOTS.map((s, i) => (
            <button key={s.key} type="button" role="tab" aria-selected={i === at} onClick={() => setAt(i)}
              className={`relative overflow-hidden whitespace-nowrap rounded-full px-1 py-1.5 text-[12px] font-semibold transition-colors sm:px-3.5 sm:text-[13px] ${i === at ? 'seg-on' : 'text-white/55 hover:text-white'}`}>
              {s.label}
              {i === at && (
                <span key={`${at}-${running}`} aria-hidden className="stage-progress absolute inset-x-3 bottom-0.5 h-[2px] origin-left rounded-full bg-white/45"
                  style={{animationDuration: `${SHOT_MS}ms`, animationPlayState: running ? 'running' : 'paused'}} />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/** One new thing: its icon, name and a line, and a picture or a small motion of it. */
function Card({icon, tint, title, body, from, delay, className = '', children}: {
  icon: string; tint: Tint; title: string; body: string; from: From; delay?: number; className?: string; children?: ReactNode;
}) {
  return (
    <Reveal from={from} delay={delay}
      className={`pane pane-hover group flex min-w-0 flex-col overflow-hidden rounded-[28px] ${className}`}>
      <div className="p-6 sm:p-7">
        <AppIcon icon={icon} tint={tint} size={34} />
        <h3 className="mt-4 text-[20px] font-semibold tracking-[-0.03em] text-white">{title}</h3>
        <p className="mt-1.5 max-w-[460px] text-[15px] leading-relaxed text-white/55">{body}</p>
      </div>
      {children && <div className="mt-auto">{children}</div>}
    </Reveal>
  );
}

/** One of Isle's screenshots, set into the bottom of a card. */
function Shot({name, alt}: {name: string; alt: string}) {
  return (
    <div className="mx-4 mb-4 overflow-hidden rounded-[18px] ring-1 ring-white/[.08] sm:mx-5 sm:mb-5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset(`/shots/${name}.webp`)} alt={alt} loading="lazy" decoding="async" width={780} height={270}
        className="block h-auto w-full transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]" />
    </div>
  );
}

const PILLS = [
  {name: 'song', alt: 'The pill as a song starts: Slow Mountain, by Kites & Rivers'},
  {name: 'message', alt: 'The pill with a message from Raka'},
  {name: 'charging', alt: 'The pill as the charger is plugged in: charging, 57%'},
];

/** Three displays, the island hopping from one to the next. */
function Displays() {
  return (
    <div className="flex items-end justify-center gap-3 px-6 pb-8 pt-2">
      {[0, 1, 2].map(i => (
        <div key={i} className="flex flex-col items-center">
          <div className={`relative rounded-[8px] bg-gradient-to-b from-[#1f4a3f] to-[#0e2420] ring-1 ring-white/10 ${i === 1 ? 'h-[66px] w-[108px]' : 'h-[54px] w-[86px]'}`}>
            <span className="hop absolute left-1/2 top-1 h-[7px] w-[30px] -translate-x-1/2 rounded-full bg-black ring-1 ring-white/20"
              style={{'--i': i} as CSSProperties} />
          </div>
          <div className="h-2 w-1.5 bg-white/10" />
          <div className="h-1 w-8 rounded-full bg-white/10" />
        </div>
      ))}
    </div>
  );
}

/** The regular open island beside the Large one, which grows to its width as it comes in. */
function Sizes() {
  return (
    <div className="space-y-3 px-6 pb-8 pt-1 sm:px-7">
      {[['Regular', '600 px', false], ['Large', '720 px', true]].map(([label, width, large]) => (
        <div key={label as string}>
          <div className="mb-1.5 flex justify-between text-[12px] font-medium text-white/45"><span>{label}</span><span className="tabular-nums">{width}</span></div>
          <div className={`h-7 rounded-[10px] ${large ? 'grow-x w-full bg-gradient-to-r from-[#ff9f0a]/80 to-[#ff9f0a]/40' : 'w-[83.3%] bg-white/[.1]'}`} />
        </div>
      ))}
    </div>
  );
}

function Keys() {
  const keys = [['Ctrl', 'Tab'], ['Ctrl', '1–9']];
  let n = 0;
  return (
    <div className="flex flex-col items-center gap-2.5 px-6 pb-8 pt-1">
      {keys.map(row => (
        <div key={row.join()} className="flex items-center gap-1.5 text-[13px] font-semibold text-white/85">
          {row.map((k, i) => (
            <span key={k} className="contents">
              {i > 0 && <span className="text-white/30">+</span>}
              <kbd className="key min-w-[44px] rounded-[9px] px-2.5 py-1.5 text-center font-sans" style={{'--i': n++} as CSSProperties}>{k}</kbd>
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

/** The closed island with the date before the time. */
function DateClock() {
  return (
    <div className="flex justify-center px-6 pb-9 pt-3">
      <div className="float flex h-[34px] items-center gap-2.5 rounded-full bg-black px-5 text-[15px] font-semibold tracking-[-0.01em] text-white ring-1 ring-white/15 shadow-[0_10px_30px_rgba(0,0,0,.5)]">
        <span className="text-white/55">Fri 6</span><span className="tabular-nums">10:54</span>
      </div>
    </div>
  );
}

export function Glass() {
  return (
    <section className="pt-24 sm:pt-40">
      <Chapter id="new" label={`New in ${RELEASE.version.replace(/\.\d+$/, '')}`} />
      <div className="mx-auto max-w-[1200px] px-4 pt-14 sm:px-6 sm:pt-24">
        <div className="mx-auto max-w-[820px] text-center">
          <Reveal from="down">
            <a href={RELEASE.href} className="inline-flex items-center gap-2 rounded-full bg-white/[.06] px-3 py-1 text-[12.5px] font-medium text-white/65 hairline transition-colors hover:bg-white/[.1] hover:text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-[#30d158] shadow-[0_0_8px_#30d158]" />
              Isle {RELEASE.version} · out {RELEASE.date}
            </a>
          </Reveal>
          <Headline lead="Isle, now made" dim="of glass." className="mt-6 text-[44px] sm:text-[72px]" />
          <Reveal delay={350} from="blur">
            <Lede className="mx-auto mt-6 max-w-[560px]">
              Your wallpaper shows through, and the edge catches the light. Every picture here is Isle itself, on a real desktop.
            </Lede>
          </Reveal>
        </div>

        <div className="mt-14 sm:mt-20"><Showcase /></div>

        <div className="mt-24 sm:mt-32">
          <Reveal from="left" className="mb-8 flex items-end justify-between gap-6 sm:mb-10">
            <h3 className="text-[28px] font-semibold tracking-[-0.035em] text-white sm:text-[36px]">Also in 1.7</h3>
            <a href={RELEASE.changelog} className="hidden items-center gap-1.5 pb-1.5 text-[14px] font-medium text-white/55 transition-colors hover:text-white sm:inline-flex">
              Full changelog <Icon name="isle-chevron-right-symbolic" size={10} />
            </a>
          </Reveal>

          {/* Three to a row on a laptop, two on a tablet, one on a phone; the wide cards span two. */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card from="left" icon="isle-sparkle-symbolic" tint="teal" title="Clear glass" className="md:col-span-2"
              body="The island shows what’s behind it, softly blurred, and bends the light at its edge. White text stays sharp on any wallpaper.">
              <Shot name="page-lyrics" alt="Isle’s Music page in glass, with synced lyrics, over a forest" />
            </Card>
            <Card from="right" delay={120} icon="isle-minus-symbolic" tint="indigo" title="A pill, if you like"
              body="Round all over, floating just below the top. Alerts grow down out of it. The notch stays the default.">
              <Stagger from="right" delay={300} step={130} className="mx-auto flex w-full max-w-[400px] flex-col gap-2 px-5 pb-6">
                {PILLS.map((p, i) => (
                  <div key={p.name}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={asset(`/shots/pill-${p.name}.webp`)} alt={p.alt} loading="lazy" decoding="async" width={360} height={84}
                      className="float block h-auto w-full rounded-[14px] ring-1 ring-white/[.08]" style={{'--i': i} as CSSProperties} />
                  </div>
                ))}
              </Stagger>
            </Card>

            <Card from="left" icon="isle-laptop-symbolic" tint="orange" title="A Large size"
              body="The open island 720 px wide and every page taller. More fits at once; the text keeps its size.">
              <Sizes />
            </Card>
            <Card from="right" delay={120} icon="isle-headphones-symbolic" tint="green" title="Your Bluetooth batteries" className="md:col-span-2"
              body="A Devices page with each connected device and its battery, and an alert when earbuds, a mouse or a keyboard runs low.">
              <Shot name="page-devices" alt="Isle’s Devices page: headphones at 78%, a mouse at 54%, a keyboard at 91%" />
            </Card>

            <Card from="up" icon="isle-display-symbolic" tint="blue" title="On every display"
              body="Each display shows the island and its alerts. Point at one, and the island comes to you.">
              <Displays />
            </Card>
            <Card from="up" delay={120} icon="isle-keyboard-symbolic" tint="graphite" title="A shortcut for every page"
              body="Give any page keys of its own. In the open island, Ctrl+Tab moves on and Ctrl+1 to 9 picks a page.">
              <Keys />
            </Card>
            <Card from="up" delay={240} icon="isle-calendar" tint="light" title="The date by the clock" className="md:col-span-2 lg:col-span-1"
              body="“Fri 6” before the time, if you want it. It steps aside for music, a call or the timer.">
              <DateClock />
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
