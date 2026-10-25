'use client';

// Reminders (pages/tasks.js): a plain list. Tick one off and it is struck through, then folds away.

import {AnimatePresence, motion} from 'motion/react';
import {useRef, useState} from 'react';
import {useIsle, useIsleApi} from '../store';
import {Icon} from '../widgets';

export function RemindersPage() {
  const api = useIsleApi();
  const reminders = useIsle(s => s.reminders);
  const [draft, setDraft] = useState('');
  const pending = useRef(new Map<number, ReturnType<typeof setTimeout>>());
  const inputRef = useRef<HTMLInputElement>(null);
  const open = reminders.filter(r => !r.done || pending.current.has(r.id));

  const tick = (id: number) => {
    const list = api.getState().reminders;
    const r = list.find(x => x.id === id)!;
    if (r.done) {
      // A second tap while it lingers undoes it.
      clearTimeout(pending.current.get(id));
      pending.current.delete(id);
      api.getState().set({reminders: list.map(x => x.id === id ? {...x, done: false} : x)});
      return;
    }
    api.getState().set({reminders: list.map(x => x.id === id ? {...x, done: true} : x)});
    pending.current.set(id, setTimeout(() => {
      pending.current.delete(id);
      api.getState().set({reminders: api.getState().reminders.filter(x => x.id !== id)});
    }, 900));
  };
  const add = () => {
    const text = draft.trim();
    if (!text)
      return;
    api.getState().set({reminders: [...api.getState().reminders, {id: Date.now(), text, done: false}]});
    setDraft('');
  };

  return (
    <div style={{height: 144, display: 'flex', flexDirection: 'column'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 4, height: 24, flex: 'none'}}>
        <span className="isle-reminders-title">Reminders</span>
        <span style={{flex: 1}} />
        <span className="isle-reminders-title tnum" style={{paddingRight: 2}}>{reminders.filter(r => !r.done).length}</span>
        <button type="button" aria-label="New reminder" className="isle-rem-add" onClick={e => { e.stopPropagation(); inputRef.current?.focus(); }}>
          <Icon name="isle-plus-symbolic" size={12} />
        </button>
      </div>
      <div className="isle-fade-y" style={{flex: 1, overflowY: 'auto', paddingTop: 6}}>
        <AnimatePresence initial={false}>
          {open.map(r => (
            <motion.div key={r.id} initial={{height: 0, opacity: 0}} animate={{height: 'auto', opacity: 1}} exit={{height: 0, opacity: 0}}
              transition={{duration: r.done ? 0.26 : 0.22, ease: [0.5, 1, 0.89, 1]}} style={{overflow: 'hidden'}}>
              <div className="isle-rem-row group">
                <button type="button" aria-label={r.done ? 'Not done' : 'Done'} className={`isle-check ${r.done ? 'on' : ''}`} onClick={e => { e.stopPropagation(); tick(r.id); }}>
                  <span className="isle-check-dot" />
                </button>
                <div style={{flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 6}}>
                  <span className={`isle-rem-text ${r.done ? 'done' : ''}`}>
                    <span style={{position: 'relative'}}>{r.text}<span className="isle-strike" /></span>
                  </span>
                  <span style={{height: 1, background: 'rgba(255,255,255,.1)', display: 'block'}} />
                </div>
                <button type="button" aria-label="Remove" className="isle-rem-remove opacity-0 group-hover:opacity-100"
                  onClick={e => { e.stopPropagation(); api.getState().set({reminders: api.getState().reminders.filter(x => x.id !== r.id)}); }}>
                  <Icon name="isle-close-symbolic" size={9} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        <div className="isle-rem-row">
          <span className="isle-check" style={{borderColor: 'rgba(255,255,255,.14)'}} />
          <input ref={inputRef} value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={e => e.key === 'Enter' && add()}
            onClick={e => e.stopPropagation()} placeholder="New reminder" className="isle-rem-input" />
        </div>
      </div>
    </div>
  );
}
