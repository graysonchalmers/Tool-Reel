// Reel adapter for qa-driver.mjs (Gremlin). The viewer keeps its state in classic-script globals
// (`state` from the server's SSE push, `sel`, `selN`), so the oracle reads them in-page and checks the
// edit's rules plus DOM agreement. Rulings: HANDOFF.md + CLAUDE.md (every control has a tooltip,
// neutral greys, edits save to the .otio and re-render).

export async function ready(page) {
  await page.waitForFunction(() => typeof state !== "undefined" && state && Array.isArray(state.trailers), null, { timeout: 30000 });
}

const read = (page) => page.evaluate(() => {
  const tr = state?.trailers?.find((x) => x.name === sel) ?? state?.trailers?.[0];
  const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== "hidden"; };
  return {
    editable: !!state?.editable, error: state?.error?.message ?? tr?.error?.message ?? null, version: state?.version,
    name: tr?.name, dur: tr?.dur, selN,
    clips: (tr?.clips ?? []).map((c) => ({ n: c.n, kind: c.kind, start: c.start, dur: c.dur, in: c.in, inDur: c.inDur, text: c.text })),
    rows: document.querySelectorAll("#clips li:not(.trim)").length,
    clipsTab: document.querySelector("#tabs button.on")?.dataset.tab,
    time: document.getElementById("time")?.textContent ?? "",
    errShown: getComputedStyle(document.getElementById("err")).display !== "none",
    noTip: [...document.querySelectorAll("button, input:not([type=hidden]):not([type=file]), select, textarea")]
      .filter((e) => vis(e) && !(e.title || e.dataset.tip || "").trim()).map((e) => e.id || e.className || e.textContent.trim().slice(0, 20)),
  };
});

export async function invariants(page) {
  const s = await read(page).catch((e) => ({ readErr: e.message }));
  if (s.readErr) return [`state unreadable: ${s.readErr}`];
  const v = [];
  if (!s.name) return s.error ? [] : ["no trailer loaded and no error shown"];
  if (!s.error && s.errShown) v.push("error box shown without a build error");
  const cl = s.clips;
  cl.forEach((c, i) => {
    if (c.n !== i + 1) v.push(`clip numbering broken at index ${i}: n=${c.n}`);
    for (const k of ["start", "dur"]) if (!Number.isFinite(c[k])) v.push(`clip ${c.n} ${k} is ${c[k]}`);
    if (c.dur <= 0) v.push(`clip ${c.n} has non-positive length ${c.dur}`);
    if (i && c.start < cl[i - 1].start - 1e-6) v.push(`clip ${c.n} starts before clip ${cl[i - 1].n}`);
    if (c.inDur != null && c.inDur > c.dur + 1e-6) v.push(`clip ${c.n} transition (${c.inDur}s) longer than the clip (${c.dur}s)`);
  });
  if (cl.length && Number.isFinite(s.dur)) { const end = Math.max(...cl.map((c) => c.start + c.dur)); if (Math.abs(end - s.dur) > 0.02) v.push(`trailer length ${s.dur} but last clip ends at ${end.toFixed(3)}`); }
  if (s.selN < 0 || s.selN > cl.length) v.push(`selection ${s.selN} outside 0..${cl.length}`);
  if (s.clipsTab === "clips" && s.rows && s.rows !== cl.length) v.push(`clip list shows ${s.rows} rows for ${cl.length} clips`);
  if (/NaN|undefined|Infinity/.test(s.time)) v.push(`playhead readout "${s.time}"`);
  if (s.noTip.length) v.push(`controls without a tooltip: ${s.noTip.slice(0, 5).join(", ")}`);
  return v;
}

export const helpers = {
  /** The edit as the viewer holds it: clip list, selection, version, error. */
  state: (page) => read(page),
  /** Reload and return state: edits must survive (they save to the .otio). */
  async reload(page) { await page.reload(); await ready(page); await page.waitForTimeout(800); return read(page); },
  /** Seconds of the trailer and clip count, for quick before/after. */
  async summary(page) { const s = await read(page); return `${s.clips.length} clips, ${s.dur?.toFixed(2)}s, v${s.version}, sel ${s.selN}${s.error ? ", ERROR " + s.error : ""}`; },
};

export const pack = { convergeIgnore: /\d+ms|proxy \d+%|frame \d+/ };   // build time and render progress differ per tab by design
