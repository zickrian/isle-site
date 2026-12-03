import {IsleProvider} from '@/components/island/Island';
import {Nav} from '@/components/sections/Nav';
import {Hero} from '@/components/sections/Hero';
import {Glass} from '@/components/sections/Glass';
import {Problem} from '@/components/sections/Problem';
import {Stage} from '@/components/sections/Stage';
import {Assistant} from '@/components/sections/Assistant';
import {Pages} from '@/components/sections/Pages';
import {Craft} from '@/components/sections/Craft';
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
  description: 'Free, open-source dynamic island for the top of your screen, on Linux with GNOME and on Windows 11: music with synced lyrics, calls, notifications, a focus timer, a clipboard and an AI assistant.',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Linux (GNOME Shell 46–51), Windows 11',
  softwareVersion: RELEASE.version,
  offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
  license: 'https://www.gnu.org/licenses/gpl-3.0.html',
  url: SITE,
  downloadUrl: RELEASE.download,
  image: `${SITE}og.jpg`,
  screenshot: `${SITE}shots/page-lyrics.webp`,
  author: {'@type': 'Person', name: 'zickrian', url: 'https://github.com/zickrian'},
  sameAs: [REPO],
};

// The page in order: the promise with the live island, its look in Isle's own screenshots, why it
// exists, everything it does playing live, the assistant at work, every page, how it is built, and how to get it.
export default function Page() {
  return (
    <IsleProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(SOFTWARE).replace(/</g, '\\u003c')}} />
      <Nav />
      {/* Glows may spill past the edges; they never add a sideways scroll. */}
      <main className="overflow-x-clip">
        <Hero />
        <Glass />
        <Problem />
        <Stage />
        <Assistant />
        <Pages />
        <Craft />
        <Install />
        <Faq />
        <Closing />
      </main>
      <Footer />
    </IsleProvider>
  );
}
