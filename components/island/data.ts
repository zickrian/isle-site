// The demo's made-up content: songs, reminders, clips, events and notifications.

import {asset} from '@/lib/asset';

export type Track = {title: string; artist: string; album: string; cover: string; length: number; lyrics: [number, string][]};

export const TRACKS: Track[] = [
  {
    title: 'Monument Valley', artist: 'Lumen Coast', album: 'Desert Light', cover: asset('/covers/sunset.webp'), length: 214,
    lyrics: [
      [0, ''], [6.5, 'Headlights on the canyon wall'], [10.5, 'Radio low, the engine hums'],
      [14.5, 'Every road was ours tonight'], [18.5, 'Dust and gold behind us'], [22.5, 'Singing all the way home'],
      [26.5, 'Monument valley calling'], [30.5, ''], [35, 'Hold the wheel and hold the sky'],
      [39, 'Stars come down to meet the line'], [43, 'We were never lost at all'], [47, 'Only further from the start'],
      [51, 'Every road was ours tonight'], [55, 'Dust and gold behind us'], [59, 'Singing all the way home'],
      [63, 'Monument valley calling'], [67, ''],
    ],
  },
  {
    title: 'Neon Rain', artist: 'Night Arcade', album: 'Afterglow', cover: asset('/covers/neon.webp'), length: 187,
    lyrics: [
      [0, ''], [5, 'City lights in violet'], [9, 'Puddles full of signs'], [13, 'Walking where the music goes'],
      [17, 'Neon rain on every line'], [21, ''], [26, 'Hold me in the afterglow'], [30, 'Till the morning shows'],
    ],
  },
  {
    title: 'Low Tide', artist: 'Sea Glass', album: 'Shorelines', cover: asset('/covers/tide.webp'), length: 241,
    lyrics: [
      [0, ''], [7, 'Salt along the window'], [11, 'Slow waves fold the sand'], [15, 'Everything that leaves comes back'],
      [19, 'Low tide in my hands'], [23, ''],
    ],
  },
];

export const OUTPUTS = [
  {name: 'Speakers', detail: 'Built-in Audio', icon: 'isle-speaker-2-symbolic'},
  {name: 'AirPods Pro', detail: 'Bluetooth', icon: 'isle-headphones-symbolic'},
];

export type Reminder = {id: number; text: string; done: boolean};
export const REMINDERS: Reminder[] = [
  {id: 1, text: 'Send the launch notes to Ana', done: false},
  {id: 2, text: 'Book the dentist', done: false},
  {id: 3, text: 'Pick up the printed deck for Thursday’s review before the office closes', done: false},
];

export type Clip =
  | {id: number; kind: 'text'; text: string; app: string; age: string; pinned?: boolean; code?: boolean}
  | {id: number; kind: 'link'; host: string; url: string; app: string; age: string; pinned?: boolean}
  | {id: number; kind: 'image'; src: string; size: string; app: string; age: string; pinned?: boolean}
  | {id: number; kind: 'file'; name: string; more: number; app: string; age: string; pinned?: boolean};

export const CLIPS: Clip[] = [
  {id: 1, kind: 'text', text: 'Meeting moved to Thursday 10:00, same room. Bring the printed deck.', app: 'chat', age: '2m', pinned: true},
  {id: 2, kind: 'link', host: 'github.com', url: 'github.com/zickrian/isle', app: 'web', age: '10m'},
  {id: 3, kind: 'image', src: asset('/wallpapers/isle-dusk.webp'), size: '1600×1000', app: 'image', age: '1h'},
  {id: 4, kind: 'file', name: 'Quarterly report.pdf', more: 0, app: 'files', age: '2h'},
  {id: 5, kind: 'text', text: 'git push origin main', app: 'terminal', age: 'Mon', code: true},
];

export type FileItem = {id: number; name: string; thumb?: string; icon?: string};
export const FILES: FileItem[] = [
  {id: 1, name: 'Shore at dusk.webp', thumb: asset('/wallpapers/dusk.webp')},
  {id: 2, name: 'Invoice October.pdf', icon: 'pdf'},
  {id: 3, name: 'notes.txt', icon: 'text'},
];

export type CalEvent = {id: number; day: string; title: string; start?: string; end?: string; own: boolean};

export type Notification = {id: number; app: string; badge: 'mail' | 'chat' | 'calendar' | 'update'; title: string; body: string; time: string; actions: string[]};
export const NOTIFICATIONS: Notification[] = [
  {id: 1, app: 'Mail', badge: 'mail', title: 'Ana', body: 'Lunch at 12? I booked the place by the park.', time: 'now', actions: ['Reply', 'Mark as read']},
  {id: 2, app: 'Telegram', badge: 'chat', title: 'Design team', body: 'Rafi: the new icons are in the shared folder', time: '5m', actions: ['Reply']},
  {id: 3, app: 'Software', badge: 'update', title: 'Updates ready', body: 'Restart to finish installing 3 updates', time: '1h', actions: ['Restart']},
  {id: 4, app: 'Calendar', badge: 'calendar', title: 'Design review', body: 'Tomorrow at 14:00 · Room 3', time: '2h', actions: []},
];

export const USAGE = [
  {name: 'Claude', logo: 'isle-claude', plan: 'Max', fill: 'rgb(217,120,87)', limits: [
    {name: '5-hour limit', resets: 'resets in 1h 20m', percent: 42},
    {name: 'Weekly limit', resets: 'resets Sat 09:30', percent: 68},
  ]},
  {name: 'ChatGPT', logo: 'isle-openai', plan: 'Plus', fill: 'rgb(15,163,128)', limits: [
    {name: '5-hour limit', resets: 'resets in 3h 05m', percent: 17},
    {name: 'Weekly limit', resets: 'resets Mon 08:00', percent: 86},
  ]},
];

export const pad2 = (n: number) => String(n).padStart(2, '0');
export const isoDay = (d: Date) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;

export function initialEvents(): CalEvent[] {
  const today = new Date();
  const tomorrow = new Date(today.getTime() + 86400000);
  const later = new Date(today.getTime() + 3 * 86400000);
  return [
    {id: 1, day: isoDay(today), title: 'Weekly sync', start: '09:30', end: '10:00', own: false},
    {id: 2, day: isoDay(today), title: 'Design review', start: '14:00', end: '15:00', own: false},
    {id: 3, day: isoDay(today), title: 'Dinner with Ana', start: '19:30', own: true},
    {id: 4, day: isoDay(tomorrow), title: 'Dentist', start: '11:00', own: true},
    {id: 5, day: isoDay(later), title: 'Launch day', own: false},
  ];
}
