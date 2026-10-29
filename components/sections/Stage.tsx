'use client';

// Everything Isle does, on one stage: a desktop whose island plays each part live, one after another,
// with a caption, tabs that fill as each part plays, and buttons to go back, forward or pause.

import {useCallback, useEffect, useRef, useState} from 'react';
import type {StoreApi} from 'zustand';
import {asset} from '@/lib/asset';
import {Desktop} from '../Desktop';
import {Island, IsleProvider} from '../island/Island';
import {useIsleApi, type AlertKind, type IsleStore, type Tab} from '../island/store';
import {Icon} from '../island/widgets';
import {Reveal} from '../Reveal';
import {Chapter, Glow, Headline} from '../Type';

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

type Run = (api: StoreApi<IsleStore>, alive: () => boolean) => Promise<void>;
type Slide = {key: string; label: string; icon: string; title: string; body: string; wallpaper: string; ms: number; run: Run};

/** Waits until `done` holds, or the slide is over. */
async function until(done: () => boolean, alive: () => boolean) {
  while (alive() && !done())
    await sleep(150);
}

const ALERTS: [AlertKind, Record<string, unknown>?][] = [
  ['meeting'],
  ['notification', {title: 'Ana', body: 'Lunch at 12? I booked the place by the park.', action: 'Reply', badge: 'mail'}],
  ['bluetooth'],
  ['charging'],
  ['reminder', {text: 'Send the launch notes to Ana'}],
  ['caps'],
];
const DAY: Tab[] = ['focus', 'reminders', 'calendar', 'shelf', 'notifications', 'usage'];

const SLIDES: Slide[] = [
  {key: 'music', label: 'Music', icon: 'isle-lyrics', wallpaper: '/wallpapers/dusk.webp', ms: 9000,
    title: 'Lyrics, in time.', body: 'Any player. The island widens and takes the cover’s colour.',
    run: async api => {
      api.getState().set({presentation: 'expanded', tab: 'music', musicMode: 'lyrics', playing: true});
    }},
  {key: 'alerts', label: 'Alerts', icon: 'isle-bell', wallpaper: '/wallpapers/isle-dusk.webp', ms: 13000,
    title: 'Alerts that know their place.', body: 'Meetings with Join, messages with Reply, AirPods, charging. Then they fold away.',
    run: async (api, alive) => {
      for (let i = 0; alive(); i++) {
        const [kind, data] = ALERTS[i % ALERTS.length];
        api.getState().showAlert(kind, data);
        await sleep(2200);
      }
    }},
  {key: 'calls', label: 'Calls', icon: 'isle-phone-symbolic', wallpaper: '/wallpapers/graphite.webp', ms: 8000,
    title: 'Calls, from any app.', body: 'Meet, WhatsApp, Telegram. Watch the call while you work, and mute in a click.',
    run: async (api, alive) => {
      api.getState().startCall();
      await sleep(900);
      if (alive())
        api.getState().open('call');
    }},
  {key: 'agents', label: 'Agents', icon: 'isle-terminal-symbolic', wallpaper: '/wallpapers/graphite.webp', ms: 11000,
    title: 'Your agents ask. You answer here.', body: 'Claude Code and Codex: Deny, Allow or Always, without leaving your work.',
    run: async (api, alive) => {
      for (let i = 0; alive(); i++) {
        api.getState().showAlert('approval', i % 2 ? {project: 'api', agent: 'Codex', command: 'npm run build'} : {project: 'shop', agent: 'Claude Code', command: 'git push origin main'});
        await sleep(3200);
        if (!alive())
          return;
        api.getState().answer('allow');
        await sleep(4200);
        api.getState().dismissAlert();
        await sleep(700);
      }
    }},
  {key: 'assistant', label: 'Assistant', icon: 'isle-sparkle-symbolic', wallpaper: '/wallpapers/dawn.webp', ms: 15000,
    title: 'Ask, and it gets done.', body: 'Install apps, fix a slow laptop, play music. Every command waits for Run.',
    run: async (api, alive) => {
      api.getState().openVoice();
      await sleep(1200);
      if (!alive())
        return;
      api.getState().ask('Install VLC');
      await until(() => api.getState().voice.phase === 'card', alive);
      await sleep(2200);
      if (alive())
        api.getState().runCard();
    }},
  {key: 'day', label: 'Your day', icon: 'isle-calendar', wallpaper: '/wallpapers/dawn.webp', ms: 16000,
    title: 'Your whole day, one hover away.', body: 'Focus, reminders, calendar, clipboard, notifications and AI usage. A page each.',
    run: async (api, alive) => {
      const s = api.getState();
      s.set({timer: {...s.timer, running: true, started: true}});
      for (let i = 0; alive(); i++) {
        api.getState().set({presentation: 'expanded', tab: DAY[i % DAY.length], tabDir: 1});
        await sleep(2600);
      }
    }},
];

