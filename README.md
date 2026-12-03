# isle-site

The landing page for [Isle](https://github.com/zickrian/isle), a dynamic island for GNOME.

Its demo is the island itself, rebuilt for the browser from the extension's own code: the same
springs (`spring.js`), outline and lyrics wash (`island.js`), rim glow (`glow.js`), bot (`bot.js`),
cover colour (`colors.js`), icons and stylesheet values. Everything on it runs locally with made-up data.

## Develop

```sh
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # static export in out/
```

`pnpm assets` copies and converts the icons, font, wallpapers, covers and clips from the Isle and
isle-ad folders next to this one into `public/` (it only reads those folders). It also cuts Isle 1.7's Glass
screenshots (`~/Videos/Isle-glass-demo/screenshots`, or `SHOTS=…`) into `public/shots/` with
`scripts/screenshots.sh`.

## Layout

- `components/island/` — the island: `Island.tsx` (shape, springs, hover), `Compact`, `Peek` (alerts),
  `Expanded` (tabs) with `pages/`, `Voice` (assistant), `store.ts` (state, alerts, assistant scripts).
- `lib/` — ports of Isle's spring, glow, bot and cover-colour code.
- `components/sections/` — the page, in order: `Nav`, `Hero` (live demo), `Glass` (what's new in 1.7, in
  screenshots), `Problem`, `Stage` (every feature playing live), `Assistant` (screenshots as you scroll), `Pages`,
  `Craft`, `Install`, `Faq`, `Closing`, `Footer`.
- `components/Reveal.tsx`, `Type.tsx` — how things arrive in view (from below, a side, a blur; words one by one);
  the motions are in `app/globals.css`, with `.pane` for the cards.
- `lib/site.ts` — the repository, the release shown on the page, and the site's address.
- `app/changelog/` — the Changelog page: Isle's own `CHANGELOG.md`, whole, a section per release. `scripts/changelog.mjs`
  copies it from the repository's main branch into `lib/changelog.md` before every build, as `scripts/release.mjs` does
  the newest release's version and date into `lib/release.json`.
- `CREDITS.md` — the typeface, logos, bot and the covers in the screenshots.
