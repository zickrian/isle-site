'use client';

import {AnimatePresence} from 'motion/react';
import * as m from 'motion/react-m';
import {AppTile} from '../AppTile';
import {Scroller} from '../Scroller';
import {useIsle, useIsleApi} from '../store';
import {Icon} from '../widgets';

const FOLD = {opacity: 0, height: 0};

export function NotificationsPage() {
  const api = useIsleApi();
  const list = useIsle(s => s.notifications);
  const dnd = useIsle(s => s.dnd);
  const remove = (id: number) => api.getState().set({notifications: api.getState().notifications.filter(n => n.id !== id)});
  return (
    <div style={{display: 'flex', flexDirection: 'column', height: '100%'}} onClick={e => e.stopPropagation()}>
      <div style={{display: 'flex', alignItems: 'center', gap: 8, height: 25, flex: 'none'}}>
        <span className="isle-heading" style={{flex: 1}}>Notifications</span>
        <button type="button" aria-label="Do Not Disturb" title="Do Not Disturb" aria-pressed={dnd}
          className={`isle-btn isle-btn-round isle-btn-small isle-dnd ${dnd ? 'on' : ''} ${list.length ? '' : 'isle-under-gear'}`} onClick={() => api.getState().set({dnd: !dnd})}>
          <Icon name={dnd ? 'isle-bell-off' : 'isle-bell'} size={13} />
        </button>
        {list.length > 0 && (
          <button type="button" className="isle-pill isle-pill-small" style={{padding: '5px 12px', lineHeight: '15px'}} onClick={() => api.getState().set({notifications: []})}><span className="isle-in">Clear</span></button>
        )}
      </div>
      <AnimatePresence initial={false}>
        {dnd && (
          <m.div initial={FOLD} animate={{opacity: 1, height: 26}} exit={FOLD} transition={{duration: 0.2}} style={{flex: 'none', overflow: 'hidden'}}>
            <span className="isle-dim" style={{display: 'flex', alignItems: 'center', gap: 6, paddingTop: 6, fontSize: 12, lineHeight: '16px'}}>
              <Icon name="isle-bell-off" size={10} /><span className="isle-ellipsis">Do Not Disturb: new ones wait here; urgent ones still show</span>
            </span>
          </m.div>
        )}
      </AnimatePresence>
      <div style={{position: 'relative', flex: 1, minHeight: 0, paddingTop: 6}}>
        <Scroller fade={12} label="Notifications" style={{height: '100%'}}>
          <ul style={{padding: '6px 0'}}>
            <AnimatePresence initial={false}>
              {list.map((n, i) => (
                // Cleared together, they ripple down from the top.
                <m.li key={n.id} initial={FOLD} animate={{opacity: 1, height: 'auto'}} exit={{...FOLD, transition: {duration: 0.24, delay: Math.min(i * 0.024, 0.144)}}}
                  transition={{duration: 0.24}} style={{overflow: 'hidden'}}>
                  <div className="isle-notification-row" style={{marginBottom: 6}}>
                    <AppTile app={n.app} />
                    <div style={{flex: 1, minWidth: 0}}>
                      <div className="isle-notification-line">
                        <span className="isle-ellipsis" style={{fontWeight: 600, flex: 'none', maxWidth: '17em'}}>{n.title}</span>
                        <span className="isle-ellipsis isle-dim">{n.body}</span>
                      </div>
                      {n.actions.length > 0 && (
                        <div className="isle-notification-actions">
                          {n.actions.map(a => <button key={a} type="button" className="isle-pill isle-pill-small" onClick={() => remove(n.id)}><span className="isle-in">{a}</span></button>)}
                        </div>
                      )}
                    </div>
                    <span className="isle-notification-corner">
                      <button type="button" aria-label={`Dismiss ${n.title}`} title="Dismiss" className="isle-dismiss" onClick={() => remove(n.id)}><Icon name="isle-close-symbolic" size={10} /></button>
                      <span>{n.time}</span>
                    </span>
                  </div>
                </m.li>
              ))}
            </AnimatePresence>
          </ul>
        </Scroller>
        <AnimatePresence initial={false}>
          {list.length === 0 && (
            <m.div className="isle-empty" initial={{opacity: 0}} animate={{opacity: 1, transition: {duration: 0.18, delay: 0.3}}} exit={{opacity: 0}}
              style={{position: 'absolute', inset: '0 0 14px', justifyContent: 'center', pointerEvents: 'none'}}>
              <Icon name="isle-bell" size={24} className="isle-icon-empty" />
              <span className="isle-empty-title">No notifications</span>
              <span className="isle-empty-hint">You&rsquo;re all caught up</span>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
