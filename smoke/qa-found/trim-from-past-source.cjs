// Bug: /api/edit trim accepts a source start (from) past the media length; the proxy then dies with
// "could not decode frames: no frames". Exits 1 while the server accepts it, 0 once it rejects or clamps.
const { chromium } = require("/home/grays/claude-tmp/petswap/node_modules/playwright");
(async () => {
  const base = process.argv[2]; const b = await chromium.launch(); const p = await b.newPage();
  await p.goto(base, { waitUntil: "domcontentloaded" });
  await p.waitForFunction(() => typeof state !== "undefined" && state?.trailers?.[0]?.clips?.length, null, { timeout: 60000 });
  const r = await p.evaluate(async () => {
    const tr = state.trailers.find((x) => x.name === sel) ?? state.trailers[0];
    const c = tr.clips.find((c) => c.kind === "shot" && c.srcDur > 0);
    if (!c) return { skip: "no shot clip" };
    const from = c.srcDur + 100;
    const res = await fetch("/api/edit", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ op: "trim", n: c.n, from, dur: 2 }) });
    await new Promise((ok) => setTimeout(ok, 1500));
    const after = (state.trailers.find((x) => x.name === sel) ?? state.trailers[0]).clips.find((x) => x.n === c.n);
    return { status: res.status, srcDur: c.srcDur, from, afterFrom: after?.from };
  });
  console.log(JSON.stringify(r)); await b.close();
  if (r.skip) process.exit(2);
  const bug = r.status === 200 && !(r.afterFrom != null && r.afterFrom < r.srcDur);
  process.exit(bug ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
