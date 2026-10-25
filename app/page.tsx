import {IsleProvider} from '@/components/island/Island';
import {Nav} from '@/components/sections/Nav';
import {Hero} from '@/components/sections/Hero';
import {Features} from '@/components/sections/Features';
import {Install} from '@/components/sections/Install';
import {Faq} from '@/components/sections/Faq';
import {Footer} from '@/components/sections/Footer';

export default function Page() {
  return (
    <IsleProvider>
      <Nav />
      <main>
        <Hero />
        <Features />
        <Install />
        <Faq />
      </main>
      <Footer />
    </IsleProvider>
  );
}