/** Puts the island back to rest, with nothing left over from the slide before. */
function settle(api: StoreApi<IsleStore>) {
  const s = api.getState();
  // Opening the assistant cancels its pending steps, so none lands on the next slide.
  s.openVoice();
  if (s.call)
    s.endCall();
  s.dismissAlert();
  s.set({presentation: 'compact', musicMode: 'player', timer: {...api.getState().timer, running: false}});
}

/** Plays the slide on the island while the stage is in view. */
function Director({slide, active}: {slide: Slide; active: boolean}) {
  const api = useIsleApi();
  useEffect(() => {
    if (!active)
      return;
    let alive = true;
    settle(api);
    slide.run(api, () => alive);
    return () => {
      alive = false;
      settle(api);
    };
  }, [slide, active, api]);
  return null;
}

function RoundButton({label, icon, onClick}: {label: string; icon: string; onClick: () => void}) {
  return (
    <button type="button" aria-label={label} title={label} onClick={onClick}
      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[.06] text-white/80 ring-1 ring-inset ring-white/[.08] transition-colors hover:bg-white/[.12] hover:text-white">
      <Icon name={icon} size={13} />
    </button>
  );
}

export function Stage() {
  const [at, setAt] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const slide = SLIDES[at];
  const go = useCallback((by: number) => setAt(i => (i + by + SLIDES.length) % SLIDES.length), []);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {threshold: 0.25});
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);

  // On to the next part when this one has played, unless paused or out of view.
  useEffect(() => {
    if (paused || !inView)
      return;
    const t = setTimeout(() => go(1), slide.ms);
    return () => clearTimeout(t);
  }, [at, paused, inView, slide.ms, go]);

  const running = !paused && inView;
  return (
    <section className="pt-24 sm:pt-44">
      <Chapter id="features" label="Features" />
      <div className="mx-auto max-w-[1200px] px-4 pt-14 sm:px-6 sm:pt-24">
        <Reveal className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
          <Headline lead="Everything Isle does," dim="playing live." className="text-center text-[40px] sm:text-[60px] lg:text-left" />
          <p className="mx-auto max-w-[460px] text-center text-[16.5px] leading-relaxed text-white/55 lg:mx-0 lg:pb-2 lg:text-left">
            This is the real island, not a video. Watch each part play, or click into the desktop and try it yourself.
          </p>
        </Reveal>

        <Reveal soft className="relative isolate mt-12">
          <Glow className="inset-x-[8%] -inset-y-12" />
          <div ref={ref} className="rounded-[28px] bg-white/[.03] p-2 ring-1 ring-inset ring-white/[.08] backdrop-blur sm:p-3">
            <div onPointerDown={() => setPaused(true)}>
              <IsleProvider init={{locked: true}}>
                <Director slide={slide} active={inView} />
                <Desktop window={false} height={470} mobileWidth={800} mobileHeight={440} wallpaper={asset(slide.wallpaper)}>
                  <Island areaHeight={360} />
                </Desktop>
              </IsleProvider>
            </div>

            <div className="flex flex-col gap-4 px-2 pb-2 pt-5 sm:flex-row sm:items-center sm:justify-between sm:px-3 sm:pb-3">
              <div key={slide.key} className="page-in flex min-w-0 items-baseline gap-3">
                <span className="text-[13px] font-semibold tabular-nums text-white/35">{String(at + 1).padStart(2, '0')}</span>
                <p className="min-w-0 text-[15px] leading-snug text-white/55">
                  <span className="font-semibold text-white">{slide.title}</span> {slide.body}
                </p>
              </div>
              <div className="flex shrink-0 gap-2 self-end sm:self-auto">
                <RoundButton label="Previous" icon="isle-chevron-left-symbolic" onClick={() => go(-1)} />
                <RoundButton label="Next" icon="isle-chevron-right-symbolic" onClick={() => go(1)} />
                <RoundButton label={paused ? 'Play' : 'Pause'} icon={paused ? 'isle-play-symbolic' : 'isle-pause-symbolic'} onClick={() => setPaused(p => !p)} />
              </div>
            </div>

            {/* Every part, all in view: three to a row on a phone, one row on a wider screen. */}
            <div role="tablist" aria-label="Features" className="grid grid-cols-3 gap-1.5 px-2 pb-2 sm:px-3 sm:pb-3 md:grid-cols-6">
              {SLIDES.map((s, i) => (
                <button key={s.key} type="button" role="tab" aria-selected={i === at} onClick={() => setAt(i)}
                  className={`relative flex items-center justify-center gap-2 overflow-hidden rounded-full px-3 py-2 text-[13px] font-semibold transition-colors ${i === at ? 'bg-white text-black' : 'bg-white/[.05] text-white/60 hover:bg-white/[.09] hover:text-white'}`}>
                  <span className="hidden sm:inline-flex"><Icon name={s.icon} size={13} /></span>
                  <span className="truncate">{s.label}</span>
                  {i === at && (
                    <span key={`${at}-${running}`} aria-hidden className="stage-progress absolute inset-x-0 bottom-0 h-[2px] origin-left bg-black/25"
                      style={{animationDuration: `${s.ms}ms`, animationPlayState: running ? 'running' : 'paused'}} />
                  )}
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
