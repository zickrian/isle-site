'use client';

// A desktop with an island of its own that plays one part of Isle by itself: the assistant at work,
// a coding agent asking, lyrics, or alerts coming and going. Reach in and it is yours to use.

import {useEffect, useRef, useState} from 'react';
import type {StoreApi} from 'zustand';
import {asset} from '@/lib/asset';
import {Desktop} from './Desktop';
import {Island, IsleProvider} from './island/Island';
import {useIsleApi, type AlertKind, type IsleInit, type IsleStore} from './island/store';

export type SceneKind = 'assistant' | 'agents' | 'lyrics' | 'alerts';

const INIT: Record<SceneKind, IsleInit> = {
  assistant: {locked: true},
  agents: {locked: true},
  lyrics: {presentation: 'expanded', tab: 'music', musicMode: 'lyrics', playing: true, locked: true, pos0: 12},
  alerts: {locked: true},
};

const WALLPAPERS: Record<SceneKind, string> = {
  assistant: '/wallpapers/dawn.webp',
  agents: '/wallpapers/graphite.webp',
  lyrics: '/wallpapers/dusk.webp',
  alerts: '/wallpapers/isle-dusk.webp',
};

const ASKS = ['Play some jazz', 'Install VLC', 'Why is my laptop slow?', 'Putar lagu santai'];

const ALERTS: [AlertKind, Record<string, unknown>?][] = [
  ['charging'], ['bluetooth'], ['meeting'],
  ['notification', {title: 'Ana', body: 'Lunch at 12? I booked the place by the park.', action: 'Reply', badge: 'mail'}],
  ['caps'], ['reminder', {text: 'Send the launch notes to Ana'}], ['volume'],
];

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/** Waits until `done` holds, or the run is over. */
async function until(done: () => boolean, alive: () => boolean, every = 200) {
  while (alive() && !done())
    await sleep(every);
}

async function play(kind: SceneKind, api: StoreApi<IsleStore>, alive: () => boolean, manual: () => boolean) {
  const s = () => api.getState();
  let turn = 0;
  while (alive()) {
    if (kind === 'assistant') {
      s().openVoice();
      await sleep(1400);
      if (!alive() || manual())
        return;
      s().ask(ASKS[turn++ % ASKS.length]);
      await until(() => s().voice.phase === 'reply' || s().voice.phase === 'card', alive);
      if (s().voice.phase === 'card') {
        await sleep(2400);
        if (manual())
          return;
        s().runCard();
        await until(() => s().voice.phase === 'reply', alive);
      }
      await sleep(4500);
      if (manual())
        return;
    } else if (kind === 'agents') {
      const agent = turn++ % 2 ? {project: 'api', agent: 'Codex', command: 'npm run build'} : {project: 'shop', agent: 'Claude Code', command: 'git push origin main'};
      s().showAlert('approval', agent);
      await sleep(5000);
      if (!manual() && s().alert?.kind === 'approval' && !s().alert?.answered)
        s().answer(turn % 3 ? 'allow' : 'always');
      // Answered, then the agent's report, then a breath before it asks again.
      await until(() => s().alert?.kind !== 'approval', alive);
      await sleep(2600);
      await until(() => !s().hold, alive);
      s().dismissAlert();
      await sleep(1600);
    } else if (kind === 'alerts') {
      const [alert, data] = ALERTS[turn++ % ALERTS.length];
      if (alert === 'volume')
        s().setVolume(0.35 + Math.random() * 0.5, true);
      else
        s().showAlert(alert, data);
      await sleep(2600);
      await until(() => !s().hold, alive);
      s().dismissAlert();
      await sleep(900);
    } else {
      return;
    }
  }
}

function Player({kind, active, manual}: {kind: SceneKind; active: boolean; manual: {current: boolean}}) {
  const api = useIsleApi();
  useEffect(() => {
    if (!active)
      return;
    let alive = true;
    play(kind, api, () => alive, () => manual.current);
    return () => {
      alive = false;
    };
  }, [kind, active, api, manual]);
  return null;
}

export function Scene({kind, height = 360, mobileHeight = kind === 'lyrics' ? 300 : 340}: {kind: SceneKind; height?: number; mobileHeight?: number}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  // Once the visitor reaches in, the scene stops playing by itself where it would get in their way.
  const manual = useRef(false);
  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), {threshold: 0.35});
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} onPointerDown={() => { manual.current = true; }}>
      <IsleProvider init={INIT[kind]}>
        <Player kind={kind} active={active} manual={manual} />
        <Desktop height={height} mobileHeight={mobileHeight} window={false} wallpaper={asset(WALLPAPERS[kind])}>
          <Island areaHeight={Math.min(height, 340)} />
        </Desktop>
      </IsleProvider>
    </div>
  );
}
