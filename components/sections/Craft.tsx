// Built right: what Isle costs your computer, and what it keeps to itself.

import {AppIcon, type Tint} from '../AppIcon';
import {Count} from '../Count';
import {Reveal, Stagger} from '../Reveal';
import {Chapter, Headline} from '../Type';

/** Isle 1.8.0's, from its CHANGELOG's Performance: GNOME 50 for Linux, Windows 11 in a virtual machine. */
const STATS = [
  {value: '11 MB', label: 'memory on Linux'},
  {value: '15 MB', label: 'memory on Windows'},
  {value: '0%', label: 'CPU when idle'},
  {value: '0', label: 'frames dropped by Isle'},
];

const PROMISES: {icon: string; tint: Tint; title: string; body: string}[] = [
  {icon: 'isle-lock-symbolic', tint: 'blue', title: 'Private', body: 'No server, no telemetry. Your data stays on your computer.'},
  {icon: 'isle-terminal-symbolic', tint: 'dark', title: 'In your control', body: 'Nothing changes your computer until you press Run.'},
  {icon: 'isle-update-symbolic', tint: 'green', title: 'Open source', body: 'GPL-3.0. Every line on GitHub, updated almost daily.'},
];

export function Craft() {
  return (
    <section className="pt-24 sm:pt-44">
      <Chapter id="craft" label="Built right" />
      <div className="mx-auto max-w-[1100px] px-4 pt-14 sm:px-6 sm:pt-24">
        <div className="mx-auto max-w-[760px] text-center">
          <Headline lead="Light enough" dim="to forget it’s there." className="text-[40px] sm:text-[60px]" />
        </div>

        <Stagger from="scale" step={110} className="mt-14 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
          {STATS.map(s => (
            <div key={s.label} className="pane rounded-[24px] px-3 py-8 text-center sm:px-4 sm:py-10">
              <Count value={s.value} className="block whitespace-nowrap text-[34px] font-semibold tracking-[-0.05em] text-white sm:text-[52px]" />
              <div className="mt-1 text-[14px] text-white/45">{s.label}</div>
            </div>
          ))}
        </Stagger>
        <Reveal from="fade" delay={300}>
          <p className="mx-auto mt-5 max-w-[640px] text-pretty text-center text-[13px] leading-relaxed text-white/35">
            Measured with Isle 1.8.0. On Linux, the background service on GNOME 50; on Windows 11, the whole app at rest, under
            0.2% of one core, in a virtual machine. Frames are over 66 openings, closings and page changes at 60 Hz. Closed and
            idle, Isle draws nothing at all.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {PROMISES.map((p, i) => (
            <Reveal key={p.title} from={i === 0 ? 'left' : i === 2 ? 'right' : 'up'} delay={i * 100} className="text-center">
              <AppIcon icon={p.icon} tint={p.tint} size={48} />
              <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.025em] text-white">{p.title}</h3>
              <p className="mx-auto mt-1.5 max-w-[260px] text-[15px] leading-relaxed text-white/50">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
