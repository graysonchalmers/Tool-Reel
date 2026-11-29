# Changelog

## 0.2.1 (2026-11-29)

- Toasts dismiss themselves (4 s, 6 s for errors; hover holds them); header undo/redo stay.
- Tap a clip row body to select it; a timeline clip tap opens the Clip tab.
- Selection follows the clip through move, duplicate, split, delete, insert and undo (not its number).
- Trim form: Enter saves, Esc closes, a rejected trim reopens with what you typed.
- Preview chip counts edits waiting on the re-render ("3 edits waiting · rendering 40%").
- Browser check `test/browser/usability.cjs` (desktop + `ipad`; `REEL_BROWSER=chromium` where WebKit is missing).

## 0.2.0 (2026-11-29)

- Glyph buttons in the GRIP ActionGlyph style, a muted colour per action, compact with a mouse.
- Clip-row actions on hover; panel depth; collapsible media bin and side panel; full-screen playback.
- Product wrapper: Reel·g name, version + build in an About popover, `?` shortcut sheet.
- States: pulsing proxy pill while rendering, loading overlay, clearer build errors, empty bin and inspector cards.
- Timeline: type stripe per clip (title purple, shot blue), bigger trim handles and hit zones, zoom to fit (0).
- Inspector sections fold, remembered per section.

## 0.1.0

- Live viewer and editor, trailers as code.
