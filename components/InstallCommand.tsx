'use client';

import {useState} from 'react';
import {Icon} from './island/widgets';

export const INSTALL = 'curl -fsSL https://raw.githubusercontent.com/zickrian/isle/main/get.sh | bash';

/** The one-line install, with a button to copy it. */
export function InstallCommand({className = ''}: {className?: string}) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(INSTALL).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    }).catch(() => {});
  };
  return (
    <div className={`flex min-w-0 items-center gap-3 rounded-full bg-white/[.06] py-1.5 pl-5 pr-1.5 hairline ${className}`}>
      <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-[13px] text-ink-2 [scrollbar-width:none]">
        <span className="text-ink-4">$ </span>{INSTALL}
      </code>
      <button type="button" onClick={copy} aria-label="Copy the install command"
        className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-black transition-opacity hover:opacity-85">
        <Icon name={copied ? 'isle-check-symbolic' : 'isle-clipboard'} size={13} />
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
}
