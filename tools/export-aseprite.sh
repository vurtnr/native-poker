#!/bin/sh
# Asset pipeline step 1 (contract §7): draw sources, export PNGs, pack atlases.
set -e
cd "$(dirname "$0")/.."
ROOT="$PWD/"
mkdir -p public/assets

rm -f tools/art/parts/*.png tools/art/props/*.png
aseprite -b --script-param root="$ROOT" --script tools/art/parts.lua
aseprite -b --script-param root="$ROOT" --script tools/art/props.lua
aseprite -b --script-param root="$ROOT" --script tools/art/bg.lua

aseprite -b tools/art/parts/*.png \
  --sheet public/assets/parts.png --data public/assets/parts.json \
  --format json-hash --sheet-pack --extrude
aseprite -b tools/art/props/*.png \
  --sheet public/assets/props.png --data public/assets/props.json \
  --format json-hash --sheet-pack --extrude

node tools/art/fix-meta.mjs public/assets/parts.json tools/art/parts-manifest.json parts.png
node tools/art/fix-meta.mjs public/assets/props.json tools/art/props-manifest.json props.png

aseprite -b --script-param root="$ROOT" --script tools/art/check.lua
