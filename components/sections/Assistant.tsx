'use client';

// The assistant, told with Isle's own screenshots: as each request scrolls past, the screen beside it
// (held in place on a wide screen) plays what the island did, step by step.

import {useEffect, useRef, useState} from 'react';
import {asset} from '@/lib/asset';
import {Icon} from '../island/widgets';
import {Reveal} from '../Reveal';
import {Chapter, Glow, Headline, Lede} from '../Type';

type Step = {ask?: string; shots: string[]; title: string; body: string};

const STEPS: Step[] = [
  {ask: 'Install VLC for me', shots: ['open', 'card', 'running', 'installed'], title: 'Ask for an app.',
    body: 'Isle checks what’s installed, finds the package and shows you the exact command. Nothing runs until you press Run.'},
  {ask: 'Why is my laptop so slow?', shots: ['steps', 'answer'], title: 'Ask why.',
    body: 'It looks for itself, the CPU and memory first, then the disk, and tells you what it found in plain words.'},
  {ask: 'Yes, clean them up', shots: ['fixed'], title: 'Say yes.',
    body: 'The command is shown before it runs, and the island reports back: 12.4 GB freed.'},
  {ask: 'How much of my Claude limit is left?', shots: ['usage'], title: 'Ask about your AI.',
    body: 'It knows your plan: how much of this session and this week you’ve used, and when it resets.'},
  {shots: ['conversation'], title: 'Pick up where you left off.',
    body: 'The whole conversation stays on the island, ready for the next question.'},
];

const ALT: Record<string, string> = {
  open: 'The assistant open on the island, waiting: Ask anything',
  card: 'Isle asking before it runs sudo apt install -y vlc, with Deny and Run',
  running: 'The install running on the island',
  installed: 'VLC is installed — you’ll find it in your apps',
  steps: 'Isle checking the CPU, memory and disk',
  answer: 'Chrome is using 5.8 GB of RAM across 31 tabs, and the disk is 94% full',
  fixed: 'Freed 12.4 GB — your disk is at 71% now',
  usage: 'You’ve used 42% of this session and 68% of the week',
  conversation: 'The whole conversation on the island',
};

const FRAME_MS = 1700;

/** Screenshots of the assistant stacked in one frame, the one at `at` showing. */
function Screen({shots, at, className = ''}: {shots: string[]; at: number; className?: string}) {
  return (
    <div className={`relative aspect-[700/450] overflow-hidden rounded-[22px] bg-[#0d2a26] shadow-[0_30px_90px_-20px_rgba(0,0,0,.85)] ring-1 ring-white/[.1] ${className}`}>
      {shots.map((s, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={s} src={asset(`/shots/ai-${s}.webp`)} alt={ALT[s]} aria-hidden={i !== at} loading="lazy" decoding="async"
          className={`xfade absolute inset-0 h-full w-full object-cover ${i === at ? 'on' : ''}`} />
      ))}
    </div>
  );
}

export function Assistant() {
  const [active, setActive] = useState(0);
  const [frame, setFrame] = useState(0);
  const steps = useRef<(HTMLDivElement | null)[]>([]);

  // The step whose words cross the middle of the window is the one playing; between two, the last stays.
  useEffect(() => {
    const io = new IntersectionObserver(entries => {
      for (const e of entries)
        if (e.isIntersecting)
          setActive(Number((e.target as HTMLElement).dataset.step));
    }, {rootMargin: '-38% 0px -38% 0px'});
    steps.current.forEach(el => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  // Its screenshots in turn, holding on the last.
  useEffect(() => {
    setFrame(0);
    const last = STEPS[active].shots.length - 1;
    if (last === 0)
      return;
    let n = 0;
    const t = setInterval(() => {
      n = Math.min(last, n + 1);
      setFrame(n);
      if (n === last)
        clearInterval(t);
    }, FRAME_MS);
    return () => clearInterval(t);
  }, [active]);

  const all = STEPS.flatMap(s => s.shots);
  const offset = STEPS.slice(0, active).reduce((sum, s) => sum + s.shots.length, 0);

  return (
    <section className="pt-24 sm:pt-44">
      <Chapter id="assistant" label="Assistant" />
      <div className="mx-auto max-w-[1200px] px-4 pt-14 sm:px-6 sm:pt-24">
        <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
          <Headline lead="Ask in a sentence." dim="It does the rest." className="text-center text-[40px] sm:text-[60px] lg:text-left" />
          <Reveal from="right" delay={200}>
            <Lede className="mx-auto max-w-[480px] text-center lg:mx-0 lg:pb-2 lg:text-left">
              Press Super+I and ask, aloud or typed. It works it out step by step with the AI you already use, and asks before it changes anything.
            </Lede>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-12 sm:mt-20 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <ol>
            {STEPS.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.title} className="flex flex-col justify-center py-8 first:pt-0 lg:min-h-[min(64vh,600px)] lg:py-0">
                  <div ref={el => { steps.current[i] = el; }} data-step={i}>
                    {/* Its number beside what you'd say, lit while the screen plays it; the rest dims on a wide screen. */}
                    <Reveal from="left" className={`grid grid-cols-[32px_minmax(0,1fr)] gap-x-4 transition-opacity duration-500 ${on ? 'lg:opacity-100' : 'lg:opacity-40'}`}>
                      <span aria-hidden className={`mt-0.5 flex h-8 w-8 items-center justify-center rounded-full text-[13px] font-semibold tabular-nums transition-[background-color,color,box-shadow] duration-500 ${on ? 'bg-[#30d158] text-black shadow-[0_0_0_4px_rgba(48,209,88,.16)]' : 'seg text-white/60'}`}>
                        {i + 1}
                      </span>
                      <div className="min-w-0">
                        {s.ask && (
                          <p className="inline-flex max-w-full items-center gap-2 rounded-[18px] rounded-tl-[6px] bg-white/[.1] px-4 py-1.5 text-[15px] font-medium text-white ring-1 ring-inset ring-white/[.08]">
                            <Icon name="isle-mic-symbolic" size={13} className="shrink-0 text-white/50" />
                            <span className="min-w-0">“{s.ask}”</span>
                          </p>
                        )}
                        <h3 className={`${s.ask ? 'mt-4' : ''} text-[24px] font-semibold leading-tight tracking-[-0.03em] text-white sm:text-[28px]`}>{s.title}</h3>
                        <p className="mt-2 max-w-[420px] text-[16px] leading-relaxed text-white/55">{s.body}</p>
                      </div>
                    </Reveal>
                  </div>
                  {/* On a phone or tablet, each step has its own screen right under its words. */}
                  <Reveal from="scale" className="mt-6 lg:hidden">
                    <Screen shots={s.shots} at={on ? frame : s.shots.length - 1} />
                  </Reveal>
                </li>
              );
            })}
          </ol>

          <div className="hidden lg:block">
            <div className="sticky top-[calc(50vh-14rem)]">
              <Reveal from="right" className="relative isolate">
                <Glow tone="forest" className="-inset-10" />
                <Screen shots={all} at={offset + frame} />
                <div className="mt-5 flex items-center justify-center gap-1.5">
                  {STEPS[active].shots.map((s, i) => (
                    <span key={`${active}-${s}`} className={`h-1.5 rounded-full transition-all duration-500 ${i === frame ? 'w-6 bg-white' : 'w-1.5 bg-white/25'}`} />
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
