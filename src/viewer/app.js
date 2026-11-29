// reel live viewer. Plain browser JS, no build step.
const $ = (id) => document.getElementById(id);

// ---------------------------------------------------------------- glyphs
// Line glyphs on GRIP's ActionGlyph grid: 16 units, 1.6 stroke, round caps, drawn in currentColor so the button's ink
// (grey, or amber on the primary action) carries them. Buttons show the glyph only; the title stays the hover/long-press help.
const GLYPH = {
  play: '<path d="M5 3.2v9.6L12.8 8Z"/>',
  pause: '<path d="M5.5 3.5v9M10.5 3.5v9"/>',
  stop: '<rect x="4" y="4" width="8" height="8" rx="1"/>',
  undo: '<path d="M5.5 4 2.5 7l3 3"/><path d="M2.5 7H9a3.5 3.5 0 0 1 0 7H6"/>',
  redo: '<path d="m10.5 4 3 3-3 3"/><path d="M13.5 7H7a3.5 3.5 0 0 0 0 7h3"/>',
  addclip: '<rect x="2.5" y="3.5" width="11" height="9" rx="1.2"/><path d="M8 6v4M6 8h4"/>',
  zoomout: '<circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3M5 7h4"/>',
  zoomin: '<circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3M5 7h4M7 5v4"/>',
  render: '<rect x="2.5" y="3" width="11" height="10" rx="1.2"/><path d="M2.5 6h11M5.5 3v3M8.5 3v3M11.5 3v3"/><path d="M6.8 8.2v3.2l2.8-1.6Z"/>',
  list: '<path d="M5.5 4h8M5.5 8h8M5.5 12h8M2.5 4h.01M2.5 8h.01M2.5 12h.01"/>',
  sliders: '<path d="M2.5 4.5h3M8.5 4.5h5M2.5 11.5h6M11.5 11.5h2"/><circle cx="7" cy="4.5" r="1.5"/><circle cx="10" cy="11.5" r="1.5"/>',
  music: '<path d="M6 12V3.7l7-1.4v8.2"/><circle cx="4.3" cy="12" r="1.7"/><circle cx="11.3" cy="10.5" r="1.7"/>',
  notes: '<path d="M2.5 3.5h11v7.5H7.5L4.5 13.5V11h-2Z"/><path d="M5 6.3h6M5 8.5h4"/>',
  report: '<path d="M4 2.5h6l2.5 2.5v8.5H4Z"/><path d="M6 8.5l1.5 1.5L10.5 7"/>',
  send: '<path d="M13.5 2.5 2.5 7l4.5 2 2 4.5Z"/><path d="M13.5 2.5 7 9"/>',
  upload: '<path d="M8 10.5v-8M4.5 6 8 2.5 11.5 6"/><path d="M3 13.5h10"/>',
  close: '<path d="m4 4 8 8M12 4l-8 8"/>',
  trim: '<circle cx="4.5" cy="4.5" r="2"/><circle cx="4.5" cy="11.5" r="2"/><path d="M6.2 5.6 13.5 12M6.2 10.4 13.5 4"/>',
  up: '<path d="M8 13V3M4.5 6.5 8 3l3.5 3.5"/>',
  down: '<path d="M8 3v10M4.5 9.5 8 13l3.5-3.5"/>',
  dup: '<rect x="5.5" y="5.5" width="8" height="8" rx="1.2"/><path d="M10.5 5.5V3.7a1.2 1.2 0 0 0-1.2-1.2H3.7a1.2 1.2 0 0 0-1.2 1.2v5.6a1.2 1.2 0 0 0 1.2 1.2h1.8"/>',
  del: '<path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.7 9h5.6l.7-9"/>',
  minus: '<path d="M3.5 8h9"/>',
  plus: '<path d="M8 3.5v9M3.5 8h9"/>',
  check: '<path d="M3 8.5 6.5 12 13 4.5"/>',
  split: '<path d="M8 2.5v11"/><path d="M5.5 5 3 8l2.5 3M10.5 5 13 8l-2.5 3"/>',
  title: '<path d="M3.5 3.5h9M8 3.5v9"/>',
  transition: '<rect x="2.5" y="4" width="7" height="8" rx="1"/><path d="M9.5 4h3a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-3"/>',
  panelL: '<rect x="2.5" y="3" width="11" height="10" rx="1.2"/><path d="M6.5 3v10"/>',
  panelR: '<rect x="2.5" y="3" width="11" height="10" rx="1.2"/><path d="M9.5 3v10"/>',
  full: '<path d="M2.5 6V2.5H6M10 2.5h3.5V6M13.5 10v3.5H10M6 13.5H2.5V10"/>',
  help: '<circle cx="8" cy="8" r="5.5"/><path d="M6.4 6.4a1.7 1.7 0 1 1 2.4 1.5c-.5.3-.8.6-.8 1.2M8 11h.01"/>',
  fit: '<path d="M2.5 5.5v-3h3M10.5 2.5h3v3M13.5 10.5v3h-3M5.5 13.5h-3v-3"/><path d="M5.5 8h5M5.5 8l1.5-1.5M5.5 8l1.5 1.5M10.5 8 9 6.5M10.5 8 9 9.5"/>',
  motion: '<rect x="2.5" y="4" width="8" height="8" rx="1"/><path d="m10.5 6.5 3-1.5v6l-3-1.5"/>',
  chev: '<path d="m4.5 6 3.5 3.5L11.5 6"/>',
  badge: '<path d="M2.5 11.5a5.5 5.5 0 0 1 11 0"/><path d="m8 11.5 2.5-3"/>',
};
const ico = (g) => `<svg class="g" data-g="${g}" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${GLYPH[g]}</svg>`;
// a glyph-only button: the visible label becomes the accessible name
const gb = (g, label) => ico(g) + `<span class="sr">${label}</span>`;
document.querySelectorAll("button[data-g]").forEach((b) => { b.innerHTML = gb(b.dataset.g, b.textContent.trim()); });
const vid = $("vid"), still = $("still"), cv = $("tl"), g = cv.getContext("2d");
let sel; try { sel = localStorage.getItem("reel.sel") || undefined; } catch {}
let state, t = 1, proxyKey = "", lastClip, trimOpen = 0, selN = 0;

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const cur = () => state?.trailers.find((x) => x.name === sel);
const ready = () => cur()?.proxy.state === "ready";
const clipAtT = (tr, s) => tr && [...tr.clips].reverse().find((c) => c.start <= s + 1e-6);
// Selection follows the clip, not its number: every edit remaps selN the way the op moves clips,
// and selKey (the clip's identity: kind, text, source in-point) re-finds it after undo/redo or a rebuild.
let selKey;
const clipKey = (c) => c && `${c.kind}|${c.text}|${c.from ?? ""}`;
function pick(n) { selN = n; selKey = clipKey(cur()?.clips[n - 1]); }
function remapSel(b, len) {
  const s = selN; if (!s) return s;
  if (b.op === "move") { if (s === b.n) return b.to; const r = s > b.n ? s - 1 : s; return r >= b.to ? r + 1 : r; }
  if (b.op === "delete") return s === b.n ? Math.min(s, len - 1) : s > b.n ? s - 1 : s;
  if (b.op === "duplicate" || b.op === "split") return s === b.n ? s + 1 : s > b.n ? s + 1 : s;
  if (b.op === "insert") return s >= b.at ? s + 1 : s;
  return s;
}
function reconcileSel(tr) {
  if (!selN || !tr || !selKey) return;
  if (clipKey(tr.clips[selN - 1]) === selKey) return;
  let best = 0;
  for (const c of tr.clips) if (clipKey(c) === selKey && (!best || Math.abs(c.n - selN) < Math.abs(best - selN))) best = c.n;
  if (best) selN = best; else pick(Math.min(selN, tr.clips.length));
}
const selected = () => { const tr = cur(); return tr?.clips.find((c) => c.n === selN) ?? clipAtT(tr, t); };
const canEdit = () => !!state?.editable && !!cur() && !cur().error;

// ---------------------------------------------------------------- picture
// The proxy video plays with sound; while it isn't ready (or when stepping), the server's exact
// composed frame is shown instead.
// While scrubbing, cheap 240 px frames (one request in flight, the newest wins); the exact
// 960 px frame when the finger lifts.
let stillTimer, fastBusy = false, fastWant;
const frameUrl = (tr, w) => `/api/frame?name=${encodeURIComponent(tr.name)}&t=${t.toFixed(4)}&w=${w}&v=${state.version}`;
function showStill(fast) {
  const tr = cur(); if (!tr || tr.error) return;
  clearTimeout(stillTimer);
  $("stage").classList.add("still");
  if (fast) {
    fastWant = frameUrl(tr, 240);
    if (!fastBusy) { fastBusy = true; still.src = fastWant; fastWant = undefined; }
    return;
  }
  fastWant = undefined;
  stillTimer = setTimeout(() => { still.src = frameUrl(tr, 960); }, 40);
}
still.onload = still.onerror = () => { fastBusy = false; if (fastWant) { fastBusy = true; still.src = fastWant; fastWant = undefined; } };
function seek(nt, exact, fast) {
  const tr = cur(); if (!tr) return;
  t = Math.max(0, Math.min(tr.dur - 1 / tr.fps, nt));
  if (ready() && !exact && !fast) { vid.currentTime = t; $("stage").classList.remove("still"); }
  else showStill(fast);
  draw();
}
// Play intent, not vid.paused, is the truth: the proxy can be swapped or re-rendering at any moment.
// (Old bug: toggle() called setShuttle(0), which paused, then read vid.paused === true and played again,
// so "pause" restarted playback; and while the proxy re-rendered the button did nothing at all.)
let wantPlay = false, stillPlay;
const playLabel = () => { $("play").innerHTML = wantPlay ? gb("pause", "pause") : gb("play", "play"); $("stage").classList.toggle("playing", wantPlay); };
function startPlay() {
  clearInterval(stillPlay); stillPlay = undefined;
  const tr = cur(); if (!tr) return;
  if (t >= tr.dur - 2 / tr.fps) t = 0;
  if (ready()) {
    vid.playbackRate = 1; vid.currentTime = t; $("stage").classList.remove("still");
    vid.play().catch((e) => { if (e.name !== "AbortError") { wantPlay = false; playLabel(); } });
  } else {
    // still-frame mode (proxy re-rendering): step exact frames until the proxy is back
    const t0 = performance.now(), s0 = t;
    stillPlay = setInterval(() => { const tr = cur(); if (!tr) return; const nt = s0 + (performance.now() - t0) / 1000; if (nt >= tr.dur) { stopPlay(); return; } seek(nt, true, true); }, 120);
  }
}
function stopPlay() { wantPlay = false; clearInterval(stillPlay); stillPlay = undefined; vid.pause(); playLabel(); if (!ready()) showStill(); }
function toggle() {
  if (!cur()) return;
  clearInterval(revTimer); shuttle = 0;
  if (wantPlay) stopPlay(); else { wantPlay = true; playLabel(); startPlay(); }
}
vid.ontimeupdate = () => { if (!vid.paused) { t = vid.currentTime; draw(); } };
vid.onended = () => stopPlay();
$("play").onclick = toggle;
$("stage").addEventListener("click", (e) => { if (e.target.closest("button, a, input, .chip")) return; toggle(); });   // tap the picture = play/pause
// Space on a focused button would also "click" it on keyup and toggle twice
addEventListener("keyup", (e) => { if (e.key === " " && e.target.tagName === "BUTTON") e.preventDefault(); });

// J/K/L shuttle: L plays forward (again = faster), J plays backward (stepped stills), K stops.
let shuttle = 0, revTimer;
function setShuttle(s) {
  shuttle = s; clearInterval(revTimer);
  if (s > 0 && ready()) { wantPlay = true; playLabel(); vid.playbackRate = s; vid.currentTime = t; $("stage").classList.remove("still"); vid.play().catch(() => {}); }
  else if (s > 0) { if (!wantPlay) toggle(); }
  else if (s < 0) {
    if (wantPlay) stopPlay(); vid.pause();
    revTimer = setInterval(() => { if (t <= 0) return setShuttle(0); seek(t + s * 0.1, !ready()); }, 100);
  } else if (wantPlay) stopPlay(); else vid.pause();
}

