// Browser check (not in the gate): play/pause always toggles, by click, Space on a focused button, K, tapping the
// picture, and across a rebuild while the proxy re-renders. Run against a served COPY of an edit (it inserts a clip):
//   REEL_PLAYWRIGHT=/path/to/node_modules/playwright node test/browser/play-pause.cjs http://127.0.0.1:PORT/ [ipad]
// Exits 1 if any step ends in the wrong state.
const { webkit, devices } = require(process.env.REEL_PLAYWRIGHT || "playwright");
const [url, mode] = process.argv.slice(2);
(async () => {
  const b = await webkit.launch();
  const ctx = mode === "ipad" ? await b.newContext({ ...devices["iPad Pro 11"] }) : await b.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message));
  await p.goto(url);
  await p.waitForFunction(() => document.getElementById("proxy").textContent === "proxy ready", null, { timeout: 120000 });
  await p.waitForTimeout(1500);
  const st = () => p.evaluate(() => ({ paused: document.getElementById("vid").paused, label: document.getElementById("play").textContent.trim() }));
  const log = [];
  const step = async (name, fn) => { await fn(); await p.waitForTimeout(900); log.push([name, await st()]); };
  const tap = mode === "ipad" ? (s) => p.locator(s).tap() : (s) => p.locator(s).click();
  await step("click play", () => tap("#play"));
  await step("click pause", () => tap("#play"));
  await step("click play", () => tap("#play"));
  if (mode !== "ipad") {
    await step("Space (button focused) pause", () => p.keyboard.press(" "));
    await step("Space play", () => p.keyboard.press(" "));
    await step("K pause", () => p.keyboard.press("k"));
    await step("Space play", () => p.keyboard.press(" "));
  }
  // rebuild: touch the otio via a no-op title edit round trip (undo afterwards)
  await step("rebuild while playing", () => p.evaluate(() => fetch("/api/edit", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ op: "duplicate", n: 2 }) })));
  await step("pause after rebuild", () => tap("#play"));
  await step("play during rerender", () => tap("#play"));
  await step("pause during rerender", () => tap("#play"));
  await p.waitForFunction(() => document.getElementById("proxy").textContent === "proxy ready", null, { timeout: 120000 }).catch(() => {});
  await step("after proxy ready", async () => {});
  await step("tap video", () => tap("#stage"));
  await step("tap video again", () => tap("#stage"));
  // expected play intent per step (during the re-render the picture plays as stepped stills, so read the label)
  const want = { "click play": 1, "click pause": 0, "Space (button focused) pause": 0, "Space play": 1, "K pause": 0, "rebuild while playing": 1, "pause after rebuild": 0, "play during rerender": 1, "pause during rerender": 0, "after proxy ready": 0, "tap video": 1, "tap video again": 0 };
  let bad = 0;
  for (const [n, s] of log) { const on = /pause/.test(s.label), ok = want[n] === undefined || (want[n] === 1) === on && (n.includes("rerender") || n.includes("rebuild") || s.paused === !on); bad += ok ? 0 : 1; console.log(ok ? "ok " : "BAD", n.padEnd(30), s.paused ? "paused" : "PLAYING", "|", s.label); }
  console.log("errs", JSON.stringify(errs));
  await b.close();
  process.exit(bad || errs.length ? 1 : 0);
})();
