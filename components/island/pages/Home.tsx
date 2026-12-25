'use client';

// Home (pages/home.js): a card for each page picked; a card opens its page.

import {useEffect, useState, type CSSProperties, type ReactNode} from 'react';
import {MONTHS, Month} from '../Month';
import {AppTile} from '../AppTile';
import {TRACKS} from '../data';
import {timerShare, useIsle, useIsleApi, type Tab} from '../store';
import {useTicking} from '../useTicking';
import {Icon, Ring, fmt, useNow} from '../widgets';
import {Progress, Transport} from './Music';
import {LOADS, degrees, drift} from './System';

/** The whole card opens its page; what is on it (buttons, the slider) acts by itself. */
function Card({page, name, className = '', style, children}: {page: Tab; name: string; className?: string; style?: CSSProperties; children: ReactNode}) {
  const api = useIsleApi();
  return (
    <div className={`isle-tile isle-home-card ${className}`} style={style} onClick={() => api.getState().setTab(page)}>
      {children}
      <button type="button" className="isle-home-open" aria-label={`Open ${name}`} onClick={e => { e.stopPropagation(); api.getState().setTab(page); }} />
    </div>
  );
}

function MusicCard() {
  const track = TRACKS[useIsle(s => s.track)];
  return (
    <Card page="music" name="Music" className="isle-home-music" style={{backgroundImage: `linear-gradient(rgba(0,0,0,.2), rgba(0,0,0,.2)), url(${track.cover})`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 8, height: 28}}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={track.cover} width={28} height={28} alt="" style={{borderRadius: 7}} />
        <span style={{minWidth: 0, lineHeight: 1.2}}>
          <span className="isle-ellipsis" style={{fontSize: 12, fontWeight: 600}}>{track.artist}</span>
          <span className="isle-ellipsis" style={{fontSize: 11, color: 'rgba(255,255,255,.86)'}}>{track.album}</span>
        </span>
      </div>
      <span style={{flex: 1}} />
      <span className="isle-ellipsis" style={{fontSize: 16, fontWeight: 700, letterSpacing: -0.2}}>{track.title}</span>
      <Progress top={2} />
      <span style={{flex: 1}} />
      <Transport gap={16} pad={4} />
    </Card>
  );
}

function TimerCard() {
  const api = useIsleApi();
  const t = useIsle(s => s.timer);
  const control = (icon: string, label: string, act: () => void) => (
    <button type="button" className="isle-home-control" onClick={e => { e.stopPropagation(); act(); }}>
      <span className="isle-btn isle-btn-round" style={{padding: 6}}><Icon name={icon} size={14} /></span>
      {label}
    </button>
  );
  return (
    <Card page="focus" name="Timer" style={{alignItems: 'center', justifyContent: 'center', gap: 8}}>
      <Ring size={70} width={4} value={timerShare(t)} track={0.14} color={t.phase === 'break' ? '#30d158' : 'var(--timer)'}>
        <span className="tnum" style={{fontSize: 17, fontWeight: 600, letterSpacing: -0.2}}>{fmt(t.left)}</span>
      </Ring>
      <div style={{display: 'flex', gap: 20}}>
        {control(t.running ? 'isle-pause-symbolic' : 'isle-play-symbolic', t.running ? 'Pause' : t.started ? 'Resume' : 'Start', () => api.getState().startTimer())}
        {t.started && control('isle-stop-symbolic', 'Stop', () => api.getState().resetTimer())}
      </div>
    </Card>
  );
}

/** A card's caption: its page's icon and name, dim, and how many wait there. */
function Caption({icon, name, children}: {icon: string; name: string; children?: ReactNode}) {
  return (
    <div className="isle-home-caption">
      <Icon name={icon} size={14} style={{opacity: 0.6}} />
      <span style={{flex: 1}}>{name}</span>
      {children}
    </div>
  );
}

/** A card with nothing to show. */
function Quiet({icon, children}: {icon: string; children: ReactNode}) {
  return (
    <div className="isle-home-quiet">
      <Icon name={icon} size={20} style={{opacity: 0.6}} />
      {children}
    </div>
  );
}