// ---------------------------------------------------------------- timeline: view, zoom, thumbnails
const PAD = 8, RULER = 16, CY = 20;
let zoom = 1, view0 = 0;
const CH = () => (cv.clientHeight >= 160 || (cv.clientHeight >= 100 && !cur()?.music) ? 70 : cv.clientHeight >= 140 ? 60 : 44);
const pps = () => ((cv.clientWidth - PAD * 2) / cur().dur) * zoom;
const visDur = () => cur().dur / zoom;
const clampView = () => { const tr = cur(); if (tr) view0 = Math.max(0, Math.min(tr.dur - visDur(), view0)); };
const xOf = (s) => PAD + (s - view0) * pps();
const tOf = (px) => view0 + (px - PAD) / pps();
function zoomAt(f, px) {
  const tr = cur(); if (!tr?.dur) return;
  const at = tOf(px ?? xOf(t));
  zoom = Math.max(1, Math.min(40, zoom * f));
  view0 = at - (( px ?? xOf(t)) - PAD) / pps();
  clampView(); draw();
}
$("zoomin").onclick = () => zoomAt(1.6);
$("zoomout").onclick = () => zoomAt(1 / 1.6);
function zoomFit() { zoom = 1; view0 = 0; clampView(); draw(); }
$("zoomfit").onclick = zoomFit;
// Keep the playhead in view while playing.
function follow() {
  if (zoom === 1) return;
  if (t < view0 || t > view0 + visDur()) { view0 = t - visDur() * 0.1; clampView(); }
}

const thumbs = new Map(), byText = new Map();
function thumb(tr, c) {
  const k = `${tr.name}|${state.version}|${c.n}`;
  if (thumbsLocal) return byText.get(`${tr.name}|${c.text}`) ?? null;
  let im = thumbs.get(k);
  if (!im) {
    if (thumbs.size > 200) thumbs.clear();
    im = new Image();
    im.onload = () => { byText.set(`${tr.name}|${c.text}`, im); draw(); };
    im.src = `/api/frame?name=${encodeURIComponent(tr.name)}&t=${(c.start + c.dur * 0.5).toFixed(3)}&w=192&v=${state.version}`;
    thumbs.set(k, im);
  }
  // until the new picture loads, show the last one of the same clip (moves, edits) so nothing blinks
  return im.complete && im.naturalWidth ? im : byText.get(`${tr.name}|${c.text}`) ?? null;
}
const beats = (tr) => { const b = []; if (tr.bpm) for (let s = tr.beat0; s <= tr.dur + 1e-6; s += 60 / tr.bpm) b.push(s); return b; };
function snap(s, skip) {
  const tr = cur(), lim = 8 / pps();
  let best = s, d = lim;
  const cand = [...beats(tr), t];
  for (const c of tr.clips) if (c.n !== skip) cand.push(c.start, c.start + c.dur);
  for (const v of cand) if (Math.abs(v - s) < d) { d = Math.abs(v - s); best = v; }
  return { s: best, snapped: best !== s };
}

function block(x0, x1, y, h, r) {
  g.beginPath(); g.roundRect ? g.roundRect(x0, y, Math.max(1, x1 - x0), h, r) : g.rect(x0, y, Math.max(1, x1 - x0), h);
}
function draw() {
  const tr = cur(), dpr = devicePixelRatio || 1, w = cv.clientWidth, h = cv.clientHeight;
  if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
  g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
  $("time").textContent = `${t.toFixed(2)}s  frame ${tr ? Math.round(t * tr.fps) : 0}`;
  if (!tr || tr.error || !tr.dur) return;
  if (!vid.paused || shuttle) follow();
  const ch = CH(), wy = CY + ch + 6;
  g.font = "11px ui-monospace, monospace"; g.textBaseline = "alphabetic";
  // ruler + beat grid
  const bs = beats(tr);
  bs.forEach((s, b) => {
    const x = xOf(s); if (x < 0 || x > w) return;
    g.strokeStyle = `rgba(255,255,255,${b % 4 ? 0.07 : 0.22})`; g.beginPath(); g.moveTo(x, b % 4 ? 10 : 4); g.lineTo(x, h); g.stroke();
  });
  const step = [0.5, 1, 2, 5, 10, 20, 30, 60].find((s) => s * pps() > 60) ?? 60;
  g.fillStyle = "#7a7a7a";
  for (let s = Math.ceil(view0 / step) * step; s <= view0 + visDur(); s += step) g.fillText(`${+s.toFixed(1)}s`, xOf(s) + 3, 12);
  // clip blocks with thumbnails
  for (const c of tr.clips) {
    let s0 = c.start, s1 = c.start + c.dur;
    if (drag?.kind === "trim" && drag.c.n === c.n) { s0 = drag.s0; s1 = drag.s1; }
    const x0 = xOf(s0) + 1, x1 = xOf(s1) - 1;
    if (x1 < 0 || x0 > w) continue;
    const ghost = drag?.kind === "move" && drag.on && drag.c.n === c.n;
    g.save(); g.globalAlpha = ghost ? 0.3 : 1;
    block(x0, x1, CY, ch, 5); g.fillStyle = c.kind === "title" ? "#3e3e3e" : "#2e2e2e"; g.fill();
    g.save(); block(x0, x1, CY, ch, 5); g.clip();
    const im = thumb(tr, c);
    if (im) {
      const tw = ch * (im.naturalWidth / im.naturalHeight);
      for (let x = x0; x < x1; x += tw) g.drawImage(im, x, CY, tw, ch);
      g.fillStyle = "rgba(0,0,0,0.35)"; g.fillRect(x0, CY, x1 - x0, 16);
    }
    if (c.inDur) { g.fillStyle = "rgba(255,255,255,0.55)"; g.beginPath(); g.moveTo(x0, CY + ch); g.lineTo(x0 + Math.min(x1 - x0, c.inDur * pps()), CY + ch); g.lineTo(x0, CY + ch - 10); g.fill(); }
    if (c.in !== "cut" && x1 - x0 > 60) { const lbl = `${c.in} ${c.inDur.toFixed(2)}`; g.fillStyle = "rgba(0,0,0,0.6)"; g.fillRect(x0, CY + ch - 15, g.measureText(lbl).width + 16, 15); g.fillStyle = "#d8d8d8"; g.fillText(lbl, x0 + 12, CY + ch - 4); }
    if (c.badge && x1 - x0 > 40) { const bw = g.measureText(c.badge).width + 8; g.fillStyle = "#2a2a2a"; g.fillRect(x1 - bw - 3, CY + ch - 17, bw, 14); g.fillStyle = "#ffffff"; g.fillText(c.badge, x1 - bw + 1, CY + ch - 6); }
    g.fillStyle = c.kind === "title" ? "#c9a3e0" : "#8fb4d9"; g.fillRect(x0, CY, x1 - x0, 3);   // type stripe: title purple, shot blue
    g.fillStyle = "#f0f0f0"; if (x1 - x0 > 18) g.fillText(x1 - x0 > 70 ? `${c.n} ${c.text}`.slice(0, Math.floor((x1 - x0 - 6) / 7)) : String(c.n), x0 + 4, CY + 12);
    g.restore();
    const isSel = selN === c.n;
    block(x0, x1, CY, ch, 5); g.strokeStyle = isSel ? "#ffb454" : "#4a4a4a"; g.lineWidth = isSel ? 2 : 1; g.stroke(); g.lineWidth = 1;
    if (isSel && x1 - x0 > 24) { g.fillStyle = "#ffb454"; for (const hx of [x0 + 1, x1 - 7]) { block(hx, hx + 6, CY + ch / 2 - 14, 28, 3); g.fill(); } g.fillStyle = "#161616"; g.fillRect(x0 + 3.5, CY + ch / 2 - 6, 1, 12); g.fillRect(x1 - 4.5, CY + ch / 2 - 6, 1, 12); }
    g.restore();
    if (drag?.kind === "trim" && drag.c.n === c.n) { g.fillStyle = "#ffb454"; g.fillText(`${(s1 - s0).toFixed(2)}s`, Math.max(4, x0 + 4), CY + ch - 6); }
  }
  // dragged clip follows the pointer; amber line where it lands
  if (dropTo) { const lx = xOf(dropTo - 1 < tr.clips.length ? tr.clips[dropTo - 1].start : tr.dur); g.fillStyle = "#ffb454"; g.fillRect(lx - 2, CY - 8, 4, ch + 14); g.fillText(dropLabel, Math.min(w - 120, lx + 6), CY - 1); }
  if (drag?.kind === "move" && drag.on) {
    const c = drag.c, x0 = drag.x - drag.grabDx, x1 = x0 + c.dur * pps();
    g.save(); g.globalAlpha = 0.85; block(x0, x1, CY - 4, ch, 5); g.fillStyle = "#4a4a4a"; g.fill();
    const im = thumb(tr, c); if (im) { g.save(); block(x0, x1, CY - 4, ch, 5); g.clip(); g.drawImage(im, x0, CY - 4, ch * im.naturalWidth / im.naturalHeight, ch); g.restore(); }
    g.strokeStyle = "#ffb454"; g.lineWidth = 2; block(x0, x1, CY - 4, ch, 5); g.stroke(); g.restore();
    const lx = xOf(slotTime(drag.to)); g.fillStyle = "#ffb454"; g.fillRect(lx - 2, CY - 8, 4, ch + 14);
  }
  // music
  if (tr.music) {
    const y = (db) => h - 6 - Math.max(0, Math.min(1, (db + 60) / 60)) * (h - wy - 10);
    g.strokeStyle = "#7a7a7a"; g.lineWidth = 1.2; g.beginPath();
    tr.music.db.forEach((db, i) => { const x = xOf(i * tr.music.hop); i ? g.lineTo(x, y(db)) : g.moveTo(x, y(db)); });
    g.stroke(); g.lineWidth = 1;
    g.fillStyle = "#bdbdbd";
    for (const s of tr.music.hits.slice(0, 12)) { const x = xOf(s); g.beginPath(); g.moveTo(x - 4, h - 1); g.lineTo(x, h - 8); g.lineTo(x + 4, h - 1); g.fill(); }
  }
  for (const [i, n] of marks().notes.entries()) {
    g.fillStyle = "rgba(255,255,255,0.12)"; if (n.t1 != null) g.fillRect(xOf(n.t), wy, xOf(n.t1) - xOf(n.t), h - wy);
    g.fillStyle = "#d0d0d0"; g.fillText("n" + (i + 1), xOf(n.t) + 2, wy + 12);
  }
  if (drag?.kind === "note" && drag.t1 !== undefined) { g.fillStyle = "rgba(255,255,255,0.18)"; g.fillRect(xOf(Math.min(drag.t0, drag.t1)), wy, Math.abs(xOf(drag.t1) - xOf(drag.t0)), h - wy); }
  if (drag?.snapX != null) { g.strokeStyle = "rgba(255,180,84,0.6)"; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(drag.snapX, 0); g.lineTo(drag.snapX, h); g.stroke(); g.setLineDash([]); }
  // playhead
  const px = xOf(t);
  g.strokeStyle = "#ffb454"; g.lineWidth = 2; g.beginPath(); g.moveTo(px, 0); g.lineTo(px, h); g.stroke(); g.lineWidth = 1;
  g.fillStyle = "#ffb454"; g.beginPath(); g.moveTo(px - 6, 0); g.lineTo(px + 6, 0); g.lineTo(px, 8); g.fill();
  // zoom scrollbar
  if (zoom > 1) { const sw = w - PAD * 2; g.fillStyle = "#555"; g.fillRect(PAD + (view0 / tr.dur) * sw, h - 3, sw / zoom, 3); }
  const c = clipAtT(tr, t);
  if (c && c.n !== lastClip) { lastClip = c.n; renderClips(); }
  if (c) $("clip").textContent = `#${c.n}  ${c.start.toFixed(2)}–${(c.start + c.dur).toFixed(2)}s  ${c.in !== "cut" ? c.in + " " + (+c.inDur).toFixed(2) + "s · " : ""}${c.text}  ${c.loc ?? ""}`;
}
// Where clip slot `to` (1-based, after removing the dragged clip) starts, for the drop marker.
function slotTime(to) {
  const rest = cur().clips.filter((c) => c.n !== drag.c.n);
  return to - 1 < rest.length ? rest[to - 1].start : cur().dur;
}

