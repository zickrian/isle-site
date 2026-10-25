'use client';

// What Isle does, card by card, with Isle's own screenshots. Each card can show it on the demo island above.

import {useEffect, useRef, type ReactNode} from 'react';
import type {StoreApi} from 'zustand';
import {COLORS, SHAPES, type ColorName, type ShapeName} from '@/lib/bot';
import {BotCanvas} from '../island/BotCanvas';
import {ENGINES, useIsleApi, type IsleStore} from '../island/store';
import {Icon} from '../island/widgets';
import {Reveal} from '../Reveal';
import {AppIcon, type Tint} from '../AppIcon';
import {asset} from '@/lib/asset';

type Api = StoreApi<IsleStore>;

/** Scrolls up to the demo, then does `action` on its island. */
function showOnDemo(api: Api, action: (s: IsleStore) => void) {
  const demo = document.getElementById('demo');
  demo?.scrollIntoView({behavior: 'smooth', block: 'start'});
  setTimeout(() => {
    const s = api.getState();
    if (s.presentation === 'voice')
      s.closeVoice();
    action(api.getState());
  }, 650);
}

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

function Clip({name}: {name: string}) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current!;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting)
        video.play().catch(() => {});
      else
        video.pause();
    }, {threshold: 0.3});
    io.observe(video);
    return () => io.disconnect();
  }, []);
  return (
    <div className="overflow-hidden rounded-[18px] bg-black hairline">
      <video ref={ref} src={asset(`/video/${name}.mp4`)} poster={asset(`/video/${name}.webp`)} muted loop playsInline preload="metadata" aria-hidden
        className="block h-auto w-full" />
    </div>
  );
}

/** A feature on a row of its own: what it is beside its words, and the thing itself full width below. */
function Story({icon, tint, eyebrow, title, body, extra, children, onTry, tryLabel = 'Try it on the demo', compact = false}: {
  icon: string; tint: Tint; eyebrow: string; title: string; body: ReactNode; extra?: ReactNode; children: ReactNode; onTry?: () => void; tryLabel?: string;
  /** Half a row: words above, the thing itself at the bottom. */
  compact?: boolean;
}) {
  const head = (
    <div>
      <div className="flex items-center gap-3">
        <AppIcon icon={icon} tint={tint} size={34} />
        <span className="text-[13px] font-semibold uppercase tracking-[0.1em] text-ink-4">{eyebrow}</span>
      </div>
      <h3 className={`mt-5 font-semibold leading-[1.1] tracking-[-0.03em] text-ink ${compact ? 'text-[26px] sm:text-[30px]' : 'text-[30px] sm:text-[38px]'}`}>{title}</h3>
    </div>
  );
  const words = (
    <div className="flex flex-col justify-end">
      <div className={`leading-relaxed text-ink-3 ${compact ? 'text-[15px]' : 'text-[15.5px]'}`}>{body}</div>
      {extra}
      {onTry && (
        <button type="button" onClick={onTry} className="mt-5 inline-flex w-fit items-center gap-1 text-[14px] font-semibold text-[#2997ff] hover:underline">
          {tryLabel} <Icon name="isle-chevron-right-symbolic" size={11} />
        </button>
      )}
    </div>
  );
  if (compact)
    return (
      <Reveal className="flex h-full flex-col rounded-[28px] bg-[#0c0c0e] p-6 hairline sm:p-8">
        {head}
        <div className="mt-4">{words}</div>
        <div className="pt-8">{children}</div>
      </Reveal>
    );
  return (
    <Reveal className="rounded-[28px] bg-[#0c0c0e] p-6 hairline sm:p-10">
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-14">
        {head}
        {words}
      </div>
      <div className="mt-8 sm:mt-10">{children}</div>
    </Reveal>
  );
}

const LOOKS: [ShapeName, ColorName][] = [
  ['circle', 'cloud'], ['pebble', 'peach'], ['squircle', 'mint'], ['capsule', 'sky'],
  ['cloud', 'lavender'], ['hexagon', 'amber'], ['drop', 'coral'], ['ghost', 'graphite'],
];

