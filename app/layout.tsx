import type {Metadata, Viewport} from 'next';
import localFont from 'next/font/local';
import './globals.css';
import {asset} from '@/lib/asset';

const inter = localFont({
  src: '../public/fonts/InterVariable.ttf',
  variable: '--font-inter',
  display: 'swap',
  weight: '100 900',
});

export const metadata: Metadata = {
  title: 'Isle — A dynamic island for GNOME',
  description:
    'Music with synced lyrics, calls, notifications, a focus timer, reminders, a calendar, a clipboard shelf, your coding agents and an assistant that installs and fixes things, in a notch at the top of your screen.',
  openGraph: {
    title: 'Isle — A dynamic island for GNOME',
    description: 'Everything, one hover away. Free and open source.',
  },
  icons: {icon: asset('/icon.svg')},
};

export const viewport: Viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
