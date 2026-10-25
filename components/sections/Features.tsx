'use client';

// What Isle does: each part on a panel of its own, most with a desktop whose island plays that part
// by itself, then every page with Isle's own screenshot.

import type {ReactNode} from 'react';
import {COLORS, SHAPES, type ColorName, type ShapeName} from '@/lib/bot';
import {asset} from '@/lib/asset';
import {BotCanvas} from '../island/BotCanvas';
import {useIsleApi, type IsleStore} from '../island/store';
import {Icon} from '../island/widgets';
import {Reveal} from '../Reveal';
import {AppIcon, type Tint} from '../AppIcon';
import {Scene} from '../Scene';
import {showOnDemo} from '../demo';

type Card = {icon: string; tint: Tint; title: string; body: string; preview: string; try?: (s: IsleStore) => void};

const CARDS: Card[] = [
  {icon: 'isle-music', tint: 'pink', title: 'Music', preview: 'music',
    body: 'Spotify, YouTube in your browser, or any player: cover art with the app’s icon, a scrubber and controls. Volume and output one click away.',
    try: s => { s.set({musicMode: 'player'}); s.open('music'); }},
  {icon: 'isle-lyrics', tint: 'purple', title: 'Synced lyrics', preview: 'lyrics',
    body: 'The line being sung, large and bright, with pauses as breathing dots. The island widens and takes the cover’s colour.',
    try: s => { s.set({musicMode: 'lyrics', playing: true}); s.open('music'); }},
  {icon: 'isle-phone-symbolic', tint: 'green', title: 'Calls', preview: 'call',
    body: 'WhatsApp, Telegram, Meet or any app. The closed island shows how long the call has lasted; open it to see the call live and mute.',
    try: s => { if (!s.call) s.startCall(); s.open('call'); }},
  {icon: 'isle-timer', tint: 'indigo', title: 'Focus', preview: 'focus',
    body: 'A Pomodoro timer with breaks and Do Not Disturb. Its ring and time stay in the closed island, even beside a song.',
    try: s => s.open('focus')},
  {icon: 'isle-tasks', tint: 'orange', title: 'Reminders', preview: 'reminders',
    body: 'A plain list. Add one, rename it in place, tick it off and it is struck through, then goes.',
    try: s => s.open('reminders')},
  {icon: 'isle-calendar', tint: 'light', title: 'Calendar', preview: 'calendar',
    body: 'Your Google and other calendars beside the month, events added in a line, and Join five minutes before a meeting.',
    try: s => s.open('calendar')},
  {icon: 'isle-clipboard', tint: 'blue', title: 'Clipboard shelf', preview: 'clipboard',
    body: 'Text, links, images and files you copy, with search, filters and pins. Super+V to paste. Password managers never land here.',
    try: s => s.open('shelf')},
  {icon: 'isle-shelf', tint: 'teal', title: 'Files tray', preview: 'files',
    body: 'Drop files on the island. They wait there, with thumbnails, until you drag them into any app or click one to copy it.',
    try: s => s.open('shelf')},
  {icon: 'isle-bell', tint: 'red', title: 'Notifications', preview: 'notifications',
    body: 'GNOME’s notifications as a plain list, newest first, with Reply and Mark as read under the pointer, and Do Not Disturb a click away.',
    try: s => s.open('notifications')},
  {icon: 'isle-gauge', tint: 'graphite', title: 'AI usage', preview: 'usage',
    body: 'How much of your Claude and ChatGPT plan limits is used, a bar for each and when it resets, with a warning as one nears its end.',
    try: s => s.open('usage')},
];

const LOOKS: [ShapeName, ColorName][] = [
  ['circle', 'cloud'], ['pebble', 'peach'], ['squircle', 'mint'], ['capsule', 'sky'],
  ['cloud', 'lavender'], ['hexagon', 'amber'], ['drop', 'coral'], ['ghost', 'graphite'],
];

