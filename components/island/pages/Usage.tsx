'use client';

// Usage (pages/usage.js): how much of each AI plan's limits is used, one plan at a time.

import {AnimatePresence, motion} from 'motion/react';
import {useEffect, useState} from 'react';
import {USAGE} from '../data';
import {useIsle, useIsleApi} from '../store';
import {Icon, clock} from '../widgets';

function Bar({percent, fill}: {percent: number; fill: string}) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const t = requestAnimationFrame(() => setShown(percent));
    return () => cancelAnimationFrame(t);
  }, [percent]);
  const color = percent >= 95 ? '#ff453a' : fill;
  return (
    <span style={{display: 'block', height: 5, borderRadius: 3, background: 'rgba(255,255,255,.1)', overflow: 'hidden'}}>
      <span style={{display: 'block', height: '100%', borderRadius: 3, background: color, minWidth: 5, width: `${shown}%`, transition: 'width 500ms cubic-bezier(0.33,1,0.68,1)'}} />
    </span>
  );
}

export function UsagePage() {
  const api = useIsleApi();
  const index = useIsle(s => s.usage);
  const p = USAGE[index];
  const stamp = clock(new Date(Date.now() - 4 * 60000));
  return (
    <div style={{display: 'flex', height: 144, alignItems: 'center'}}
      onWheel={e => api.getState().set({usage: (index + (e.deltaY > 0 ? 1 : USAGE.length - 1)) % USAGE.length})}>
      <div style={{flex: 1, position: 'relative', height: 120}}>
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div key={p.name} initial={{opacity: 0, y: 24}} animate={{opacity: 1, y: 0}} exit={{opacity: 0, y: -24}} transition={{duration: 0.22}}
            style={{display: 'flex', flexDirection: 'column', gap: 14, paddingBottom: 4}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
              <Icon name={p.logo} size={18} />
              <span style={{fontSize: 15, fontWeight: 700, letterSpacing: -0.2}}>{p.name}</span>
              <span style={{fontSize: 11, fontWeight: 600, padding: '1px 7px', borderRadius: 99, color: 'rgba(255,255,255,.7)', background: 'rgba(255,255,255,.1)'}}>{p.plan}</span>
              <span style={{flex: 1}} />
              <span style={{fontSize: 11, color: 'rgba(255,255,255,.55)'}}>Updated {stamp}</span>
            </div>
            {p.limits.map(l => (
              <div key={l.name} style={{display: 'flex', flexDirection: 'column', gap: 5}}>
                <div style={{display: 'flex', alignItems: 'baseline', gap: 10}}>
                  <span style={{fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,.9)'}}>{l.name}</span>
                  <span style={{fontSize: 11, color: 'rgba(255,255,255,.55)'}}>{l.resets}</span>
                  <span style={{flex: 1}} />
                  <span className="tnum" style={{fontSize: 13, fontWeight: 700, minWidth: 40, textAlign: 'right', color: l.percent >= 80 ? '#ff9f0a' : '#fff'}}>{l.percent}%</span>
                </div>
                <Bar percent={l.percent} fill={p.fill} />
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
      <div style={{display: 'flex', flexDirection: 'column', gap: 6, paddingLeft: 14}}>
        {USAGE.map((u, i) => (
          <button key={u.name} type="button" aria-label={u.name} onClick={e => { e.stopPropagation(); api.getState().set({usage: i}); }}
            style={{width: 6, height: i === index ? 16 : 6, borderRadius: 3, background: i === index ? '#fff' : 'rgba(255,255,255,.22)', transition: 'all 200ms'}} />
        ))}
      </div>
    </div>
  );
}