// ---------------------------------------------------------------- timeline: pointer editing
let drag, press, dropTo = 0, dropLabel = "";
/** Insert slot (1-based) for a page x over the timeline, or 0 when not over it. */
function slotAt(clientX, clientY) {
  const r = cv.getBoundingClientRect(), tr = cur();
  if (!tr?.dur || clientX < r.left || clientX > r.right || clientY < r.top - 20 || clientY > r.bottom + 10) return 0;
  const s = tOf(clientX - r.left);
  return tr.clips.filter((c) => c.start + c.dur / 2 < s).length + 1;
}
const pointers = new Map();
let pinch;
function hit(x, y, touch) {
  const tr = cur(); if (!tr?.dur) return;
  if (y < CY - 2 || y > CY + CH() + 2) return;
  const c = tr.clips.find((c) => x >= xOf(c.start) && x < xOf(c.start + c.dur));
  if (!c) return;
  const x0 = xOf(c.start), x1 = xOf(c.start + c.dur), e = Math.min(touch ? 20 : 10, (x1 - x0) / 3);
  return { c, edge: x - x0 < e ? "left" : x1 - x < e ? "right" : null };
}
cv.addEventListener("pointerdown", (e) => {
  if (!cur()?.dur) return;
  closeMenu();
  pointers.set(e.pointerId, e.offsetX);
  cv.setPointerCapture(e.pointerId);
  if (pointers.size === 2) {
    // two fingers: pinch zoom, cancel anything else
    clearTimeout(press); drag = undefined;
    const [a, b] = [...pointers.values()];
    pinch = { d: Math.abs(a - b) || 1, z: zoom, mid: (a + b) / 2, t: tOf((a + b) / 2) };
    return;
  }
  if (e.button === 2) return;
  const h = hit(e.offsetX, e.offsetY, e.pointerType === "touch");
  setShuttle(0); if (wantPlay) stopPlay();
  if (h && canEdit()) {
    pick(h.c.n); renderClips();
    if (h.edge) drag = { kind: "trim", c: h.c, edge: h.edge, s0: h.c.start, s1: h.c.start + h.c.dur, x: e.offsetX };
    else drag = { kind: "move", c: h.c, x0: e.offsetX, x: e.offsetX, grabDx: e.offsetX - xOf(h.c.start), on: false, to: h.c.n };
    if (e.pointerType !== "mouse") press = setTimeout(() => { const d = drag; drag = undefined; draw(); if (d) openMenu(d.c, e.clientX, e.clientY); }, 520);
    draw();
  } else if (h) { pick(h.c.n); seek(h.c.start + Math.min(0.5, h.c.dur / 2), true); showTab("clip"); renderClips(); }
  else { const s = tOf(e.offsetX); drag = { kind: e.shiftKey ? "note" : "scrub", t0: s }; seek(s, true, true); }
});
cv.addEventListener("pointermove", (e) => {
  if (pointers.has(e.pointerId)) pointers.set(e.pointerId, e.offsetX);
  if (pinch && pointers.size === 2) {
    const [a, b] = [...pointers.values()];
    zoom = Math.max(1, Math.min(40, pinch.z * (Math.abs(a - b) || 1) / pinch.d));
    view0 = pinch.t - ((a + b) / 2 - PAD) / pps(); clampView(); draw();
    return;
  }
  if (!drag) {
    const h = hit(e.offsetX, e.offsetY, false);
    cv.style.cursor = !h || !canEdit() ? "crosshair" : h.edge ? "ew-resize" : "grab";
    return;
  }
  const s = tOf(e.offsetX);
  if (drag.kind === "scrub") seek(s, true, true);
  else if (drag.kind === "note") { drag.t1 = s; seek(s, true, true); }
  else if (drag.kind === "trim") {
    clearTimeout(press);
    const c = drag.c, fps = cur().fps, sn = snap(s, c.n);
    drag.snapX = sn.snapped ? xOf(sn.s) : null;
    if (drag.edge === "right") drag.s1 = Math.max(c.start + 1 / fps, sn.s);
    else {
      const minStart = c.kind === "shot" ? c.start - (c.from ?? 0) : -Infinity;
      drag.s0 = Math.max(minStart, Math.min(c.start + c.dur - 1 / fps, sn.s));
    }
    draw();
  } else if (drag.kind === "move") {
    drag.x = e.offsetX;
    if (!drag.on && Math.abs(e.offsetX - drag.x0) > 6) { drag.on = true; clearTimeout(press); cv.style.cursor = "grabbing"; }
    if (drag.on) {
      const mid = tOf(drag.x - drag.grabDx) + drag.c.dur / 2;
      const rest = cur().clips.filter((c) => c.n !== drag.c.n);
      drag.to = rest.filter((c) => c.start + c.dur / 2 < mid).length + 1;
      // scroll the zoomed view near the edges
      if (zoom > 1 && (e.offsetX < 30 || e.offsetX > cv.clientWidth - 30)) { view0 += (e.offsetX < 30 ? -1 : 1) * visDur() * 0.02; clampView(); }
      draw();
    }
  }
});
function endPointer(e, cancel) {
  pointers.delete(e.pointerId);
  if (pinch) { if (pointers.size < 2) pinch = undefined; return; }
  clearTimeout(press);
  const d = drag; drag = undefined;
  if (d && (d.kind === "scrub" || d.kind === "note")) seek(t, true);
  if (!d || cancel) return draw();
  if (d.kind === "note" && d.t1 !== undefined && Math.abs(d.t1 - d.t0) > 0.05) addNote(Math.min(d.t0, d.t1), Math.max(d.t0, d.t1));
  else if (d.kind === "trim") {
    const c = d.c, s0 = d.s0, s1 = d.s1;
    if (Math.abs(s0 - c.start) > 1e-4 || Math.abs(s1 - (c.start + c.dur)) > 1e-4) {
      const body = { op: "trim", n: c.n, dur: +(s1 - s0).toFixed(4) };
      if (c.kind === "shot" && Math.abs(s0 - c.start) > 1e-4) body.from = +Math.max(0, (c.from ?? 0) + (s0 - c.start)).toFixed(4);
      edit(body);
    }
  } else if (d.kind === "move") {
    if (d.on && d.to !== d.c.n) edit({ op: "move", n: d.c.n, to: d.to });
    else if (!d.on) { seek(d.c.start + Math.min(0.5, d.c.dur / 2), true); showTab("clip"); }
  }
  draw();
}
cv.addEventListener("pointerup", (e) => endPointer(e));
cv.addEventListener("pointercancel", (e) => endPointer(e, true));
cv.addEventListener("contextmenu", (e) => {
  e.preventDefault();
  const h = hit(e.offsetX, e.offsetY, false);
  if (h) { pick(h.c.n); renderClips(); draw(); openMenu(h.c, e.clientX, e.clientY); }
});
cv.addEventListener("wheel", (e) => {
  if (!cur()?.dur) return;
  if (e.ctrlKey || e.metaKey) { e.preventDefault(); zoomAt(Math.exp(-e.deltaY * 0.01), e.offsetX); }
  else if (zoom > 1) { e.preventDefault(); view0 += ((Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) / pps()); clampView(); draw(); }
}, { passive: false });
addEventListener("resize", () => { placeMedia(); draw(); });
if (window.ResizeObserver) new ResizeObserver(() => draw()).observe(cv);   // panel and sheet changes resize the canvas without a window resize

// ---------------------------------------------------------------- clip menu (right-click / long-press)
const menu = $("menu");
function openMenu(c, x, y) {
  if (!canEdit()) return;
  const inside = t > c.start + 1 / cur().fps && t < c.start + c.dur - 1 / cur().fps;
  const items = [
    ["trim…", "trim", "Open exact trim fields for this clip in the inspector", () => { trimOpen = c.n; showTab("clips"); openSheet(); renderClips(); }],
    ...(c.kind === "title" ? [["edit title…", "title", "Change this title's text, sub line and length", () => openInspector(c.n)]] : []),
    ["transition…", "transition", `Pick the transition into this clip (now: ${c.in}${c.inDur ? " " + c.inDur.toFixed(2) + "s" : ""})`, () => openInspector(c.n)],
    [c.badge === "10x" ? "badge: 10x → 1x" : c.badge === "1x" ? "badge: 1x → off" : "badge: off → 10x", "badge", "Cycle the corner speed badge drawn over this clip: 10x, 1x, off", () => edit({ op: "badge", n: c.n, badge: c.badge === "10x" ? "1x" : c.badge === "1x" ? null : "10x" }, `clip ${c.n} badge ${c.badge === "10x" ? "1x" : c.badge === "1x" ? "off" : "10x"}`)],
    ["duplicate", "dup", "Put a copy of this clip right after it", () => edit({ op: "duplicate", n: c.n })],
    ["split at playhead", "split", inside ? "Cut this clip in two at the playhead" : "Move the playhead inside this clip to split it", () => edit({ op: "split", n: c.n, at: +(t - c.start).toFixed(4) }), !inside],
    ["move earlier", "up", "Swap this clip with the one before it (Alt-↑)", () => edit({ op: "move", n: c.n, to: c.n - 1 }), c.n === 1],
    ["move later", "down", "Swap this clip with the one after it (Alt-↓)", () => edit({ op: "move", n: c.n, to: c.n + 1 }), c.n === cur().clips.length],
    ["delete", "del", "Remove this clip from the edit (Delete). Undo brings it back", () => edit({ op: "delete", n: c.n }), cur().clips.length === 1, "del"],
  ];
  menu.innerHTML = `<div class="mh">clip ${c.n} · ${esc(c.text).slice(0, 28)}</div>`;
  for (const [label, g, tip, fn, off, cls] of items) {
    const b = document.createElement("button");
    b.innerHTML = ico(g) + `<span>${esc(label)}</span>`; b.title = tip; b.disabled = !!off; if (cls) b.className = cls;
    b.onclick = () => { closeMenu(); fn(); };
    menu.appendChild(b);
  }
  menu.classList.add("open");
  const r = menu.getBoundingClientRect();
  menu.style.left = Math.max(8, Math.min(innerWidth - r.width - 8, x)) + "px";
  menu.style.top = Math.max(8, Math.min(innerHeight - r.height - 8, y - r.height - 10)) + "px";
}
function closeMenu() { menu.classList.remove("open"); }
addEventListener("pointerdown", (e) => { if (!menu.contains(e.target) && e.target !== cv) closeMenu(); });

// ---------------------------------------------------------------- notes: feedback for Claude
const key = () => "reel.notes." + sel;
function marks() {
  let m; try { m = JSON.parse(localStorage.getItem(key()) || "null"); } catch {}
  return m || { notes: [], comment: "" };
}
const save = (m) => { try { localStorage.setItem(key(), JSON.stringify(m)); } catch {} };
function addNote(t0, t1) {
  const text = prompt(`Note for Claude at ${t0.toFixed(2)}s${t1 != null ? `–${t1.toFixed(2)}s` : ""}:`);
  if (!text?.trim()) return;
  const m = marks(); m.notes.push({ t: t0, t1: t1 ?? null, text: text.trim() }); save(m); renderNotes(); draw();
}
function renderNotes() {
  const m = marks();
  $("items").innerHTML = "";
  m.notes.forEach((n, i) => {
    const li = document.createElement("li");
    li.innerHTML = `<b>n${i + 1}</b><span title="Jump to this note">${n.t.toFixed(2)}s${n.t1 != null ? "–" + n.t1.toFixed(2) + "s" : ""} ${esc(n.text)}</span><button title="Remove this note">${gb("close", "remove")}</button>`;
    li.querySelector("span").onclick = () => seek(n.t, true);
    li.querySelector("button").onclick = () => { m.notes.splice(i, 1); save(m); renderNotes(); draw(); };
    $("items").appendChild(li);
  });
  $("comment").value = m.comment;
}
$("comment").oninput = () => { const m = marks(); m.comment = $("comment").value; save(m); };
$("send").onclick = async () => {
  const m = marks();
  const r = await fetch("/api/feedback", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name: sel, ...m }) });
  const j = await r.json();
  $("sent").textContent = r.ok ? `sent ${j.summary}. Tell Claude to "check the feedback".` : `failed: ${j.error}`;
};

