# isle-site

The landing page for [Isle](https://github.com/zickrian/isle), a dynamic island for GNOME and Windows.

Its demo is the island itself, rebuilt for the browser from the extension's own code: the same
springs (`spring.js`), outline and lyrics wash (`island.js`), rim glow (`glow.js`), bot (`bot.js`),
cover colour (`colors.js`), icons and stylesheet values. Everything on it runs locally with made-up data.

## Develop

```sh
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # static export in out/
```

`pnpm assets` copies the icons and the font from the Isle repository next to this one into `public/`, and cuts the
demo's pictures from Ubuntu's wallpapers. It only reads those.

## Layout

- `components/island/` — the island: `Island.tsx` (shape, springs, glass, hover), `Compact`, `Peek` (alerts),
  `Expanded` (tabs) with `pages/`, `Voice` (assistant), `store.ts` (state, alerts, assistant scripts), `data.ts`
  (the made-up content). Its styles are `app/island.css` and `app/island-pages.css`: the values are the extension's own,
  as variables that `.isle-glass` changes.
- `lib/` — ports of Isle's spring, outline, glow, bot and cover-colour code.
- `lib/sea/` — the sea behind the page, on one canvas for the whole window. `shaders.ts` paints the scene (sky, moon,
  isle, water, what lives in it), then prints it: ordered dots for the water and sky, characters for what is set in type.
  `engine.ts` follows the scroll through hooks on the page: `data-sea="under"`, `"out"` and `"foot"` (where it dives,
  surfaces and ends), `data-sky` (room for the letters) and `data-quiet` (words it stays dark behind). It stops in a
  hidden tab and holds still for people who ask for less motion.
- `lib/ascii.ts`, `components/Ascii.tsx` — the small pictures in characters on the cards.
- `components/sections/` — the page, in the order of `app/page.tsx`. Its styles are `app/globals.css` and `app/sections.css`.
- `components/Screen.tsx` — a desktop with an island on it, scaled to fit; `public/sea/` are its wallpapers, stills of the sea.
- `lib/site.ts` — the repository, the release shown on the page, and the site's address.
- `app/changelog/` — the Changelog page: Isle's own `CHANGELOG.md`, whole, a section per release. `scripts/changelog.mjs`
  copies it from the repository's main branch into `lib/changelog.md` before every build, as `scripts/release.mjs` does
  the newest release's version, date and star count into `lib/release.json`.
- `CREDITS.md` — the typefaces, logos, bot and pictures.
