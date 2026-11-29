# CLAUDE.md: Tool-Reel

Read first: `HANDOFF.md` (where it runs, units, limits), then `STATUS.md`, then `README.md` / `reference.md` for the DSL.

## Commands

- Gate (must be green before merge): `npm run check` (typecheck + node tests).
- Browser check for viewer changes, against a served **copy** of an edit (it edits the file):
  `REEL_PLAYWRIGHT=/path/to/node_modules/playwright node test/browser/play-pause.cjs http://127.0.0.1:PORT/ [ipad]`
- Serve: `node bin/reel.js serve demo/out/demo.otio --host 127.0.0.1 --port <port>`.
- No GitHub Actions CI: the local gate plus the browser check are the gate.

## Rules

- Compute runs on Stealth only (`~/Projects-local/Tool-Reel`); the Envy is the control seat.
- Never edit the live demo for tests; copy it under `~/claude-tmp/reel-shots/<round>/`. It must stay 7 clips, 25.2 s.
- UI: neutral greys only; amber `#ffb454` only for playhead, selection and the primary action; red only for errors.
- Every control has a tooltip (title text feeds the custom tooltip layer); the static tooltip test fails otherwise. Touch targets 40 px or more.
- Merge on green: gate + proof shots (820x1180 and 1440x900, headless WebKit), then merge, assign graysonchalmers, deploy on Stealth.
- Never delete anything; move to `~/Projects-local/_to_delete/`.