function BotLooks() {
  const api = useIsleApi();
  return (
    <div className="mx-auto max-w-[920px]">
      <ul className="grid grid-cols-4 gap-x-1 gap-y-3 sm:grid-cols-8">
        {LOOKS.map(([shape, color]) => (
          <li key={shape}>
            <button type="button" onClick={() => showOnDemo(api, s => { s.set({bot: {shape, color}}); s.openVoice(); })}
              className="group flex w-full flex-col items-center gap-1.5 rounded-[16px] py-2.5 transition-colors hover:bg-white/[.05]">
              <BotCanvas size={56} shape={shape} color={color} />
              <span className="text-[13px] font-medium text-ink-2">{SHAPES[shape].label}</span>
              <span className="-mt-1.5 text-[12px] text-ink-4">{COLORS[color].label}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/[.06] pt-5">
        <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-ink-4">Colours</span>
        <ul className="flex flex-wrap gap-2">
          {(Object.keys(COLORS) as ColorName[]).map(c => (
            <li key={c} title={COLORS[c].label} className="h-[18px] w-[18px] rounded-full ring-1 ring-white/15" style={{background: COLORS[c].body}} />
          ))}
        </ul>
        <span className="text-[12px] text-ink-4">or your own</span>
      </div>
    </div>
  );
}

/** One of Isle's screenshots, on black as it sits on the desktop. */
function Preview({name, className = ''}: {name: string; className?: string}) {
  return (
    <div className={`flex items-center justify-center overflow-hidden rounded-[16px] bg-[#16161a] hairline ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset(`/previews/${name}.webp`)} alt="" loading="lazy" className="block h-auto max-h-full w-full object-contain" />
    </div>
  );
}

const STATS = [
  {value: '~10 MB', label: 'of memory for its service'},
  {value: '0%', label: 'CPU while idle, no polling'},
  {value: '99.8%', label: 'of frames on time at 60 Hz'},
  {value: '7.5 MB', label: 'on disk, all of it'},
];

/** A headline in two voices: plain, then the rest in italic serif. */
export function Headline({plain, italic, as: Tag = 'h2', className = ''}: {plain: string; italic?: string; as?: 'h1' | 'h2' | 'h3'; className?: string}) {
  return (
    <Tag className={`font-bold leading-[1] tracking-[-0.05em] text-white ${className}`}>
      {plain}
      {italic && <> <span className="font-serif font-normal italic tracking-[-0.015em]">{italic}</span></>}
    </Tag>
  );
}

function Tags({items}: {items: ReactNode[]}) {
  return (
    <ul className="mx-auto mt-7 flex max-w-3xl flex-wrap justify-center gap-2">
      {items.map((t, i) => (
        <li key={i} className="inline-flex items-center gap-1.5 rounded-full bg-white/[.06] px-3.5 py-1.5 text-[13px] font-medium text-white/75 hairline">{t}</li>
      ))}
    </ul>
  );
}

/** A part of Isle on a panel of its own: what it is, a few words on it, then the thing itself. */
function Panel({id, plain, italic, body, tags, children}: {id?: string; plain: string; italic?: string; body: ReactNode; tags?: ReactNode[]; children: ReactNode}) {
  return (
    <Reveal soft className="pt-24 sm:pt-32">
      <div id={id} className="mx-auto max-w-3xl text-center">
        <Headline plain={plain} italic={italic} className="text-[44px] sm:text-[68px]" />
        <p className="mx-auto mt-5 max-w-2xl text-[16.5px] leading-relaxed text-white/60">{body}</p>
      </div>
      {tags && <Tags items={tags} />}
      <div className="mt-12 sm:mt-14">{children}</div>
    </Reveal>
  );
}

const Logo = ({name}: {name: string}) => <Icon name={name} size={13} />;

export function Features() {
  const api = useIsleApi();
  return (
    <section id="features" className="scroll-mt-20 pt-32 sm:pt-40">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <Reveal className="mx-auto max-w-4xl text-center">
          <Headline plain="Your desktop," italic="at a glance." className="text-[48px] sm:text-[80px]" />
          <p className="mx-auto mt-6 max-w-2xl text-[17px] leading-relaxed text-white/60">
            Isle turns the centre of the top bar into a black notch. At rest it shows the time and what is going on.
            Rest the pointer on it and it opens with spring physics; pass over it and it stays closed.
          </p>
        </Reveal>

        <div className="flex flex-col">
          <Panel plain="Just ask." italic="Isle does it."
            body={<>Press Super+I and say it, or type it, in English or Indonesian: play a song, find a file, put windows side by side, install an app, explain why the laptop is slow. It works step by step, with the AI you already use, and asks before it runs anything.</>}
            tags={[<><Logo name="isle-claude" /> Claude Code</>, <><Logo name="isle-openai" /> Codex</>, <><Logo name="isle-sparkle-symbolic" /> Antigravity</>,
              'English and Indonesian', 'Speech on your computer', 'A command waits for Run', 'Carries on in the background']}>
            <Scene kind="assistant" />
          </Panel>

          <Panel plain="Your coding agents ask." italic="Right here."
            body="When Claude Code or Codex wants to run something, answer from the island without leaving your work: Deny, Allow or, for Claude Code, Always. When one is done, the island says what it did."
            tags={['Claude Code', 'Codex', 'Deny, Allow, Always', 'Says when it’s done', 'Quiet while you’re in its window']}>
            <Scene kind="agents" />
          </Panel>

          <Panel plain="Your music," italic="right at the top."
            body="Spotify, YouTube in your browser, or any player, with its lyrics in time. The island widens and takes the cover’s colour; click a line to jump to it."
            tags={['Spotify and YouTube', 'Any MPRIS player', 'Synced lyrics from LRCLIB', 'The cover’s colour', 'Volume and output']}>
            <Scene kind="lyrics" />
          </Panel>

          <Panel plain="Right where" italic="you look."
            body="Volume, Caps Lock, charging, AirPods, meetings with Join, notifications with Reply and reminders appear in the notch instead of the middle of the screen. Hold the pointer on one to keep it."
            tags={['Charging and battery', 'Bluetooth devices', 'Meetings with Join', 'Reply to notifications', 'Privacy dots', 'Recording timer']}>
            <Scene kind="alerts" />
          </Panel>

          <Panel id="pages" plain="And every page," italic="one hover away."
            body="A tab for each, in the same black notch. Pick one to open it on the demo at the top.">
            <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
              {CARDS.map((c, i) => (
                <Reveal soft key={c.title} delay={(i % 2) * 80} className="group flex flex-col">
                  <Preview name={c.preview} className="aspect-[770/215]" />
                  <div className="flex flex-1 flex-col px-1 pt-5">
                    <div className="flex items-center gap-3">
                      <AppIcon icon={c.icon} tint={c.tint} size={36} />
                      <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-white">{c.title}</h3>
                    </div>
                    <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-white/60">{c.body}</p>
                    {c.try && (
                      <button type="button" onClick={() => showOnDemo(api, c.try!)}
                        className="mt-4 inline-flex w-fit items-center gap-1 text-[13.5px] font-semibold text-white/40 transition-colors hover:text-[#2997ff] group-hover:text-[#2997ff]">
                        Show me on the demo <Icon name="isle-chevron-right-symbolic" size={10} />
                      </button>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </Panel>

          <Panel plain="Make it" italic="yours."
            body="A bot of your own: eight shapes, from a circle to a cloud or a ghost, eleven colours or your own, and a glow round the island that matches it. Its eyes follow your pointer.">
            <BotLooks />
          </Panel>
        </div>

        <Reveal className="mt-28 grid grid-cols-2 gap-y-10 border-t border-white/[.08] pt-12 lg:grid-cols-4">
          {STATS.map(s => (
            <div key={s.value} className="px-2 text-center">
              <div className="text-[32px] font-bold tracking-[-0.045em] text-white sm:text-[40px]">{s.value}</div>
              <div className="mt-1 text-[13.5px] text-white/45">{s.label}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
