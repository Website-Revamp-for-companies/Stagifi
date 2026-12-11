#!/usr/bin/env bash
# Compares two folders of screenshots from screenshots.mjs (ImageMagick required).
# usage: compare-screenshots.sh <before-dir> <after-dir> <diff-dir>
# Prints, per file: changed-pixel percentage (fuzz 6%) and whether the page height changed.
before=$1; after=$2; out=$3
mkdir -p "$out"
for a in "$before"/*.png; do
  n=$(basename "$a"); b="$after/$n"
  [ -f "$b" ] || { echo "MISSING $n"; continue; }
  ha=$(identify -format %h "$a"); hb=$(identify -format %h "$b"); w=$(identify -format %w "$a")
  h=$(( ha < hb ? ha : hb ))
  px=$(compare -metric AE -fuzz 6% <(convert "$a" -crop "${w}x${h}+0+0" +repage png:-) <(convert "$b" -crop "${w}x${h}+0+0" +repage png:-) "$out/$n" 2>&1 >/dev/null | cut -d' ' -f1)
  pct=$(awk -v p="$px" -v t=$((w*h)) 'BEGIN{printf "%.3f", 100*p/t}')
  printf '%8s%%  height %5s -> %5s  %s\n' "$pct" "$ha" "$hb" "$n"
done | sort -rn
