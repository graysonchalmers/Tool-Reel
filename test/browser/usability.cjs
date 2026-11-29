// Browser check (not in the gate) for the 2026-11-29 usability round: toasts auto-dismiss, row-body and timeline
// taps select (timeline opens the Clip tab), selection follows the clip across move/duplicate/undo, the trim form
// (Enter saves, Esc closes, a rejected trim keeps the typed values), and the queued-edit count on the chip.
// Run against a served COPY of an edit with 3+ clips (it edits and undoes):
//   REEL_PLAYWRIGHT=/path/to/node_modules/playwright node test/browser/usability.cjs http://127.0.0.1:PORT/ [ipad]
const pw = require(process.env.REEL_PLAYWRIGHT || "playwright"), { devices } = pw, webkit = pw[process.env.REEL_BROWSER || "webkit"];   // REEL_BROWSER=chromium where WebKit is missing
const [url, mode] = process.argv.slice(2);
(async () => {
  const b = await webkit.launch();
  const ctx = mode === "ipad" ? await b.newContext({ ...devices["iPad Pro 11"] }) : await b.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message));
  const fails = []; const ok = (c, m) => { console.log((c ? "ok   " : "FAIL ") + m); if (!c) fails.push(m); };
  await p.goto(url);
  await p.waitForFunction(() => document.getElementById("proxy").textContent === "proxy ready", null, { timeout: 120000 });
  const tap = mode === "ipad" ? (s) => p.locator(s).first().tap() : (s) => p.locator(s).first().click();
  const settle = () => p.waitForFunction(() => !document.getElementById("rchip").textContent.startsWith("saving"), null, { timeout: 20000 }).then(() => p.waitForTimeout(800));
  const onRow = () => p.evaluate(() => document.querySelector("#clips li.on .tx")?.textContent);
  await tap('#tabs button[data-tab="clips"]');
  // 2) row body tap selects
  await (mode === "ipad" ? p.locator('#clips li[data-n="3"] .th').tap() : p.locator('#clips li[data-n="3"] .th').click());
  ok(await p.evaluate(() => document.querySelector("#clips li.on")?.dataset.n) === "3", "row body tap selects clip 3");
  // 3) selection follows the clip: select 3, move clip 1 later (to 2), then clip 2 earlier... clip 3 stays 3; then
  //    move clip 3 itself and clip 4 over it
  const want = await onRow();
  const btn = async (n, t) => {
    // by glyph: the custom tooltip layer lifts a hovered button's title off it
    const b = p.locator(`#clips li[data-n="${n}"] button:has(svg[data-g="${{ Trim: "trim", "Move earlier": "up", Duplicate: "dup" }[t]}"])`);
    await b.waitFor({ state: "attached", timeout: 8000 });
    if (mode !== "ipad") await p.locator(`#clips li[data-n="${n}"] .th`).hover();
    await b.click({ force: true });
  };
  await btn(4, "Move earlier"); await settle();   // clip 4 jumps over the selected clip 3 -> selected is now 4
  ok(await onRow() === want && (await p.evaluate(() => document.querySelector("#clips li.on")?.dataset.n)) === "4", `selection follows clip after move (${await onRow()})`);
  // 1) toast auto-dismisses
  ok(await p.evaluate(() => document.getElementById("toast").classList.contains("open")), "toast shows after edit");
  await p.mouse.move(5, 5);
  await p.waitForTimeout(5000);
  ok(!(await p.evaluate(() => document.getElementById("toast").classList.contains("open"))), "toast dismissed itself");
  await p.locator("#undo").click(); await settle();
  ok(await onRow() === want, "selection follows clip after undo");
  // 4) trim form: Esc closes, Enter saves, a rejected value stays
  const n = await p.evaluate(() => document.querySelector("#clips li.on")?.dataset.n);
  await btn(n, "Trim");
  ok(await p.locator("#tr-dur").count() === 1, "trim form opens");
  await p.locator("#tr-dur").focus(); await p.keyboard.press("Escape");
  ok(await p.locator("#tr-dur").count() === 0, "Esc closes the trim form");
  await btn(n, "Trim");
  await p.route("**/api/edit", (r) => r.fulfill({ status: 400, contentType: "application/json", body: '{"error":"forced"}' }));
  await p.locator("#tr-dur").fill("0.77"); await p.keyboard.press("Enter");
  await p.waitForTimeout(800);
  const kept = await p.locator("#tr-dur").inputValue().catch((e) => "ERR " + e.message.slice(0, 80));
  ok(kept === "0.77", `rejected trim keeps the typed value (${kept})`);
  await p.unroute("**/api/edit");
  await p.locator("#tr-dur").fill("0.8"); await p.keyboard.press("Enter"); await settle();
  ok(await p.locator("#tr-dur").count() === 0, "Enter saves and closes the trim form");
  // 5) queued count: two quick edits during the rerender
  await btn(1, "Duplicate");
  await btn(1, "Duplicate");
  await p.waitForTimeout(400);
  const chipTxt = await p.evaluate(() => document.getElementById("rchip").textContent);
  ok(/2 edits|3 edits/.test(chipTxt), `chip counts waiting edits ("${chipTxt}")`);
  await settle();
  for (let i = 0; i < 4; i++) { await p.locator("#undo").click(); await settle(); }
  // 2b) timeline tap opens the Clip tab
  await tap('#tabs button[data-tab="clips"]');
  const box = await p.locator("#tl").boundingBox();
  if (mode === "ipad") await p.touchscreen.tap(box.x + box.width * 0.5, box.y + box.height * 0.5); else await p.mouse.click(box.x + box.width * 0.5, box.y + box.height * 0.5);
  await p.waitForTimeout(500);
  ok(await p.evaluate(() => document.querySelector('#tabs button[data-tab="clip"]')?.classList.contains("on")), "timeline clip tap opens the Clip tab");
  await p.screenshot({ path: process.env.SHOT || "/tmp/usability.png" });
  ok(errs.length === 0, "no page errors " + errs.join("; "));
  await b.close();
  process.exit(fails.length ? 1 : 0);
})();
