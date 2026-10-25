'use client';

// Focus (pages/timer.js): a Pomodoro ring, the work and break lengths, and Start.

import {useIsle, useIsleApi} from '../store';
import {Icon, Ring, fmt} from '../widgets';

function Stepper({name, value, onChange, min, max}: {name: string; value: number; onChange: (v: number) => void; min: number; max: number}) {
  return (
    <div className="isle-stepper">
      <span style={{fontSize: 12, fontWeight: 500, color: 'rgba(255,255,255,.55)', width: 40}}>{name}</span>
      <span className="tnum" style={{fontSize: 15, fontWeight: 600, width: 26, textAlign: 'right', paddingRight: 6}}>{value}</span>
      <button type="button" aria-label={`Less ${name.toLowerCase()}`} className="isle-step-btn" onClick={e => { e.stopPropagation(); onChange(Math.max(min, value - 1)); }}>
        <Icon name="isle-minus-symbolic" size={12} />
      </button>
      <button type="button" aria-label={`More ${name.toLowerCase()}`} className="isle-step-btn" onClick={e => { e.stopPropagation(); onChange(Math.min(max, value + 1)); }}>
        <Icon name="isle-plus-symbolic" size={12} />
      </button>
    </div>
  );
}

export function FocusPage() {
  const api = useIsleApi();
  const t = useIsle(s => s.timer);
  const total = (t.phase === 'focus' ? t.work : t.brk) * 60;
  const color = t.phase === 'break' ? '#30d158' : '#fff';
  const set = (patch: Partial<typeof t>) => {
    const next = {...t, ...patch};
    if (!t.started)
      next.left = next.work * 60;
    api.getState().set({timer: next});
  };
  return (
    <div style={{display: 'flex', alignItems: 'center', height: 140}}>
      <Ring size={104} width={5} value={t.left / total} color={color} track={0.14}>
        <span style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <span className="tnum" style={{fontSize: 24, fontWeight: 600, letterSpacing: -0.5}}>{fmt(t.left)}</span>
          <span style={{fontSize: 12, fontWeight: 500, color: 'rgba(255,255,255,.55)'}}>{t.phase === 'focus' ? 'Focus' : 'Break'}</span>
        </span>
      </Ring>
      <span style={{flex: 1}} />
      <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
        <Stepper name="Work" value={t.work} min={1} max={180} onChange={v => set({work: v})} />
        <Stepper name="Break" value={t.brk} min={1} max={60} onChange={v => set({brk: v})} />
      </div>
      <span style={{flex: 1}} />
      <div style={{width: 152, display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 8}}>
        {t.started && (
          <button type="button" aria-label="Reset" className="isle-btn isle-btn-round" style={{padding: 10}} onClick={e => { e.stopPropagation(); api.getState().resetTimer(); }}>
            <Icon name="isle-reset" size={14} />
          </button>
        )}
        <button type="button" className="isle-start" onClick={e => { e.stopPropagation(); api.getState().startTimer(); }}>
          <Icon name={t.running ? 'isle-pause-symbolic' : 'isle-play-symbolic'} size={13} />
          <span>{t.running ? 'Pause' : t.started ? 'Resume' : 'Start'}</span>
        </button>
      </div>
    </div>
  );
}
