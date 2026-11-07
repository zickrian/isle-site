'use client';

// The last word: the page began at the top of the screen, and it ends by sending you there,
// over the same desktop the screenshots were taken on.

import {motion, useScroll, useTransform} from 'motion/react';
import {useRef, type CSSProperties} from 'react';
import {asset} from '@/lib/asset';
import {REPO} from '@/lib/site';
import {formatStars, useStars} from '@/lib/stars';
import {useSeen} from '@/lib/useSeen';
import {GitHubMark, StarMark} from '../Marks';
import {Reveal} from '../Reveal';
import {Words} from '../Type';

export function Closing() {
  const stars = useStars();
  const section = useRef<HTMLElement>(null);
  const [title, titleIn] = useSeen<HTMLHeadingElement>();
  // The forest drifts up slower than the page, and the notch lowers into place as the section arrives.
  const {scrollYProgress} = useScroll({target: section, offset: ['start end', 'end start']});
  const drift = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);
  const notch = useTransform(scrollYProgress, [0.05, 0.35], [-34, 0]);

  return (
    <section ref={section} className="relative isolate mt-28 overflow-hidden sm:mt-52">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <motion.div className="absolute -inset-y-[14%] inset-x-0 bg-cover bg-top opacity-55"
          style={{y: drift, backgroundImage: `url(${asset('/shots/desktop-rest.webp')})`}} />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#000,rgba(0,0,0,.5)_32%,rgba(0,0,0,.6)_68%,#000)]" />
      </div>
      {/* The notch, hanging over the last word. */}
      <motion.div aria-hidden className="mx-auto w-fit" style={{y: notch}}>
        <svg width="232" height="33" viewBox="0 0 232 33" className="block">
          <path d="M0 0H232A7 7 0 0 0 225 7V22A10 10 0 0 1 215 32H17A10 10 0 0 1 7 22V7A7 7 0 0 0 0 0Z" fill="#000" />
        </svg>
      </motion.div>
      <div className="mx-auto max-w-[900px] px-4 pb-28 pt-20 text-center sm:px-6 sm:pb-44 sm:pt-28">
        <h2 ref={title} className={`words ${titleIn ? 'in' : ''} text-[72px] font-semibold leading-[0.95] tracking-[-0.06em] text-white sm:text-[132px]`}
          style={{'--delay': '100ms'} as CSSProperties}>
          <Words text="Look up." />
        </h2>
        <Reveal from="blur" delay={350}>
          <p className="mx-auto mt-7 max-w-[520px] text-pretty text-[17px] leading-[1.6] text-white/70 sm:text-[19px]">
            The best seat on your screen has been holding a clock. Give it something to do.
          </p>
        </Reveal>
        <Reveal from="up" delay={550} className="mt-10 flex items-center justify-center gap-2.5 sm:gap-3">
          <a href="#install" className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-white px-5 py-3 text-[14.5px] font-semibold text-black transition-shadow hover:shadow-[0_0_0_6px_rgba(255,255,255,.14)] sm:px-6 sm:text-[15px]">
            Get Isle free
          </a>
          <a href={REPO} title="Star Isle on GitHub"
            className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-white/[.08] px-5 py-3 text-[14.5px] font-semibold text-white backdrop-blur transition-colors hairline hover:bg-white/[.14] sm:px-6 sm:text-[15px]">
            <GitHubMark size={15} /> Star on GitHub
            {stars !== null && (
              <span className="page-in -my-1 -mr-2 inline-flex items-center gap-1 rounded-full bg-white/[.1] px-2 py-1 text-[13px] tabular-nums">
                <StarMark size={11} className="text-[#ffd60a] transition-transform duration-500 group-hover:rotate-[72deg]" />
                {formatStars(stars)}
              </span>
            )}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
