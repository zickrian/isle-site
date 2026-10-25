'use client';

// Text that rises from below and sharpens from a blur as it scrolls into view, as in Isle's video.

import {useEffect, useRef, type ElementType, type ReactNode} from 'react';

/** `soft`: rise and fade only, for large blocks, where a blur is heavy to draw and to look at. */
export function Reveal({children, as: Tag = 'div', className = '', delay = 0, soft = false}: {
  children: ReactNode; as?: ElementType; className?: string; delay?: number; soft?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.classList.add('in');
        io.disconnect();
      }
    }, {rootMargin: '0px 0px -10% 0px'});
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`reveal ${soft ? 'reveal-soft' : ''} ${className}`} style={{transitionDelay: `${delay}ms`}}>{children}</Tag>;
}
