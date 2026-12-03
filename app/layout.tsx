import type {Metadata, Viewport} from 'next';
import localFont from 'next/font/local';
import {JetBrains_Mono} from 'next/font/google';
import './globals.css';
import {asset} from '@/lib/asset';
import {SITE} from '@/lib/site';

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

// The picture link previews show (Threads, X, Reddit, Discord, WhatsApp, ...): 1200×630, a JPEG small enough for WhatsApp.
const preview = {
  url: `${SITE}og.jpg`, width: 1200, height: 630,
  alt: 'Isle’s logo and name: the notch your desktop never had. Free and open source, for Linux and Windows',
};
// Says GNOME and Windows up front, so search engines tell this Isle from other apps of the same name.
const title = 'Isle: a dynamic island for GNOME and Windows · The notch your desktop never had';
const description = 'Free, open-source dynamic island for the top of your screen, on Linux with GNOME and on Windows 11: music with synced lyrics, calls, notifications, a focus timer, a clipboard and an AI assistant.';
const short = 'Your music, your day, your coding agents and an assistant that does things, one hover away. Free and open source.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title,
  description,
  // The page itself, ahead of copies of the repository in search results.
  alternates: {canonical: SITE},
  openGraph: {
    title,
    description: short,
    url: SITE,
    siteName: 'Isle',
    type: 'website',
    images: [preview],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: short,
    images: [preview],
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
      <body className="font-sans antialiased">
        {/* Without script nothing would ever arrive into view: show it all as it is. */}
        <noscript>
          <style>{'.reveal,.stagger>*,.before-pop{opacity:1!important}.words .w>span,.chapter .chapter-line,.chapter .chapter-notch{transform:none!important}'}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
