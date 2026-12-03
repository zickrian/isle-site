// Writes Isle's newest release for each system to lib/release.json (read by lib/site.ts) and public/release.json
// (served with the site, so its workflow can tell when a newer release is out). Linux and Windows each take the
// newest release that has their own files, so a release for one system alone never moves the other's download;
// the page's version is the newer of the two. Run before every build. Offline, or with GitHub not answering, the
// release already in lib/release.json stays.
import {readFile, writeFile} from 'node:fs/promises';

const REPO = 'zickrian/isle';
const API = `https://api.github.com/repos/${REPO}/releases?per_page=30`;
const LIB = new URL('../lib/release.json', import.meta.url);
const PUBLIC = new URL('../public/release.json', import.meta.url);

/** "2026-11-18T10:00:00Z" → "18 Nov 2026", as the page shows dates. */
const day = iso => new Date(iso).toLocaleDateString('en-GB', {day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'});

/** Each system's files, by the names Isle's release workflow gives them; the first is the one that must be there. */
const FILES = {
  linux: v => ({tarball: `isle-${v}-x86_64-linux.tar.gz`, deb: `isle_${v}_amd64.deb`, rpm: `isle-${v}-1.x86_64.rpm`}),
  windows: v => ({setup: `isle-${v}-windows-x64-setup.exe`}),
};

/** `system`'s files of the release `tag` as download links: those among `names` (every one, for a preview). */
function files(system, version, tag, names) {
  const out = {};
  for (const [key, name] of Object.entries(FILES[system](version))) {
    if (!names || names.includes(name))
      out[key] = `https://github.com/${REPO}/releases/download/${tag}/${name}`;
  }
  return out;
}

/** Whether version `a` ("1.10.2") is newer than `b`. */
const newer = (a, b) => {
  const [x, y] = [a, b].map(v => v.split('.').map(Number));
  const at = x.findIndex((n, i) => n !== y[i]);
  return at >= 0 && x[at] > y[at];
};

let release;
try {
  // ISLE_RELEASE=<version> shows that version for both systems, dated today: to preview a release not out yet.
  if (process.env.ISLE_RELEASE) {
    const version = process.env.ISLE_RELEASE.replace(/^v/, '');
    const tag = `v${version}`;
    const date = day(new Date().toISOString());
    release = {version, date, tag,
      linux: {version, date, tag, ...files('linux', version, tag)},
      windows: {version, date, tag, ...files('windows', version, tag)}};
    throw null;
  }
  const headers = {Accept: 'application/vnd.github+json', 'User-Agent': 'isle-site-build'};
  if (process.env.GITHUB_TOKEN)
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const response = await fetch(API, {headers, signal: AbortSignal.timeout(15000)});
  if (!response.ok)
    throw new Error(`GitHub answered ${response.status}`);
  const releases = await response.json();
  // Out, with a version tag, as Isle's own update check takes them; GitHub lists the newest first.
  const out = (Array.isArray(releases) ? releases : []).filter(r =>
    !r.draft && !r.prerelease && /^v\d+\.\d+\.\d+$/.test(r.tag_name ?? ''));
  const newest = system => {
    for (const r of out) {
      const version = r.tag_name.replace(/^v/, '');
      const names = (r.assets ?? []).map(a => a.name);
      if (names.includes(Object.values(FILES[system](version))[0]))
        return {version, date: day(r.published_at), tag: r.tag_name, ...files(system, version, r.tag_name, names)};
    }
    return null;
  };
  const linux = newest('linux');
  const windows = newest('windows');
  if (!linux && !windows)
    throw new Error('no release with Isle\'s files among the newest');
  const page = !linux || (windows && newer(windows.version, linux.version)) ? windows : linux;
  release = {version: page.version, date: page.date, tag: page.tag, linux, windows};
} catch (e) {
  if (!release) {
    release = JSON.parse(await readFile(LIB, 'utf8'));
    console.warn(`release: kept ${release.version} (${e.message})`);
  }
}

const text = `${JSON.stringify(release, null, 2)}\n`;
await writeFile(LIB, text);
await writeFile(PUBLIC, text);
console.log(`release: Isle ${release.version}, ${release.date} (Linux ${release.linux?.version ?? 'none'}, ` +
  `Windows ${release.windows?.version ?? 'none'})`);
