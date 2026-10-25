'use client';

// The open island (expanded.js): tabs and the time along the top, the page below.

import {AnimatePresence, motion} from 'motion/react';
import type {ReactNode} from 'react';
import {useIsle, useIsleApi, type Tab} from './store';
import {Icon, MusicBars, Ring, clock, useNow} from './widgets';
import {MusicPage} from './pages/Music';
import {CallPage} from './pages/Call';
import {FocusPage} from './pages/Focus';
import {RemindersPage} from './pages/Reminders';
import {ShelfPage} from './pages/Shelf';
import {CalendarPage} from './pages/Calendar';
import {NotificationsPage} from './pages/Notifications';
import {UsagePage} from './pages/Usage';

const TABS: {tab: Tab; icon: string; name: string}[] = [
  {tab: 'call', icon: 'isle-phone-symbolic', name: 'Call'},
  {tab: 'music', icon: 'isle-music', name: 'Music'},
  {tab: 'notifications', icon: 'isle-bell', name: 'Notifications'},
  {tab: 'focus', icon: 'isle-timer', name: 'Focus'},
  {tab: 'reminders', icon: 'isle-tasks', name: 'Reminders'},
  {tab: 'shelf', icon: 'isle-shelf', name: 'Shelf'},
  {tab: 'calendar', icon: 'isle-calendar', name: 'Calendar'},
  {tab: 'usage', icon: 'isle-gauge', name: 'Usage'},
];

const PAGES: Record<Tab, () => ReactNode> = {
  call: () => <CallPage />,
  music: () => <MusicPage />,
  notifications: () => <NotificationsPage />,
  focus: () => <FocusPage />,
  reminders: () => <RemindersPage />,
  shelf: () => <ShelfPage />,
  calendar: () => <CalendarPage />,
  usage: () => <UsagePage />,
};

const slide = {
  enter: (dir: number) => ({opacity: 0, x: dir * 48}),
  center: {opacity: 1, x: 0},
  exit: (dir: number) => ({opacity: 0, x: dir * -48}),
};

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function Expanded() {
  const api = useIsleApi();
  const tab = useIsle(s => s.tab);
  const dir = useIsle(s => s.tabDir);
  const call = useIsle(s => !!s.call);
  const lyrics = useIsle(s => s.tab === 'music' && s.musicMode === 'lyrics');
  const playing = useIsle(s => s.playing);
  const timer = useIsle(s => s.timer);
  const unseen = useIsle(s => s.unseen);
  const recording = useIsle(s => s.recording);
  const now = useNow(1000);
  const date = new Date(now);
  const width = lyrics ? 720 : 600;

  return (
    <div style={{width, height: 196, display: 'flex', flexDirection: 'column'}}>
      <div className="isle-header">
        <div className="isle-tabs" role="tablist">
          {TABS.filter(t => t.tab !== 'call' || call).map(t => {
            const on = t.tab === tab;
            return (
              <button key={t.tab} type="button" role="tab" aria-selected={on} aria-label={t.name}
                className={`isle-tab ${on ? 'isle-tab-on' : ''}`} onClick={e => { e.stopPropagation(); api.getState().setTab(t.tab); }}>
                <span style={{position: 'relative', display: 'inline-flex'}}>
                  <Icon name={t.icon} size={15} style={{color: t.tab === 'call' ? '#30d158' : undefined}} />
                  {t.tab === 'notifications' && unseen && <span className="isle-tab-badge" />}
                </span>
                <span className="isle-tab-label" style={{maxWidth: on ? 120 : 0, opacity: on ? 1 : 0, marginLeft: on ? 6 : 0}}>{t.name}</span>
              </button>
            );
          })}
        </div>
        <div className="isle-header-status">
          {recording && (
            <span className="isle-recording-pill"><span className="isle-rec-dot" style={{width: 8, height: 8}} />
              <span style={{fontSize: 12, fontWeight: 700, color: '#ff6961'}} className="tnum">{Math.floor((now - recording.startedAt) / 60000)}:{String(Math.floor((now - recording.startedAt) / 1000) % 60).padStart(2, '0')}</span>
            </span>
          )}
          <MusicBars playing={playing} height={14} />
          <button type="button" className="isle-header-mic" aria-label="Ask the assistant" title="Ask (Super+I)"
            onClick={e => { e.stopPropagation(); api.getState().openVoice(); }}>
            <Icon name="isle-sparkle-symbolic" size={15} />
          </button>
          <span className="isle-header-clock">
            {timer.started && <Ring size={15} width={2.5} value={timer.left / ((timer.phase === 'focus' ? timer.work : timer.brk) * 60)} color={timer.phase === 'break' ? '#30d158' : '#fff'} />}
            <span style={{fontSize: 13, color: 'rgba(255,255,255,.9)'}}>{DAYS[date.getDay()]} {date.getDate()} {MONTHS[date.getMonth()]}</span>
            <span className="tnum" style={{fontSize: 13, fontWeight: 600}}>{clock(date)}</span>
          </span>
          <span className="isle-header-gear" aria-hidden><Icon name="isle-settings" size={15} /></span>
        </div>
      </div>
      <div style={{position: 'relative', height: 150, overflow: 'hidden'}}>
        <AnimatePresence initial={false} custom={dir}>
          <motion.div key={tab} custom={dir} className="isle-page" variants={slide}
            initial="enter" animate="center" exit="exit" transition={{duration: 0.26, ease: [0.33, 1, 0.68, 1]}}
            style={{position: 'absolute', inset: 0}}>
            {PAGES[tab]()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