// ---------------------------------------------------------------- keyboard
addEventListener("keydown", (e) => {
  if (/^(TEXTAREA|INPUT)$/.test(e.target.tagName) || !cur()) return;
  const tr = cur(), mod = e.ctrlKey || e.metaKey, k = e.key.toLowerCase();
  if (mod && k === "z") { e.preventDefault(); e.shiftKey ? redo() : undo(); return; }
  if (mod && k === "y") { e.preventDefault(); redo(); return; }
  if (mod) return;
  if (e.key === "Escape") { closeMenu(); if (drag) { drag = undefined; draw(); } return; }
  if (e.key === " ") { e.preventDefault(); toggle(); }
  else if (e.altKey && (e.key === "ArrowUp" || e.key === "ArrowDown")) {
    e.preventDefault();
    const c = selected(); if (!c || !canEdit()) return;
    const to = c.n + (e.key === "ArrowUp" ? -1 : 1);
    if (to >= 1 && to <= tr.clips.length) { pick(c.n); edit({ op: "move", n: c.n, to }); }
  } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") { setShuttle(0); if (wantPlay) stopPlay(); seek(Math.round(t * tr.fps) / tr.fps + (e.key === "ArrowRight" ? 1 : -1) / tr.fps, true); }
  else if (e.key === "." || e.key === ",") {
    if (wantPlay) stopPlay();
    const starts = tr.clips.map((c) => c.start);
    const nt = e.key === "." ? starts.find((s) => s > t + 1e-3) : [...starts].reverse().find((s) => s < t - 1e-3);
    if (nt !== undefined) seek(nt, true);
  } else if (k === "l") setShuttle(shuttle > 0 ? Math.min(8, shuttle * 2) : 1);
  else if (k === "k") { if (shuttle) setShuttle(0); else toggle(); }
  else if (k === "j") setShuttle(shuttle < 0 ? Math.max(-8, shuttle * 2) : -1);
  else if ((k === "i" || k === "o") && canEdit()) {
    // trim the clip under the playhead so it starts (I) or ends (O) here
    const c = clipAtT(tr, t); if (!c) return;
    const off = t - c.start;
    if (k === "o") { if (off >= 1 / tr.fps) edit({ op: "trim", n: c.n, dur: +off.toFixed(4) }, `clip ${c.n} out point set`); }
    else if (off >= 1 / tr.fps && c.dur - off >= 1 / tr.fps) {
      const body = { op: "trim", n: c.n, dur: +(c.dur - off).toFixed(4) };
      if (c.kind === "shot") body.from = +((c.from ?? 0) + off).toFixed(4);
      edit(body, `clip ${c.n} in point set`);
    }
  } else if ((e.key === "Delete" || e.key === "Backspace") && canEdit()) {
    const c = selected(); if (c && tr.clips.length > 1) { e.preventDefault(); edit({ op: "delete", n: c.n }); }
  } else if (k === "n") addNote(t);
});

// ---------------------------------------------------------------- list + tabs + sheet
function renderList() {
  $("list").innerHTML = "";
  for (const tr of state?.trailers ?? []) {
    const row = document.createElement("div");
    row.className = "row" + (tr.name === sel ? " sel" : "");
    row.title = `Open trailer ${tr.name}`;
    row.innerHTML = `<span class="nm">${esc(tr.name)}</span><span class="d">${tr.dur ? tr.dur.toFixed(1) + "s" : ""}</span>${tr.error ? '<span class="dot"></span>' : ""}`;
    row.onclick = () => { sel = tr.name; try { localStorage.setItem("reel.sel", sel); } catch {} proxyKey = ""; t = 1; zoom = 1; view0 = 0; selN = 0; update(); };
    $("list").appendChild(row);
  }
}
function showTab(name) {
  for (const b of document.querySelectorAll("#tabs button")) b.classList.toggle("on", b.dataset.tab === name);
  for (const p of document.querySelectorAll(".panel")) p.classList.toggle("on", p.id === "p-" + name);
  if (name === "music") loadMedia();
}
for (const b of document.querySelectorAll("#tabs button")) b.onclick = () => showTab(b.dataset.tab);
// Desktop shows the media bin on the left; narrower layouts keep it as a tab.
const wide = () => matchMedia("(min-width: 1100px)").matches;
function placeMedia() {
  const box = $("addbox"), want = wide() ? $("bin") : $("addsheet");
  if (box.parentElement !== want) want.appendChild(box);
  if (wide()) $("addsheet").classList.remove("open");
}
// Bottom sheet (phone/tablet portrait): swipe the handle up to open, down to close.
const openSheet = () => { if (!wide()) document.body.classList.add("sheet"); };
let sheetY;
$("grab").addEventListener("pointerdown", (e) => { sheetY = e.clientY; $("grab").setPointerCapture(e.pointerId); });
$("grab").addEventListener("pointerup", (e) => {
  if (sheetY == null) return;
  const dy = e.clientY - sheetY; sheetY = undefined;
  if (dy < -30) document.body.classList.add("sheet");
  else if (dy > 30) document.body.classList.remove("sheet");
  else document.body.classList.toggle("sheet");
});

// ---------------------------------------------------------------- edits, undo/redo, toast
const opText = (b) => ({
  motion: `clip ${b.n} motion: ${b.motion}`,
  title: `clip ${b.n} title edited`, trans: `clip ${b.n} transition: ${b.type}`, music: "music changed", badge: `clip ${b.n} badge`,
  move: `clip ${b.n} moved to ${b.to}`, delete: `clip ${b.n} deleted`, trim: `clip ${b.n} trimmed`,
  duplicate: `clip ${b.n} duplicated`, split: `clip ${b.n} split`, insert: `clip added at ${b.at}`,
})[b.op] ?? "edited";
let toastTimer;
function toast(msg, opts = {}) {
  $("toastmsg").textContent = msg;
  $("toast").classList.toggle("bad", !!opts.bad);
  $("toastundo").style.display = opts.undo ? "" : "none";
  $("toastredo").style.display = opts.redo ? "" : "none";
  $("toast").classList.add("open");
  armToast(opts.bad ? 6000 : 4000);
}
// every toast dismisses itself (the header undo/redo stay); hovering or focusing it holds it open
function armToast(ms) { clearTimeout(toastTimer); toastTimer = setTimeout(() => { if (!$("toast").matches(":hover, :focus-within")) $("toast").classList.remove("open"); else armToast(1500); }, ms); }
$("toastx").onclick = () => $("toast").classList.remove("open");
$("toastundo").onclick = () => undo();
$("toastredo").onclick = () => redo();
async function post(path, body) {
  clearInterval(revTimer); shuttle = 0;   // playback carries on through the rebuild (stills, then the new proxy)
  const r = await fetch(path, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body ?? {}) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) toast(`${path === "/api/edit" ? "edit" : path.slice(5)} failed: ${j.error ?? r.status}`, { bad: true });
  return r.ok ? j : null;
}
// Optimistic: reshape the strip at once; the server's rebuild replaces it when it lands.
let pending = 0, snapshot;
function local(body) {
  const tr = cur(); if (!tr) return;
  const cs = tr.clips.map((c) => ({ ...c })), i = body.n - 1, c = cs[i];
  if (body.op === "move" && c) { cs.splice(i, 1); cs.splice(Math.max(0, Math.min(cs.length, body.to - 1)), 0, c); }
  else if (body.op === "delete" && c) cs.splice(i, 1);
  else if (body.op === "duplicate" && c) cs.splice(i + 1, 0, { ...c });
  else if (body.op === "split" && c) { const a = { ...c, dur: body.at }, b = { ...c, dur: c.dur - body.at, in: "cut", inDur: 0, from: c.from != null ? c.from + body.at * (c.speed ?? 1) : c.from }; cs.splice(i, 1, a, b); }
  else if ((body.op === "trim" || body.op === "title") && c) { if (body.dur) c.dur = body.dur; if (body.from != null) c.from = body.from; if (body.text) c.text = `title "${body.text}"`; }
  else if (body.op === "insert") cs.splice(Math.max(0, Math.min(cs.length, body.at - 1)), 0, { kind: "shot", text: `shot ${body.file}`, dur: body.dur, in: "cut", inDur: 0, start: 0 });
  else return;
  let s = 0; cs.forEach((x, k) => { x.n = k + 1; x.start = s; s += x.dur; });
  snapshot ??= JSON.stringify(state);
  tr.clips = cs; tr.dur = s; tr.local = true;
  thumbsLocal = true;
  renderClips(); draw();
}
let thumbsLocal = false;
let queued = 0, queuedAt = 0;
function chip() {
  const tr = cur(), p = tr?.proxy, el = $("rchip");
  // edits made while the preview re-renders queue up: count them so a run of quick edits isn't one vague "saving…"
  if (p?.state === "ready" && !pending && p.version > queuedAt) queued = 0;
  const n = pending + queued, eds = n === 1 ? "1 edit" : `${n} edits`;
  const rend = p?.state === "rendering" ? `rendering ${Math.round(p.progress * 100)}%` : p?.state === "waiting" ? "rendering…" : "";
  const txt = uploading ? uploading : pending ? `saving ${eds}…${rend ? " · " + rend : ""}` : rend ? (n ? `${eds} waiting · ${rend}` : rend) : "";
  el.textContent = txt; el.classList.toggle("on", !!txt);
}
async function edit(body, msg) {
  if (!canEdit()) return;
  const len = cur().clips.length;
  pending++; selN = remapSel(body, len); local(body); if (selN) selKey = clipKey(cur().clips[selN - 1]); chip();
  const v0 = state.version;
  const ok = await post("/api/edit", body);
  pending--; if (ok) { queued++; queuedAt = Math.max(queuedAt, v0); }
  if (!ok && snapshot) { state = JSON.parse(snapshot); snapshot = undefined; update(); }
  chip();
  if (ok) {
    toast(msg ?? opText(body), { undo: true });
  }
  return !!ok;
}
// undo/redo wait for edits still in flight, so they reverse the edit the user just made, in order
const idle = () => new Promise((r) => { const w = () => (pending ? setTimeout(w, 80) : r()); w(); });
async function undo() { await idle(); const j = state?.undo && (await post("/api/undo")); if (j) toast("undone", { redo: true, undo: j.undo > 0 }); }
async function redo() { await idle(); if (state?.redo && (await post("/api/redo"))) toast("redone", { undo: true }); }
$("undo").onclick = undo;
$("redo").onclick = redo;

