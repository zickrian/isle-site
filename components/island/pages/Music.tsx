'use client';

// Music (pages/media.js, pages/lyrics.js): the player, its lyrics in time, and where the sound goes.

import {useEffect, useRef, useState} from 'react';
import {OUTPUTS, TRACKS} from '../data';
import {useIsle, useIsleApi} from '../store';
import {BUILD_TIME, Icon, IconButton, MusicBars, Slider, fmt, useNow} from '../widgets';

function useProgress() {
  const api = useIsleApi();
  const now = useNow(250);
  const s = api.getState();
  const length = TRACKS[s.track].length;
  const pos = now === BUILD_TIME ? s.pos0 : s.position();
  return {pos, length};
}

function Progress({compact = false}: {compact?: boolean}) {
  const api = useIsleApi();
  const track = useIsle(s => s.track);
  const {pos, length} = useProgress();
  void track;
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 10, paddingTop: compact ? 2 : 6}}>
      <span className="isle-time">{fmt(pos)}</span>
      <Slider value={pos / length} onChange={v => api.getState().seek(v * length)} />
      <span className="isle-time" style={{textAlign: 'right'}}>{'−'}{fmt(length - pos)}</span>
    </div>
  );
}

function Transport({gap = 20}: {gap?: number}) {
  const api = useIsleApi();
  const playing = useIsle(s => s.playing);
  return (
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap}}>
      <IconButton icon="isle-backward-symbolic" size={18} label="Previous" onClick={() => api.getState().skip(-1)} />
      <IconButton icon={playing ? 'isle-pause-symbolic' : 'isle-play-symbolic'} size={22} label={playing ? 'Pause' : 'Play'} onClick={() => api.getState().togglePlay()} />
      <IconButton icon="isle-forward-symbolic" size={18} label="Next" onClick={() => api.getState().skip(1)} />
    </div>
  );
}

function Player() {
  const api = useIsleApi();
  const t = TRACKS[useIsle(s => s.track)];
  return (
    <div style={{display: 'flex', gap: 20, alignItems: 'center', height: 130}}>
      <div style={{position: 'relative', flex: 'none'}}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={t.cover} width={104} height={104} alt={`Cover of ${t.title}`} style={{borderRadius: 16, display: 'block'}} />
        <span style={{position: 'absolute', right: -5, bottom: -5, padding: 2, borderRadius: 999, background: '#000', display: 'flex'}}>
          <SpotifyBadge />
        </span>
      </div>
      <div style={{flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 4}}>
        <div style={{display: 'flex', gap: 8, alignItems: 'flex-start'}}>
          <div style={{flex: 1, minWidth: 0}}>
            <div className="isle-track-title isle-ellipsis">{t.title}</div>
            <div className="isle-ellipsis" style={{fontSize: 13, color: 'rgba(255,255,255,.55)'}}>{t.artist} {'—'} {t.album}</div>
          </div>
          <div style={{display: 'flex', gap: 2}}>
            <IconButton icon="isle-lyrics" size={18} pad={5} label="Lyrics" style={{color: 'rgba(255,255,255,.75)'}} onClick={() => api.getState().set({musicMode: 'lyrics'})} />
            <IconButton icon="isle-output" size={18} pad={5} label="Sound output" style={{color: 'rgba(255,255,255,.75)'}} onClick={() => api.getState().set({musicMode: 'audio'})} />
          </div>
        </div>
        <Progress />
        <Transport />
      </div>
    </div>
  );
}

