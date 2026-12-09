'use client';

// Every page in the island, one at a time, with Isle's own screenshot in glass, a button to open it on
// the demo, and the bot that is yours to shape.

import {useRef, useState} from 'react';
import {COLORS, SHAPES, type ColorName, type ShapeName} from '@/lib/bot';
import {asset} from '@/lib/asset';
import {AppIcon, type Tint} from '../AppIcon';
import {BotCanvas} from '../island/BotCanvas';
import {useIsleApi, type IsleStore} from '../island/store';
import {Icon} from '../island/widgets';
import {Reveal, Stagger} from '../Reveal';
import {showOnDemo} from '../demo';
import {Chapter, Headline} from '../Type';

/** `shot`: Isle's own screenshot of the page, in glass (public/shots/page-*.webp). */
type Page = {icon: string; tint: Tint; title: string; body: string; tags: string[]; shot: string; fresh?: boolean; try?: (s: IsleStore) => void};

const PAGES: Page[] = [
  {icon: 'isle-music', tint: 'pink', title: 'Music', shot: 'music',
    body: 'Any player, with cover art, controls and output.', tags: ['Spotify', 'YouTube', 'Any player'],
    try: s => { s.set({musicMode: 'player'}); s.open('music'); }},
  {icon: 'isle-lyrics', tint: 'purple', title: 'Synced lyrics', shot: 'lyrics',
    body: 'The line being sung, in the cover’s colour.', tags: ['LRCLIB', 'Cover colour'],
    try: s => { s.set({musicMode: 'lyrics', playing: true}); s.open('music'); }},
  {icon: 'isle-sparkle-symbolic', tint: 'blue', title: 'Assistant', shot: 'assistant',
    body: 'Type, or ask aloud on Linux. Every command waits for Run.', tags: ['Super+I', 'Voice', 'Run or Deny'],
    try: s => s.openVoice()},
  {icon: 'isle-bell', tint: 'red', title: 'Notifications', shot: 'notifications',
    body: 'A tidy list, with Reply and Do Not Disturb.', tags: ['Reply', 'Do Not Disturb'],
    try: s => s.open('notifications')},
  {icon: 'isle-timer', tint: 'indigo', title: 'Focus', shot: 'focus',
    body: 'A Pomodoro timer that stays in the notch.', tags: ['Pomodoro', 'Do Not Disturb'],
    try: s => s.open('focus')},
  {icon: 'isle-tasks', tint: 'orange', title: 'Reminders', shot: 'reminders',
    body: 'A plain list. Tick it off, it’s gone.', tags: ['Rename', 'Tick off'],
    try: s => s.open('reminders')},
  {icon: 'isle-calendar', tint: 'light', title: 'Calendar', shot: 'calendar',
    body: 'Your calendars, with Join before a meeting.', tags: ['Super+V', 'Join', 'World clocks'],
    try: s => s.open('calendar')},
  {icon: 'isle-clipboard', tint: 'teal', title: 'Clipboard', shot: 'clipboard',
    body: 'Everything you copied, searchable and pinned.', tags: ['Search', 'Pins', 'Images'],
    try: s => s.open('shelf')},
  {icon: 'isle-shelf', tint: 'blue', title: 'Files tray', shot: 'files',
    body: 'Drop files on the island, drag them out later.', tags: ['Drag in', 'Drag out', 'Phone'],
    try: s => s.open('shelf')},
  {icon: 'isle-headphones-symbolic', tint: 'green', title: 'Devices', shot: 'devices', fresh: true,
    body: 'Each Bluetooth device, with its battery.', tags: ['Low battery alerts']},
  {icon: 'isle-gauge', tint: 'graphite', title: 'AI usage', shot: 'usage', fresh: true,
    body: 'Your AI plans’ limits at a glance, in your order.', tags: ['Claude', 'ChatGPT', 'Grok', 'Antigravity'],
    try: s => s.open('usage')},
  {icon: 'isle-apps', tint: 'yellow', title: 'Screen time', shot: 'apps',
    body: 'Where your time goes. Stays on your computer.', tags: ['Today', '7 days', '30 days']},
];

const LOOKS: [ShapeName, ColorName][] = [
  ['circle', 'cloud'], ['pebble', 'peach'], ['squircle', 'mint'], ['capsule', 'sky'],
  ['cloud', 'lavender'], ['hexagon', 'amber'], ['drop', 'coral'], ['ghost', 'graphite'],
  ['cat', 'natural'], ['bunny', 'natural'], ['rocket', 'natural'], ['sprout', 'natural'],
  ['star', 'natural'], ['chat', 'natural'], ['lightbulb', 'natural'], ['witch-hat', 'natural'],
];

