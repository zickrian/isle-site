// Built right: what Isle costs your computer, and what it keeps to itself. Measured on Ubuntu 24.04, GNOME 46.

import {Icon} from '../island/widgets';
import {Reveal} from '../Reveal';
import {Chapter, Headline} from '../Type';

const STATS = [
  {value: '10 MB', label: 'memory'},
  {value: '0%', label: 'CPU when idle'},
  {value: '99.8%', label: 'frames on time'},
  {value: '7.5 MB', label: 'on disk'},
];

const PROMISES = [
  {icon: 'isle-lock-symbolic', title: 'Private', body: 'No server, no telemetry. Your data stays on your computer.'},
  {icon: 'isle-terminal-symbolic', title: 'In your control', body: 'Nothing changes your computer until you press Run.'},
  {icon: 'isle-update-symbolic', title: 'Open source', body: 'GPL-3.0. Every line on GitHub, updated almost daily.'},
];

export function Craft() {
  return (
    <section className="pt-24 sm:pt-44">
      <Chapter id="craft" label="Built right" />
      <div className="mx-auto max-w-[1100px] px-4 pt-14 sm:px-6 sm:pt-24">
        <Reveal className="mx-auto max-w-[760px] text-center">
          <Headline lead="Light enough" dim="to forget it’s there." className="text-[40px] sm:text-[60px]" />
        </Reveal>

        <Reveal className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[24px] bg-white/[.07] lg:grid-cols-4">
          {STATS.map(s => (
            <div key={s.label} className="bg-black px-3 py-8 text-center sm:px-4 sm:py-10">
              <div className="whitespace-nowrap text-[34px] font-semibold tracking-[-0.05em] text-white sm:text-[52px]">{s.value}</div>
              <div className="mt-1 text-[14px] text-white/45">{s.label}</div>
            </div>
          ))}
        </Reveal>

        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {PROMISES.map((p, i) => (
            <Reveal soft key={p.title} delay={i * 80} className="text-center">
              <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-white/[.06] text-white/85 hairline"><Icon name={p.icon} size={18} /></span>
              <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.025em] text-white">{p.title}</h3>
              <p className="mx-auto mt-1.5 max-w-[260px] text-[15px] leading-relaxed text-white/50">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
