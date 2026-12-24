import {Sea} from '@/components/Sea';
import {IsleProvider} from '@/components/island/Island';
import {Nav} from '@/components/sections/Nav';
import {Hero} from '@/components/sections/Hero';
import {Demo} from '@/components/sections/Demo';
import {Look} from '@/components/sections/Look';
import {Stage} from '@/components/sections/Stage';
import {Assistant} from '@/components/sections/Assistant';
import {Pages} from '@/components/sections/Pages';
import {Light} from '@/components/sections/Light';
import {Install} from '@/components/sections/Install';
import {Faq} from '@/components/sections/Faq';
import {Closing} from '@/components/sections/Closing';
import {Footer} from '@/components/sections/Footer';
import {RELEASE, REPO, SITE} from '@/lib/site';

/** What Isle is, for search engines: a free app for GNOME on Linux and for Windows. No ratings or reviews, as there are none to give. */
const SOFTWARE = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Isle',
  alternateName: ['Isle for GNOME', 'Isle for Windows'],
  description: 'Free, open-source dynamic island for the top of your screen, on Linux with GNOME and on Windows: music with synced lyrics, calls, notifications, a focus timer, a clipboard and an AI assistant.',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Linux (GNOME Shell 46–51), Windows',
  softwareVersion: RELEASE.version,
  offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
  license: 'https://www.gnu.org/licenses/gpl-3.0.html',
  url: SITE,
  downloadUrl: RELEASE.download,
  image: `${SITE}og.jpg`,
  screenshot: `${SITE}og.jpg`,
  author: {'@type': 'Person', name: 'zickrian', url: 'https://github.com/zickrian'},
  sameAs: [REPO],
};

export default function Page() {
  return (
    <IsleProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(SOFTWARE).replace(/</g, '\\u003c')}} />
      <Sea />
      <Nav />
      <main className="overflow-x-clip">
        <Hero />
        <Demo />
        <Look />
        <Stage />
        <Assistant />
        <Pages />
        <Light />
        <Install />
        <Faq />
        <Closing />
      </main>
      <Footer />
    </IsleProvider>
  );
}
