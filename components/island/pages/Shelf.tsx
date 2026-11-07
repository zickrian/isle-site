'use client';

// Shelf (pages/shelf.js, clips.js, files.js): clipboard history, and a tray for files.

import {AnimatePresence, motion} from 'motion/react';
import {useRef, useState} from 'react';
import type {Clip} from '../data';
import {useIsle, useIsleApi} from '../store';
import {Icon} from '../widgets';

const FILTERS = [
  {kind: 'text', icon: 'isle-text'}, {kind: 'link', icon: 'isle-link'}, {kind: 'image', icon: 'isle-image'}, {kind: 'file', icon: 'isle-file'},
] as const;

export function ShelfPage() {
  const [segment, setSegment] = useState<'clipboard' | 'files'>('clipboard');
  const [filter, setFilter] = useState<string | null>(null);
  const [search, setSearch] = useState<string | null>(null);
  const [confirm, setConfirm] = useState(false);
  const api = useIsleApi();
  const files = useIsle(s => s.files);
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 8, height: 144}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 8, height: 30}}>
        <div className="isle-segmented">
          {(['clipboard', 'files'] as const).map(seg => (
            <button key={seg} type="button" className={`isle-segment ${segment === seg ? 'on' : ''}`} onClick={e => { e.stopPropagation(); setSegment(seg); }}>
              {seg === 'clipboard' ? 'Clipboard' : 'Files'}
            </button>
          ))}
        </div>
        {segment === 'clipboard' ? (
          <>
            <div className="isle-segmented">
              {FILTERS.map(f => (
                <button key={f.kind} type="button" aria-label={f.kind} className={`isle-segment ${filter === f.kind ? 'on' : ''}`} style={{padding: '4px 6px'}}
                  onClick={e => { e.stopPropagation(); setFilter(filter === f.kind ? null : f.kind); }}>
                  <Icon name={f.icon} size={13} style={{opacity: filter && filter !== f.kind ? 130 / 255 : 1}} />
                </button>
              ))}
            </div>
            <span style={{flex: 1}} />
            {search === null ? (
              <button type="button" aria-label="Search" className="isle-btn isle-btn-round" style={{padding: 7}} onClick={e => { e.stopPropagation(); setSearch(''); }}>
                <Icon name="isle-search" size={13} />
              </button>
            ) : (
              <label className="isle-shelf-field" onClick={e => e.stopPropagation()}>
                <Icon name="isle-search" size={12} style={{opacity: 0.5}} />
                <input autoFocus value={search} onChange={e => setSearch(e.target.value)} onBlur={() => !search && setSearch(null)} placeholder="Search" />
              </label>
            )}
            {confirm ? (
              <button type="button" className="isle-pill isle-pill-small" style={{padding: '5px 12px'}}
                onClick={e => { e.stopPropagation(); api.getState().set({clips: api.getState().clips.filter(c => c.pinned)}); setConfirm(false); }}>Clear all</button>
            ) : (
              <button type="button" aria-label="Clear history" className="isle-btn isle-btn-round" style={{padding: 7}}
                onClick={e => { e.stopPropagation(); setConfirm(true); setTimeout(() => setConfirm(false), 3000); }}>
                <Icon name="isle-trash" size={14} />
              </button>
            )}
          </>
        ) : (
          <>
            <span style={{flex: 1}} />
            <span style={{fontSize: 12, color: 'rgba(255,255,255,.55)'}}>{files.length ? 'Drag into any app, or click to copy' : ''}</span>
          </>
        )}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={segment} initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}} transition={{duration: 0.15}} style={{flex: 1, minHeight: 0}}>
          {segment === 'clipboard' ? <Clips filter={filter} search={search ?? ''} /> : <Files />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function Clips({filter, search}: {filter: string | null; search: string}) {
  const api = useIsleApi();
  const clips = useIsle(s => s.clips);
  const [flash, setFlash] = useState<{id: number; label: string} | null>(null);
  const shown = clips.filter(c => (!filter || c.kind === filter) && (!search || JSON.stringify(c).toLowerCase().includes(search.toLowerCase())));
  const show = (id: number, label: string) => {
    setFlash({id, label});
    setTimeout(() => setFlash(f => (f?.id === id ? null : f)), 1020);
  };
  if (!shown.length)
    return (
      <div className="isle-empty" style={{height: '100%', justifyContent: 'center'}}>
        <Icon name="isle-clipboard" size={24} style={{color: 'rgba(255,255,255,.35)'}} />
        <span className="isle-empty-title">Nothing copied yet</span>
        <span className="isle-empty-hint">Text, links, images and files you copy show up here</span>
      </div>
    );
  return (
    <div className="isle-fade-x" style={{display: 'flex', gap: 8, overflowX: 'auto', height: 100, scrollbarWidth: 'none'}}>
      <AnimatePresence initial={false}>
        {shown.map(c => (
          <motion.div key={c.id} layout exit={{opacity: 0, scale: 0.9}} transition={{duration: 0.15}}
            className="isle-clip group" onClick={e => {
              e.stopPropagation();
              if (c.kind === 'text')
                navigator.clipboard?.writeText(c.text).catch(() => {});
              show(c.id, 'Copied');
            }}>
            <ClipBody clip={c} />
            <div className={`isle-clip-head ${c.kind === 'image' ? 'on-image' : ''}`}>
              {c.pinned && <Icon name="isle-pin-fill" size={11} />}
              <span>{c.age}</span>
            </div>
            <div className="isle-clip-actions opacity-0 group-hover:opacity-100">
              <button type="button" aria-label="Pin" onClick={e => {
                e.stopPropagation();
                api.getState().set({clips: api.getState().clips.map(x => x.id === c.id ? {...x, pinned: !x.pinned} : x)});
                show(c.id, c.pinned ? 'Unpinned' : 'Pinned');
              }}><Icon name={c.pinned ? 'isle-pin-fill' : 'isle-pin'} size={11} /></button>
              <button type="button" aria-label="Remove" onClick={e => {
                e.stopPropagation();
                api.getState().set({clips: api.getState().clips.filter(x => x.id !== c.id)});
              }}><Icon name="isle-close-symbolic" size={11} /></button>
            </div>
            <AnimatePresence>
              {flash?.id === c.id && (
                <motion.div className="isle-clip-flash" initial={{opacity: 0}} animate={{opacity: 1, transition: {duration: 0.12}}} exit={{opacity: 0, transition: {duration: 0.2}}}>
                  <Icon name={flash.label === 'Copied' ? 'isle-check-symbolic' : 'isle-pin-fill'} size={18} />
                  <span style={{fontSize: 12, fontWeight: 700}}>{flash.label}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

function ClipBody({clip}: {clip: Clip}) {
  switch (clip.kind) {
  case 'text':
    return <div className="isle-clip-body"><span className="isle-clamp-4" style={{fontSize: 12, fontFamily: clip.code ? 'var(--mono)' : undefined}}>{clip.text}</span></div>;
  case 'link':
    return <div className="isle-clip-body"><span style={{fontSize: 13, fontWeight: 700}}>{clip.host}</span><span className="isle-clamp-2" style={{fontSize: 12, color: 'rgba(255,255,255,.55)'}}>{clip.url}</span></div>;
  case 'image':
    return (
      <>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={clip.src} alt="Copied image" style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', borderRadius: 10}} />
        <span className="isle-clip-size">{clip.size}</span>
      </>
    );
  case 'file':
    return (
      <div className="isle-clip-body">
        <FileGlyph name={clip.name} size={28} />
        <span className="isle-ellipsis" style={{fontSize: 12, fontWeight: 600, paddingTop: 4}}>{clip.name}</span>
      </div>
    );
  }
}

export function FileGlyph({name, size = 28}: {name: string; size?: number}) {
  const ext = name.split('.').pop()?.toLowerCase();
  const color = ext === 'pdf' ? '#ff453a' : ext === 'txt' ? '#8e8e93' : '#0a84ff';
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" aria-hidden>
      <path d="M7 3h10l6 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="#f2f2f7" />
      <path d="M17 3v4a2 2 0 0 0 2 2h4z" fill="#d1d1d6" />
      <rect x="8" y="16" width="12" height="5" rx="1.5" fill={color} />
    </svg>
  );
}

function Files() {
  const api = useIsleApi();
  const files = useIsle(s => s.files);
  const [over, setOver] = useState(false);
  const [copied, setCopied] = useState<number | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const addFiles = (list: FileList | null) => {
    if (!list)
      return;
    const added = Array.from(list).slice(0, 6).map((f, i) => ({
      id: Date.now() + i, name: f.name, thumb: f.type.startsWith('image/') ? URL.createObjectURL(f) : undefined,
    }));
    api.getState().set({files: [...api.getState().files, ...added].slice(-6)});
  };
  return (
    <div onDragOver={e => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
      onDrop={e => { e.preventDefault(); setOver(false); addFiles(e.dataTransfer.files); }}
      className={`isle-dropzone ${over ? 'over' : ''} ${files.length ? 'has' : ''}`} style={{height: 100}}>
      {files.length === 0 ? (
        <button type="button" className="isle-empty" style={{height: '100%', width: '100%', justifyContent: 'center'}} onClick={e => { e.stopPropagation(); input.current?.click(); }}>
          <Icon name="isle-shelf" size={24} style={{color: 'rgba(255,255,255,.35)'}} />
          <span className="isle-empty-title">Drop files here</span>
          <span className="isle-empty-hint">Then drag them into any app, or click to copy</span>
        </button>
      ) : (
        <div style={{display: 'flex', gap: 6, height: '100%', alignItems: 'flex-start'}}>
          {files.map(f => (
            <div key={f.id} className="isle-shelf-tile group" draggable onClick={e => { e.stopPropagation(); setCopied(f.id); setTimeout(() => setCopied(null), 1300); }}>
              <div style={{width: 84, height: 58, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {f.thumb ? <img src={f.thumb} alt="" style={{width: 52, height: 52, borderRadius: 12, objectFit: 'cover', background: '#2c2c2e'}} /> : <FileGlyph name={f.name} size={46} />}
                {copied === f.id && <span className="isle-tile-copied"><Icon name="isle-check-symbolic" size={18} /></span>}
                <button type="button" aria-label="Remove" className="isle-tile-remove opacity-0 group-hover:opacity-100"
                  onClick={e => { e.stopPropagation(); api.getState().set({files: api.getState().files.filter(x => x.id !== f.id)}); }}>
                  <Icon name="isle-close-symbolic" size={10} />
                </button>
              </div>
              <span className="isle-tile-name">{f.name}</span>
            </div>
          ))}
          {files.length < 6 && (
            <button type="button" aria-label="Add files" className="isle-shelf-tile" style={{color: 'rgba(255,255,255,.4)'}} onClick={e => { e.stopPropagation(); input.current?.click(); }}>
              <div style={{width: 84, height: 58, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon name="isle-plus-symbolic" size={18} /></div>
              <span className="isle-tile-name">Add</span>
            </button>
          )}
        </div>
      )}
      <input ref={input} type="file" multiple hidden onChange={e => addFiles(e.target.files)} />
    </div>
  );
}
