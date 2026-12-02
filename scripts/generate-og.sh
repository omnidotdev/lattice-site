#!/usr/bin/env bash
# Regenerate src/assets/og/og.png from scripts/og.svg (the editable source of
# the social card). The meta tags import that file so its URL is fingerprinted;
# public/og.png is a copy kept for links already shared. Requires librsvg
# (rsvg-convert). Edit og.svg, then run this.
set -euo pipefail
cd "$(dirname "$0")/.."
rsvg-convert -w 1200 -h 630 scripts/og.svg -o src/assets/og/og.png
cp src/assets/og/og.png public/og.png
echo "wrote src/assets/og/og.png and public/og.png"
