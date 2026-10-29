// The page's type: a headline in two tones, the paragraph under it, and the notch that opens each section.

import type {ReactNode} from 'react';

/** A headline in two tones: what it says, then the rest of the thought, dimmer. */
export function Headline({lead, dim, as: Tag = 'h2', className = ''}: {lead: ReactNode; dim?: ReactNode; as?: 'h1' | 'h2' | 'h3'; className?: string}) {
  return (
    <Tag className={`text-balance font-semibold leading-[1.04] tracking-[-0.045em] text-white ${className}`}>
      {lead}
      {dim && <> <span className="text-white/40">{dim}</span></>}
    </Tag>
  );
}

export function Lede({children, className = ''}: {children: ReactNode; className?: string}) {
  return <p className={`text-pretty text-[17px] leading-[1.6] text-white/55 sm:text-[18px] ${className}`}>{children}</p>;
}

/** Where a section begins: a hairline across the page with Isle's notch hanging from it, holding its name. */
export function Chapter({id, label}: {id?: string; label: string}) {
  return (
    <div id={id} className="relative mx-auto max-w-[1240px] scroll-mt-24 px-4 sm:px-6">
      <div className="relative h-px bg-gradient-to-r from-transparent via-white/12 to-transparent">
        <div className="absolute left-1/2 top-0 -translate-x-1/2">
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
export function Glow({className = ''}: {className?: string}) {
  return (
    <div aria-hidden className={`pointer-events-none absolute -z-10 blur-3xl ${className}`}
      style={{background: 'radial-gradient(closest-side, rgba(124,92,255,.38), rgba(64,140,255,.18) 55%, transparent)'}} />
  );
}
