// An icon in the manner of Apple's: a superellipse ("continuous corners") filled with a system colour,
// a touch lighter at the top, and a white glyph from Isle's own icon set.

import {useId} from 'react';
import {Icon} from './island/widgets';

/** A superellipse, n = 5, in a 100×100 box: the squircle Apple's icons use. */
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

/** Apple's system colours, top and bottom of the fill, and the glyph's colour. */
export const TINTS = {
  red: ['#ff6259', '#ff3b30', '#fff'],
  pink: ['#ff6482', '#ff2d55', '#fff'],
  orange: ['#ffb340', '#ff9500', '#fff'],
  yellow: ['#ffd84d', '#ffcc00', '#fff'],
  green: ['#5ee07e', '#34c759', '#fff'],
  teal: ['#5ccfe6', '#30b0c7', '#fff'],
  blue: ['#4aa3ff', '#007aff', '#fff'],
  indigo: ['#7d7bff', '#5856d6', '#fff'],
  purple: ['#d17dff', '#af52de', '#fff'],
  graphite: ['#a1a1a8', '#7c7c82', '#fff'],
  dark: ['#3a3a3e', '#1c1c1e', '#fff'],
  light: ['#ffffff', '#e9e9ee', '#ff3b30'],
} as const;
export type Tint = keyof typeof TINTS;

export function AppIcon({icon, tint, size = 40}: {icon: string; tint: Tint; size?: number}) {
  const id = useId().replace(/:/g, '');
  const [top, bottom, glyph] = TINTS[tint];
  return (
    <span className="relative inline-block shrink-0" style={{width: size, height: size, filter: 'drop-shadow(0 1px 1.5px rgba(0,0,0,.45))'}}>
      <svg viewBox="0 0 100 100" width={size} height={size} className="absolute inset-0" aria-hidden>
        <defs>
          <linearGradient id={`f${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={top} />
            <stop offset="1" stopColor={bottom} />
          </linearGradient>
          <linearGradient id={`h${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".35" />
            <stop offset=".5" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={SQUIRCLE} fill={`url(#f${id})`} />
        <path d={SQUIRCLE} fill="none" stroke={`url(#h${id})`} strokeWidth="2" />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center" style={{color: glyph}}>
        <Icon name={icon} size={Math.round(size * 0.5)} />
      </span>
    </span>
  );
}
