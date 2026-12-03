'use client';

// The Changelog page's list of versions: a click scrolls to that version, and the one being read is lit.

import {useEffect, useState} from 'react';

export function Versions({versions}: {versions: string[]}) {
  const [reading, setReading] = useState(versions[0]);

  useEffect(() => {
    const headings = versions.map(version => document.getElementById(`v${version}`)).filter(Boolean) as HTMLElement[];
    // The last heading that has passed the top of the window is the version being read.
    const onScroll = () => {
      const passed = headings.filter(heading => heading.getBoundingClientRect().top <= 120);
      setReading((passed.at(-1) ?? headings[0])?.id.slice(1) ?? versions[0]);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, [versions]);

  return (
    <nav aria-label="Versions" className="versions lg:sticky lg:top-8 lg:max-h-[calc(100vh-4rem)] lg:self-start lg:overflow-y-auto">
      <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-ink-4">Versions</p>
      <ul className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-[13px] lg:flex-col lg:gap-y-1.5">
        {versions.map(version => (
          <li key={version}>
            <a href={`#v${version}`} aria-current={version === reading ? 'true' : undefined}
              className={`transition-colors hover:text-white ${version === reading ? 'text-white' : 'text-ink-4'}`}>
              {version}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
