'use client';

// Text that rises from below and sharpens from a blur as it scrolls into view, as in Isle's video.

import {useEffect, useRef, type ElementType, type ReactNode} from 'react';

export function Reveal({children, as: Tag = 'div', className = '', delay = 0}: {children: ReactNode; as?: ElementType; className?: string; delay?: number}) {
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
  return <Tag ref={ref} className={`reveal ${className}`} style={{transitionDelay: `${delay}ms`}}>{children}</Tag>;
}
