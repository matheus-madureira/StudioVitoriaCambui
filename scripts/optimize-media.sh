#!/usr/bin/env bash
# Converte as fotos originais de assets-studio/ para AVIF + WebP responsivos
# e recomprime o vídeo do tour. Rodar só quando trocar/adicionar fotos.
#   bash scripts/optimize-media.sh
set -euo pipefail
cd "$(dirname "$0")/.."
SRC=assets-studio
OUT=src/assets/img/estudio
mkdir -p "$OUT"

# nome-seo  arquivo-original
# (fotos dos trabalhos, com marca d'água, ficam em scripts/fotos-trabalhos.py)
while read -r name file; do
  [ -z "$name" ] && continue
  w=$(magick identify -format "%w" "$SRC/$file")
  for target in 480 800 1200; do
    size=$(( target < w ? target : w ))
    magick "$SRC/$file" -auto-orient -strip -resize "${size}x" -quality 78 "$OUT/$name-$target.webp"
    magick "$SRC/$file" -auto-orient -strip -resize "${size}x" -quality 55 "$OUT/$name-$target.avif"
  done
done <<'LIST'
vitoria-cambui-lash-nail-designer  WhatsApp Image 2026-12-19 at 15.52.27 (1).jpeg
cartao-fidelidade                  WhatsApp Image 2026-12-19 at 15.52.28 (1).jpeg
parede-estudio-logo                WhatsApp Image 2026-12-19 at 15.52.28 (2).jpeg
cartela-de-cores-esmaltes          WhatsApp Image 2026-12-19 at 15.52.28 (3).jpeg
estudio-de-beleza-guarulhos        WhatsApp Image 2026-12-19 at 15.52.28.jpeg
bancada-cafe-detalhes              WhatsApp Image 2026-12-19 at 15.52.29.jpeg
LIST

# vídeo: sem áudio (toca mudo), H.264 compatível com todo celular
ffmpeg -y -loglevel error -i "$SRC/WhatsApp Video 2026-12-19 at 15.52.29.mp4" \
  -an -c:v libx264 -preset slow -crf 27 -pix_fmt yuv420p -movflags +faststart \
  src/assets/video/tour-estudio.mp4
# capa em ~20,9 s: quadro da maca e da parede de esmaltes, escolhido pela dona (spec melhorias-03, R1)
ffmpeg -y -loglevel error -ss 20.9 -i src/assets/video/tour-estudio.mp4 -frames:v 1 -q:v 3 "${TMPDIR:-/tmp}/poster.jpg"
magick "${TMPDIR:-/tmp}/poster.jpg" -quality 75 src/assets/video/tour-estudio-poster.webp && rm "${TMPDIR:-/tmp}/poster.jpg"
echo "ok"
