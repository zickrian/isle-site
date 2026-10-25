'use client';

// Buttons that make things happen on the demo island: alerts, a call, a recording, the assistant.

import type {ReactNode} from 'react';
import {ENGINES, useIsle, useIsleApi} from './island/store';
import {Icon} from './island/widgets';

function Chip({icon, children, onClick, on}: {icon?: ReactNode; children: ReactNode; onClick: () => void; on?: boolean}) {
  return (
    <button type="button" onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors ${on ? 'bg-white text-black' : 'bg-white/[.07] text-ink-2 hover:bg-white/[.13] hover:text-white'}`}>
      {icon}
      {children}
    </button>
  );
}

export function Controls() {
  const api = useIsleApi();
  const call = useIsle(s => !!s.call);
  const recording = useIsle(s => !!s.recording);
  const dnd = useIsle(s => s.dnd);
  const timer = useIsle(s => s.timer.running);
  const engine = useIsle(s => s.engine);
  const s = () => api.getState();
  const alert = (kind: Parameters<ReturnType<typeof s>['showAlert']>[0], data?: Record<string, unknown>) => () => s().showAlert(kind, data);

  return (
    <div className="flex flex-col gap-4">
      <Group label="Alerts">
        <Chip icon={<Icon name="isle-speaker-2-symbolic" size={14} />} onClick={() => s().setVolume(Math.round((0.2 + Math.random() * 0.75) * 100) / 100, true)}>Volume</Chip>
        <Chip icon={<Icon name="isle-sun-symbolic" size={14} />} onClick={alert('brightness', {level: 0.7})}>Brightness</Chip>
        <Chip icon={<Icon name="isle-capslock-symbolic" size={14} />} onClick={alert('caps')}>Caps Lock</Chip>
        <Chip icon={<Icon name="isle-bolt" size={14} />} onClick={alert('charging')}>Charging</Chip>
        <Chip icon={<Icon name="isle-headphones-symbolic" size={14} />} onClick={alert('bluetooth')}>AirPods</Chip>
        <Chip icon={<Icon name="isle-battery-low-symbolic" size={14} />} onClick={alert('battery-low')}>Low battery</Chip>
        <Chip icon={<Icon name="isle-wifi-off-symbolic" size={14} />} onClick={alert('offline')}>Offline</Chip>
      </Group>
      <Group label="Your day">
        <Chip icon={<Icon name="isle-video-symbolic" size={14} />} onClick={alert('meeting')}>Meeting in 5 min</Chip>
        <Chip icon={<Icon name="isle-bell" size={14} />} onClick={alert('notification', {title: 'Ana', body: 'Lunch at 12? I booked the place by the park.', action: 'Reply', badge: 'mail'})}>Message</Chip>
        <Chip icon={<Icon name="isle-tasks" size={14} />} onClick={alert('reminder', {text: 'Send the launch notes to Ana'})}>Reminder</Chip>
        <Chip icon={<Icon name="isle-gauge" size={14} />} onClick={alert('usage')}>Plan limit</Chip>
      </Group>
      <Group label="Going on">
        <Chip on={call} icon={<Icon name="isle-phone-symbolic" size={14} />} onClick={() => (call ? s().endCall() : s().startCall())}>{call ? 'End call' : 'Start a call'}</Chip>
        <Chip on={recording} icon={<Icon name="isle-record-symbolic" size={14} />} onClick={() => s().toggleRecording()}>{recording ? 'Stop recording' : 'Record screen'}</Chip>
        <Chip on={timer} icon={<Icon name="isle-timer-symbolic" size={14} />} onClick={() => s().startTimer()}>{timer ? 'Pause focus' : 'Start focus'}</Chip>
        <Chip on={dnd} icon={<Icon name="isle-moon" size={14} />} onClick={() => s().set({dnd: !dnd})}>Do Not Disturb</Chip>
      </Group>
      <Group label="AI">
        <Chip icon={<Icon name="isle-sparkle-symbolic" size={14} />} onClick={() => s().openVoice()}>Ask the assistant</Chip>
        <span className="inline-flex items-center gap-1 rounded-full bg-white/[.05] p-1 hairline" role="radiogroup" aria-label="The AI the assistant works with">
          <span className="pl-2 pr-1 text-[12px] text-ink-4">with</span>
          {ENGINES.map(e => (
            <button key={e} type="button" role="radio" aria-checked={engine === e} onClick={() => s().set({engine: e})}
              className={`rounded-full px-2.5 py-1 text-[12px] font-semibold transition-colors ${engine === e ? 'bg-white text-black' : 'text-ink-3 hover:text-white'}`}>{e}</button>
          ))}
        </span>
        <Chip icon={<Icon name="isle-claude" size={14} />} onClick={alert('approval', {project: 'shop', agent: 'Claude Code', command: 'git push origin main'})}>Claude Code asks</Chip>
        <Chip icon={<Icon name="isle-openai" size={14} />} onClick={alert('approval', {project: 'api', agent: 'Codex', command: 'npm run build'})}>Codex asks</Chip>
      </Group>
    </div>
  );
}

function Group({label, children}: {label: string; children: ReactNode}) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
      <span className="w-24 shrink-0 text-[12px] font-semibold uppercase tracking-[0.08em] text-ink-4">{label}</span>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}