function BotLooks() {
  const api = useIsleApi();
  return (
    <ul className="grid grid-cols-4 gap-x-1 gap-y-3 sm:grid-cols-8">
      {LOOKS.map(([shape, color]) => (
        <li key={shape}>
          <button type="button" onClick={() => showOnDemo(api, s => { s.set({bot: {shape, color}}); s.openVoice(); })}
            className="flex w-full flex-col items-center gap-1.5 rounded-[16px] py-3 transition-colors hover:bg-white/[.05]">
            <BotCanvas size={56} shape={shape} color={color} />
            <span className="text-[13px] font-medium text-ink-2">{SHAPES[shape].label}</span>
            <span className="-mt-1.5 text-[12px] text-ink-4">{color === 'natural' ? 'Its own colours' : COLORS[color].label}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

export function Pages() {
  const api = useIsleApi();
  const [on, setOn] = useState(0);
  const preview = useRef<HTMLDivElement>(null);
  const page = PAGES[on];

  const pick = (i: number) => {
    setOn(i);
    // On a phone the picture may be out of view above the cards: bring it back.
    const r = preview.current?.getBoundingClientRect();
    if (r && (r.top < 60 || r.bottom > window.innerHeight))
      preview.current!.scrollIntoView({behavior: 'smooth', block: 'center'});
  };

  return (
    <section className="pt-24 sm:pt-44">
      <Chapter id="pages" label="Every page" />
      <div className="mx-auto max-w-[1200px] px-4 pt-14 sm:px-6 sm:pt-24">
        <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
          <Headline lead="Every page," dim="one hover away." className="text-center text-[40px] sm:text-[60px] lg:text-left" />
          <Reveal from="right" delay={200}>
            <p className="mx-auto max-w-[460px] text-center text-[16.5px] leading-relaxed text-white/55 lg:mx-0 lg:pb-2 lg:text-left">
              Turn on the ones you need, and the island fits what&rsquo;s left. Pick one to see it.
            </p>
          </Reveal>
        </div>

        <Reveal from="blur" className="mx-auto mt-12 max-w-[980px]">
          <div ref={preview} className="scroll-mt-24">
            {/* Each page as Isle shows it, in glass over a forest; a new one comes in out of a little blur. */}
            <div className="relative aspect-[780/270] overflow-hidden rounded-[24px] bg-[#0d2a26] shadow-[0_30px_90px_-24px_rgba(0,0,0,.9)] ring-1 ring-inset ring-white/[.1]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img key={page.shot} src={asset(`/shots/page-${page.shot}.webp`)} alt={`Isle’s ${page.title} page, in glass`} width={780} height={270}
                className="shot-in block h-full w-full object-cover" />
            </div>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
              <p key={page.title} className="page-in text-[15.5px] leading-relaxed text-white/55">
                <span className="font-semibold text-white">{page.title}.</span> {page.body}
              </p>
              {page.try && (
                <button type="button" onClick={() => showOnDemo(api, page.try!)}
                  className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full bg-white/[.07] px-4 py-2 text-[13.5px] font-semibold text-white/85 transition-colors hairline hover:bg-white/[.13] hover:text-white sm:self-auto">
                  Try it live <Icon name="isle-chevron-up-symbolic" size={11} />
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {/* Every page as a card, hairlines between them: two to a row on a phone, four on a laptop. */}
        <Stagger role="tablist" aria-label="Isle's pages" from="up" step={50}
          className="mt-10 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
          {PAGES.map((p, i) => (
            <button key={p.title} type="button" role="tab" aria-selected={i === on} onClick={() => pick(i)}
              className={`pane group relative flex min-w-0 flex-col items-start gap-2.5 rounded-[22px] p-3.5 text-left sm:p-5 ${i === on ? 'pane-on' : 'pane-hover'}`}>
              <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105"><AppIcon icon={p.icon} tint={p.tint} size={34} /></span>
              {p.fresh && <span className="absolute right-3 top-3 rounded-full bg-white/[.12] px-2 py-0.5 text-[10.5px] font-semibold text-white/85 sm:right-4 sm:top-4">New</span>}
              <div className="min-w-0">
                <div className={`text-[15px] font-semibold tracking-[-0.015em] ${i === on ? 'text-white' : 'text-white/85'}`}>{p.title}</div>
                <p className="mt-1 text-[12.5px] leading-snug text-white/50 sm:text-[13px]">{p.body}</p>
                <p className="mt-2.5 hidden text-[11.5px] text-white/35 sm:block">{p.tags.join(' · ')}</p>
              </div>
            </button>
          ))}
        </Stagger>

        <Reveal from="scale" className="pane mt-24 rounded-[28px] p-6 sm:mt-32 sm:p-10">
          <div className="text-center">
            <h3 className="text-[28px] font-semibold tracking-[-0.035em] text-white sm:text-[34px]">Make it yours.</h3>
            <p className="mt-2 text-[15.5px] text-white/55">Twenty-five shapes, from a circle to a cat or a rocket, in their own colours or any of yours. Pick one to meet it.</p>
          </div>
          <div className="mt-8"><BotLooks /></div>
        </Reveal>
      </div>
    </section>
  );
}