// ---------------------------------------------------------------- inspector: clip rows (button fallback)
// Drag a clip row to reorder: by the ≡ grip at once (mouse or touch), or a touch long-press anywhere on the row.
let rowDragging, trimDraft;
function rowDrag(e, c, li) {
  if (e.button > 0 || e.target.closest("button")) return;
  const grip = !!e.target.closest(".grip"), touch = e.pointerType !== "mouse";
  if (!grip && !touch) return;
  const ul = $("clips"), d = { c, y0: e.clientY, on: false, to: 0 };
  const line = $("clipline") || Object.assign(document.createElement("div"), { id: "clipline" });
  const begin = () => { d.on = true; rowDragging = d; li.classList.add("dragging"); document.body.classList.add("rowdrag"); ul.appendChild(line); place(d.y); };
  const place = (y) => {
    const rows = [...ul.querySelectorAll("li[data-n]")];
    let k = rows.length + 1; for (const r of rows) { const q = r.getBoundingClientRect(); if (y < q.top + q.height / 2) { k = Number(r.dataset.n); break; } }
    d.to = k;
    const ref = rows.find((r) => Number(r.dataset.n) === k), ub = ul.getBoundingClientRect();
    const top = ref ? ref.getBoundingClientRect().top : rows.at(-1).getBoundingClientRect().bottom;
    line.style.top = top - ub.top + ul.scrollTop - 1 + "px"; line.style.display = "block";
  };
  d.y = e.clientY;
  const timer = !grip ? setTimeout(() => begin(), 420) : undefined;
  const mv = (ev) => {
    d.y = ev.clientY;
    if (!d.on) { if (grip && Math.abs(ev.clientY - d.y0) > 4) begin(); else if (!grip && Math.abs(ev.clientY - d.y0) > 8) end(); return; }
    ev.preventDefault(); place(ev.clientY);
  };
  const stopScroll = (ev) => { if (d.on) ev.preventDefault(); };
  const end = (ev) => {
    clearTimeout(timer); removeEventListener("pointermove", mv); removeEventListener("pointerup", end); removeEventListener("pointercancel", end); removeEventListener("touchmove", stopScroll);
    if (!d.on) return;
    li.classList.remove("dragging"); document.body.classList.remove("rowdrag"); line.style.display = "none";
    setTimeout(() => { if (rowDragging === d) rowDragging = undefined; }, 0);
    if (ev?.type !== "pointerup") return;
    const to = d.to > c.n ? d.to - 1 : d.to;
    if (to !== c.n && to >= 1) { pick(c.n); edit({ op: "move", n: c.n, to }); }
  };
  addEventListener("pointermove", mv, { passive: false }); addEventListener("pointerup", end); addEventListener("pointercancel", end);
  addEventListener("touchmove", stopScroll, { passive: false });
}
function renderClips() {
  if (rowDragging) return;   // the list is being dragged: rebuild after the drop
  renderInspector(); renderMusic();
  const tr = cur(), ul = $("clips");
  ul.innerHTML = "";
  $("undo").disabled = !state?.editable || !state.undo;
  $("redo").disabled = !state?.editable || !state.redo;
  $("edithint").textContent = state?.editable ? "Drag clips on the timeline, or use the row buttons: trim, move, duplicate, delete. Changes save to the .otio and re-render." : "Read only: serve the .otio file to edit.";
  if (!tr || tr.error) return;
  const now = clipAtT(tr, t);
  for (const c of tr.clips) {
    const li = document.createElement("li");
    if ((selN || now?.n) === c.n) li.className = "on";
    const last = c.n === tr.clips.length, ro = !state.editable;
    li.dataset.n = c.n;
    const mid = c.kind === "title" ? c.start + Math.min(c.dur * 0.6, c.dur - 0.05) : c.start + c.dur / 2;
    li.innerHTML = `<span class="grip" title="Reorder: drag this row up or down to move clip ${c.n} (touch: long-press, then drag)">≡</span><img class="th" alt="" draggable="false" src="/api/frame?name=${encodeURIComponent(tr.name)}&t=${mid.toFixed(3)}&w=160&v=${state.version}"><span class="k">${c.n}</span><span class="tx" title="Jump to clip ${c.n}">${esc(c.text)}</span><span class="d">${c.dur.toFixed(1)}s</span><span class="btns">` +
      `<button ${ro ? "disabled" : ""} title="Trim: set exact start and length">${gb("trim", "trim")}</button><button ${ro || c.n === 1 ? "disabled" : ""} title="Move earlier">${gb("up", "move earlier")}</button><button ${ro || last ? "disabled" : ""} title="Move later">${gb("down", "move later")}</button><button ${ro ? "disabled" : ""} title="Duplicate: copy right after">${gb("dup", "duplicate")}</button><button class="del" ${ro || tr.clips.length === 1 ? "disabled" : ""} title="Delete this clip (undo brings it back)">${gb("del", "delete")}</button></span>`;
    const [tb, up, dn, dup, del] = li.querySelectorAll("button");
    tb.onclick = () => { trimOpen = trimOpen === c.n ? 0 : c.n; trimDraft = undefined; renderClips(); };
    // a tap anywhere on the row body (not its buttons or grip) selects the clip and jumps to it
    li.onclick = (e) => { if (rowDragging || e.target.closest("button, .grip")) return; pick(c.n); seek(c.start + Math.min(0.5, c.dur / 2), true); renderClips(); draw(); };
    li.title = `Select clip ${c.n} and jump to it`;
    up.onclick = () => edit({ op: "move", n: c.n, to: c.n - 1 });
    dn.onclick = () => edit({ op: "move", n: c.n, to: c.n + 1 });
    dup.onclick = () => edit({ op: "duplicate", n: c.n });
    del.onclick = () => edit({ op: "delete", n: c.n });
    if (!ro) li.addEventListener("pointerdown", (e) => rowDrag(e, c, li));
    ul.appendChild(li);
    if (trimOpen === c.n) {
      const row = document.createElement("li");
      row.className = "trim";
      const shot = c.kind === "shot";
      const strip = shot && c.srcDur > 0;
      row.innerHTML = (strip ? `<div style="width:100%"><div class="strip" id="strip" title="Source filmstrip: drag the amber handles to set the in and out points, or drag the lit part to slide the clip through its source"></div><div class="striplbl"><span id="stripv0">0s</span><span id="striptxt"></span><span id="stripv1">${c.srcDur.toFixed(1)}s</span></div><div class="rowf" style="align-items:center"><button type="button" id="stripout" title="Zoom the filmstrip out to see more of the source (Ctrl-wheel or pinch on the strip also zoom)">${gb("zoomout", "zoom out")}</button><span class="hint" id="stripzoom" title="How far the filmstrip is zoomed into the source"></span><button type="button" id="stripin" title="Zoom the filmstrip in around the clip for finer handle steps">${gb("zoomin", "zoom in")}</button></div></div>` : "") +
        (shot ? `<label title="Where in the source media this clip starts">start ${stepper("tr-from", c.from ?? 0, 0.1, 0, "start in source")}</label>` : "") +
        `<label title="How long the clip plays">length ${stepper("tr-dur", c.dur, 0.1, 1 / (tr.fps || 30), "clip length")}</label><button class="primary" title="Save this trim">${gb("check", "apply")}</button>`;
      // Enter saves, Esc closes; a rejected trim reopens the form with what was typed
      const apply = async () => {
        const draft = { n: c.n, dur: $("tr-dur").value, from: shot ? $("tr-from").value : undefined };
        const body = { op: "trim", n: c.n, dur: Math.max(1 / (tr.fps || 30), Number(draft.dur) || c.dur) };
        if (shot) body.from = Number(draft.from);
        trimOpen = 0; trimDraft = undefined;
        if (!(await edit(body))) { trimOpen = c.n; trimDraft = draft; renderClips(); }
      };
      row.querySelector("button.primary").onclick = apply;
      row.addEventListener("keydown", (e) => {
        if (e.key === "Enter") { e.preventDefault(); apply(); }
        else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); trimOpen = 0; trimDraft = undefined; renderClips(); }
      });
      if (trimDraft?.n === c.n) {
        row.querySelector("#tr-dur").value = trimDraft.dur;
        if (shot && trimDraft.from != null) row.querySelector("#tr-from").value = trimDraft.from;
      }
      wireSteppers(row);
      if (strip) setTimeout(() => filmstrip(c), 0);
      ul.appendChild(row);
    }
  }
}

// ---------------------------------------------------------------- −/+ steppers (instead of spinners)
function stepper(id, v, step, min, what) {
  return `<span class="step"><button type="button" data-step="-${step}" data-for="${id}" title="Decrease the ${what} by ${step}s">${gb("minus", "less")}</button>` +
    `<input type="text" inputmode="decimal" id="${id}" value="${Number(v).toFixed(2)}" data-min="${min}" title="The ${what} in seconds"><button type="button" data-step="${step}" data-for="${id}" title="Increase the ${what} by ${step}s">${gb("plus", "more")}</button></span>`;
}
function wireSteppers(root) {
  for (const b of root.querySelectorAll("button[data-step]")) b.onclick = () => {
    const inp = $(b.dataset.for), min = Number(inp.dataset.min || 0);
    inp.value = Math.max(min, (Number(inp.value) || 0) + Number(b.dataset.step)).toFixed(2);
    inp.dispatchEvent(new Event("input"));
  };
}
// ---------------------------------------------------------------- trim filmstrip
// The strip shows a window [v0, v0 + span] of the source. It starts zoomed around the clip's range
// (so long sources give fine handle steps); −/＋, Ctrl-wheel and pinch zoom it, around the clip.
let stripZoom = {};   // span per clip, so a rebuild of the clip list keeps the filmstrip zoom
function filmstrip(c) {
  const el = $("strip"); if (!el) return;
  const W = el.clientWidth, D = c.srcDur, sp = c.speed ?? 1, fps = cur().fps || 30, n = Math.max(4, Math.round(W / 80));
  let from = Number($("tr-from").value), len = Number($("tr-dur").value) * sp;
  const zkey = `${sel}|${c.n}|${c.text}`;
  let span = stripZoom[zkey] ?? Math.min(D, Math.max(2, len * 3)), v0 = 0;
  const centre = () => { v0 = Math.max(0, Math.min(D - span, from + len / 2 - span / 2)); };
  centre();
  el.innerHTML = `<div class="frames"></div><div class="selr"></div><div class="hdl" data-h="in" title="In point: drag to change where the clip starts in its source"></div><div class="hdl" data-h="out" title="Out point: drag to change where the clip ends"></div>`;
  const fr = el.querySelector(".frames"), selr = el.querySelector(".selr"), [hin, hout] = el.querySelectorAll(".hdl");
  let lastKey = "";
  const frames = () => {
    // frames on a grid of the window, so small pans reuse cached images
    const step = span / n, key = `${v0.toFixed(2)}|${span.toFixed(3)}`;
    if (key === lastKey) return; lastKey = key;
    const k0 = Math.floor(v0 / step), out = [];
    for (let k = k0; k * step < v0 + span; k++) {
      const ts = Math.min(D - 0.01, (k + 0.5) * step);
      out.push(`<img alt="" draggable="false" src="/api/srcframe?name=${encodeURIComponent(sel)}&n=${c.n}&t=${ts.toFixed(2)}&w=160" style="left:${((k * step - v0) / span) * 100}%;width:${(step / span) * 100 + 0.3}%">`);
    }
    fr.innerHTML = out.join("");
  };
  const px = (s) => ((s - v0) / span) * W;
  const paint = () => {
    frames();
    selr.style.left = px(from) + "px"; selr.style.width = Math.max(2, px(from + len) - px(from)) + "px";
    hin.style.left = px(from) + "px"; hout.style.left = px(from + len) + "px";
    $("striptxt").textContent = `${from.toFixed(2)}–${(from + len).toFixed(2)}s`;
    $("stripv0").textContent = `${v0.toFixed(1)}s`; $("stripv1").textContent = `${(v0 + span).toFixed(1)}s`;
    stripZoom = { [zkey]: span };
    $("stripzoom").textContent = `${(D / span).toFixed(D / span < 10 ? 1 : 0)}×`;
  };
  const zoomBy = (f) => { span = Math.max(Math.min(D, 0.5), Math.min(D, span / f)); centre(); paint(); };
  $("stripin").onclick = () => zoomBy(2);
  $("stripout").onclick = () => zoomBy(0.5);
  const sync = () => { $("tr-from").value = from.toFixed(2); $("tr-dur").value = (len / sp).toFixed(2); paint(); };
  $("tr-from").oninput = () => { from = Math.max(0, Math.min(D - 1 / fps, Number($("tr-from").value) || 0)); centre(); paint(); };
  $("tr-dur").oninput = () => { len = Math.max(1 / fps, Math.min(D - from, (Number($("tr-dur").value) || 0) * sp)); paint(); };
  el.onwheel = (e) => { if (e.ctrlKey || e.metaKey) { e.preventDefault(); zoomBy(Math.exp(-e.deltaY * 0.01)); } };
  const pts = new Map(); let dr, pz;
  el.onpointerdown = (e) => {
    pts.set(e.pointerId, e.clientX); el.setPointerCapture(e.pointerId);
    if (pts.size === 2) { const [a, b] = [...pts.values()]; pz = { d: Math.abs(a - b) || 1, span }; dr = undefined; return; }
    const h = e.target.closest(".hdl")?.dataset.h ?? (e.target.closest(".selr") ? "move" : null);
    if (!h) return;
    dr = { h, x0: e.clientX, from, len }; e.preventDefault();
  };
  el.onpointermove = (e) => {
    if (pts.has(e.pointerId)) pts.set(e.pointerId, e.clientX);
    if (pz && pts.size === 2) { const [a, b] = [...pts.values()]; span = Math.max(Math.min(D, 0.5), Math.min(D, pz.span * pz.d / (Math.abs(a - b) || 1))); centre(); paint(); return; }
    if (!dr) return;
    const ds = ((e.clientX - dr.x0) / W) * span, min = 1 / fps;
    if (dr.h === "in") { const end = dr.from + dr.len; from = Math.max(0, Math.min(end - min, dr.from + ds)); len = end - from; }
    else if (dr.h === "out") len = Math.max(min, Math.min(D - dr.from, dr.len + ds));
    else from = Math.max(0, Math.min(D - dr.len, dr.from + ds));
    sync();
  };
  el.onpointerup = el.onpointercancel = (e) => { pts.delete(e.pointerId); if (pts.size < 2) pz = undefined; if (dr) { dr = undefined; centre(); paint(); } };
  paint();
}

