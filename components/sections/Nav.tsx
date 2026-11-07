'use client';

// The site's navigation as an island: a black notch hanging from the top of the window, drawn and
// sprung like Isle's. Rest the pointer on it and it opens into shortcuts that try things on the demo.

import {useCallback, useEffect, useRef, useState} from 'react';
import {GENTLE, ISLAND, Spring} from '@/lib/spring';
import {traceNotch} from '@/lib/notch';
import {asset} from '@/lib/asset';
import {REPO, SUPPORT} from '@/lib/site';
import {formatStars, useStars} from '@/lib/stars';
import {AppIcon, type Tint} from '../AppIcon';
import {showOnDemo} from '../demo';
import {useIsle, useIsleApi, type IsleStore} from '../island/store';
import {Icon, MusicBars} from '../island/widgets';
import {GitHubMark, StarMark} from '../Marks';

const CANVAS_W = 960;
const CANVAS_H = 240;
const BAR_W = 720;
const BAR_H = 44;
const OPEN_W = 760;
const OPEN_H = 196;
/** Below this the links leave the bar, and it spans the window. */
const NARROW = 800;
const HOVER_DELAY = 120;
const CLOSE_DELAY = 300;

const LINKS = [
  {label: 'What’s new', href: '#new', fresh: true},
  {label: 'Features', href: '#features'},
  {label: 'Assistant', href: '#assistant'},
  {label: 'Pages', href: '#pages'},
  {label: 'Install', href: '#install'},
];

const SHORTCUTS: {icon: string; tint: Tint; label: string; act: (s: IsleStore) => void}[] = [
  {icon: 'isle-sparkle-symbolic', tint: 'indigo', label: 'Assistant', act: s => s.openVoice()},
  {icon: 'isle-music', tint: 'pink', label: 'Music', act: s => { s.set({musicMode: 'player'}); s.open('music'); }},
  {icon: 'isle-lyrics', tint: 'purple', label: 'Lyrics', act: s => { s.set({musicMode: 'lyrics', playing: true}); s.open('music'); }},
  {icon: 'isle-timer', tint: 'orange', label: 'Focus', act: s => s.open('focus')},
  {icon: 'isle-terminal-symbolic', tint: 'dark', label: 'Agents', act: s => s.showAlert('approval', {project: 'shop', agent: 'Claude Code', command: 'git push origin main'})},
  {icon: 'isle-bolt', tint: 'green', label: 'Alerts', act: s => s.showAlert('charging')},
];

