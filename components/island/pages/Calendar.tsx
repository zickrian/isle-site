'use client';

// Calendar (pages/calendar.js): the month beside the chosen day's events, and events added in a line.

import {useState} from 'react';
import {isoDay} from '../data';
import {useIsle, useIsleApi} from '../store';
import {Icon} from '../widgets';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** "Dinner 20:00", "Call mum 8:30 pm", "Gym": the title and, if given, its time. */
function parse(line: string) {
  const m = line.match(/^(.*?)\s*(?:at\s+)?(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)?\s*$/i);
  if (!m || (!m[3] && !m[4]))
    return {title: line.trim()};
  let h = parseInt(m[2], 10);
  if (m[4]?.toLowerCase() === 'pm' && h < 12)
    h += 12;
  if (m[4]?.toLowerCase() === 'am' && h === 12)
    h = 0;
  return {title: m[1].trim() || 'Event', start: `${String(h).padStart(2, '0')}:${m[3] ?? '00'}`};
}

export function CalendarPage() {
  const api = useIsleApi();
  const events = useIsle(s => s.events);
  const today = new Date();
  const [view, setView] = useState({y: today.getFullYear(), m: today.getMonth()});
  const [chosen, setChosen] = useState(isoDay(today));
  const [draft, setDraft] = useState('');

  const first = new Date(view.y, view.m, 1);
  const days = new Date(view.y, view.m + 1, 0).getDate();
  const lead = first.getDay();
  const cells = Array.from({length: Math.ceil((lead + days) / 7) * 7}, (_, i) => {
    const d = new Date(view.y, view.m, i - lead + 1);
    return d;
  });
  const rows = cells.length / 7;
  const rowH = Math.min(21, Math.floor(108 / rows));
  const dayEvents = events.filter(e => e.day === chosen).sort((a, b) => (a.start ?? '').localeCompare(b.start ?? ''));
  const chosenDate = new Date(`${chosen}T12:00:00`);
  const isToday = chosen === isoDay(today);
  const nowHM = `${String(today.getHours()).padStart(2, '0')}:${String(today.getMinutes()).padStart(2, '0')}`;

  const add = () => {
    if (!draft.trim())
      return;
    api.getState().set({events: [...events, {id: Date.now(), day: chosen, own: true, ...parse(draft)}]});
    setDraft('');
  };
  const move = (by: number) => setView(v => {
    const d = new Date(v.y, v.m + by, 1);
    return {y: d.getFullYear(), m: d.getMonth()};
  });

  return (
    <div style={{display: 'flex', gap: 24, height: 144}}>
      <div style={{width: 196, flex: 'none', display: 'flex', flexDirection: 'column', gap: 2}}>
        <div style={{display: 'flex', alignItems: 'center', height: 20}}>
          <button type="button" className="isle-cal-title" onClick={e => { e.stopPropagation(); setView({y: today.getFullYear(), m: today.getMonth()}); setChosen(isoDay(today)); }}>
            <span style={{color: '#ff453a', fontWeight: 700}}>{MONTHS[view.m].toUpperCase()}</span>
            <span style={{color: 'rgba(255,255,255,.5)', fontWeight: 600}}>{view.y}</span>
          </button>
          <span style={{flex: 1}} />
          <button type="button" aria-label="Previous month" className="isle-cal-chev" onClick={e => { e.stopPropagation(); move(-1); }}><Icon name="isle-chevron-left-symbolic" size={11} /></button>
          <button type="button" aria-label="Next month" className="isle-cal-chev" onClick={e => { e.stopPropagation(); move(1); }}><Icon name="isle-chevron-right-symbolic" size={11} /></button>
        </div>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 28px)'}}>
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
            <span key={i} style={{fontSize: 10, fontWeight: 600, textAlign: 'center', color: `rgba(255,255,255,${i === 0 || i === 6 ? 0.5 : 0.55})`}}>{d}</span>
          ))}
        </div>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 28px)', gridAutoRows: rowH, height: 108}}>
          {cells.map((d, i) => {
            const id = isoDay(d);
            const inMonth = d.getMonth() === view.m;
            const weekend = d.getDay() === 0 || d.getDay() === 6;
            const isT = id === isoDay(today);
            const has = events.some(e => e.day === id);
            return (
              <span key={i} style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                {inMonth && (
                  <button type="button" className={`isle-cal-day tnum ${isT ? 'today' : ''} ${chosen === id && !isT ? 'chosen' : ''}`}
                    style={{color: isT ? '#fff' : weekend ? 'rgba(255,255,255,.55)' : '#fff'}} onClick={e => { e.stopPropagation(); setChosen(id); }}>
                    {d.getDate()}
                  </button>
                )}
                {inMonth && has && <span style={{width: 3, height: 3, borderRadius: 2, marginTop: -1, background: isT ? '#fff' : 'rgba(255,255,255,.55)'}} />}
              </span>
            );
          })}
        </div>
      </div>
      <div style={{flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 6}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 8, height: 20}}>
          <span style={{fontSize: 14, fontWeight: 600, letterSpacing: -0.1}}>
            {isToday ? 'Today, ' : ''}{chosenDate.getDate()} {MONTHS[chosenDate.getMonth()]}
          </span>
          {!isToday && (
            <button type="button" className="isle-today-pill" onClick={e => { e.stopPropagation(); setChosen(isoDay(today)); setView({y: today.getFullYear(), m: today.getMonth()}); }}>Today</button>
          )}
        </div>
        <label className="isle-cal-add" onClick={e => e.stopPropagation()}>
          <Icon name="isle-plus-symbolic" size={13} style={{opacity: 0.5, marginRight: 8}} />
          <input value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={e => e.key === 'Enter' && add()} placeholder={'Add event · e.g. Dinner 20:00'} />
        </label>
        <div className="isle-fade-y" style={{display: 'flex', flexDirection: 'column', gap: 4, overflowY: 'auto', flex: 1, scrollbarWidth: 'none'}}>
          {dayEvents.length === 0 && <span style={{fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,.55)', padding: '6px 2px'}}>No events</span>}
          {dayEvents.map(e => {
            const color = e.own ? '255,159,10' : '10,132,255';
            const past = isToday && (e.end ?? e.start ?? '99') < nowHM;
            return (
              <div key={e.id} className="isle-cal-event" style={{background: `rgba(${color},.18)`, opacity: past ? 130 / 255 : 1}}>
                <span style={{width: 3, alignSelf: 'stretch', borderRadius: 2, margin: '4px 0 4px 5px', background: `rgb(${color})`}} />
                <span className="isle-ellipsis" style={{fontSize: 13, fontWeight: 600, flex: 1}}>{e.title}</span>
                <span className="tnum" style={{fontSize: 11, fontWeight: 500, color: 'rgba(255,255,255,.65)', paddingRight: 4}}>
                  {e.start ? `${e.start}${e.end ? ` – ${e.end}` : ''}` : 'All day'}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