function SpotifyBadge() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
      <circle cx="12" cy="12" r="11" fill="#1ed760" />
      <path d="M6.5 9.4c3.7-1.1 8-.8 11.2 1.1M7.2 12.4c3-.8 6.4-.5 9 1M7.9 15.2c2.3-.6 4.9-.4 6.9.8" stroke="#000" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function Lyrics() {
  const api = useIsleApi();
  const s = {track: useIsle(st => st.track), playing: useIsle(st => st.playing)};
  const t = TRACKS[s.track];
  const {pos} = useProgress();
  const loopAt = t.lyrics[t.lyrics.length - 1][0] + 4;
  const p = pos % loopAt;
  let current = 0;
  t.lyrics.forEach(([at], i) => {
    if (p >= at)
      current = i;
  });
  const listRef = useRef<HTMLDivElement>(null);
  const lineRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    const line = lineRefs.current[current];
    const list = listRef.current;
    if (!line || !list)
      return;
    setOffset(line.offsetTop + line.offsetHeight / 2 - list.clientHeight * 0.36);
  }, [current, s.track]);

  return (
    <div style={{display: 'flex', gap: 26, height: 140}}>
      <div style={{width: 232, flex: 'none', display: 'flex', flexDirection: 'column', gap: 8, justifyContent: 'center'}}>
        <div style={{display: 'flex', gap: 12, alignItems: 'center'}}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={t.cover} width={64} height={64} alt={`Cover of ${t.title}`} style={{borderRadius: 12, flex: 'none'}} />
          <div style={{minWidth: 0}}>
            <div className="isle-ellipsis" style={{fontSize: 15, fontWeight: 700, letterSpacing: -0.2}}>{t.title}</div>
            <div className="isle-ellipsis" style={{fontSize: 12, color: 'rgba(255,255,255,.6)'}}>{t.artist}</div>
            <div style={{paddingTop: 5}}><MusicBars playing={s.playing} height={11} /></div>
          </div>
        </div>
        <Progress compact />
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 4}}>
          <IconButton icon="isle-lyrics-fill" size={18} pad={5} label="Hide lyrics" active onClick={() => api.getState().set({musicMode: 'player'})} />
          <Transport gap={14} />
          <IconButton icon="isle-output" size={18} pad={5} label="Sound output" style={{color: 'rgba(255,255,255,.75)'}} onClick={() => api.getState().set({musicMode: 'audio'})} />
        </div>
      </div>
      <div ref={listRef} className="isle-lyrics-pane">
        <div style={{transform: `translateY(${-offset}px)`, transition: 'transform 520ms cubic-bezier(0.33,1,0.68,1)'}}>
          {t.lyrics.map(([at, text], i) => {
            const d = i - current;
            const opacity = d === 0 ? 1 : d < 0 ? 75 / 255 : [150, 115, 90][Math.min(2, d - 1)] / 255;
            return (
              <div key={`${s.track}-${i}`} ref={el => { lineRefs.current[i] = el; }} className="isle-lyric-line"
                onClick={e => { e.stopPropagation(); api.getState().seek(at); }}
                style={{opacity, transform: `scale(${d === 0 ? 1 : 0.93})`}}>
                {text || <PauseDots active={d === 0} />}
              </div>
            );
          })}
          <div style={{height: 72}} />
        </div>
      </div>
    </div>
  );
}

function PauseDots({active}: {active: boolean}) {
  return (
    <span style={{display: 'inline-flex', gap: 6, padding: '9px 2px'}}>
      {[0, 1, 2].map(i => (
        <span key={i} className={active ? 'isle-breathe' : undefined}
          style={{width: 7, height: 7, borderRadius: 4, background: '#fff', display: 'block', animationDelay: `${i * 180}ms`}} />
      ))}
    </span>
  );
}

function Audio() {
  const api = useIsleApi();
  const volume = useIsle(s => s.volume);
  const output = useIsle(s => s.output);
  const speaker = volume <= 0 ? 'isle-speaker-off-symbolic' : `isle-speaker-${Math.min(3, Math.ceil(volume * 3))}-symbolic`;
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 8, paddingTop: 4}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
        <IconButton icon={speaker} size={18} label="Mute" onClick={() => api.getState().setVolume(volume > 0 ? 0 : 0.5)} />
        <Slider value={volume} onChange={v => api.getState().setVolume(v)} />
        <span className="tnum" style={{fontSize: 12, fontWeight: 600, minWidth: 46, color: 'rgba(255,255,255,.85)', textAlign: 'right'}}>{Math.round(volume * 100)}%</span>
        <IconButton icon="isle-output-fill" size={18} pad={5} label="Back to the player" active onClick={() => api.getState().set({musicMode: 'player'})} />
      </div>
      <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
        {OUTPUTS.map((o, i) => (
          <button key={o.name} type="button" className="isle-output-row" onClick={e => { e.stopPropagation(); api.getState().set({output: i}); }}>
            <Icon name={o.icon} size={18} />
            <span style={{flex: 1, textAlign: 'left'}}>
              <span style={{fontSize: 13, fontWeight: 600, display: 'block'}}>{o.name}</span>
              <span style={{fontSize: 12, color: 'rgba(255,255,255,.5)'}}>{o.detail}</span>
            </span>
            <Icon name="isle-check-symbolic" size={14} style={{opacity: i === output ? 1 : 0}} />
          </button>
        ))}
      </div>
    </div>
  );
}

export function MusicPage() {
  const mode = useIsle(s => s.musicMode);
  if (mode === 'lyrics')
    return <Lyrics />;
  if (mode === 'audio')
    return <Audio />;
  return <Player />;
}
