'use client';

// A GNOME desktop to show the island on: a wallpaper, Isle's slim glass top bar, and a window.
// It is drawn at a fixed size and scaled to fit, so the island keeps its real proportions.

import {useLayoutEffect, useRef, useState, type ReactNode} from 'react';
import {Icon} from './island/widgets';
import {asset} from '@/lib/asset';

/** `mobileHeight`: how tall it is on a phone, where the desktop is drawn smaller and the window left out.
 * `children` can be a function, to lay things out differently on a phone. */
export function Desktop({children, width = 1120, height = 560, mobileHeight, wallpaper = asset('/wallpapers/isle-dusk.webp'), window: showWindow = true, mobileWidth = 760}: {
  children: ReactNode | ((mobile: boolean) => ReactNode); width?: number; height?: number; mobileHeight?: number; wallpaper?: string; window?: boolean; mobileWidth?: number;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [design, setDesign] = useState(width);

  useLayoutEffect(() => {
    const el = outer.current!;
    const fit = () => {
      const w = el.clientWidth;
      const d = w < 700 ? mobileWidth : width;
      setDesign(d);
      setScale(Math.min(1, w / d));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [width, mobileWidth]);

  const mobile = design !== width;
  const h = mobile && mobileHeight ? mobileHeight : height;
  return (
    <div ref={outer} className="w-full">
      <div style={{height: h * scale}} className="relative">
        <div className="absolute left-1/2 top-0 overflow-hidden rounded-[18px] hairline"
          style={{width: design, height: h, transform: `translateX(-50%) scale(${scale})`, transformOrigin: 'top center',
            background: `#0b0820 url(${wallpaper}) center / cover no-repeat`}}>
          {showWindow && !mobile && <EditorWindow />}
          <TopBar />
          <div className="absolute inset-x-0 top-0">{typeof children === 'function' ? children(mobile) : children}</div>
        </div>
      </div>
    </div>
  );
}

function TopBar() {
  return (
    <div className="glass-bar panel-text absolute inset-x-0 top-0 flex h-8 items-center justify-between px-3 text-[13px] font-medium text-white">
      <div className="flex items-center gap-1.5 rounded-full px-2 py-1">
        <span className="h-[7px] w-[22px] rounded-full bg-white" />
        <span className="h-[7px] w-[7px] rounded-full bg-white/50" />
        <span className="h-[7px] w-[7px] rounded-full bg-white/50" />
      </div>
      <div className="flex items-center gap-2.5 opacity-95">
        <Icon name="isle-wifi-symbolic" size={15} />
        <Icon name="isle-speaker-2-symbolic" size={15} />
        <span className="flex items-center gap-1">
          <svg width="22" height="12" viewBox="0 0 22 12" aria-hidden>
            <rect x="0.75" y="0.75" width="18" height="10.5" rx="3" fill="none" stroke="currentColor" strokeOpacity=".55" strokeWidth="1.5" />
            <rect x="2.5" y="2.5" width="11.5" height="7" rx="1.6" fill="currentColor" />
            <rect x="20" y="4" width="1.5" height="4" rx=".75" fill="currentColor" fillOpacity=".55" />
          </svg>
        </span>
      </div>
    </div>
  );
}

function EditorWindow() {
  return (
    <div className="absolute left-1/2 top-[300px] w-[640px] -translate-x-1/2 overflow-hidden rounded-[14px] bg-[#fafaf8] text-[#2e3436] shadow-[0_20px_60px_rgba(0,0,0,.45)]">
      <div className="flex h-11 items-center justify-between border-b border-black/10 px-3">
        <span className="rounded-md px-2 py-1 text-[13px] font-semibold">Open</span>
        <div className="text-center leading-tight">
          <div className="text-[13px] font-bold">Launch plan.md</div>
          <div className="text-[11px] text-black/50">~/Documents</div>
        </div>
        <div className="flex gap-2">
          {[0, 1, 2].map(i => <span key={i} className="h-5 w-5 rounded-full bg-black/[.07]" />)}
        </div>
      </div>
      <pre className="px-4 py-3 font-mono text-[13px] leading-6">
        <span className="font-bold text-[#1a7f8e]"># Launch plan</span>{'\n\n'}
        - Record the demo video{'\n'}
        - Post it on X, Threads and TikTok{'\n'}
        - Answer the first comments{'\n'}
        - Write the release notes
      </pre>
    </div>
  );
}
