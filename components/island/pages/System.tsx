'use client';

import {useEffect, useState, type CSSProperties} from 'react';

const POINTS = 40;
/** Where each value starts, what it drifts around, and how far. */
export const LOADS = {
  CPU: {middle: 0.16, sway: 0.1},
  Memory: {middle: 0.67, sway: 0.012},
  GPU: {middle: 0.31, sway: 0.09},
  Disk: {middle: 0.43, sway: 0},
  Network: {middle: 0.34, sway: 0.26},
};
type Load = {middle: number; sway: number};
/** The page's cards, each with its graph's colour on black. */
const CARDS = [
  {name: 'CPU', line: '#0a85ff'}, {name: 'Memory', line: '#30d158'}, {name: 'GPU', line: '#bf59f2'}, {name: 'Network', line: '#ff9e0a'},
] as const;

const clamp = (v: number) => Math.max(0.02, Math.min(0.98, v));
/** The next value: pulled back to the middle, and nudged. */
export const drift = (v: number, {middle, sway}: Load) => clamp(v + (middle - v) * 0.3 + (Math.random() - 0.5) * 2 * sway * 0.75);

/** The processor's temperature goes with its load. */
export const degrees = (cpu: number) => Math.round(48 + cpu * 30);

/** The figure and the line under it for a card's newest value. */
function reading(name: string, v: number): [string, string] {
  switch (name) {
  case 'CPU':
    return [`${Math.round(v * 100)}%`, `8 cores · ${degrees(v)} °C`];
  case 'Memory':
    return [`${Math.round(v * 100)}%`, `${(v * 15.5).toFixed(1)} of 15.5 GB`];
  case 'GPU':
    return [`${Math.round(v * 100)}%`, ''];
  default:
    return [`↓ ${(v * 6).toFixed(1)} MB/s`, `↑ ${Math.round(v * 420 + 40)} KB/s`];
  }
}

export function SystemPage() {
  const [lines, setLines] = useState(() => CARDS.map(({name}) => {
    const values: number[] = [LOADS[name].middle];
    while (values.length < POINTS)
      values.push(drift(values[values.length - 1], LOADS[name]));
    return values;
  }));
  useEffect(() => {
    const timer = setInterval(() => setLines(all => all.map((values, i) => [...values.slice(1), drift(values[POINTS - 1], LOADS[CARDS[i].name])])), 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <ul style={{display: 'flex', gap: 8, height: 144}} onClick={e => e.stopPropagation()}>
      {CARDS.map((card, i) => {
        const [value, detail] = reading(card.name, lines[i][POINTS - 1]);
        return (
          <li key={card.name} className="isle-tile isle-system-card" style={{'--line': card.line} as CSSProperties}>
            <span className="isle-system-name">{card.name}</span>
            <span className="isle-system-value tnum">{value}</span>
            <span className="isle-system-detail tnum">{detail}</span>
            <Graph values={lines[i]} />
          </li>
        );
      })}
    </ul>
  );
}

function Graph({values}: {values: number[]}) {
  const path = values.map((v, i) => `${i ? 'L' : 'M'}${((i / (POINTS - 1)) * 100).toFixed(2)} ${(97 - v * 94).toFixed(2)}`).join('');
  return (
    <svg className="isle-system-graph" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
      <path d={`${path}V98.5H0Z`} fill="currentColor" fillOpacity="0.16" />
      <path d={path} fill="none" stroke="currentColor" strokeOpacity="0.95" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
