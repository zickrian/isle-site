// An app icon as a desktop draws one: a superellipse ("continuous corners") with some depth to it. A colour
// lighter at the top, a soft gloss over the upper half, a shade along the bottom, a bright rim catching the
// light from above, a shadow under it, and a white glyph from Isle's own icon set.

import {useId} from 'react';
import {Icon} from './island/widgets';

/** A superellipse, n = 5, in a 100×100 box: the squircle of a desktop app icon. */
const SQUIRCLE = (() => {
  const n = 5;
  const points: string[] = [];
  for (let i = 0; i < 96; i++) {
    const t = (i / 96) * 2 * Math.PI;
    const c = Math.cos(t), s = Math.sin(t);
    const x = 50 + 50 * Math.sign(c) * Math.abs(c) ** (2 / n);
    const y = 50 + 50 * Math.sign(s) * Math.abs(s) ** (2 / n);
    points.push(`${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return `M${points.join('L')}Z`;
})();

/** System colours: top and bottom of the fill, and the glyph's colour. */
export const TINTS = {
  red: ['#ff7a70', '#e5281e', '#fff'],
  pink: ['#ff7d96', '#e8194a', '#fff'],
  orange: ['#ffbf5c', '#f08600', '#fff'],
  yellow: ['#ffe066', '#f5b800', '#fff'],
  green: ['#6fe58b', '#20b048', '#fff'],
  teal: ['#6dd8ec', '#1e9db5', '#fff'],
  blue: ['#5cadff', '#0066e0', '#fff'],
  indigo: ['#8d8bff', '#4644c6', '#fff'],
  purple: ['#d98dff', '#9b3fcc', '#fff'],
  graphite: ['#b0b0b7', '#6c6c72', '#fff'],
  dark: ['#48484c', '#161618', '#fff'],
  light: ['#ffffff', '#dcdce3', '#ff3b30'],
} as const;
export type Tint = keyof typeof TINTS;

export function AppIcon({icon, tint, size = 40, label}: {icon: string; tint: Tint; size?: number; label?: string}) {
  const id = useId().replace(/:/g, '');
  const [top, bottom, glyph] = TINTS[tint];
  return (
    <span className="relative inline-block shrink-0"
      style={{width: size, height: size, filter: `drop-shadow(0 ${size * 0.03}px ${size * 0.03}px rgba(0,0,0,.35)) drop-shadow(0 ${size * 0.08}px ${size * 0.12}px rgba(0,0,0,.3))`}}>
      <svg viewBox="0 0 100 100" width={size} height={size} className="absolute inset-0" aria-hidden>
        <defs>
          <linearGradient id={`f${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={top} />
            <stop offset="1" stopColor={bottom} />
          </linearGradient>
          {/* The gloss: light on the upper half, gone by the middle. */}
          <radialGradient id={`g${id}`} cx="50%" cy="0%" r="75%" fx="50%" fy="0%">
            <stop offset="0" stopColor="#fff" stopOpacity=".38" />
            <stop offset=".6" stopColor="#fff" stopOpacity=".06" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`s${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset=".6" stopColor="#000" stopOpacity="0" />
            <stop offset="1" stopColor="#000" stopOpacity=".18" />
          </linearGradient>
          {/* The rim: bright along the top edge, fading round the sides, a touch of shade at the bottom. */}
          <linearGradient id={`h${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".55" />
            <stop offset=".35" stopColor="#fff" stopOpacity=".08" />
            <stop offset="1" stopColor="#000" stopOpacity=".25" />
          </linearGradient>
        </defs>
        <path d={SQUIRCLE} fill={`url(#f${id})`} />
        <path d={SQUIRCLE} fill={`url(#g${id})`} />
        <path d={SQUIRCLE} fill={`url(#s${id})`} />
        <path d={SQUIRCLE} fill="none" stroke={`url(#h${id})`} strokeWidth="1.6" />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center" style={{color: glyph, filter: 'drop-shadow(0 1px 1px rgba(0,0,0,.22))'}}>
        <Icon name={icon} size={Math.round(size * 0.5)} label={label} />
      </span>
    </span>
  );
}
