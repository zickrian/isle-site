'use client';

// Alerts (peek.js, alerts.js): a badge, a line or two, and what goes with it, in the island's place.

import {useEffect, useState, type CSSProperties, type ReactNode} from 'react';
import {useIsle, useIsleApi, type Alert} from './store';
import {BotCanvas} from './BotCanvas';
import {Icon, Ring} from './widgets';

const TONES = {
  neutral: '#ffffff', good: '#30d158', bad: '#ff453a', warn: '#ff9f0a', calendar: '#0a84ff',
  claude: 'rgb(217,120,87)', codex: 'rgb(15,163,128)',
} as const;
type Tone = keyof typeof TONES;

const withAlpha = (color: string, a: number) => {
  if (color.startsWith('#')) {
    const n = parseInt(color.slice(1), 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
  }
  return color.replace('rgb(', 'rgba(').replace(')', `,${a})`);
};

function Badge({icon, tone = 'neutral', motion, size = 16}: {icon: ReactNode | string; tone?: Tone; motion?: string; size?: number}) {
  const color = TONES[tone];
  const bg = tone === 'neutral'
    ? 'linear-gradient(rgba(255,255,255,.16), rgba(255,255,255,.08))'
    : `linear-gradient(${withAlpha(color, 0.34)}, ${withAlpha(color, 0.16)})`;
  return (
    <span className="isle-peek-icon" style={{background: bg, color}}>
      <span className={motion ? `m-${motion}` : undefined} style={{display: 'inline-flex'}}>
        {typeof icon === 'string' ? <Icon name={icon} size={size} /> : icon}
      </span>
    </span>
  );
}

function RingBadge({value, tone, icon, motion, iconSize = 12}: {value: number; tone: Tone; icon: ReactNode | string; motion?: string; iconSize?: number}) {
  const color = TONES[tone];
  return (
    <Ring size={32} value={value} width={3} color={color} sweep>
      <span className="isle-peek-ring-badge m-pop" style={{background: `linear-gradient(${withAlpha(color, 0.34)}, ${withAlpha(color, 0.16)})`, color}}>
        <span className={motion ? `m-${motion}` : undefined} style={{display: 'inline-flex'}}>
          {typeof icon === 'string' ? <Icon name={icon} size={iconSize} /> : icon}
        </span>
      </span>
    </Ring>
  );
}

function useCountUp(target: number, delay = 350, ms = 1000) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let frame = 0;
    const start = performance.now() + delay;
    const tick = (now: number) => {
      const t = Math.max(0, Math.min(1, (now - start) / ms));
      setV(Math.round(target * (1 - (1 - t) ** 3)));
      if (t < 1)
        frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, delay, ms]);
  return v;
}

function Value({percent}: {percent: number}) {
  const v = useCountUp(percent);
  return <span className="isle-peek-value">{v}%</span>;
}

function Level({value, tone = 'neutral'}: {value: number; tone?: Tone}) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setShown(value), 200);
    return () => clearTimeout(t);
  }, [value]);
  return (
    <span style={{display: 'inline-flex', alignItems: 'center', gap: 8}}>
      <span className="isle-level" style={{width: 72, position: 'relative', overflow: 'hidden', display: 'block'}}>
        <span style={{position: 'absolute', left: 0, top: 0, bottom: 0, borderRadius: 3, background: TONES[tone], width: `${shown * 100}%`,
          transition: shown === value ? 'width 500ms cubic-bezier(0.33,1,0.68,1)' : 'width 160ms ease-out'}} />
      </span>
      <span className="isle-peek-level-text">{Math.round(value * 100)}%</span>
    </span>
  );
}

