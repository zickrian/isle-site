'use client';

// metal-fx's "New" pill, a white pill with a live liquid-metal rim, around a short label (the version): as on
// zickrian.dev. It costs nothing up front: the pill is plain white until the page has loaded and the browser is
// idle, then the metal (WebGL) covers it from its first drawn frame. The library stops drawing while the pill is
// off screen or the tab is hidden. Under reduced motion the library is never loaded and the plain pill shows; so
// it does where the metal cannot draw (no WebGL 2), the same size, so nothing moves or goes missing.

import type {ComponentType} from 'react';
import {useEffect, useState} from 'react';

type MetalBadge = ComponentType<{children?: string; theme?: 'dark' | 'light' | 'auto'; scale?: number}>;

/** `text` (up to about five characters: the pill keeps the badge's 45×25 shape) in the metal pill, `scale` times as large. */
export function MetalPill({text, scale = 1}: {text: string; scale?: number}) {
  const [Metal, setMetal] = useState<MetalBadge | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      return;
    let cancelled = false;
    let idle = 0;
    const load = () => {
      void import('metal-fx').then(mod => {
        if (!cancelled && mod.isMetalFxSupported())
          setMetal(() => mod.MetalBadge as MetalBadge);
      }).catch(() => {});
    };
    const schedule = () => {
      idle = 'requestIdleCallback' in window ? window.requestIdleCallback(load, {timeout: 4000}) : (window as Window).setTimeout(load, 1500);
    };
    if (document.readyState === 'complete')
      schedule();
    else
      window.addEventListener('load', schedule, {once: true});
    return () => {
      cancelled = true;
      window.removeEventListener('load', schedule);
      if ('cancelIdleCallback' in window)
        window.cancelIdleCallback(idle);
      window.clearTimeout(idle);
    };
  }, []);

  return (
    <span className="relative inline-flex shrink-0" style={{width: 45 * scale, height: 25 * scale}}>
      <span className="absolute inset-0 flex items-center justify-center rounded-full bg-white font-semibold text-neutral-900 shadow-[0_1px_2px_rgb(0_0_0/0.25),inset_0_0_0_1px_rgb(0_0_0/0.08)]"
        style={{fontSize: 12.222 * scale}}>
        {text}
      </span>
      {Metal && <span className="absolute inset-0"><Metal scale={scale} theme="dark">{text}</Metal></span>}
    </span>
  );
}
