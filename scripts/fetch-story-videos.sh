#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p public/videos
for pair in "vie:4503832" "interieur:29466047"; do
 name="${pair%%:*}"; id="${pair##*:}"; tmp="$(mktemp)"
 if curl --fail --location --retry 2 --max-time 120 "https://www.pexels.com/download/video/$id/" -o "$tmp" && ffprobe -v error -select_streams v:0 -show_entries stream=codec_name -of csv=p=0 "$tmp" | grep -q .; then
  ffmpeg -hide_banner -loglevel error -y -i "$tmp" -t 12 -an -vf "scale='min(1280,iw)':-2" -c:v libx264 -crf 24 -preset fast -movflags +faststart "public/videos/$name.mp4"
  echo "OK: public/videos/$name.mp4"
 else
  echo "Téléchargement indisponible : Pexels $id. Télécharger manuellement depuis sa page et placer le MP4 dans public/videos/$name.mp4." >&2
 fi
 rm -f "$tmp"
done
