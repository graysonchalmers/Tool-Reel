# HANDOFF: Tool-Reel

Video game trailers as code (`.rx.js` -> OTIO -> MP4) plus a live browser viewer/editor.
Repo: https://github.com/graysonchalmers/Tool-Reel (renamed from `reel` on 2026-11-29). CLI bin is still `reel`.

## Where it runs

- **Stealth (🥷)** only. Checkout: `~/Projects-local/Tool-Reel` (main). All compute (proxy renders, full renders, frames) happens there.
- Live viewer: http://stealth.tail3245f5.ts.net:18630/ (tailnet).
- Units (copies in `ops/systemd/`, installed in `~/.config/systemd/user/`):
  - `reel-viewer.socket` holds **:18630** (always on, ~0 RAM).
  - `reel-viewer-proxy.service` = `systemd-socket-proxyd` to 127.0.0.1:**18631**, exits after 15 min idle.
  - `reel-viewer.service` runs `node bin/reel.js serve $REEL_FILE --port 18631` in `REEL_DIR`.
  - Drop-in `reel-viewer.service.d/publish.conf`: `REEL_PUBLISH=%h/claude-tmp/reel-publish.sh {file}` (same script as `ops/reel-publish.sh`).
- Deploy: `cd ~/Projects-local/Tool-Reel && git pull --ff-only && npm ci && systemctl --user restart reel-viewer-proxy reel-viewer` (if active; otherwise the next request cold-starts it).

## Demo edit

- `demo/` is not in git: `demo/demo.rx.js`, `demo/media/` (videos, stills, `forest_theme.ogg`, `last_cup_iso.ogg`, `uploads/`), `demo/out/demo.otio` (+ undo history, `_proxy/`, `_full/`).
- The live demo should stay **7 clips, 25.2 s**. Test edits on a copy (`~/claude-tmp/reel-shots/<round>/reel`), never on the live demo.
- Picker folders: `demo/media` and `demo/media/uploads` (uploads land there, 2 GB cap, safe unique names).

## Publishing

`ops/reel-publish.sh <file.mp4>` (installed at `~/claude-tmp/reel-publish.sh`): poster still + MP4 into one Screens set on the Envy (topic `reel`), so the gallery card plays inline. Prints `GALLERY:` and `VIDEO:` URLs.

## Known limits

- During a proxy re-render, playback steps 240 px exact stills (~8 fps) rather than smooth video.
- Touch gestures (long-press tooltips, row drag, bin drag, pinch zoom) are proved with emulation only, not on a real iPad.
- Transient 404s right after an insert (stale clip index on a frame request); the custom-motion image retries once.
- Zoomed filmstrip frames take a few seconds on a cold start while the proxy renders.
- `~/claude-tmp/reel` on Stealth is the **old, stale** checkout (kept, not used by the units). Do not deploy there.

## Next ideas

**From the 2026-11-29 Gremlin pass (UX, not yet done):** undo toasts never auto-dismiss and cover the status line; clicking a row body doesn't select it and a timeline click doesn't open the Clip tab; selection is by index so it lands on the wrong clip after duplicate/move or insert; trim form: Enter should save, Esc close, keep input on a 400; show a queue count for edits waiting on a render; phone sheet min height too small and hides undo. Gremlin probe: `smoke/qa-explore/probe-reel.mjs`, repros in `smoke/qa-found/`, slot script `~/claude-tmp/gremlin-reel-up.sh <n> [phone]` on Stealth (throwaway demo copies).


1. Test play/pause, long-press and drags on Grayson's iPad.
2. Keep the old proxy playing until the new one is ready (smooth playback across edits).
3. Mid-clip poster for `reel-publish.sh` instead of the 1 s frame.
4. Pre-warm filmstrip frames when a trim opens.
