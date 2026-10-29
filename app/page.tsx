import {IsleProvider} from '@/components/island/Island';
import {Nav} from '@/components/sections/Nav';
import {Hero} from '@/components/sections/Hero';
import {Problem} from '@/components/sections/Problem';
import {Stage} from '@/components/sections/Stage';
import {Pages} from '@/components/sections/Pages';
import {Craft} from '@/components/sections/Craft';
import {Install} from '@/components/sections/Install';
import {Faq} from '@/components/sections/Faq';
import {Closing} from '@/components/sections/Closing';
import {Footer} from '@/components/sections/Footer';

// The page in order: the promise with the live island, why it exists, everything it does playing live,
// every page, how it is built, and how to get it.
export default function Page() {
  return (
    <IsleProvider>
      <Nav />
      {/* Glows may spill past the edges; they never add a sideways scroll. */}
      <main className="overflow-x-clip">
        <Hero />
        <Problem />
        <Stage />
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
