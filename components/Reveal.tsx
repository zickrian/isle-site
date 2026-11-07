'use client';

// How things arrive as they scroll into view: rising from below by default, or sliding in from a side,
// growing, dropping, or sharpening out of a blur. The motions themselves are in globals.css.

import {Children, cloneElement, isValidElement, type CSSProperties, type ElementType, type HTMLAttributes, type ReactElement, type ReactNode} from 'react';
import {useSeen} from '@/lib/useSeen';

export type From = 'up' | 'down' | 'left' | 'right' | 'scale' | 'blur' | 'fade';

type Props = Omit<HTMLAttributes<HTMLElement>, 'children'> & {children: ReactNode; as?: ElementType; delay?: number; from?: From};

export function Reveal({children, as: Tag = 'div', className = '', delay = 0, from = 'up', style, ...rest}: Props) {
  const [ref, seen] = useSeen<HTMLElement>();
  return (
    <Tag {...rest} ref={ref} data-from={from} className={`reveal ${seen ? 'in' : ''} ${className}`}
      style={{...style, '--delay': `${delay}ms`} as CSSProperties}>
      {children}
    </Tag>
  );
}

/** Its children come in one after another, `step` ms apart. */
export function Stagger({children, as: Tag = 'div', className = '', delay = 0, step = 80, from = 'up', style, ...rest}: Props & {step?: number}) {
  const [ref, seen] = useSeen<HTMLElement>();
  let i = 0;
  return (
    <Tag {...rest} ref={ref} data-from={from} className={`stagger ${seen ? 'in' : ''} ${className}`}
      style={{...style, '--delay': `${delay}ms`, '--step': `${step}ms`} as CSSProperties}>
      {Children.map(children, child => {
        if (!isValidElement(child))
          return child;
        const el = child as ReactElement<{style?: CSSProperties}>;
        return cloneElement(el, {style: {...el.props.style, '--i': i++} as CSSProperties});
      })}
    </Tag>
  );
}