// ---------------------------------------------------------------- add-clip picker: search, folders, preview
let mediaFiles = [], addFolder = "all", addPick;
let mediaLoaded = false;
async function loadMedia(force) {
  if (mediaLoaded && !force) return renderPicker();
  mediaLoaded = true;
  const files = await (await fetch("/api/media")).json().catch(() => []);
  audioFiles = files.filter((f) => f.audio);
  mediaFiles = files.filter((f) => !f.audio);
  renderMusic();
  renderPicker();
}
function renderPicker() {
  const dirs = ["all", ...new Set(mediaFiles.map((f) => f.dir))];
  $("addfolders").innerHTML = dirs.length > 2 ? dirs.map((d) => `<button data-d="${esc(d)}" class="${d === addFolder ? "on" : ""}" title="${d === "all" ? "Show files from every media folder" : "Show only files in " + esc(d)}">${esc(d)}</button>`).join("") : "";
  for (const b of $("addfolders").querySelectorAll("button")) b.onclick = () => { addFolder = b.dataset.d; renderPicker(); };
  const q = $("addq").value.trim().toLowerCase();
  const list = mediaFiles.filter((f) => (addFolder === "all" || f.dir === addFolder) && (!q || f.name.toLowerCase().includes(q)));
  const pk = $("picker");
  pk.innerHTML = "";
  for (const f of list) {
    const fig = document.createElement("figure");
    fig.title = `Preview ${f.name}, then insert it as a 3 s shot`;
    if (addPick && addPick.name === f.name && addPick.dir === f.dir) fig.className = "on";
    fig.innerHTML = `<img loading="lazy" alt="" draggable="false" src="/api/thumb?d=${encodeURIComponent(f.dir)}&f=${encodeURIComponent(f.name)}"><figcaption>${esc(f.dir)}/${esc(f.name)}</figcaption>`;
    fig.onclick = () => { if (binDrag?.moved) return; addPick = f; renderPicker(); preview(); };
    fig.addEventListener("pointerdown", (e) => startBinDrag(e, f, fig));
    fig.ondragstart = (e) => e.preventDefault();   // no native image drag: it swallows pointermove
    pk.appendChild(fig);
  }
  if (!addPick) $("pickhint").textContent = !state?.editable ? "Read only: serve the .otio file to add clips." : list.length ? "Tap a file to preview it, then insert." : mediaFiles.length ? "No file matches the search." : "";
  if (!addPick && state?.editable && !mediaFiles.length) $("pickhint").innerHTML = `<div class="empty">${ico("upload")}<b>No media yet</b>Drop video, images or audio anywhere on the page, or use upload.</div>`;
}
$("addq").oninput = () => renderPicker();
function preview() {
  const f = addPick, box = $("addprev"); if (!f) return;
  const now = clipAtT(cur(), t), at = now ? now.n + 1 : 1;
  const src = `/api/mediafile?d=${encodeURIComponent(f.dir)}&f=${encodeURIComponent(f.name)}`;
  const still = /\.(png|jpe?g|gif)$/i.test(f.name);
  box.innerHTML = (still ? `<img alt="" src="${src}">` : `<video muted playsinline autoplay preload="auto" src="${src}"></video>`) +
    `<div class="rowf"><span class="hint" style="flex:1">${esc(f.dir)}/${esc(f.name)}</span><button class="primary" id="addgo" title="Insert this file as a 3 s shot after clip ${at - 1 || "start"}" ${canEdit() ? "" : "disabled"}>${ico("addclip")}<span>after ${at - 1 || "start"}</span></button></div>`;
  const v = box.querySelector("video");
  if (v) {
    // play a few seconds from 40% in, on a loop
    let a = 0;
    v.onloadedmetadata = () => { a = (v.duration || 0) * 0.4; v.currentTime = a; v.play().catch(() => {}); };
    v.ontimeupdate = () => { if (v.currentTime > a + 3) v.currentTime = a; };
  }
  $("addgo").onclick = () => { edit({ op: "insert", at, file: f.name, dir: f.dir, dur: 3 }); closeAdd(); };
}
function closeAdd() { $("addsheet").classList.remove("open"); const v = $("addprev").querySelector("video"); if (v) v.pause(); if (!wide()) { addPick = undefined; $("addprev").innerHTML = `<div class="hint" id="pickhint"></div>`; } }
$("addclose").onclick = closeAdd;
$("addsheet").addEventListener("pointerdown", (e) => { if (e.target === $("addsheet")) closeAdd(); });
$("addbtn").onclick = () => { loadMedia(); if (wide()) $("addq").focus(); else $("addsheet").classList.add("open"); };
// ---------------------------------------------------------------- drag a media file onto the timeline
// Mouse: press and move. Touch: long-press, then drag (the picker sheet fades out of the way).
let binDrag;
function startBinDrag(e, f, fig) {
  if (!canEdit() || e.button > 0) return;
  binDrag = { f, x0: e.clientX, y0: e.clientY, moved: false, touch: e.pointerType !== "mouse", armed: e.pointerType === "mouse" };
  if (binDrag.touch) binDrag.timer = setTimeout(() => { if (binDrag && !binDrag.moved) { binDrag.armed = true; begin(e.clientX, e.clientY); } }, 420);
  const begin = (x, y) => {
    binDrag.moved = true;
    const gh = document.createElement("div");
    gh.className = "ghost"; gh.innerHTML = `<img alt="" src="${fig.querySelector("img").src}"><span>${esc(f.name)}</span>`;
    document.body.appendChild(gh); binDrag.ghost = gh;
    document.body.classList.add("bindrag");
    move(x, y);
  };
  const move = (x, y) => {
    if (!binDrag?.ghost) return;
    binDrag.ghost.style.left = x + 12 + "px"; binDrag.ghost.style.top = y + 12 + "px";
    dropTo = slotAt(x, y); dropLabel = dropTo ? `insert at ${dropTo}` : ""; draw();
  };
  const onMove = (ev) => {
    if (!binDrag) return;
    const far = Math.hypot(ev.clientX - binDrag.x0, ev.clientY - binDrag.y0) > 6;
    if (!binDrag.moved) {
      if (binDrag.touch && far) { clearTimeout(binDrag.timer); return end(); }   // a scroll, not a drag
      if (binDrag.armed && far) begin(ev.clientX, ev.clientY);
      return;
    }
    move(ev.clientX, ev.clientY);
  };
  const stopScroll = (ev) => { if (binDrag?.moved) ev.preventDefault(); };
  const end = (ev) => {
    removeEventListener("pointermove", onMove); removeEventListener("pointerup", end); removeEventListener("pointercancel", end);
    removeEventListener("touchmove", stopScroll);
    const d = binDrag; if (!d) return;
    clearTimeout(d.timer); d.ghost?.remove(); document.body.classList.remove("bindrag");
    const to = ev && d.moved && ev.type === "pointerup" ? slotAt(ev.clientX, ev.clientY) : 0;
    dropTo = 0; draw();
    if (to) { edit({ op: "insert", at: to, file: f.name, dir: f.dir, dur: STILL.test(f.name) ? 4 : 3 }); closeAdd(); }
    setTimeout(() => { if (binDrag === d) binDrag = undefined; }, 0);
  };
  addEventListener("pointermove", onMove); addEventListener("pointerup", end); addEventListener("pointercancel", end);
  addEventListener("touchmove", stopScroll, { passive: false });
}
const STILL = /\.(png|jpe?g|webp|bmp)$/i;

// ---------------------------------------------------------------- files from the computer: drop or pick, upload, insert
function uploadOne(file, onProgress) {
  return new Promise((ok, fail) => {
    const x = new XMLHttpRequest();
    x.open("POST", `/api/upload?f=${encodeURIComponent(file.name)}`);
    x.upload.onprogress = (e) => e.lengthComputable && onProgress(e.loaded / e.total);
    x.onload = () => { let j = {}; try { j = JSON.parse(x.responseText); } catch {} x.status === 200 ? ok(j) : fail(new Error(j.error ?? `upload failed (${x.status})`)); };
    x.onerror = () => fail(new Error("upload failed (network)"));
    x.send(file);
  });
}
let uploading = "";
async function uploadFiles(files, at) {
  if (!canEdit()) return toast("Read only: serve the .otio file to add clips.", { bad: true });
  let pos = at || (clipAtT(cur(), t)?.n ?? 0) + 1, added = 0;
  for (const [k, file] of [...files].entries()) {
    try {
      const j = await uploadOne(file, (p) => { uploading = `uploading ${k + 1}/${files.length} ${Math.round(p * 100)}%`; chip(); });
      uploading = ""; chip();
      if (/\.(wav|mp3|ogg|m4a|flac)$/i.test(j.name)) { toast(`${j.name} uploaded: pick it in the music tab`); continue; }
      await edit({ op: "insert", at: pos++, file: j.name, dir: j.dir, dur: STILL.test(j.name) ? 4 : 3 }, `${j.name} added at ${pos - 1}`);
      added++;
    } catch (e) { uploading = ""; chip(); toast(`${file.name}: ${e.message}`, { bad: true }); }
  }
  mediaLoaded = false; loadMedia();
  return added;
}
let dragDepth = 0;
const hasFiles = (e) => [...(e.dataTransfer?.types ?? [])].includes("Files");
addEventListener("dragenter", (e) => { if (!hasFiles(e)) return; dragDepth++; document.body.classList.add("filedrop"); });
addEventListener("dragleave", (e) => { if (!hasFiles(e)) return; if (--dragDepth <= 0) { dragDepth = 0; document.body.classList.remove("filedrop"); dropTo = 0; draw(); } });
addEventListener("dragover", (e) => {
  if (!hasFiles(e)) return;
  e.preventDefault(); e.dataTransfer.dropEffect = "copy";
  const s = slotAt(e.clientX, e.clientY);
  if (s !== dropTo) { dropTo = s; dropLabel = s ? `drop to insert at ${s}` : ""; draw(); }
});
addEventListener("drop", (e) => {
  if (!hasFiles(e)) return;
  e.preventDefault(); dragDepth = 0; document.body.classList.remove("filedrop");
  const at = slotAt(e.clientX, e.clientY); dropTo = 0; draw();
  uploadFiles(e.dataTransfer.files, at);
});
$("uploadbtn").onclick = () => $("upfile").click();
$("upfile").onchange = () => { const fs = [...$("upfile").files]; $("upfile").value = ""; if (fs.length) { closeAdd(); uploadFiles(fs); } };

function renderMediaHint() { if (!addPick) renderPicker(); }

// ---------------------------------------------------------------- render full (opt-in, one at a time)
function renderFull() {
  const f = state?.full, el = $("fullinfo"), b = $("renderfull");
  const busy = f && (f.state === "rendering" || f.state === "publishing");
  b.disabled = !!busy || !cur() || !!cur().error;
  if (!f) { el.textContent = ""; return; }
  if (f.state === "rendering") el.textContent = `full render ${Math.round(f.progress * 100)}%`;
  else if (f.state === "publishing") el.textContent = "publishing…";
  else if (f.state === "failed") el.innerHTML = `<span style="color:var(--bad)">full render failed: ${esc(f.error ?? "")}</span>`;
  else el.innerHTML = `${esc(f.note ?? "done")}${f.url ? ` <a href="${esc(f.url)}" target="_blank" rel="noopener" title="Open the rendered MP4 in the Screens gallery">gallery</a>` : ""}${f.video ? ` <a href="${esc(f.video)}" target="_blank" rel="noopener" title="Play the published full-resolution MP4">video</a>` : ""}${f.file ? ` <a href="/api/full?f=${encodeURIComponent(f.file)}" title="Download the full-resolution MP4">download</a>` : ""}`;
}
$("renderfull").onclick = async () => {
  if (!cur()) return;
  const r = await fetch(`/api/render?name=${encodeURIComponent(sel)}`, { method: "POST" });
  if (!r.ok) { const j = await r.json().catch(() => ({})); toast(`render failed: ${j.error ?? r.status}`, { bad: true }); }
};

