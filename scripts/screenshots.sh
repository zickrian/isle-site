#!/usr/bin/env bash
# Isle 1.7's Glass screenshots (1920×1080, from the demo video) as the site's pictures, cut to what each
# part of the page shows. The source folder is only read; a picture is redone when its screenshot is newer.
#   SHOTS=/path/to/screenshots bash scripts/screenshots.sh
set -euo pipefail

SRC="${SHOTS:-$HOME/Videos/Isle-glass-demo/screenshots}"
OUT="$(cd "$(dirname "$0")/.." && pwd)/public/shots"

if [ ! -d "$SRC" ]; then
  echo "No screenshots at $SRC (set SHOTS=…); keeping public/shots as it is." >&2
  exit 0
fi
mkdir -p "$OUT"

# name source quality [x y w h] [resize-width]
shot() {
  local name=$1 src="$SRC/$2" q=$3; shift 3
  local dst="$OUT/$name.webp" args=(-quiet -q "$q" -m 6 -sharp_yuv)
  [ "$dst" -nt "$src" ] && return
  if [ $# -ge 4 ]; then args+=(-crop "$1" "$2" "$3" "$4"); shift 4; fi
  if [ $# -ge 1 ]; then args+=(-resize "$1" 0); fi
  cwebp "${args[@]}" "$src" -o "$dst"
}

# Whole desktops, for the Glass showcase and the last word's backdrop.
for pair in rest:01-desktop lyrics:12-lyrics assistant:10-ai-conversation devices:20-devices charging:25-pill-charging; do
  shot "desktop-${pair%%:*}" "${pair#*:}.png" 78 0 0 1920 1080 1600
done

# The assistant at work: the island (x 660–1260) with forest round it, tall enough for the conversation.
for pair in open:02-ai-open card:03-ai-card running:04-ai-running installed:05-ai-installed steps:06-ai-debug-steps \
            answer:07-ai-debug-answer fixed:08-ai-fixed usage:09-ai-usage conversation:10-ai-conversation; do
  shot "ai-${pair%%:*}" "${pair#*:}.png" 88 610 0 700 450
done

# Each page, open (x 600–1320, 213 tall).
for pair in music:11-music lyrics:12-lyrics notifications:13-notifications focus:14-timer reminders:15-reminders \
            clipboard:16-clipboard files:17-files calendar:18-calendar apps:19-apps devices:20-devices usage:21-usage \
            assistant:03-ai-card; do
  shot "page-${pair%%:*}" "${pair#*:}.png" 88 570 0 780 270
done

# The pill at rest and as it peeks.
for pair in song:23-pill-peek message:24-pill-notification charging:25-pill-charging; do
  shot "pill-${pair%%:*}" "${pair#*:}.png" 90 780 0 360 84
done

du -sh "$OUT"
