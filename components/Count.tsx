'use client';

// A figure that counts up from zero the first time it comes into view: "99.8%", "10 MB".

import {useEffect, useState} from 'react';
import {useSeen} from '@/lib/useSeen';

const DURATION = 1600;

export function Count({value, className = ''}: {value: string; className?: string}) {
  const match = value.match(/^([\d.]+)(.*)$/);
  const target = match ? parseFloat(match[1]) : 0;
  const decimals = match?.[1].split('.')[1]?.length ?? 0;
  const unit = match?.[2] ?? '';
  const [ref, seen] = useSeen<HTMLSpanElement>({margin: '0px 0px -15% 0px'});
  // Rendered at its value (without script, or with reduced motion, it just stays there); from zero once it can count.
  const [shown, setShown] = useState<number | null>(null);

  useEffect(() => {
    if (!match || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      return;
    if (!seen) {
      setShown(0);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      setShown(target * (1 - Math.pow(2, -10 * t)));
      if (t < 1)
        frame = requestAnimationFrame(tick);
      else
        setShown(null);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [seen, target]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <span ref={ref} className={`tabular-nums ${className}`} aria-label={value}>
      {shown === null ? value : `${shown.toFixed(decimals)}${unit}`}
    </span>
  );
}