function VolumeGlyph({level}: {level: number}) {
  const waves = level <= 0 ? 0 : Math.ceil(level * 3);
  return (
    <span style={{position: 'relative', width: 16, height: 16, display: 'inline-block'}}>
      <Icon name={level <= 0 ? 'isle-speaker-off-symbolic' : 'isle-speaker-0-symbolic'} size={16} style={{position: 'absolute', inset: 0}} />
      {level > 0 && [1, 2, 3].map(i => (
        <Icon key={i} name={`isle-speaker-wave-${i}-symbolic`} size={16}
          style={{position: 'absolute', inset: 0, transformOrigin: '45% 50%', transition: `transform 180ms cubic-bezier(0.33,1,0.68,1) ${i * 70}ms, opacity 180ms ${i * 70}ms`,
            opacity: i <= waves ? 1 : 0, transform: i <= waves ? 'scale(1)' : 'scale(.6)'}} />
      ))}
    </span>
  );
}

function Pill({children, kind = 'grey', onClick, style}: {children: ReactNode; kind?: 'grey' | 'accent' | 'white'; onClick?: () => void; style?: CSSProperties}) {
  return (
    <button type="button" onClick={e => { e.stopPropagation(); onClick?.(); }}
      className={`isle-pill isle-pill-small ${kind === 'accent' ? 'isle-pill-accent' : kind === 'white' ? 'isle-pill-white' : ''}`} style={style}>
      {children}
    </button>
  );
}

function Row({badge, title, subtitle, accessory}: {badge: ReactNode; title: ReactNode; subtitle?: ReactNode; accessory?: ReactNode}) {
  return (
    <div className="isle-peek-row" style={{minHeight: subtitle ? 52 : 44}}>
      {badge}
      <div style={{display: 'flex', flexDirection: 'column', minWidth: 0, flex: 1}}>
        <span className="isle-peek-title">{title}</span>
        {subtitle && <span className="isle-peek-subtitle isle-ellipsis">{subtitle}</span>}
      </div>
      {accessory && <span style={{flex: 'none', display: 'inline-flex', alignItems: 'center'}}>{accessory}</span>}
    </div>
  );
}

const Envelope = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
    <rect x="2" y="3.5" width="12" height="9" rx="2" /><path d="M2.5 5l5.5 4 5.5-4" />
  </svg>
);
const Bubble = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8 2c3.6 0 6.5 2.3 6.5 5.2S11.6 12.4 8 12.4c-.6 0-1.2-.1-1.8-.2L3 13.8l.8-2.6C2.3 10.3 1.5 8.8 1.5 7.2 1.5 4.3 4.4 2 8 2z" /></svg>
);
export const AppGlyph = ({kind}: {kind: string}) => kind === 'mail' ? <Envelope /> : kind === 'chat' ? <Bubble />
  : <Icon name={kind === 'calendar' ? 'isle-calendar' : kind === 'update' ? 'isle-update-symbolic' : 'isle-info-symbolic'} size={14} />;