// ---------------------------------------------------------------- inspector: title, transition, badge
const TRANS = [["cut", "Hard cut, no blend"], ["fade", "Cross-fade from the previous clip"], ["dip", "Dip through a colour (black) between clips"], ["flash", "A white flash on the cut"], ["wipe", "Wipe across from the previous clip"], ["slide", "The new clip slides in from a side"], ["zoom", "Zoom through into the new clip"]];
const FIRST_OK = ["cut", "flash", "dip", "slide", "zoom"];
const TDEF = { cut: 0, fade: 0.5, dip: 0.6, flash: 0.25, wipe: 0.4, slide: 0.4, zoom: 0.5 };
let draftTrans; // { n, type, version } picked but not applied yet
function foldSections(box) {
  const G2 = { "title": "title", "transition in": "transition", "camera motion": "motion", "speed badge": "badge" };
  for (const sec of box.querySelectorAll(".sec")) {
    const hd = sec.querySelector(":scope > h3"); if (!hd) continue;
    const name = hd.textContent.trim(), key = "reel.fold." + name;
    hd.insertAdjacentHTML("afterbegin", G2[name] ? ico(G2[name]) : "");
    hd.insertAdjacentHTML("beforeend", `<span class="chev">${ico("chev")}</span>`);
    hd.title = `${name}: tap to fold or unfold this section`;
    let shut = ""; try { shut = localStorage.getItem(key); } catch {}
    sec.classList.toggle("shut", !!shut);
    hd.onclick = () => { const s = sec.classList.toggle("shut"); try { localStorage.setItem(key, s ? "1" : ""); } catch {} };
  }
}
function openInspector(n) { pick(n); showTab("clip"); openSheet(); renderClips(); draw(); }
function renderInspector() {
  const box = $("insp"), tr = cur(), c = selected();
  if (!tr || tr.error || !c) { box.innerHTML = `<div class="empty">${ico("sliders")}<b>No clip selected</b>Tap a clip on the timeline or in the clip list to edit its title, transition, motion and badge.</div>`; return; }
  if (box.contains(document.activeElement) && document.activeElement.tagName === "INPUT" && box.dataset.key === `${c.n}|${state.version}`) return;
  box.dataset.key = `${c.n}|${state.version}`;
  const ro = !state.editable ? "disabled" : "";
  if (draftTrans && (draftTrans.n !== c.n || draftTrans.version !== state.version)) draftTrans = undefined;
  const ty = draftTrans?.type ?? c.in;
  let h = `<h3>clip ${c.n} <span class="hint" style="text-transform:none;letter-spacing:0">${esc(c.text)}</span></h3>`;
  if (c.kind === "title") h += `<div class="sec"><h3>title</h3>
    <label class="fld" title="The big title text">text<input type="text" id="it-text" value="${esc(c.title ?? "")}" ${ro}></label>
    <label class="fld" title="Smaller line under the title; leave empty for none">sub line<input type="text" id="it-sub" value="${esc(c.sub ?? "")}" placeholder="(none)" ${ro}></label>
    <div class="rowf"><label class="fld" title="How long the title stays on screen">length (s)${stepper("it-dur", c.dur, 0.1, 0.1, "title length")}</label>
    <button class="primary" id="it-apply" title="Save the title text, sub line and length" ${ro}>${gb("check", "apply title")}</button></div></div>`;
  h += `<div class="sec"><h3>transition in</h3><div class="seg" id="it-trans">` +
    TRANS.map(([k, tip]) => `<button data-t="${k}" class="${k === ty ? "on" : ""}" title="${tip}${c.n === 1 && !FIRST_OK.includes(k) ? " (not on the first clip)" : ""}" ${ro || (c.n === 1 && !FIRST_OK.includes(k)) ? "disabled" : ""}>${k}</button>`).join("") + `</div>
    <div class="rowf">${ty === "cut" ? "" : `<label class="fld" title="Transition length in seconds">duration (s)${stepper("it-tdur", ty === c.in ? c.inDur : TDEF[ty], 0.05, 0.01, "transition length")}</label>`}
    <label class="fld" title="Side the new clip slides in from" style="${ty === "slide" ? "" : "display:none"}">from<select id="it-dir" ${ro}>${["left", "right", "up", "down"].map((d) => `<option ${d === (c.inDir ?? "left") ? "selected" : ""}>${d}</option>`).join("")}</select></label>
    <button class="primary" id="it-tapply" title="Save the transition into this clip" ${ro}>${gb("check", "apply transition")}</button></div></div>`;
  if (c.kind === "shot") {
    const mo = draftMotion?.n === c.n ? draftMotion.m : c.motion ?? "still";
    h += `<div class="sec"><h3>camera motion</h3><div class="seg" id="it-motion">` +
      [["auto", "auto motion", "A gentle Ken Burns move (slow zoom and drift), different for each clip; the default for images"], ["still", "still", "No camera motion"], ["custom", "custom", "Set the start and end framing yourself: drag the two rectangles"]]
        .map(([v, l, tip]) => `<button data-m="${v}" class="${mo === v ? "on" : ""}" title="${tip}" ${ro}>${l}</button>`).join("") + `</div>` +
      (mo === "custom" ? `<div class="kb" id="kb" title="Drag a rectangle to move that framing; drag its corner to zoom. Grey dashed = start, amber = end"><img alt="" draggable="false" onerror="if(!this.dataset.r){this.dataset.r=1;setTimeout(()=>{this.src+='&amp;r=1'},800)}" src="/api/srcframe?name=${encodeURIComponent(sel)}&n=${c.n}&t=${((c.from ?? 0) + 0.5).toFixed(2)}&w=480"><div class="kbr" data-r="0"><span>start</span><i data-c="0" title="Drag to zoom the start framing"></i></div><div class="kbr end" data-r="1"><span>end</span><i data-c="1" title="Drag to zoom the end framing"></i></div></div>
        <button class="primary" id="it-mapply" title="Save this custom start and end framing" ${ro}>${gb("check", "apply motion")}</button>` : "") + `</div>`;
  }
  h += `<div class="sec"><h3>speed badge</h3><div class="seg" id="it-badge">` +
    [["", "off", "No badge"], ["1x", "1x", "Show a 1x badge in the top-right corner"], ["10x", "10x", "Show a 10x badge in the top-right corner (sped-up footage)"]]
      .map(([v, l, tip]) => `<button data-b="${v}" class="${(c.badge ?? "") === v ? "on" : ""}" title="${tip}" ${ro}>${l}</button>`).join("") + `</div>
    <div class="hint">A grey plate with white text, drawn over the clip in the render.</div></div>`;
  box.innerHTML = h; foldSections(box);
  wireSteppers(box);
  if (c.kind === "title") $("it-apply").onclick = () => {
    const body = { op: "title", n: c.n, dur: Number($("it-dur").value) };
    if ($("it-text").value !== c.title) body.text = $("it-text").value;
    if ($("it-sub").value !== (c.sub ?? "")) body.sub = $("it-sub").value || null;
    edit(body, `clip ${c.n} title edited`);
  };
  for (const b of box.querySelectorAll("#it-trans button")) b.onclick = () => { draftTrans = { n: c.n, type: b.dataset.t, version: state.version }; box.dataset.key = ""; renderInspector(); };
  $("it-tapply").onclick = () => {
    const body = { op: "trans", n: c.n, type: ty };
    if (ty !== "cut") body.dur = Number($("it-tdur").value);
    if (ty === "slide") body.dir = $("it-dir").value;
    draftTrans = undefined;
    edit(body, `clip ${c.n} transition: ${ty}`);
  };
  for (const b of box.querySelectorAll("#it-motion button")) b.onclick = () => {
    if (b.dataset.m === "custom") { draftMotion = { n: c.n, m: "custom" }; box.dataset.key = ""; renderInspector(); }
    else { draftMotion = undefined; edit({ op: "motion", n: c.n, motion: b.dataset.m }, `clip ${c.n} motion: ${b.dataset.m}`); }
  };
  if ($("kb")) kbEditor(c, tr);
  for (const b of box.querySelectorAll("#it-badge button")) b.onclick = () => edit({ op: "badge", n: c.n, badge: b.dataset.b || null }, `clip ${c.n} badge ${b.dataset.b || "off"}`);
}
// ---------------------------------------------------------------- custom Ken Burns: start / end framing rectangles
let draftMotion;
function kbEditor(c, tr) {
  const box = $("kb"), img = box.querySelector("img"), rects = [...box.querySelectorAll(".kbr")];
  const A = (c.srcW || 16) / (c.srcH || 9), F = tr.w / tr.h;
  box.style.aspectRatio = `${A}`;
  // visible fraction of the image at zoom 1 (cover fit)
  const fw = A > F ? F / A : 1, fh = A > F ? 1 : A / F;
  const mv = c.move ?? { zoom: [1, 1.1], x: [0.5, 0.5], y: [0.5, 0.5] };
  const st = [0, 1].map((k) => ({ z: mv.zoom[k], x: mv.x[k], y: mv.y[k] }));
  const geom = (s) => { const w = fw / s.z, h = fh / s.z; return { w, h, cx: Math.max(w / 2, Math.min(1 - w / 2, s.x)), cy: Math.max(h / 2, Math.min(1 - h / 2, s.y)) }; };
  const paint = () => rects.forEach((r, k) => { const q = geom(st[k]); Object.assign(r.style, { left: (q.cx - q.w / 2) * 100 + "%", top: (q.cy - q.h / 2) * 100 + "%", width: q.w * 100 + "%", height: q.h * 100 + "%" }); });
  let dr;
  box.onpointerdown = (e) => {
    const r = e.target.closest(".kbr"); if (!r) return;
    const k = Number(r.dataset.r), corner = !!e.target.closest("i");
    const q = geom(st[k]);
    dr = { k, corner, x0: e.clientX, y0: e.clientY, s: { ...st[k], x: q.cx, y: q.cy } };
    box.setPointerCapture(e.pointerId); e.preventDefault();
  };
  box.onpointermove = (e) => {
    if (!dr) return;
    const b = box.getBoundingClientRect(), dx = (e.clientX - dr.x0) / b.width, dy = (e.clientY - dr.y0) / b.height, s = st[dr.k];
    if (dr.corner) { const w0 = fw / dr.s.z, w = Math.max(fw / 4, Math.min(fw, w0 + dx * 2)); s.z = fw / w; }
    else { s.x = dr.s.x + dx; s.y = dr.s.y + dy; }
    const q = geom(s); s.x = q.cx; s.y = q.cy;
    paint();
  };
  box.onpointerup = box.onpointercancel = () => { dr = undefined; };
  img.onload = paint; paint();
  $("it-mapply").onclick = () => {
    const r3 = (v) => Math.round(v * 1000) / 1000;
    draftMotion = undefined;
    edit({ op: "motion", n: c.n, motion: "custom", move: { zoom: [r3(Math.max(1, st[0].z)), r3(Math.max(1, st[1].z))], x: [r3(st[0].x), r3(st[1].x)], y: [r3(st[0].y), r3(st[1].y)] } }, `clip ${c.n} custom motion`);
  };
}

// ---------------------------------------------------------------- music panel
let audioFiles = [], musicPick;
function renderMusic() {
  const box = $("musicbox"), tr = cur();
  if (!tr || tr.error) { box.innerHTML = ""; return; }
  if (box.contains(document.activeElement) && document.activeElement.type === "range") return;
  const ro = !state.editable ? "disabled" : "", curName = tr.musicSrc ?? "";
  const pick = musicPick ?? curName;
  const vol = tr.musicVol ?? 1;
  box.innerHTML = `<h3>music</h3><div class="hint" style="margin-bottom:8px">Now: ${tr.musicSrc ? esc(tr.musicSrc) + " at " + Math.round(vol * 100) + "%" : "no music"}</div>
    <div class="tracks">` +
    `<div class="trk"><button data-f="" class="pick ${pick === "" ? "on" : ""}" title="No music: pick this, then apply music to remove the track" ${ro}>none</button></div>` +
    audioFiles.map((f) => { const k = f.dir + "/" + f.name, on = prevKey === k;
      return `<div class="trk${on ? " playing" : ""}"><button class="pv" data-k="${esc(k)}" title="${on ? "Stop preview: tap again to stop listening" : "Preview: listen to " + esc(f.name) + " here, without applying it"}">${on ? gb("stop", "stop") : gb("play", "preview")}</button>` +
        `<button data-f="${esc(f.name)}" data-d="${esc(f.dir)}" class="pick ${pick === f.name ? "on" : ""}" title="Pick ${esc(f.name)}: then apply music to use it in the trailer" ${ro}>${ico("music")} ${esc(f.dir)}/${esc(f.name)}<span class="du">${f.dur ? fmtDur(f.dur) : ""}</span></button>` +
        (on ? `<input type="range" class="pseek" id="m-seek" min="0" max="1000" value="${prev.duration ? Math.round((prev.currentTime / prev.duration) * 1000) : 0}" title="Preview position: drag to jump through the track">` : "") + `</div>`; }).join("") +
    (audioFiles.length ? "" : `<div class="hint">No audio files (wav, mp3, ogg, m4a) found in the media folders.</div>`) + `</div>
    <label class="fld" title="Music volume: 100% is as recorded">volume <span id="m-vl">${Math.round(vol * 100)}%</span><input type="range" id="m-vol" title="Music volume: 100% is as recorded" min="0" max="200" step="5" value="${Math.round(vol * 100)}" ${ro}></label>
    <button class="primary" id="m-apply" title="Save the music track and volume" ${ro}>${gb("check", "apply music")}</button>`;
  for (const b of box.querySelectorAll(".tracks button.pick")) b.onclick = () => { musicPick = b.dataset.f; musicDir = b.dataset.d; renderMusic(); };
  for (const b of box.querySelectorAll(".tracks button.pv")) b.onclick = () => previewTrack(b.dataset.k);
  const sk = $("m-seek"); if (sk) sk.oninput = () => { if (prev.duration) prev.currentTime = (sk.value / 1000) * prev.duration; };
  $("m-vol").oninput = () => ($("m-vl").textContent = $("m-vol").value + "%");
  $("m-apply").onclick = () => {
    const v = Number($("m-vol").value) / 100;
    if (pick === "") { if (tr.musicSrc) edit({ op: "music", src: null }, "music removed"); musicPick = undefined; return; }
    const body = { op: "music", vol: v };
    if (pick !== curName) { const f = audioFiles.find((x) => x.name === pick && (!musicDir || x.dir === musicDir)); body.file = f.name; body.dir = f.dir; }
    musicPick = undefined;
    edit(body, pick !== curName ? `music: ${pick}` : `music volume ${Math.round(v * 100)}%`);
  };
}
let musicDir;
// One preview at a time, played in the browser; Apply stays separate.
const prev = new Audio(); prev.preload = "none";
let prevKey = "";
const fmtDur = (d) => `${Math.floor(d / 60)}:${String(Math.round(d % 60)).padStart(2, "0")}`;
function previewTrack(k) {
  if (prevKey === k) { prev.pause(); prevKey = ""; renderMusic(); return; }
  const i = k.indexOf("/"), d = k.slice(0, i), f = k.slice(i + 1);
  prev.src = `/api/mediafile?d=${encodeURIComponent(d)}&f=${encodeURIComponent(f)}`; prevKey = k;
  prev.play().catch(() => { prevKey = ""; renderMusic(); });
  renderMusic();
}
prev.onended = () => { prevKey = ""; renderMusic(); };
prev.ontimeupdate = () => { const sk = $("m-seek"); if (sk && document.activeElement !== sk && prev.duration) sk.value = Math.round((prev.currentTime / prev.duration) * 1000); };