export function Nav() {
  const api = useIsleApi();
  const playing = useIsle(s => s.playing);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [open, setOpen] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const [viewport, setViewport] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [ready, setReady] = useState(false);
  const stars = useStars();
  // It starts as a sliver at the top of the window and springs down into the bar, as Isle's island does.
  const springs = useRef({w: new Spring(160, ISLAND), h: new Spring(0, ISLAND), r: new Spring(6, GENTLE), s: new Spring(4, GENTLE)});
  const frame = useRef(0);
  const timers = useRef<{open?: ReturnType<typeof setTimeout>; close?: ReturnType<typeof setTimeout>}>({});

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas)
      return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (canvas.width !== CANVAS_W * dpr) {
      canvas.width = CANVAS_W * dpr;
      canvas.height = CANVAS_H * dpr;
    }
    const cr = canvas.getContext('2d')!;
    cr.setTransform(dpr, 0, 0, dpr, 0, 0);
    cr.clearRect(0, 0, CANVAS_W, CANVAS_H);
    const {w, h, r, s} = springs.current;
    const width = Math.max(0, w.value), height = Math.max(0, h.value);
    const shoulder = Math.min(s.value, height / 2);
    traceNotch(cr, (CANVAS_W - width) / 2, width, height, Math.max(0, Math.min(r.value, height - shoulder, width / 2)), shoulder);
    cr.fillStyle = '#000';
    cr.fill();
    // A hairline round it, so the notch reads on the black page.
    cr.strokeStyle = 'rgba(255,255,255,.09)';
    cr.lineWidth = 1;
    cr.stroke();
  }, []);

  const animate = useCallback(() => {
    if (frame.current)
      return;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const sp = springs.current;
      let settled = true;
      for (const spring of [sp.w, sp.h, sp.r, sp.s])
        settled = spring.step(dt) && settled;
      draw();
      frame.current = settled ? 0 : requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }, [draw]);

  // Its size: a bar across the links, wider and taller when open; on a phone, the window's width as it is now.
  useEffect(() => {
    const sp = springs.current;
    const barW = narrow ? Math.max(0, Math.min(viewport - 32, 420)) : BAR_W;
    sp.w.setTarget(open && !narrow ? OPEN_W : barW);
    sp.h.setTarget(open && !narrow ? OPEN_H : BAR_H);
    sp.r.setTarget(open ? 28 : 14);
    sp.s.setTarget(open ? 18 : 12);
    animate();
  }, [open, narrow, viewport, animate]);

  useEffect(() => {
    const fit = () => {
      setViewport(window.innerWidth);
      setNarrow(window.innerWidth < NARROW);
    };
    const scroll = () => setScrolled(window.scrollY > 40);
    fit();
    scroll();
    draw();
    const show = setTimeout(() => setReady(true), 260);
    window.addEventListener('resize', fit);
    window.addEventListener('scroll', scroll, {passive: true});
    return () => {
      window.removeEventListener('resize', fit);
      window.removeEventListener('scroll', scroll);
      clearTimeout(show);
      cancelAnimationFrame(frame.current);
      frame.current = 0;
    };
  }, [draw]);

  const enter = () => {
    clearTimeout(timers.current.close);
    timers.current.open = setTimeout(() => setOpen(true), HOVER_DELAY);
  };
  const leave = () => {
    clearTimeout(timers.current.open);
    timers.current.close = setTimeout(() => setOpen(false), CLOSE_DELAY);
  };
  const go = (act: (s: IsleStore) => void) => {
    setOpen(false);
    showOnDemo(api, act);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center">
      <canvas ref={canvasRef} aria-hidden className="absolute left-1/2 top-0 -translate-x-1/2"
        style={{width: CANVAS_W, height: CANVAS_H}} />
      <div className="pointer-events-auto relative" onPointerEnter={e => e.pointerType !== 'touch' && enter()} onPointerLeave={leave}
        style={{width: narrow ? 'calc(100vw - 32px)' : open ? OPEN_W : BAR_W, maxWidth: narrow ? 420 : undefined, height: open && !narrow ? OPEN_H : BAR_H}}>
        <div className={`mx-auto flex h-[44px] items-center justify-between pl-5 pr-2 transition-[opacity,transform] duration-500 ${ready ? 'opacity-100' : '-translate-y-2 opacity-0'}`}
          style={{width: narrow ? '100%' : BAR_W}}>
          <a href="#" className="flex items-center gap-2 text-[17px] font-semibold tracking-[-0.045em] text-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset('/icon.svg')} width={20} height={20} alt="" className="rounded-[5px]" />
            Isle.
            <span className={`transition-opacity duration-300 ${scrolled ? 'opacity-100' : 'opacity-0'}`}><MusicBars playing={playing} height={11} /></span>
          </a>
          {!narrow && (
            <nav className="flex items-center gap-0.5 text-[13.5px] text-white/60">
              {LINKS.map(l => (
                <a key={l.href} href={l.href} className="relative whitespace-nowrap rounded-full px-2.5 py-1 transition-colors hover:bg-white/[.08] hover:text-white">
                  {l.label}
                  {l.fresh && <span aria-hidden className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-[#0a84ff] shadow-[0_0_8px_#0a84ff]" />}
                </a>
              ))}
            </nav>
          )}
          <div className="flex items-center gap-1.5">
            <a href={SUPPORT} aria-label="Buy me a coffee" title="Buy me a coffee"
              className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-white/[.08] text-white/80 transition-colors hover:bg-white/[.16] hover:text-white">
              <Icon name="isle-coffee-symbolic" size={15} />
            </a>
            {/* Star: GitHub's own button, with the count once it is known. */}
            <a href={REPO} title="Star Isle on GitHub"
              aria-label={stars === null ? 'Star Isle on GitHub' : `Star Isle on GitHub, ${stars} stars`}
              className="group inline-flex h-[30px] items-center gap-1.5 rounded-full bg-white pl-2.5 pr-1 text-[12.5px] font-semibold text-black transition-[background-color,box-shadow] hover:bg-white/90 hover:shadow-[0_0_0_4px_rgba(255,255,255,.14)]">
              <GitHubMark size={13} />
              <span className={stars === null ? 'pr-1.5' : ''}>Star</span>
              {stars !== null && (
                <span className="page-in inline-flex h-[22px] items-center gap-1 rounded-full bg-black/[.07] px-2 tabular-nums">
                  <StarMark size={11} className="text-[#f5a623] transition-transform duration-500 group-hover:rotate-[72deg] group-hover:scale-125" />
                  {formatStars(stars)}
                </span>
              )}
            </a>
          </div>
        </div>
        {!narrow && (
          <div className={`px-5 pt-3 transition-[opacity,transform] ${open ? 'translate-y-0 opacity-100 delay-100 duration-300' : 'pointer-events-none -translate-y-2 opacity-0 duration-150'}`}>
            <div className="flex items-center justify-between border-t border-white/[.08] pt-3">
              <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-white/40">Try it on the demo</span>
              <span className="flex items-center gap-1 text-[12px] text-white/40"><Icon name="isle-chevron-down-symbolic" size={10} /> scrolls to it</span>
            </div>
            <div className="mt-3 grid grid-cols-6 gap-1">
              {SHORTCUTS.map(sc => (
                <button key={sc.label} type="button" onClick={() => go(sc.act)}
                  className="flex flex-col items-center gap-2 rounded-[16px] py-2.5 transition-colors hover:bg-white/[.07]">
                  <AppIcon icon={sc.icon} tint={sc.tint} size={38} />
                  <span className="text-[12px] font-medium text-white/80">{sc.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
