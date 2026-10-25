import {IsleProvider} from '@/components/island/Island';
import {Nav} from '@/components/sections/Nav';
import {Hero} from '@/components/sections/Hero';
import {Features} from '@/components/sections/Features';
import {Faq} from '@/components/sections/Faq';
import {Footer} from '@/components/sections/Footer';

export default function Page() {
  return (
    <IsleProvider>
      <Nav />
      <main>
        <Hero />
        <Features />
        <Faq />
      </main>
      <Footer />
    </IsleProvider>
  );
}
