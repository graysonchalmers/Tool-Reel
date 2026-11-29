# STATUS: Tool-Reel

✅ verified (test + proof) · 🔌 wired, not fully proved · ⬜ not started

Proof galleries are on the Envy Screens server, topic `reel`: http://envy.tail3245f5.ts.net:18571/gallery.html?t=reel&s=all

| Feature | State | Evidence |
|---|---|---|
| DSL -> OTIO -> MP4 render, beat grid, grades, overlays, transitions | ✅ | `npm run check` (core tests) |
| Live viewer: SSE state, exact frames, proxy with sound | ✅ | test "the live viewer serves state…" |
| Timeline editor: move/trim/split/duplicate/delete, undo/redo | ✅ | PR #3, #5, #6, tests "otio edits…", "edits the .otio with undo and redo" |
| Title editing, transition picker, music track, speed badge | ✅ | PR #7, tests per op |
| Optimistic strip, fast scrub, trim filmstrip + steppers, add picker, PWA | ✅ | PR #8, test "installable app" |
| Render full + publish to Screens (poster + inline MP4) | ✅ | PR #8, Skills-Private PR #191, Playwright check (readyState 4, time advancing) |
| Filmstrip zoom (pinch, Ctrl-wheel, −/＋), async cached frames | ✅ | PR #9, live shots 2026-11-27 |
| Drag media bin -> timeline with insert marker | ✅ | PR #9, proof shots |
| Uploads: drop from desktop, ＋ upload, `/api/upload` | ✅ | PR #9, tests (names, 415, 413, listing, insert) |
| Ken Burns auto motion for stills; still/custom editor | ✅ | PR #9, tests (seeded, smooth, still, op round trip); before/after video set `s=20261128-035734` |
| Custom tooltips (hover 300 ms, focus, long-press) | ✅ | PR #10, static tooltip test + headless hover of 156 controls, 0 missing |
| Music preview (one at a time, seek, duration) | ✅ | PR #10, proof `s=20261129-032441` |
| Clip list thumbnails + drag reorder | ✅ | PR #10, proof (clip 2 moved to 5) |
| Play/pause always toggles; Space/K/tap; across rebuilds | ✅ | PR #10, `test/browser/play-pause.cjs` desktop + iPad emulation |
| Touch gestures on a real iPad | 🔌 | emulation only |
| Smooth playback during proxy re-render | ⬜ | stepped stills today |
| GitHub Actions CI | ⬜ | by choice: the gate is local (see CLAUDE.md) |
