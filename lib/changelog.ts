// Isle's changelog, from lib/changelog.md (a copy of the repository's CHANGELOG.md, see scripts/changelog.mjs), as
// HTML for the Changelog page. Read at build time only.

import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {marked} from 'marked';
import {REPO} from './site';

/** The whole changelog as HTML: its text as it is, each release's heading an anchor (#v1.8.0). */
export function changelog(): string {
  const text = readFileSync(join(process.cwd(), 'lib', 'changelog.md'), 'utf8')
    // The page has its own title, and nothing is "unreleased" on it.
    .replace(/^# Changelog\s*$/m, '')
    .replace(/^## \[Unreleased\]\s*$/m, '')
    // Its link definitions ([1.8.0]: …) are for the headings on GitHub.
    .replace(/^\[[^\]\n]+\]: \S+$/gm, '')
    .replace(/^## \[(\d+\.\d+\.\d+)\] - (\S+)\s*$/gm, '<h2 id="v$1">$1 <span>$2</span></h2>\n')
    // Its pictures by their place in the repository: from there.
    .replace(/(src|srcset)="docs\/images\//g, `$1="${REPO}/raw/main/docs/images/`);
  return marked.parse(text, {async: false, gfm: true});
}

/** Every release in it, newest first, for the list beside the text. */
export function versions(): string[] {
  const text = readFileSync(join(process.cwd(), 'lib', 'changelog.md'), 'utf8');
  return [...text.matchAll(/^## \[(\d+\.\d+\.\d+)\]/gm)].map(match => match[1]);
}
