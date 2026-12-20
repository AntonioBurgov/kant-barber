#!/usr/bin/env bash
# Cuts the header video into WebP frames for the scroll hero, plus stills for the page.
# Usage: scripts/make-frames.sh [video.mp4]      (STILLS_ONLY=1 remakes only the pictures)
# Needs ffmpeg and cwebp. Desktop: every frame, the full 1920×1080 of the source.
# Phones: every 2nd frame, a 3:4 crop around the action (x 843–1653 of 1920), 720×960.
set -euo pipefail

SRC="${1:-$HOME/Desktop/Header sections/Barber_cutting_hair_in_shop_2a9faede_1080p.mp4}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
QD="${QD:-74}"   # desktop WebP quality
QM="${QM:-70}"   # phone WebP quality
QS="${QS:-74}"   # stills quality
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

mkdir -p "$TMP/d" "$TMP/m" "$TMP/s"
if [[ -z "${STILLS_ONLY:-}" ]]; then
rm -rf "$ROOT/assets/frames/d" "$ROOT/assets/frames/m"
mkdir -p "$ROOT/assets/frames/d" "$ROOT/assets/frames/m" "$ROOT/assets/img"

ffmpeg -v error -y -i "$SRC" -an -vf "unsharp=5:5:0.35:3:3:0" -fps_mode passthrough "$TMP/d/f%03d.png"
ffmpeg -v error -y -i "$SRC" -an \
  -vf "select='not(mod(n\,2))',crop=810:1080:843:0,scale=720:960:flags=lanczos,unsharp=3:3:0.35:3:3:0" -fps_mode passthrough "$TMP/m/f%03d.png"

encode() { # $1 folder, $2 quality; six at a time
  ls "$TMP/$1" | sed 's/\.png$//' | xargs -P 6 -I{} cwebp -quiet -q "$2" -m 6 -sharp_yuv "$TMP/$1/{}.png" -o "$ROOT/assets/frames/$1/{}.webp"
}
encode d "$QD"
encode m "$QM"
cp "$ROOT/assets/frames/d/f001.webp" "$ROOT/assets/img/hero-poster.webp"
cp "$ROOT/assets/frames/m/f001.webp" "$ROOT/assets/img/hero-poster-m.webp"

fi

# Stills for the page (frame index → name), 1600 wide.
still() { # $1 frame index, $2 name, $3 extra filter (optional)
  ffmpeg -v error -y -i "$SRC" -an -vf "select='eq(n\,$1)'${3:+,$3},scale='min(1600,iw)':-2:flags=lanczos" \
    -fps_mode passthrough -frames:v 1 "$TMP/s/$2.png"
  cwebp -quiet -q "$QS" -m 6 "$TMP/s/$2.png" -o "$ROOT/assets/img/$2.webp"
}
still 0   still-storefront
still 40  still-door
still 80  still-interior
still 120 still-chair
still 160 still-cut
still 191 still-finish
still 80  still-mirror "crop=640:854:1280:120"
still 191 still-counter "crop=900:675:1020:405"
still 74  still-mirrors
still 62  still-seat "crop=860:980:0:100"

echo "desktop: $(ls "$ROOT/assets/frames/d" | wc -l | tr -d ' ') frames, $(du -sh "$ROOT/assets/frames/d" | cut -f1)"
echo "phone:   $(ls "$ROOT/assets/frames/m" | wc -l | tr -d ' ') frames, $(du -sh "$ROOT/assets/frames/m" | cut -f1)"