/** The bot with a small badge on its corner: "!" while it asks, a tick or a cross once answered. */
function BotBadge({mark, shape, color}: {mark: '!' | 'check' | 'cross'; shape: import('@/lib/bot').ShapeName; color: import('@/lib/bot').ColorName}) {
  const bg = mark === '!' ? '#ff9f0a' : mark === 'check' ? '#30d158' : '#ff453a';
  return (
    <span className={mark === 'check' ? 'm-hop' : mark === 'cross' ? 'm-shake' : undefined} style={{position: 'relative', width: 46, height: 46, flex: 'none', display: 'block'}}>
      <BotCanvas size={46} shape={shape} color={color} form={mark === '!' ? 'asking' : mark === 'check' ? 'success' : 'error'} follow={false} />
      <span style={{position: 'absolute', left: 1, top: 1, width: 16, height: 16, borderRadius: 8, background: bg, border: '1.5px solid #000',
        display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff'}}>
        {mark === '!' ? <svg width="8" height="10" viewBox="0 0 8 10"><path d="M4 1.5v4.2" stroke="#fff" strokeWidth="2" strokeLinecap="round" /><circle cx="4" cy="8.4" r="1.1" fill="#fff" /></svg>
          : mark === 'check' ? <svg width="9" height="9" viewBox="0 0 9 9"><path d="M1.6 4.8l2 2 3.8-4.4" stroke="#fff" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
            : <svg width="8" height="8" viewBox="0 0 8 8"><path d="M2 2l4 4M6 2L2 6" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" /></svg>}
      </span>
    </span>
  );
}

function Decision({alert}: {alert: Alert}) {
  const api = useIsleApi();
  const bot = useIsle(s => s.bot);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 500);
    return () => clearTimeout(t);
  }, []);
  const answer = (choice: 'allow' | 'always' | 'deny') => ready && api.getState().answer(choice);
  const d = alert.data as {project?: string; agent?: string; command?: string; text?: string};
  if (alert.kind === 'approval') {
    const answered = alert.answered;
    return (
      <div className="isle-peek-row-asks" style={{width: 440}}>
        <BotBadge mark={!answered ? '!' : answered === 'deny' ? 'cross' : 'check'} shape={bot.shape} color={bot.color} />
        <div className={answered === 'deny' ? 'm-shake' : undefined} style={{display: 'flex', flexDirection: 'column', minWidth: 0, width: 328}}>
          <span className="isle-peek-title">{d.project ?? 'shop'} needs permission</span>
          <span className="isle-peek-subtitle">{d.agent ?? 'Claude Code'}</span>
          <code className="isle-peek-code">{d.command ?? 'git push origin main'}</code>
          {!answered ? (
            <div className="isle-peek-actions">
              <Pill onClick={() => answer('deny')}>Deny</Pill>
              <Pill onClick={() => answer('allow')}>Allow</Pill>
              <Pill kind="white" onClick={() => answer('always')}>Always</Pill>
            </div>
          ) : (
            <div className="isle-peek-answered" style={{color: answered === 'deny' ? '#ff453a' : '#30d158'}}>
              <Icon name={answered === 'deny' ? 'isle-close-symbolic' : 'isle-check-symbolic'} size={12} />
              <span className="isle-peek-answered-text">{answered === 'deny' ? 'Denied' : answered === 'always' ? 'Always allowed here' : 'Allowed'}</span>
            </div>
          )}
        </div>
      </div>
    );
  }
  // Done: what it did, and a way back to it.
  const text = alert.kind === 'voice-done' ? d.text : 'Pushed main to origin. The 3 new commits are on GitHub now.';
  return (
    <div className="isle-peek-row-asks" style={{width: 440}}>
      <BotBadge mark="check" shape={bot.shape} color={bot.color} />
      <div style={{display: 'flex', flexDirection: 'column', minWidth: 0, width: 328}}>
        <span className="isle-peek-title isle-clamp-2">{text}</span>
        <span className="isle-peek-subtitle">{alert.kind === 'voice-done' ? 'Assistant' : 'shop · Claude Code finished'}</span>
        <div className="isle-peek-actions">
          {alert.kind === 'agent-done' && <Pill onClick={() => api.getState().dismissAlert()}>Open terminal</Pill>}
          <Pill kind="white" onClick={() => api.getState().dismissAlert()}>OK</Pill>
        </div>
      </div>
    </div>
  );
}

