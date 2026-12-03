import type {Metadata} from 'next';
import {asset} from '@/lib/asset';
import {Versions} from '@/components/Versions';
import {changelog, versions} from '@/lib/changelog';
import {SITE} from '@/lib/site';

// Everything that changed in each version of Isle: the repository's CHANGELOG.md, copied whole, as plain text.

export const metadata: Metadata = {
  title: 'Changelog · Isle',
  description: 'What changed in every version of Isle, the dynamic island for GNOME and Windows.',
  alternates: {canonical: `${SITE}changelog/`},
};

export default function Changelog() {
  return (
    <main className="mx-auto max-w-[1040px] px-4 pb-28 pt-10 sm:px-6 sm:pt-14">
      {/* Back to the front page. */}
      <a href={asset('/')}
        className="inline-flex items-center gap-2 rounded-full bg-white/[.07] py-1.5 pl-2.5 pr-3.5 text-[13.5px] font-medium text-white/80 transition-colors hairline hover:bg-white/[.12] hover:text-white">
        <span aria-hidden>←</span>
        <img src={asset('/icon.svg')} alt="" width={18} height={18} className="rounded-[4px]" />
        Back to Isle
      </a>
      <h1 className="mt-10 text-[40px] font-semibold leading-none tracking-[-0.04em] text-white sm:mt-14 sm:text-[52px]">Changelog</h1>
      {/* The versions on the left (above the text on a narrow screen); a click scrolls to one. */}
      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[150px_minmax(0,1fr)] lg:gap-14">
        <Versions versions={versions()} />
        {/* The repository's own text, made into HTML at build time. */}
        <div className="changelog min-w-0" dangerouslySetInnerHTML={{__html: changelog()}} />
      </div>
    </main>
  );
}
