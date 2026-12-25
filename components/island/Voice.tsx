'use client';

// The assistant (voice.js): the bot, what it heard, the step it is on, and a command waiting for Run.

import {AnimatePresence} from 'motion/react';
import * as m from 'motion/react-m';
import {useEffect, useRef, useState, type ReactNode} from 'react';
import {IDEAS, useIsle, useIsleApi} from './store';
import {BotCanvas} from './BotCanvas';
import {Icon, fmt, useNow} from './widgets';

/** A command as a shell colours it: the prompt dim, sudo amber, the program bold. */
export function Command({text}: {text: string}) {
  const words = text.split(' ');
  return (
    <span className="isle-card-command">
      <span style={{color: 'rgba(255,255,255,.45)'}}>$ </span>
      {words.map((w, i) => {
        const style = w === 'sudo' ? {color: '#ff9f0a'} : i === (words[0] === 'sudo' ? 1 : 0) ? {fontWeight: 700, color: '#fff'}
          : w.startsWith('-') ? {color: 'rgba(255,255,255,.55)'} : {color: 'rgba(255,255,255,.88)'};
        return <span key={i} style={style}>{w}{i < words.length - 1 ? ' ' : ''}</span>;
      })}
    </span>
  );
}

function Fade({id, children}: {id: string; children: ReactNode}) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <m.div key={id} initial={{opacity: 0}} animate={{opacity: 1, transition: {duration: 0.22, delay: 0.04}}} exit={{opacity: 0, transition: {duration: 0.1}}}>
        {children}
      </m.div>
    </AnimatePresence>
  );
}