export function Peek() {
  const alert = useIsle(s => s.alert);
  const volume = useIsle(s => s.volume);
  const api = useIsleApi();
  if (!alert)
    return <div style={{width: 220, height: 50}} />;
  const d = alert.data as Record<string, string | number | undefined>;
  let body: ReactNode;
  switch (alert.kind) {
  case 'approval':
  case 'agent-done':
  case 'voice-done':
    return <div style={{paddingTop: 6}}><Decision alert={alert} /></div>;
  case 'volume':
    body = <Row badge={<Badge icon={<VolumeGlyph level={volume} />} />} title="Volume" subtitle="Speakers" accessory={<Level value={volume} />} />;
    break;
  case 'brightness':
    body = <Row badge={<Badge icon="isle-sun-symbolic" />} title="Brightness" subtitle="Built-in Display" accessory={<Level value={(d.level as number) ?? 0.7} />} />;
    break;
  case 'caps':
    body = <Row badge={<Badge icon="isle-capslock-symbolic" motion="rise" />} title="Caps Lock"
      accessory={<span className="isle-peek-status" style={{color: '#fff', background: 'rgba(255,255,255,.14)'}}>On</span>} />;
    break;
  case 'charging':
    body = <Row badge={<RingBadge value={0.76} tone="good" icon="isle-bolt" motion="pulse" />} title="Charging" subtitle="Charger connected" accessory={<Value percent={76} />} />;
    break;
  case 'unplugged':
    body = <Row badge={<RingBadge value={0.76} tone="neutral" icon="isle-battery-symbolic" iconSize={14} />} title="On battery" subtitle="Charger disconnected" accessory={<Value percent={76} />} />;
    break;
  case 'battery-low':
    body = <Row badge={<RingBadge value={0.12} tone="bad" icon="isle-battery-low-symbolic" iconSize={14} motion="pulse" />} title="Low battery" subtitle="Plug in your charger soon" accessory={<Value percent={12} />} />;
    break;
  case 'full':
    body = <Row badge={<RingBadge value={1} tone="good" icon="isle-bolt" motion="pulse" />} title="Fully charged" subtitle="You can unplug your charger" accessory={<Value percent={100} />} />;
    break;
  case 'bluetooth':
    body = <Row badge={<RingBadge value={0.85} tone="neutral" icon="isle-headphones-symbolic" motion="bounce" />} title="AirPods Pro" subtitle="Connected" accessory={<Value percent={85} />} />;
    break;
  case 'offline':
    body = <Row badge={<Badge icon="isle-wifi-off-symbolic" tone="bad" motion="shake" />} title="Offline" subtitle="The network connection was lost" />;
    break;
  case 'reminder':
    body = <Row badge={<Badge icon="isle-bell" tone="warn" motion="ring" />} title={<span className="isle-clamp-2">{d.text ?? 'Send the launch notes to Ana'}</span>} subtitle="Reminder" />;
    break;
  case 'meeting':
    body = <Row badge={<Badge icon="isle-video-symbolic" tone="calendar" motion="bounce" />} title="Weekly sync in 5 min" subtitle={'17:30 – 18:00 · Google Meet'}
      accessory={<Pill kind="accent" onClick={() => api.getState().dismissAlert()}>Join</Pill>} />;
    break;
  case 'notification':
    body = <Row badge={<Badge icon={<AppGlyph kind={(d.badge as string) ?? 'mail'} />} motion="ring" />} title={d.title ?? 'Ana'}
      subtitle={d.body ?? 'Lunch at 12? I booked the place by the park.'}
      accessory={<Pill onClick={() => api.getState().dismissAlert()}>{d.action ?? 'Reply'}</Pill>} />;
    break;
  case 'pomodoro':
    body = <Row badge={<Badge icon="isle-timer-symbolic" tone="good" motion="bounce" />} title="Focus session done" subtitle="Time for a 5 min break"
      accessory={<Pill onClick={() => api.getState().dismissAlert()}>Start break</Pill>} />;
    break;
  case 'usage':
    body = <Row badge={<RingBadge value={0.86} tone="claude" icon={<Icon name="isle-claude" size={12} />} />} title="Claude" subtitle={'Weekly limit · resets Sat 09:30'} accessory={<Value percent={86} />} />;
    break;
  case 'recording':
    body = <Row badge={<Badge icon="isle-record-symbolic" tone="bad" motion="pulse" />} title="Recording screen"
      accessory={<Pill onClick={() => { api.getState().toggleRecording(); api.getState().dismissAlert(); }}>Stop</Pill>} />;
    break;
  default:
    body = null;
  }
  return <div style={{paddingTop: 6, minWidth: 220, maxWidth: 380}}>{body}</div>;
}
