'use client';

// Notifications (pages/notifications.js): newest first, their buttons under the pointer.

import {AnimatePresence, motion} from 'motion/react';
import {useIsle, useIsleApi} from '../store';
import {AppGlyph} from '../Peek';
import {Icon} from '../widgets';

export function NotificationsPage() {
  const api = useIsleApi();
  const list = useIsle(s => s.notifications);
  const dnd = useIsle(s => s.dnd);
  const remove = (id: number) => api.getState().set({notifications: api.getState().notifications.filter(n => n.id !== id)});
  return (
    <div style={{display: 'flex', flexDirection: 'column', height: 144}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 6, padding: '0 8px 4px 8px'}}>
        <span style={{fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,.6)'}}>Notifications</span>
        <span style={{flex: 1}} />
        <button type="button" aria-label="Do Not Disturb" title="Do Not Disturb" className={`isle-dnd ${dnd ? 'on' : ''}`}
          onClick={e => { e.stopPropagation(); api.getState().set({dnd: !dnd}); }}>
          <Icon name={dnd ? 'isle-moon' : 'isle-bell'} size={13} />
        </button>
        {list.length > 0 && <button type="button" className="isle-pill isle-pill-small" style={{padding: '5px 12px'}} onClick={e => { e.stopPropagation(); api.getState().set({notifications: []}); }}>Clear</button>}
      </div>
      {list.length === 0 ? (
        <div className="isle-empty" style={{flex: 1, justifyContent: 'center'}}>
          <Icon name="isle-bell" size={24} style={{color: 'rgba(255,255,255,.35)'}} />
          <span className="isle-empty-title">No notifications</span>
          <span className="isle-empty-hint">You&rsquo;re all caught up</span>
        </div>
      ) : (
        <div className="isle-fade-y" style={{flex: 1, overflowY: 'auto', padding: '6px 0', scrollbarWidth: 'none'}}>
          <AnimatePresence initial={false}>
            {list.map(n => (
              <motion.div key={n.id} exit={{opacity: 0, height: 0}} transition={{duration: 0.2}} style={{overflow: 'hidden'}}>
                <div className="isle-notification-row group">
                  <span className="isle-app-tile"><AppGlyph kind={n.badge} /></span>
                  <span style={{display: 'flex', gap: 8, flex: 1, minWidth: 0, alignItems: 'baseline'}}>
                    <span style={{fontSize: 13, fontWeight: 600, flex: 'none'}}>{n.title}</span>
                    <span className="isle-ellipsis" style={{fontSize: 13, color: 'rgba(255,255,255,.55)'}}>{n.body}</span>
                  </span>
                  <span className="group-hover:opacity-0" style={{fontSize: 12, color: 'rgba(255,255,255,.45)', paddingLeft: 8, transition: 'opacity 120ms'}}>{n.time}</span>
                  <span className="isle-notification-tools opacity-0 group-hover:opacity-100">
                    {n.actions.slice(0, 3).map(a => (
                      <button key={a} type="button" className="isle-pill isle-pill-small" style={{fontSize: 11, padding: '3px 10px'}} onClick={e => { e.stopPropagation(); remove(n.id); }}>{a}</button>
                    ))}
                    <button type="button" aria-label="Dismiss" className="isle-dismiss" onClick={e => { e.stopPropagation(); remove(n.id); }}>
                      <Icon name="isle-close-symbolic" size={10} />
                    </button>
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