// ---------------------------------------------------------------- build events
function update() {
  renderList();
  renderClips();
  const tr = cur(), err = state?.error ?? tr?.error;
  $("err").style.display = err ? "block" : "none";
  $("err").textContent = err ? "Build error: " + (err.message ?? err) + "\nFix the trailer file and save; the editor reloads by itself." : "";
  if (!tr) return;
  document.body.style.setProperty("--ar", `${tr.w} / ${tr.h}`);
  document.body.classList.toggle("nomusic", !tr.music);
  $("report").textContent = tr.report;
  reconcileSel(tr);
  if (selN > tr.clips.length) selN = 0;
  const p = tr.proxy;
  $("proxy").textContent = p.state === "rendering" ? `proxy ${Math.round(p.progress * 100)}%` : p.state === "ready" ? "proxy ready" : p.state === "failed" ? "proxy failed" : "proxy …";
  $("proxy").className = "pill " + (p.state === "failed" ? "bad" : p.state === "ready" ? "" : "busy");
  $("stage").classList.remove("loading");
  if (p.state === "failed" && p.error && !err) { $("err").style.display = "block"; $("err").textContent = p.error; }
  const k = `${tr.name}|${p.version}`;
  if (p.state === "ready" && proxyKey !== k) {
    proxyKey = k;
    vid.src = `/api/proxy?name=${encodeURIComponent(tr.name)}&v=${p.version}`;
    vid.onloadeddata = () => { vid.currentTime = t; $("stage").classList.remove("still"); if (wantPlay) startPlay(); };
  } else if (p.state !== "ready") { vid.pause(); if (wantPlay && !stillPlay) startPlay(); else if (!wantPlay) showStill(); }
  if (t > tr.dur) t = Math.max(0, tr.dur - 1 / tr.fps);
  chip(); renderFull();
  clampView();
  renderNotes();
  renderMediaHint();
  draw();
}

placeMedia();
loadMedia();
const es = new EventSource("/events");
es.addEventListener("build", (e) => {
  const prev = state?.version;
  state = JSON.parse(e.data); snapshot = undefined; thumbsLocal = false;
  $("file").textContent = `${state.file}  v${state.version}  ${state.ms}ms`;
  const bad = state.error ? 1 : state.trailers.filter((x) => x.error).length;
  $("status").textContent = bad ? `${bad} error${bad > 1 ? "s" : ""}` : "ok";
  $("status").className = "pill " + (bad ? "bad" : "");
  if (!sel || !state.trailers.some((x) => x.name === sel)) sel = state.trailers[0]?.name;
  if (prev !== state.version) showStill();
  update();
});
es.onerror = () => { $("status").textContent = "disconnected"; $("status").className = "pill bad"; };
// for proof scripts
window.reelViewer = { openMenuAt: (n) => { const c = cur()?.clips.find((c) => c.n === n); if (c) { const r = cv.getBoundingClientRect(); pick(n); draw(); openMenu(c, r.left + xOf(c.start + c.dur / 2), r.top + CY); } } };

// ---------------------------------------------------------------- tooltips
// One custom tooltip for everything that has a title: a bold heading and one how-to line, shown 300 ms
// after hover, at once on keyboard focus, and on touch long-press. The native title is moved to data-tip
// so the slow browser tooltip never doubles it. The timeline canvas describes the clip under the pointer.
const tipBox = Object.assign(document.createElement("div"), { id: "tip" });
tipBox.setAttribute("role", "tooltip"); document.body.appendChild(tipBox);
let tipEl, tipTimer, tipHideTimer, lpTimer, lpShown = false, tipXY;
const tipOf = (n) => n?.closest?.("[title], [data-tip]");
function tipText(el) {
  if (el.hasAttribute("title")) { if (el.title) el.dataset.tip = el.title; el.removeAttribute("title"); }
  return el.dataset.tip || "";
}
function tipParts(s) {
  const m = /^(.{2,64}?)(?::\s+|\.\s+|\s+—\s+)(.+)$/s.exec(s);
  return m ? [m[1], m[2]] : [s, ""];
}
function showTip(el, xy) {
  const s = tipText(el); if (!s) return hideTip();
  const [h, b] = tipParts(s);
  tipBox.innerHTML = `<b>${esc(h)}</b>${b ? `<span>${esc(b)}</span>` : ""}`;
  tipEl = el; tipXY = xy;
  const r = xy ? { left: xy[0] - 1, right: xy[0] + 1, top: xy[1] - 12, bottom: xy[1] + 12 } : el.getBoundingClientRect();
  const w = tipBox.offsetWidth, hh = tipBox.offsetHeight, vw = innerWidth, vh = innerHeight;
  let x = (r.left + r.right) / 2 - w / 2, y = r.bottom + 8;
  if (y + hh > vh - 8) y = r.top - hh - 8;
  x = Math.max(8, Math.min(vw - w - 8, x)); y = Math.max(8, Math.min(vh - hh - 8, y));
  tipBox.style.left = x + "px"; tipBox.style.top = y + "px";
  tipBox.classList.add("on");
}
setInterval(() => { if (tipEl && !tipEl.isConnected) hideTip(); }, 250);   // its element was re-rendered away
function hideTip() { clearTimeout(tipTimer); clearTimeout(tipHideTimer); tipBox.classList.remove("on"); tipEl = undefined; }
addEventListener("pointerover", (e) => {
  if (e.pointerType !== "mouse") return;
  const el = tipOf(e.target); if (el === tipEl) return;
  hideTip(); if (!el) return;
  tipText(el); tipEl = el;
  tipTimer = setTimeout(() => showTip(el, el === cv ? tipXY : undefined), 300);
});
addEventListener("pointerout", (e) => { if (e.pointerType === "mouse" && tipEl && !tipEl.contains(e.relatedTarget)) hideTip(); });
addEventListener("focusin", (e) => { const el = tipOf(e.target); if (el && e.target.matches(":focus-visible")) showTip(el); });
addEventListener("focusout", () => { if (!lpShown) hideTip(); });
addEventListener("scroll", hideTip, true);
addEventListener("keydown", (e) => { if (e.key === "Escape") hideTip(); });
addEventListener("pointerdown", (e) => {
  if (e.pointerType === "mouse") { hideTip(); return; }
  const el = tipOf(e.target); clearTimeout(lpTimer); lpShown = false; if (!el) return;
  const x0 = e.clientX, y0 = e.clientY;
  lpTimer = setTimeout(() => { lpShown = true; showTip(el, el === cv ? [x0, y0] : undefined); tipHideTimer = setTimeout(hideTip, 2500); }, 500);
  const cancel = (ev) => { if (ev.type !== "pointermove" || Math.hypot(ev.clientX - x0, ev.clientY - y0) > 10) { clearTimeout(lpTimer); removeEventListener("pointermove", cancel); removeEventListener("pointerup", cancel); removeEventListener("pointercancel", cancel); } };
  addEventListener("pointermove", cancel); addEventListener("pointerup", cancel); addEventListener("pointercancel", cancel);
}, true);
// a long-press that showed a tooltip is not also a tap
addEventListener("click", (e) => { if (lpShown) { lpShown = false; e.preventDefault(); e.stopPropagation(); } }, true);
cv.addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse") return;
  const h = hit(e.offsetX, e.offsetY);
  const s = h ? (h.edge ? `Trim clip ${h.c.n}: drag this edge to change where it ${h.edge === "left" ? "starts" : "ends"}` : `Clip ${h.c.n} · ${h.c.text.slice(0, 40)}: click to select, drag to move, right-click for more`) : "Timeline: click to move the playhead, drag a clip to reorder, Ctrl-wheel or pinch to zoom";
  tipXY = [e.clientX, e.clientY];
  if (cv.dataset.tip !== s) { cv.dataset.tip = s; if (tipEl === cv && tipBox.classList.contains("on")) showTip(cv, tipXY); }
});

// ---------------------------------------------------------------- layout: collapsible panels, full-screen playback
function panel(cls, on) {
  if (on === undefined) on = !document.body.classList.contains(cls);
  document.body.classList.toggle(cls, on);
  $(cls === "nobin" ? "tbin" : "tside").classList.toggle("off", on);
  try { localStorage.setItem("reel." + cls, on ? "1" : ""); } catch {}
  dispatchEvent(new Event("resize"));
}
for (const c of ["nobin", "noside"]) { let v = ""; try { v = localStorage.getItem("reel." + c); } catch {} if (v) panel(c, true); }
$("tbin").onclick = () => panel("nobin"); $("tside").onclick = () => panel("noside");
function fullScreen() {
  if (document.body.classList.contains("fakefs")) return document.body.classList.remove("fakefs");
  const st = $("stage"), d = document;
  if (d.fullscreenElement || d.webkitFullscreenElement) return (d.exitFullscreen || d.webkitExitFullscreen).call(d);
  if (st.requestFullscreen) st.requestFullscreen().catch(() => {});
  else if (st.webkitRequestFullscreen) st.webkitRequestFullscreen();
  else { try { vid.webkitEnterFullscreen(); } catch { document.body.classList.toggle("fakefs"); } }   // iPhone: video-only full screen; no metadata yet -> fill the window instead
}
$("fs").onclick = fullScreen;
addEventListener("keydown", (e) => {
  if (/^(TEXTAREA|INPUT|SELECT)$/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === "f" || e.key === "F") { e.preventDefault(); fullScreen(); }
  else if (e.key === "[") panel("nobin");
  else if (e.key === "]") panel("noside");
});

// ---------------------------------------------------------------- About popover + shortcut sheet
const pop = (id, on) => $(id).classList.toggle("open", on);
$("about").onclick = (e) => { e.stopPropagation(); pop("aboutpop", !$("aboutpop").classList.contains("open")); };
$("keysbtn").onclick = () => pop("keysheet", true); $("keysx").onclick = () => pop("keysheet", false);
addEventListener("pointerdown", (e) => { if (!$("aboutpop").contains(e.target) && e.target !== $("about")) pop("aboutpop", false); });
addEventListener("keydown", (e) => {
  if (/^(TEXTAREA|INPUT|SELECT)$/.test(e.target.tagName) || e.ctrlKey || e.metaKey) return;
  if (e.key === "?") pop("keysheet", !$("keysheet").classList.contains("open"));
  else if (e.key === "Escape") { pop("keysheet", false); pop("aboutpop", false); document.body.classList.remove("fakefs"); }
  else if (e.key === "0") zoomFit();
});
