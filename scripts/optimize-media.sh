#!/usr/bin/env bash
# Regenerates the optimized hero loop renditions and posters in public/media.
# Requires ffmpeg (libvpx-vp9, libx264) and the project's node_modules (sharp).
#
#   bash scripts/optimize-media.sh
#
# Output names carry the first 8 hex chars of the file's SHA-256, because /media is served
# with an immutable one-year cache. After running, copy the printed names into src/lib/media.ts.
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=public/media
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
mkdir -p "$OUT"
HERO=public/hero/chicago-aerial.mp4      # 1280x720 master, 23.6 s
DEMO=public/videos/Pharma_Demo_Stagifi_2_c3enmu.mp4

# Two-pass, target-bitrate encodes: aerial footage is too detailed for CRF to beat the source.
vp9() { # width bitrate name
  ffmpeg -v error -y -i "$HERO" -an -vf "scale=$1:-2" -c:v libvpx-vp9 -b:v "$2" -pass 1 -passlogfile "$TMP/vp-$3" -row-mt 1 -deadline good -cpu-used 4 -f null /dev/null
  ffmpeg -v error -y -i "$HERO" -an -vf "scale=$1:-2" -c:v libvpx-vp9 -b:v "$2" -pass 2 -passlogfile "$TMP/vp-$3" -row-mt 1 -deadline good -cpu-used 1 -auto-alt-ref 1 -lag-in-frames 25 -pix_fmt yuv420p "$TMP/$3.webm"
}
h264() { # width bitrate name profile
  ffmpeg -v error -y -i "$HERO" -an -vf "scale=$1:-2" -c:v libx264 -b:v "$2" -pass 1 -passlogfile "$TMP/x-$3" -preset slow -profile:v "$4" -f null /dev/null
  ffmpeg -v error -y -i "$HERO" -an -vf "scale=$1:-2" -c:v libx264 -b:v "$2" -pass 2 -passlogfile "$TMP/x-$3" -preset slow -profile:v "$4" -pix_fmt yuv420p -movflags +faststart "$TMP/$3.mp4"
}
vp9 1280 950k chicago-aerial-1280
h264 1280 1100k chicago-aerial-1280 high
vp9 768 420k chicago-aerial-768
h264 768 520k chicago-aerial-768 main

# Posters: the hero's existing still frame, and a representative frame (1:30) of the demo.
ffmpeg -v error -y -ss 90 -i "$DEMO" -frames:v 1 -vf scale=1280:-2 "$TMP/pharma.png"
node -e '
const sharp = require("sharp"); const [tmp, hero] = process.argv.slice(1);
Promise.all([
  sharp(hero).webp({ quality: 78, effort: 6 }).toFile(tmp + "/chicago-aerial-poster.webp"),
  sharp(tmp + "/pharma.png").webp({ quality: 80, effort: 6 }).toFile(tmp + "/pharma-demo-poster.webp"),
]).catch((e) => { console.error(e); process.exit(1); });' "$TMP" public/hero/chicago-aerial-poster.jpg

for f in "$TMP"/*.webm "$TMP"/*.mp4 "$TMP"/*-poster.webp; do
  base=$(basename "$f"); hash=$(sha256sum "$f" | cut -c1-8)
  name="${base%.*}.$hash.${base##*.}"
  cp "$f" "$OUT/$name"
  printf '%-45s %8d KB\n' "$name" $(( $(stat -c%s "$f") / 1024 ))
done
echo "The virtual-tour still (tour-3882-preview.*.webp) is a 1600x900 browser capture of the tour's opening view."
