import type {Metadata, Viewport} from 'next';
import localFont from 'next/font/local';
import {JetBrains_Mono} from 'next/font/google';
import './globals.css';
import {asset} from '@/lib/asset';

const inter = localFont({
  src: '../public/fonts/InterVariable.ttf',
  variable: '--font-inter',
  display: 'swap',
  weight: '100 900',
});

// Chapter numbers, times and commands; downloaded at build time and served with the site.
const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Isle — The notch Linux never had',
  description:
    'Isle turns the top of your GNOME desktop into a living island: music with synced lyrics, calls, alerts, your day, your coding agents asking right there, and an assistant that installs and fixes things. Free and open source.',
  openGraph: {
    title: 'Isle — The notch Linux never had',
    description: 'Your music, your day, your coding agents and an assistant that does things, one hover away. Free and open source.',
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
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
