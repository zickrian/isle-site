#!/usr/bin/env bash
# Copies and converts Isle's assets into public/. The source folders are only read.
set -euo pipefail

WD="$(cd "$(dirname "$0")/../.." && pwd)"
ISLE="$WD/dynamic-island-main"
AD="$WD/isle-ad"
OUT="$(cd "$(dirname "$0")/.." && pwd)/public"

mkdir -p "$OUT"/{icons,wallpapers,covers,fonts,previews}

cp "$ISLE"/gnome-extension/icons/*.svg "$OUT/icons/"
cp "$ISLE/data/fonts/InterVariable.ttf" "$ISLE/data/fonts/Inter-LICENSE.txt" "$OUT/fonts/"

for w in dusk dawn graphite isle-dusk; do
  [ -f "$OUT/wallpapers/$w.webp" ] || cwebp -quiet -q 80 -resize 2560 0 "$AD/public/wallpapers/$w.png" -o "$OUT/wallpapers/$w.webp"
done

for c in neon sunset tide; do
  [ -f "$OUT/covers/$c.webp" ] || cwebp -quiet -q 86 -resize 256 256 "$AD/rig/assets/covers/$c.png" -o "$OUT/covers/$c.webp"
done


# Isle's own screenshots, for the feature cards.
for p in music lyrics call focus reminders clipboard files calendar notifications usage alerts; do
  [ -f "$OUT/previews/$p.webp" ] || cwebp -quiet -lossless "$ISLE/docs/images/$p.png" -o "$OUT/previews/$p.webp"
done

du -sh "$OUT"/*