function NotificationsCard() {
  const list = useIsle(s => s.notifications);
  const unseen = useIsle(s => s.unseen);
  return (
    <Card page="notifications" name="Notifications">
      <Caption icon="isle-bell" name="Notifications">
        {unseen && list.length > 0 && <span className="isle-home-news tnum">{list.length}</span>}
      </Caption>
      {list.length === 0 && <Quiet icon="isle-bell">No notifications</Quiet>}
      {list.slice(0, 2).map(n => (
        <div key={n.id} className="isle-home-row" style={{paddingBottom: 2}}>
          <AppTile app={n.app} />
          <span style={{flex: 1, minWidth: 0}}>
            <span className="isle-ellipsis isle-home-row-title">{n.title}</span>
            <span className="isle-home-lines isle-home-row-detail">{n.body}</span>
          </span>
        </div>
      ))}
    </Card>
  );
}

function RemindersCard() {
  const reminders = useIsle(s => s.reminders);
  const {tick} = useTicking();
  const open = reminders.filter(r => !r.done).length;
  // The card holds three, or two and how many more there are.
  const shown = reminders.slice(0, reminders.length > 3 ? 2 : 3);
  return (
    <Card page="reminders" name="Reminders">
      <Caption icon="isle-tasks" name="Reminders">
        {open > 0 && <span className="isle-reminders-title tnum" style={{fontSize: 12, fontWeight: 700}}>{open}</span>}
      </Caption>
      {shown.length === 0 && <Quiet icon="isle-tasks">All done</Quiet>}
      {shown.map(r => (
        <div key={r.id} className="isle-home-row" style={{minHeight: 26, paddingBottom: 6}}>
          <button type="button" role="checkbox" aria-checked={r.done} aria-label={r.text} className={`isle-check ${r.done ? 'on' : ''}`} style={{marginTop: -2}}
            onClick={e => { e.stopPropagation(); tick(r.id, !r.done); }}>
            <span className="isle-check-dot" />
          </button>
          <span className={`isle-rem-text isle-home-row-title isle-home-lines ${r.done ? 'done' : ''}`}><span>{r.text}</span></span>
        </div>
      ))}
      {reminders.length > shown.length && <span className="isle-home-row-detail">+{reminders.length - shown.length} more</span>}
    </Card>
  );
}

function CalendarCard() {
  const events = useIsle(s => s.events);
  const today = new Date(useNow(60000));
  return (
    <Card page="calendar" name="Calendar" style={{padding: '10px 10px 7px'}}>
      <div className="isle-home-month">
        <span className="isle-home-month-title">
          <span style={{color: '#ff453a', fontWeight: 700}}>{MONTHS[today.getMonth()].toUpperCase()}</span>
          <span className="isle-dim" style={{fontWeight: 600}}>{today.getFullYear()}</span>
        </span>
        <Month year={today.getFullYear()} month={today.getMonth()} today={today} events={events} rows={92} day={18} />
      </div>
    </Card>
  );
}

const TILES = [
  {name: 'CPU', icon: 'isle-cpu'}, {name: 'GPU', icon: 'isle-gpu'}, {name: 'Memory', icon: 'isle-memory'}, {name: 'Disk', icon: 'isle-disk'},
] as const;

/** Four readings, two by two, each its icon in a ring as long as its share (pages/systemTiles.js). */
function SystemCard() {
  const [shares, setShares] = useState<number[]>(() => TILES.map(({name}) => LOADS[name].middle));
  useEffect(() => {
    const timer = setInterval(() => setShares(all => all.map((v, i) => drift(v, LOADS[TILES[i].name]))), 2000);
    return () => clearInterval(timer);
  }, []);
  return (
    <Card page="system" name="System">
      <Caption icon="isle-laptop-symbolic" name="System" />
      <div className="isle-home-tiles">
        {TILES.map(({name, icon}, i) => (
          <div key={name} className="isle-home-tile">
            <Ring size={28} width={2.5} value={shares[i]}><Icon name={icon} size={13} /></Ring>
            <span style={{flex: 1, minWidth: 0}}>
              <span className="isle-home-tile-name tnum"><span>{name}</span>{name === 'CPU' && <span>{degrees(shares[i])}°</span>}</span>
              <span className="isle-home-tile-figure tnum">{Math.round(shares[i] * 100)}%</span>
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}

/** Two rows, as Isle lays out more than three cards (homeRules.js); a narrow screen has no room for the month and the tiles. */
export function HomePage() {
  const narrow = useIsle(s => s.narrow);
  return (
    <div className="isle-home">
      <div><MusicCard /><NotificationsCard />{!narrow && <TimerCard />}</div>
      <div>{narrow && <TimerCard />}<RemindersCard />{!narrow && <><CalendarCard /><SystemCard /></>}</div>
    </div>
  );
}
