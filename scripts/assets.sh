#!/usr/bin/env bash
# Copies and converts Isle's assets into public/. The source folders are only read.
set -euo pipefail

WD="$(cd "$(dirname "$0")/../.." && pwd)"
ISLE="$WD/dynamic-island-main"
AD="$WD/isle-ad"
OUT="$(cd "$(dirname "$0")/.." && pwd)/public"

mkdir -p "$OUT"/{icons,wallpapers,covers,fonts}

cp "$ISLE"/gnome-extension/icons/*.svg "$OUT/icons/"
cp "$ISLE/data/fonts/InterVariable.ttf" "$ISLE/data/fonts/Inter-LICENSE.txt" "$OUT/fonts/"

for w in dusk dawn graphite isle-dusk; do
  [ -f "$OUT/wallpapers/$w.webp" ] || cwebp -quiet -q 80 -resize 2560 0 "$AD/public/wallpapers/$w.png" -o "$OUT/wallpapers/$w.webp"
done

for c in neon sunset tide; do
  [ -f "$OUT/covers/$c.webp" ] || cwebp -quiet -q 86 -resize 256 256 "$AD/rig/assets/covers/$c.png" -o "$OUT/covers/$c.webp"
done

# Isle 1.7's Glass screenshots, for the showcase, the assistant and the pages.
bash "$(dirname "$0")/screenshots.sh"

du -sh "$OUT"/*
