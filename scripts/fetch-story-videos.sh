#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p public/videos
failed=0
for pair in "vie:4503832" "interieur:29466047"; do
 name="${pair%%:*}"; id="${pair##*:}"; tmp="$(mktemp)"; output="$(mktemp --suffix=.mp4)"
 if curl --fail --location --retry 1 --connect-timeout 15 --max-time 120 "https://www.pexels.com/download/video/$id/" -o "$tmp" && ffprobe -v error -select_streams v:0 -show_entries stream=codec_name -of csv=p=0 "$tmp" | grep -q . && ffmpeg -hide_banner -loglevel error -y -i "$tmp" -t 12 -an -vf "scale='min(1280,iw)':-2" -c:v libx264 -crf 24 -preset fast -pix_fmt yuv420p -movflags +faststart "$output"; then
  mv "$output" "public/videos/$name.mp4"; echo "OK: public/videos/$name.mp4"
 else
  echo "Pexels $id indisponible : le site conserve sa séquence locale de secours." >&2; failed=1
 fi
 rm -f "$tmp" "$output"
done
exit "$failed"
