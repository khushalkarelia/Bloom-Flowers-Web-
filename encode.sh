#!/usr/bin/env bash
set -euo pipefail

RAW_DIR="assets/raw"
OUT_DIR="assets/clips"

mkdir -p "$OUT_DIR"

for i in 1 2 3 4 5; do
  in_file="$RAW_DIR/clip${i}.mp4"
  if [[ ! -f "$in_file" ]]; then
    echo "Missing $in_file — skipping."
    continue
  fi

  echo "Encoding clip${i} (1080p, -g 4, faststart)..."
  ffmpeg -y -i "$in_file" \
    -c:v libx264 -preset slow -crf 24 -g 4 -keyint_min 4 -sc_threshold 0 \
    -pix_fmt yuv420p -movflags +faststart -an \
    -vf "scale=1920:1080:flags=lanczos" \
    "$OUT_DIR/clip${i}.mp4"

  echo "Encoding clip${i}_720 (720p mobile, -g 4, faststart)..."
  ffmpeg -y -i "$in_file" \
    -c:v libx264 -preset slow -crf 24 -g 4 -keyint_min 4 -sc_threshold 0 \
    -pix_fmt yuv420p -movflags +faststart -an \
    -vf "scale=1280:720:flags=lanczos" \
    "$OUT_DIR/clip${i}_720.mp4"

  echo "Extracting first-frame poster clip${i}.jpg..."
  ffmpeg -y -i "$in_file" -vframes 1 -q:v 2 "$OUT_DIR/clip${i}.jpg"
done

echo "Done. Output written to $OUT_DIR/"
