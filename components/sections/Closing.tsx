// The last word: the page began at the top of the screen, and it ends by sending you there.

import {asset} from '@/lib/asset';
import {Reveal} from '../Reveal';
import {GitHubMark} from './Hero';

const REPO = 'https://github.com/zickrian/isle';

export function Closing() {
  return (
    <section className="relative isolate mt-28 overflow-hidden sm:mt-52">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-cover bg-center opacity-40" style={{backgroundImage: `url(${asset('/wallpapers/dusk.webp')})`}} />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#000,rgba(0,0,0,.55)_35%,rgba(0,0,0,.55)_65%,#000)]" />
      </div>
      {/* The notch, hanging over the last word. */}
      <div aria-hidden className="mx-auto w-fit">
        <svg width="232" height="33" viewBox="0 0 232 33" className="block">
          <path d="M0 0H232A7 7 0 0 0 225 7V22A10 10 0 0 1 215 32H17A10 10 0 0 1 7 22V7A7 7 0 0 0 0 0Z" fill="#000" />
        </svg>
      </div>
      <Reveal className="mx-auto max-w-[900px] px-4 pb-28 pt-20 text-center sm:px-6 sm:pb-44 sm:pt-28">
        <h2 className="text-[72px] font-semibold leading-[0.95] tracking-[-0.06em] text-white sm:text-[132px]">Look up.</h2>
        <p className="mx-auto mt-7 max-w-[520px] text-pretty text-[17px] leading-[1.6] text-white/65 sm:text-[19px]">
          The best seat on your screen has been holding a clock. Give it something to do.
        </p>
        <div className="mt-10 flex items-center justify-center gap-2.5 sm:gap-3">
          <a href="#install" className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-white px-5 py-3 text-[14.5px] font-semibold text-black transition-opacity hover:opacity-85 sm:px-6 sm:text-[15px]">
            Get Isle free
          </a>
          <a href={REPO} className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-white/[.08] px-5 py-3 text-[14.5px] font-semibold text-white backdrop-blur transition-colors hairline hover:bg-white/[.14] sm:px-6 sm:text-[15px]">
            <GitHubMark size={15} /> Star it on GitHub
          </a>
        </div>
      </Reveal>
    </section>
  );
}
