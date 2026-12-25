'use client';

// Timer (pages/timer.js): the ring, the round it is in and its buttons; "More" has the lengths and what starts by itself.

import {useState} from 'react';
import {timerShare, useIsle, useIsleApi, type Timer} from '../store';
import {Icon, Ring, clock, fmt, useNow} from '../widgets';

type Length = {key: 'work' | 'brk' | 'long' | 'rounds'; label: string; min: number; max: number};
const LENGTHS: Length[] = [
  {key: 'work', label: 'Work', min: 1, max: 180}, {key: 'brk', label: 'Break', min: 1, max: 60},
  {key: 'long', label: 'Long break', min: 1, max: 120}, {key: 'rounds', label: 'Sessions', min: 1, max: 12},
];
const SWITCHES = [{key: 'autoBreaks', label: 'Auto-start breaks'}, {key: 'autoFocus', label: 'Auto-start focus'}] as const;
const PRESETS = [{work: 25, brk: 5}, {work: 50, brk: 10}, {work: 90, brk: 15}];

function note(t: Timer, now: number) {
  if (!t.started)
    return `${t.work} min focus · ${t.brk} min break`;
  const long = t.round >= t.rounds;
  const what = t.phase === 'focus' ? `${long ? t.long : t.brk} min break next` : long ? 'Long break' : 'Break';
  return `${what} · ${t.running ? `ends ${clock(new Date(now + t.left * 1000))}` : 'paused'}`;
}

export function TimerPage() {
  const [more, setMore] = useState(false);
  return more ? <More done={() => setMore(false)} /> : <Now more={() => setMore(true)} />;
}

function Now({more}: {more: () => void}) {
  const api = useIsleApi();
  const t = useIsle(s => s.timer);
  const now = useNow(1000);
  const onBreak = t.phase === 'break';
  const color = onBreak ? '#30d158' : 'var(--timer)';
  return (
    <div style={{display: 'flex', alignItems: 'center', height: 144}}>
      <Ring size={104} width={5} value={timerShare(t)} color={color} track={0.14}>
        <span style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <span className="tnum" style={{fontSize: 24, fontWeight: 600, letterSpacing: -0.5, lineHeight: 1.2}}>{fmt(t.left)}</span>
          <span className="isle-dim" style={{fontSize: 12, fontWeight: 500}}>{onBreak ? 'Break' : 'Focus'}</span>
        </span>
      </Ring>
      <div style={{flex: 1, minWidth: 0, paddingLeft: 22}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
          <span className="isle-track-title">Round {t.round} of {t.rounds}</span>
          <span aria-hidden style={{display: 'flex', gap: 5}}>
            {Array.from({length: t.rounds}, (_, i) => (
              <span key={i} className="isle-round" style={i + 1 < t.round || (i + 1 === t.round && onBreak) ? {background: color}
                : i + 1 === t.round ? {background: 'none', boxShadow: `inset 0 0 0 2px ${color}`} : undefined} />
            ))}
          </span>
        </div>
        <div className="isle-dim tnum" style={{fontSize: 12, padding: '2px 0 12px'}}>{note(t, now)}</div>
        <div className="isle-timer-buttons">
          <button type="button" className="isle-timer-button" disabled={!t.started} onClick={e => { e.stopPropagation(); api.getState().resetTimer(); }}>
            <span className="isle-in"><Icon name="isle-reset" size={13} /> Reset</span>
          </button>
          <button type="button" className="isle-timer-button go" style={{background: color, color: '#000'}}
            onClick={e => { e.stopPropagation(); api.getState().startTimer(); }}>
            <span className="isle-in"><Icon name={t.running ? 'isle-pause-symbolic' : 'isle-play-symbolic'} size={13} /> {t.running ? 'Pause' : t.started ? 'Resume' : 'Start'}</span>
          </button>
          <button type="button" className="isle-timer-button" onClick={e => { e.stopPropagation(); more(); }}><span className="isle-in">More</span></button>
        </div>
      </div>
    </div>
  );
}

function More({done}: {done: () => void}) {
  const api = useIsleApi();
  const t = useIsle(s => s.timer);
  const set = (patch: Partial<Timer>) => {
    const next = {...t, ...patch};
    api.getState().set({timer: t.started ? {...next, round: Math.min(next.round, next.rounds)} : {...next, left: next.work * 60}});
  };
  const preset = PRESETS.findIndex(p => p.work === t.work && p.brk === t.brk);
  return (
    <div className="isle-more" onClick={e => e.stopPropagation()}>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        <button type="button" className="isle-pill isle-pill-small" onClick={done}><span className="isle-in">Back</span></button>
        <span className="isle-heading">More</span>
        <button type="button" className="isle-pill isle-pill-small" onClick={done}><span className="isle-in">Done</span></button>
      </div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6}}>
        {PRESETS.map((p, i) => (
          <button key={p.work} type="button" aria-pressed={i === preset} className={`isle-pill tnum ${i === preset ? 'isle-pill-white' : 'isle-pill-small'}`}
            onClick={() => set(p)}><span className="isle-in">{p.work} / {p.brk}</span></button>
        ))}
        <span className={`isle-pill ${preset < 0 ? 'isle-pill-white' : 'isle-pill-small'}`}>Custom</span>
      </div>
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px 8px'}}>
        {LENGTHS.map(l => (
          <div key={l.key} className="isle-stepper">
            <span className="isle-dim" style={{flex: 1}}>{l.label}</span>
            <span className="tnum" style={{fontSize: 15, fontWeight: 600, paddingRight: 6}}>{t[l.key]}</span>
            <button type="button" aria-label={`Less: ${l.label}`} className="isle-step-btn" disabled={t[l.key] <= l.min} onClick={() => set({[l.key]: t[l.key] - 1})}><Icon name="isle-minus-symbolic" size={12} /></button>
            <button type="button" aria-label={`More: ${l.label}`} className="isle-step-btn" disabled={t[l.key] >= l.max} onClick={() => set({[l.key]: t[l.key] + 1})}><Icon name="isle-plus-symbolic" size={12} /></button>
          </div>
        ))}
        {SWITCHES.map(w => (
          <button key={w.key} type="button" role="switch" aria-checked={t[w.key]} className="isle-stepper" onClick={() => set({[w.key]: !t[w.key]})}>
            <span className="isle-dim" style={{flex: 1, textAlign: 'left'}}>{w.label}</span><span className="isle-switch" />
          </button>
        ))}
      </div>
    </div>
  );
}
