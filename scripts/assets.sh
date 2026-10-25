#!/usr/bin/env bash
# Copies and converts Isle's assets into public/. The source folders are only read.
set -euo pipefail

WD="$(cd "$(dirname "$0")/../.." && pwd)"
ISLE="$WD/dynamic-island-main"
AD="$WD/isle-ad"
OUT="$(cd "$(dirname "$0")/.." && pwd)/public"

mkdir -p "$OUT"/{icons,wallpapers,covers,audio,video,fonts}

cp "$ISLE"/gnome-extension/icons/*.svg "$OUT/icons/"
cp "$ISLE/data/fonts/InterVariable.ttf" "$ISLE/data/fonts/Inter-LICENSE.txt" "$OUT/fonts/"

for w in dusk dawn graphite isle-dusk; do
  [ -f "$OUT/wallpapers/$w.webp" ] || cwebp -quiet -q 80 -resize 2560 0 "$AD/public/wallpapers/$w.png" -o "$OUT/wallpapers/$w.webp"
done

for c in neon sunset tide; do
  [ -f "$OUT/covers/$c.webp" ] || cwebp -quiet -q 86 -resize 256 256 "$AD/rig/assets/covers/$c.png" -o "$OUT/covers/$c.webp"
done

[ -f "$OUT/audio/isle-theme.mp3" ] || ffmpeg -loglevel error -y -i "$AD/music/isle-theme-30.wav" -codec:a libmp3lame -b:a 128k "$OUT/audio/isle-theme.mp3"

# Clips from the ad: the top of the screen, where the island is, cut off above the window below it.
for spec in ask-music:360 agent:362 card:420; do
  c=${spec%%:*}
  h=${spec##*:}
  if [ ! -f "$OUT/video/$c.mp4" ]; then
    ffmpeg -loglevel error -y -i "$AD/public/clips/$c.mp4" -an \
      -vf "crop=1440:$h:1200:0,scale=1280:-2,fps=30" \
      -c:v libx264 -preset slow -crf 25 -pix_fmt yuv420p -movflags +faststart "$OUT/video/$c.mp4"
  fi
done

du -sh "$OUT"/*
