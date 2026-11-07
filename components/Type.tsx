'use client';

// The page's type: a headline in two tones whose words rise into place one after another, the paragraph
// under it, and the notch that opens each section, dropping from a hairline as it comes into view.

import type {CSSProperties, ReactNode} from 'react';
import {useSeen} from '@/lib/useSeen';

/** Words that rise one after another out of their own line once in view (or at once, with `now`). */
export function Words({text, start = 0, className = ''}: {text: string; start?: number; className?: string}) {
  return (
    <>
      {text.split(' ').map((word, i, all) => (
        <span key={i} className={className}>
          <span className="w"><span style={{'--wi': start + i} as CSSProperties}>{word}</span></span>
          {i < all.length - 1 ? ' ' : ''}
        </span>
      ))}
    </>
  );
}

/** A headline in two tones: what it says, then the rest of the thought, dimmer. */
export function Headline({lead, dim, as: Tag = 'h2', className = '', delay = 0}: {
  lead: string; dim?: string; as?: 'h1' | 'h2' | 'h3'; className?: string; delay?: number;
}) {
  const [ref, seen] = useSeen<HTMLHeadingElement>();
  const n = lead.split(' ').length;
  return (
    <Tag ref={ref} style={{'--delay': `${delay}ms`} as CSSProperties}
      className={`words ${seen ? 'in' : ''} text-balance font-semibold leading-[1.04] tracking-[-0.045em] text-white ${className}`}>
      <Words text={lead} />
      {dim && <>{' '}<Words text={dim} start={n} className="text-white/40" /></>}
    </Tag>
  );
}

export function Lede({children, className = ''}: {children: ReactNode; className?: string}) {
  return <p className={`text-pretty text-[17px] leading-[1.6] text-white/55 sm:text-[18px] ${className}`}>{children}</p>;
}

/** Where a section begins: a hairline drawn out from the middle, and Isle's notch dropping from it with its name. */
export function Chapter({id, label}: {id?: string; label: string}) {
  const [ref, seen] = useSeen({margin: '0px 0px -8% 0px'});
  return (
    <div id={id} ref={ref} className={`chapter ${seen ? 'in' : ''} relative mx-auto max-w-[1240px] scroll-mt-24 px-4 sm:px-6`}>
      <div className="chapter-line h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="absolute left-1/2 top-0 h-[31px] w-[180px] -translate-x-1/2 overflow-hidden">
        <div className="chapter-notch relative">
          <svg width="180" height="31" viewBox="0 0 180 31" className="block" aria-hidden>
            <path d="M0 0H180A7 7 0 0 0 173 7V20A10 10 0 0 1 163 30H17A10 10 0 0 1 7 20V7A7 7 0 0 0 0 0Z" fill="#000" />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center pb-px text-[13px] font-semibold tracking-[-0.01em] text-white/80">{label}</span>
        </div>
      </div>
    </div>
  );
}

/** A soft glow in Isle's dusk colours, behind a stage. */
export function Glow({className = '', tone = 'dusk'}: {className?: string; tone?: 'dusk' | 'forest'}) {
  const colors = tone === 'forest'
    ? 'radial-gradient(closest-side, rgba(52,199,140,.30), rgba(40,120,160,.16) 55%, transparent)'
    : 'radial-gradient(closest-side, rgba(124,92,255,.38), rgba(64,140,255,.18) 55%, transparent)';
  return <div aria-hidden className={`pointer-events-none absolute -z-10 blur-3xl ${className}`} style={{background: colors}} />;
}