function BotLooks() {
  const api = useIsleApi();
  return (
    <div className="rounded-[18px] bg-black p-4 hairline sm:p-6">
      <ul className="grid grid-cols-4 gap-x-1 gap-y-3">
        {LOOKS.map(([shape, color]) => (
          <li key={shape}>
            <button type="button" onClick={() => showOnDemo(api, s => { s.set({bot: {shape, color}}); s.openVoice(); })}
              className="group flex w-full flex-col items-center gap-1.5 rounded-[16px] py-2.5 transition-colors hover:bg-white/[.05]">
              <BotCanvas size={48} shape={shape} color={color} />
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

export function Features() {
  const api = useIsleApi();
  return (
    <section id="features" className="scroll-mt-20 pt-32 sm:pt-40">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-ink-4">Features</p>
          <h2 className="mt-4 text-[40px] font-semibold leading-[1.05] tracking-[-0.04em] text-ink sm:text-[60px]">Everything, one hover away.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-[17px] leading-relaxed text-ink-3">
            Rest the pointer on the notch and it opens with spring physics into a small panel, a tab for each page. Pass over it on the way elsewhere and it stays closed.
          </p>
        </Reveal>

        <div className="mt-16 flex flex-col gap-5">
          <div className="grid gap-5 lg:grid-cols-2">
          <Story compact icon="isle-sparkle-symbolic" tint="indigo" eyebrow="Assistant" title="Just ask."
            body={<>Press <Kbd>Super</Kbd> <Kbd>I</Kbd> and say it, or type it, in English or Indonesian: play a song, find a file, put windows side by side, explain why the laptop is slow. It works step by step, each step checked, with the AI you already use.</>}
            extra={
              <div className="mt-5 flex flex-wrap gap-2">
                {ENGINES.map(e => (
                  <span key={e} className="inline-flex items-center gap-2 rounded-full bg-white/[.05] px-3 py-1.5 text-[13px] font-medium text-ink-2 hairline">
                    {e === 'Claude Code' ? <Icon name="isle-claude" size={14} /> : e === 'Codex' ? <Icon name="isle-openai" size={14} /> : <Icon name="isle-sparkle-symbolic" size={13} />}
                    {e}
                  </span>
                ))}
              </div>
            }
            onTry={() => showOnDemo(api, s => s.openVoice())}>
            <Clip name="ask-music" />
          </Story>

          <Story compact icon="isle-lock-symbolic" tint="graphite" eyebrow="Installs and fixes" title="It asks before it runs anything."
            body={'“Install LibreOffice”, “pasang codex”: it checks what your Linux has and shows the one command it wants to run, with what to know. Nothing runs until you press Run, and it checks the result before saying it worked.'}
            onTry={() => showOnDemo(api, s => { s.openVoice(); setTimeout(() => api.getState().ask('Install VLC'), 400); })}>
            <Clip name="card" />
          </Story>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
          <Story compact icon="isle-terminal-symbolic" tint="dark" eyebrow="Coding agents" title="Your agents ask. Right here."
            body="When Claude Code or Codex wants to run something, answer from the island: Deny, Allow or, for Claude Code, Always. When one is done, the island says what it did. Answering in its terminal works as before."
            onTry={() => showOnDemo(api, s => s.showAlert('approval', {project: 'shop', agent: 'Claude Code', command: 'git push origin main'}))}>
            <Clip name="agent" />
          </Story>

          <Story compact icon="isle-settings" tint="purple" eyebrow="Make it yours" title="A bot of your own."
            body="Eight shapes, from a circle to a cloud or a ghost, eleven colours or your own, and a glow round the island that matches it. Its eyes follow your pointer. Pick one to see it on the demo.">
            <BotLooks />
          </Story>
          </div>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {CARDS.map((c, i) => (
            <Reveal key={c.title} delay={(i % 2) * 80} className="group flex flex-col rounded-[24px] bg-[#0c0c0e] p-3 hairline">
              <Preview name={c.preview} className="aspect-[770/215]" />
              <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
                <div className="flex items-center gap-3">
                  <AppIcon icon={c.icon} tint={c.tint} size={36} />
                  <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-ink">{c.title}</h3>
                </div>
                <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-ink-3">{c.body}</p>
                {c.try && (
                  <button type="button" onClick={() => showOnDemo(api, c.try!)}
                    className="mt-4 inline-flex w-fit items-center gap-1 text-[13.5px] font-semibold text-ink-4 transition-colors hover:text-[#2997ff] group-hover:text-[#2997ff]">
                    Show me on the demo <Icon name="isle-chevron-right-symbolic" size={10} />
                  </button>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-5 grid items-center gap-8 rounded-[28px] bg-[#0c0c0e] p-6 hairline sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <div>
            <div className="flex items-center gap-3">
              <AppIcon icon="isle-bolt" tint="green" size={34} />
              <span className="text-[13px] font-semibold uppercase tracking-[0.1em] text-ink-4">Alerts</span>
            </div>
            <h3 className="mt-5 text-[30px] font-semibold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[38px]">Right where you look.</h3>
            <p className="mt-4 text-[15.5px] leading-relaxed text-ink-3">
              Volume, brightness, Caps Lock, charging, low battery, AirPods, going offline, reminders, meetings with Join and
              notifications with Reply, in the notch instead of the middle of the screen. Hold the pointer on one to keep it; its icon moves once as it appears.
            </p>
            <p className="mt-4 text-[14px] leading-relaxed text-ink-4">
              Also: privacy dots while the camera, mic or screen sharing is on, a recording timer, a slim glass top bar, and quiet in fullscreen.
            </p>
            <button type="button" onClick={() => showOnDemo(api, s => s.showAlert('charging'))}
              className="mt-5 inline-flex w-fit items-center gap-1 text-[14px] font-semibold text-[#2997ff] hover:underline">
              Try one on the demo <Icon name="isle-chevron-right-symbolic" size={11} />
            </button>
          </div>
          <Preview name="alerts" className="px-6 py-6" />
        </Reveal>

        <Reveal className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-[24px] bg-white/[.08] lg:grid-cols-4">
          {STATS.map(s => (
            <div key={s.value} className="bg-[#0c0c0e] px-6 py-7">
              <div className="text-[30px] font-semibold tracking-[-0.03em] text-ink sm:text-[36px]">{s.value}</div>
              <div className="mt-1 text-[13.5px] text-ink-4">{s.label}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function Kbd({children}: {children: ReactNode}) {
  return <kbd className="rounded-md bg-white/[.08] px-1.5 py-0.5 font-sans text-[13px] font-semibold text-ink-2 hairline">{children}</kbd>;
}
