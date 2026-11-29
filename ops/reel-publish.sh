#!/usr/bin/env bash
# Stealth -> Envy Screens gallery publisher for reel "render full". Usage: reel-publish.sh <file.mp4>
# Publishes a poster still to topic "reel", then drops the MP4 into the same set with the same stem
# (<stamp>-<b>.jpg + <stamp>-<b>.mp4), so the gallery shows one video card with that poster and plays it inline.
# Prints GALLERY: <url> and VIDEO: <url> (the MP4, served by the Envy screens server).
set -euo pipefail
f="$1"; b="$(basename "$f" .mp4)"
tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT
ffmpeg -v error -ss 1 -i "$f" -frames:v 1 -vf scale=1280:-2 "$tmp/$b.jpg" || ffmpeg -v error -i "$f" -frames:v 1 -vf scale=1280:-2 "$tmp/$b.jpg"
ssh -o BatchMode=yes envy 'mkdir -p ~/claude-tmp/reel-renders ~/claude-tmp/screens/reel'
scp -q -o BatchMode=yes "$f" "$tmp/$b.jpg" envy:claude-tmp/reel-renders/
out="$(ssh -o BatchMode=yes envy "~/Projects-local/_agent-commons/tools/screens/publish-screens.sh reel ~/claude-tmp/reel-renders/$b.jpg")"
echo "$out"
stamp="$(printf '%s\n' "$out" | sed -n 's/^GALLERY: .*[?&]s=\([0-9-]*\).*/\1/p' | head -1)"
[ -n "$stamp" ] || { echo "reel-publish: no set stamp in publish output" >&2; exit 1; }
ssh -o BatchMode=yes envy "cp ~/claude-tmp/reel-renders/$b.mp4 ~/claude-tmp/screens/reel/$stamp-$b.mp4"
echo "VIDEO: http://envy.tail3245f5.ts.net:18571/reel/$stamp-$b.mp4"