export function VoiceView() {
  const api = useIsleApi();
  const v = useIsle(s => s.voice);
  const bot = useIsle(s => s.bot);
  const narrow = useIsle(s => s.narrow);
  const [draft, setDraft] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const now = useNow(500);

  // Nothing heard after a moment: it offers to type instead, with a few ideas.
  useEffect(() => {
    if (v.phase !== 'listening' || v.typing)
      return;
    const t = setTimeout(() => api.getState().set({voice: {...api.getState().voice, typing: true}}), 1600);
    return () => clearTimeout(t);
  }, [v.phase, v.typing, api]);
  useEffect(() => {
    // Only under the visitor's own pointer: the page's story must not take the keyboard from its scrolling, nor a
    // touch screen bring one up.
    if (v.typing && api.getState().hold && window.matchMedia('(pointer: fine)').matches)
      inputRef.current?.focus({preventScroll: true});
  }, [v.typing]);

  const send = (text: string) => {
    if (!text.trim())
      return;
    setDraft('');
    api.getState().ask(text.trim());
  };
  const typing = v.typing || (v.phase === 'reply');
  const width = v.phase === 'listening' && !v.typing ? 280 : narrow ? 480 : 600;
  const form = v.phase === 'listening' ? (v.typing ? 'typing' : 'listening') : v.phase === 'thinking' ? 'thinking'
    : v.phase === 'card' ? (v.cardState === 'running' ? 'running' : v.cardState === 'done' ? 'success' : 'asking') : 'reply';

  let main: ReactNode;
  let action: ReactNode = null;
  if (v.phase === 'listening') {
    main = v.typing ? (
      <div style={{display: 'flex', flexDirection: 'column'}}>
        <span className="isle-voice-text">{v.first ? 'How can I help?' : 'Ask anything'}</span>
        <div className="isle-voice-ideas">
          {IDEAS.map(idea => (
            <button key={idea} type="button" className="isle-voice-idea" onClick={e => { e.stopPropagation(); send(idea); }}><span className="isle-in">{idea}</span></button>
          ))}
        </div>
      </div>
    ) : <span className="isle-voice-text isle-voice-text-dim">{v.first ? 'How can I help?' : 'Listening…'}</span>;
    action = !v.typing && (
      <button type="button" aria-label="Type instead" className="isle-voice-action" onClick={e => { e.stopPropagation(); api.getState().set({voice: {...v, typing: true}}); }}>
        <Icon name="isle-keyboard-symbolic" size={16} />
      </button>
    );
  } else if (v.phase === 'thinking') {
    const still = (now - v.startedAt) / 1000;
    main = (
      <div style={{display: 'flex', flexDirection: 'column', minWidth: 0}}>
        <span className="isle-voice-heard isle-ellipsis">{'“'}{v.heard}{'”'}</span>
        <Fade id={v.text}><span className="isle-voice-text">{v.text}{v.text.endsWith('…') ? '' : '…'}</span></Fade>
        {v.steps.length > 0 && (
          <div className="isle-voice-steps">
            {v.steps.map(step => (
              <span key={step} className="isle-voice-step"><Icon name="isle-check-symbolic" size={10} style={{color: 'rgba(255,255,255,.45)'}} /><span className="isle-voice-step-text">{step}</span></span>
            ))}
          </div>
        )}
        {still > 8 && <span className="isle-voice-still">Still working {'·'} {fmt(still)}</span>}
      </div>
    );
    action = (
      <button type="button" aria-label="Stop" className="isle-voice-stop" onClick={e => { e.stopPropagation(); api.getState().openVoice(); api.getState().set({voice: {...api.getState().voice, typing: true, first: false}}); }}>
        <Icon name="isle-stop-symbolic" size={12} />
      </button>
    );
  } else if (v.phase === 'card' && v.card) {
    const c = v.card;
    const running = v.cardState === 'running';
    main = (
      <div style={{display: 'flex', flexDirection: 'column', minWidth: 0, flex: 1}}>
        <span className="isle-voice-heard isle-ellipsis">{'“'}{v.heard}{'”'}</span>
        <div className="isle-voice-steps">
          {v.steps.map(step => (
            <span key={step} className="isle-voice-step"><Icon name="isle-check-symbolic" size={10} style={{color: 'rgba(255,255,255,.45)'}} /><span className="isle-voice-step-text">{step}</span></span>
          ))}
        </div>
        <div className="isle-card">
          <div style={{display: 'flex', flexDirection: 'column'}}>
            <span className="isle-card-title">{c.title}</span>
            <span className="isle-card-subtitle">{running ? <>Running {'·'} {fmt((now - v.startedAt) / 1000)}</> : c.subtitle}</span>
          </div>
          <div className="isle-card-terminal">
            <Command text={c.command} />
            {running && (
              <>
                {c.output.slice(0, Math.min(c.output.length, 1 + Math.floor((now - v.startedAt) / 1300))).slice(-2).map(line => (
                  <span key={line} className="isle-card-output isle-ellipsis">{line}</span>
                ))}
                <span className="isle-sweep" />
              </>
            )}
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
            {running ? <span style={{flex: 1}} /> : (
              <span className="isle-card-risk" style={{flex: 1}}><Icon name="isle-lock-symbolic" size={12} /><span className="isle-card-risk-text">{c.risk}</span></span>
            )}
            {running ? (
              <button type="button" className="isle-pill isle-pill-small" style={{padding: '5px 14px'}} onClick={e => e.stopPropagation()}><span className="isle-in">Stop</span></button>
            ) : (
              <>
                <button type="button" className="isle-pill isle-pill-small isle-card-btn" onClick={e => { e.stopPropagation(); api.getState().denyCard(); }}>
                  <span className="isle-in">Deny <span className="isle-card-key">esc</span></span>
                </button>
                <button type="button" className="isle-pill isle-pill-small isle-pill-white isle-card-btn" onClick={e => { e.stopPropagation(); api.getState().runCard(); }}>
                  <span className="isle-in">Run <span className="isle-card-key" style={{color: 'rgba(0,0,0,.45)'}}>{'↩'}</span></span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    );
  } else {
    const long = v.text.length > 90;
    main = (
      <div style={{display: 'flex', flexDirection: 'column', minWidth: 0, flex: 1}}>
        <span className="isle-voice-heard isle-ellipsis">{'“'}{v.heard}{'”'}</span>
        {v.cardState === 'done' && v.card && (
          <span className="isle-card-ended">
            <span className="isle-chat-command-text" style={{flex: 1, minWidth: 0}}><Command text={v.card.command} /></span>
            <span className="isle-card-status-text" style={{color: '#30d158', display: 'inline-flex', gap: 5, alignItems: 'center'}}><Icon name="isle-check-symbolic" size={11} />Done</span>
          </span>
        )}
        <span className={`isle-voice-text ${long ? 'isle-voice-text-long' : ''}`}>{v.text}</span>
      </div>
    );
  }

  return (
    <div style={{width, paddingTop: 6}}>
      <div className="isle-voice-row" style={{alignItems: v.phase === 'listening' && !v.typing ? 'center' : 'flex-start'}}>
        <BotCanvas size={36} shape={bot.shape} color={bot.color} form={form} level={v.phase === 'listening' && !v.typing ? 0.35 : 0} />
        <div style={{flex: 1, minWidth: 0, paddingTop: v.phase === 'listening' && !v.typing ? 0 : 1}}>{main}</div>
        {action && <span style={{flex: 'none'}}>{action}</span>}
      </div>
      {typing && (
        <div style={{padding: '0 16px 16px 64px', marginTop: -6}}>
          <label className="isle-voice-entry" onClick={e => e.stopPropagation()}>
            <input ref={inputRef} value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={e => e.key === 'Enter' && send(draft)} placeholder={'Ask anything…'} />
            <button type="button" aria-label={draft ? 'Send' : 'Speak'} className={`isle-voice-send ${draft ? '' : 'mic'}`} onClick={e => { e.stopPropagation(); send(draft); }}>
              <Icon name={draft ? 'isle-send-symbolic' : 'isle-mic-symbolic'} size={14} />
            </button>
          </label>
        </div>
      )}
    </div>
  );
}
