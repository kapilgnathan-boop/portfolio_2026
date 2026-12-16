'use strict';
// ═══════════════════════════════════════════════════════════════
//  Cursor Configurator: interactive prototype for the portfolio.
//  A browser version of the desktop tool (accent-extractor-main):
//  wallpaper → accent colours → recoloured Windows cursor set →
//  previews → real .zip download. "Apply to Windows" is a demo.
//  Workspace and notes: Portfolio_Claude/cursor-configurator/.
// ═══════════════════════════════════════════════════════════════

// ── Password gate ────────────────────────────────────────────────
// Same password and session unlock as the case studies (site/script.js).
// Static-site protection only: the files can still be fetched directly.
// Keep this hash in step with CASE_STUDY_PASSWORD_HASH in site/script.js.
const CASE_STUDY_PASSWORD_HASH = '875229eec64a43481b7da1499077f988241755cbd9f0055be47715af5708c183';
const CASE_STUDY_UNLOCK_KEY = 'kg-case-studies-unlocked';

async function sha256Hex(text) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('');
}
function isUnlocked() {
  try { return sessionStorage.getItem(CASE_STUDY_UNLOCK_KEY) === CASE_STUDY_PASSWORD_HASH; } catch { return false; }
}
function gate() {
  return new Promise(resolve => {
    const lock = document.querySelector('[data-case-lock]');
    if (isUnlocked()) { resolve(); return; }
    document.title = 'Cursor Configurator prototype (locked) | Kapil Gopinathan';
    const form = lock.querySelector('[data-case-lock-form]');
    const input = form.querySelector('input');
    const error = lock.querySelector('[data-case-lock-error]');
    lock.hidden = false;
    input.focus();
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const value = input.value.trim();
      if (!value) { error.textContent = 'Enter the password to continue.'; input.setAttribute('aria-invalid', 'true'); input.focus(); return; }
      if (!window.crypto?.subtle) { error.textContent = 'This browser can’t check the password here. Try another browser.'; return; }
      if ((await sha256Hex(value)) !== CASE_STUDY_PASSWORD_HASH) {
        error.textContent = 'That password isn’t right. Try again.'; input.setAttribute('aria-invalid', 'true'); input.select(); return;
      }
      try { sessionStorage.setItem(CASE_STUDY_UNLOCK_KEY, CASE_STUDY_PASSWORD_HASH); } catch { /* private mode: this page only */ }
      lock.hidden = true;
      document.title = 'Cursor Configurator prototype | Kapil Gopinathan';
      window.scrollTo(0, 0);
      resolve();
    });
    input.addEventListener('input', () => { input.removeAttribute('aria-invalid'); error.textContent = ''; });
  });
}

// ── Cursor pack ──────────────────────────────────────────────────
const PACK_PATH = 'packs/3color/';
const PACK_FILES = ['Arrow.cur', 'Help.cur', 'AppStarting.ani', 'Wait.ani', 'Crosshair.cur', 'IBeam.cur', 'Pen.cur', 'No.cur',
  'SizeNS.cur', 'SizeWE.cur', 'SizeNWSE.cur', 'SizeNESW.cur', 'SizeAll.cur', 'UpArrow.cur', 'Hand.cur', 'Pin.cur'];

// Windows scheme roles in registry order (CURSOR_FORMAT_SPEC.md §7–8).
const ROLES = [
  { key: 'Arrow',       name: 'Normal',      label: 'Normal select',         match: ['arrow'] },
  { key: 'Help',        name: 'Help',        label: 'Help select',           match: ['help'] },
  { key: 'AppStarting', name: 'Working',     label: 'Working in background', match: ['appstarting'] },
  { key: 'Wait',        name: 'Busy',        label: 'Busy',                  match: ['wait'] },
  { key: 'Crosshair',   name: 'Precision',   label: 'Precision select',      match: ['crosshair'] },
  { key: 'IBeam',       name: 'Text',        label: 'Text select',           match: ['ibeam'] },
  { key: 'NWPen',       name: 'Pen',         label: 'Handwriting',           match: ['pen'] },
  { key: 'No',          name: 'Unavailable', label: 'Unavailable',           match: ['no'] },
  { key: 'SizeNS',      name: 'Resize ↕',    label: 'Vertical resize',       match: ['sizens'] },
  { key: 'SizeWE',      name: 'Resize ↔',    label: 'Horizontal resize',     match: ['sizewe'] },
  { key: 'SizeNWSE',    name: 'Resize ⤡',    label: 'Diagonal resize 1',     match: ['sizenwse'] },
  { key: 'SizeNESW',    name: 'Resize ⤢',    label: 'Diagonal resize 2',     match: ['sizenesw'] },
  { key: 'SizeAll',     name: 'Move',        label: 'Move',                  match: ['sizeall'] },
  { key: 'UpArrow',     name: 'Alternate',   label: 'Alternate select',      match: ['uparrow'] },
  { key: 'Hand',        name: 'Link',        label: 'Link select',           match: ['hand'] },
  { key: 'Pin',         name: 'Pin',         label: 'Location select',       match: ['pin'] },
];
const CENTRED = new Set(['Wait', 'Crosshair', 'IBeam', 'No', 'SizeNS', 'SizeWE', 'SizeNWSE', 'SizeNESW', 'SizeAll']);
const ARROW_TIP_ROLES = new Set(['Help', 'AppStarting']);

const S = {
  cursors: [],
  wallURL: null,
  palette: [],
  armedColor: null,
  scheme: { dark: '#000000', mid: '#3a3a9f', light: '#7c83ff' },
  translucent: false,
  showHotspots: false,
  selected: 'Arrow.cur',
};
const $ = id => document.getElementById(id);
const timers = [];
const sceneTimers = [];
let sceneKey = null;

function roleFor(file) {
  const base = file.replace(/\.(cur|ani)$/i, '').toLowerCase();
  return ROLES.find(r => r.match.includes(base)) || null;
}

async function loadPack() {
  S.cursors = await Promise.all(PACK_FILES.map(async file => {
    const raw = await (await fetch(PACK_PATH + file)).arrayBuffer();
    const kind = file.endsWith('.ani') ? 'ani' : 'cur';
    const c = { file, role: roleFor(file), kind, raw };
    if (kind === 'cur') {
      c.frames = [await hydratePngEntries(parseCur(raw))];
    } else {
      const ani = parseAni(raw);
      c.frames = await Promise.all(ani.frames.map(f => hydratePngEntries(f)));
      const jif = ani.aniHeader ? ani.aniHeader.iDispRate : 6;
      const order = ani.seq || c.frames.map((_, i) => i);
      c.timing = { order, rates: order.map((_, i) => (ani.rates ? ani.rates[i] : jif) * 1000 / 60) };
    }
    for (const f of c.frames) for (const e of f.entries) { e.srcHotX = e.hotX; e.srcHotY = e.hotY; }
    c.solidBg = c.frames.every(f => f.entries.every(e => e.rgba && hasSolidDarkBackground(e.rgba, e.width, e.height)));
    if (c.solidBg) for (const f of c.frames) for (const e of f.entries) e.rgba = removeDarkBackground(e.rgba, e.width, e.height);
    return c;
  }));
  fixHotspots(S.cursors);
}

// Click points: centred roles use the centre; Help and AppStarting use the
// Arrow's tip. The source pack's two .ani files point at 0,0, which is wrong.
function fixHotspots(cursors) {
  const arrow = cursors.find(c => c.role && c.role.key === 'Arrow');
  const a32 = arrow && (arrow.frames[0].entries.find(e => e.width === 32) || arrow.frames[0].entries[0]);
  for (const c of cursors) {
    if (!c.role) continue;
    let want = null, tol = 2;
    if (CENTRED.has(c.role.key)) want = (w, h) => ({ x: Math.floor(w / 2), y: Math.floor(h / 2) });
    else if (ARROW_TIP_ROLES.has(c.role.key) && a32) { want = (w, h) => ({ x: Math.round(a32.srcHotX * w / a32.width), y: Math.round(a32.srcHotY * h / a32.height) }); tol = 0.75; }
    if (!want) continue;
    const off = c.frames.some(f => f.entries.some(e => {
      const t = want(e.width, e.height), k = 32 / e.width;
      return Math.abs(e.srcHotX - t.x) * k > tol || Math.abs(e.srcHotY - t.y) * k > tol;
    }));
    if (!off) continue;
    c.hotFix = want;
    for (const f of c.frames) for (const e of f.entries) { const t = want(e.width, e.height); e.hotX = t.x; e.hotY = t.y; }
  }
}

// ── Wallpapers (drawn in code: no image files, nothing to license) ─
const WALLS = [
  { name: 'Dusk', draw(g, w, h) {
    lin(g, w, h, ['#1b1446', '#5b2a6e', '#d9684a', '#f6a65b']);
    glow(g, w * .68, h * .62, h * .5, 'rgba(255,214,140,.55)');
    disc(g, w * .68, h * .64, h * .11, '#ffd889');
    hills(g, w, h, [[.72, '#2a1740', .05], [.82, '#160d29', .08]]);
  } },
  { name: 'Lagoon', draw(g, w, h) {
    lin(g, w, h, ['#03222f', '#0a5f73', '#16a3a5', '#8be3d2']);
    for (let i = 0; i < 7; i++) waves(g, w, h, h * (.35 + i * .1), 18 + i * 4, `rgba(255,255,255,${.05 + i * .02})`, i);
  } },
  { name: 'Meadow', draw(g, w, h) {
    lin(g, w, h, ['#cfe9ff', '#e8f4ff', '#fdf3d6']);
    disc(g, w * .2, h * .24, h * .07, '#ffcf3f');
    hills(g, w, h, [[.56, '#8fd07a', .07], [.68, '#3f9a5a', .09], [.82, '#1d5c3d', .06]]);
  } },
  { name: 'Neon', draw(g, w, h) {
    g.fillStyle = '#0b0614'; g.fillRect(0, 0, w, h);
    glow(g, w * .25, h * .35, h * .7, 'rgba(255,46,136,.85)');
    glow(g, w * .78, h * .3, h * .6, 'rgba(25,227,255,.75)');
    glow(g, w * .55, h * .85, h * .6, 'rgba(123,61,255,.8)');
  } },
  { name: 'Dune', draw(g, w, h) {
    lin(g, w, h, ['#fbeed7', '#f3d3a4', '#e7a96a']);
    hills(g, w, h, [[.52, '#e39a5a', .1], [.66, '#c96f36', .12], [.82, '#8e3f22', .08]]);
  } },
  { name: 'Ember', draw(g, w, h) {
    const r = g.createRadialGradient(w * .5, h * .55, 0, w * .5, h * .55, w * .7);
    r.addColorStop(0, '#ffcf6b'); r.addColorStop(.3, '#f2611f'); r.addColorStop(.65, '#8f1a14'); r.addColorStop(1, '#1d0606');
    g.fillStyle = r; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 40; i++) disc(g, rand(i) * w, rand(i + 99) * h, 1 + rand(i + 7) * 3, `rgba(255,210,120,${.3 + rand(i + 3) * .5})`);
  } },
];
function rand(i) { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); }
function lin(g, w, h, stops) {
  const l = g.createLinearGradient(0, 0, w * .3, h);
  stops.forEach((s, i) => l.addColorStop(i / (stops.length - 1), s));
  g.fillStyle = l; g.fillRect(0, 0, w, h);
}
function glow(g, x, y, r, color) {
  const rg = g.createRadialGradient(x, y, 0, x, y, r);
  rg.addColorStop(0, color); rg.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = rg; g.fillRect(0, 0, g.canvas.width, g.canvas.height);
}
function disc(g, x, y, r, color) { g.fillStyle = color; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); }
function hills(g, w, h, layers) {
  layers.forEach(([y, color, amp], k) => {
    g.fillStyle = color; g.beginPath(); g.moveTo(0, h);
    for (let x = 0; x <= w; x += 8) g.lineTo(x, h * y + Math.sin(x / w * Math.PI * (2 + k) + k) * h * amp);
    g.lineTo(w, h); g.closePath(); g.fill();
  });
}
function waves(g, w, h, y, amp, color, k) {
  g.strokeStyle = color; g.lineWidth = 10 + k * 2; g.beginPath();
  for (let x = 0; x <= w; x += 8) g.lineTo(x, y + Math.sin(x / w * Math.PI * 3 + k) * amp);
  g.stroke();
}
function renderWall(def, w, h) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  def.draw(c.getContext('2d'), w, h);
  return c;
}

function buildWallPicker() {
  const box = $('ccWalls');
  WALLS.forEach((def, i) => {
    const full = renderWall(def, 1280, 800);
    def.url = full.toDataURL('image/jpeg', 0.86);
    def.canvas = full;
    const b = document.createElement('button');
    b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', 'false');
    b.setAttribute('aria-label', `${def.name} wallpaper`);
    b.innerHTML = `<img alt="" src="${renderWall(def, 160, 100).toDataURL('image/jpeg', 0.85)}"><span>${def.name}</span>`;
    b.onclick = () => useWall(def.url, def.canvas, b);
    box.append(b);
    if (i === 0) def.button = b;
  });
  $('ccUpload').onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    const url = URL.createObjectURL(f);
    const img = new Image();
    img.onload = () => useWall(url, img, null);
    img.src = url;
  };
}

function useWall(url, source, btn) {
  document.querySelectorAll('#ccWalls button').forEach(b => b.setAttribute('aria-checked', b === btn));
  if (S.wallURL && S.wallURL.startsWith('blob:') && S.wallURL !== url) URL.revokeObjectURL(S.wallURL);
  S.wallURL = url;
  S.palette = extractPalette(source);
  renderChips();
  if (S.palette[0]) S.scheme.light = S.palette[0].hex;
  if (S.palette[1]) S.scheme.mid = S.palette[1].hex;
  syncZones(); render();
}

function renderChips() {
  const box = $('ccChips'); box.innerHTML = '';
  for (const c of S.palette) {
    const b = document.createElement('button');
    b.type = 'button'; b.style.background = c.hex; b.title = c.hex;
    b.setAttribute('aria-label', `Colour ${c.hex}`); b.setAttribute('aria-pressed', 'false');
    b.onclick = () => {
      S.armedColor = S.armedColor === c.hex ? null : c.hex;
      box.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b && !!S.armedColor));
      document.querySelectorAll('.cc-zone').forEach(z => z.classList.toggle('is-armed', !!S.armedColor));
    };
    box.append(b);
  }
}

// ── Controls ─────────────────────────────────────────────────────
function wireControls() {
  for (const zone of ['light', 'mid', 'dark']) {
    const input = $('zone-' + zone);
    input.oninput = () => { S.scheme[zone] = input.value; syncZones(); render(); };
    input.closest('.cc-zone').addEventListener('click', e => {
      if (!S.armedColor) return;
      e.preventDefault();
      S.scheme[zone] = S.armedColor; S.armedColor = null;
      document.querySelectorAll('.cc-zone').forEach(z => z.classList.remove('is-armed'));
      $('ccChips').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', 'false'));
      syncZones(); render();
    });
  }
  const setOutline = dark => {
    S.scheme.dark = dark ? '#000000' : '#ffffff';
    $('outlineBlack').setAttribute('aria-pressed', dark);
    $('outlineWhite').setAttribute('aria-pressed', !dark);
    syncZones(); render();
  };
  $('outlineBlack').onclick = () => setOutline(true);
  $('outlineWhite').onclick = () => setOutline(false);
  $('translucent').onchange = e => { S.translucent = e.target.checked; render(); };
  $('showHotspots').onchange = e => { S.showHotspots = e.target.checked; render(); };
  $('exportBtn').onclick = exportPack;
  $('applyBtn').onclick = mockApply;
}

function syncZones() {
  for (const zone of ['light', 'mid', 'dark']) {
    $('zone-' + zone).value = S.scheme[zone];
    $('zone-' + zone).closest('.cc-zone').querySelector('code').textContent = S.scheme[zone].toUpperCase();
  }
  const A = hexToRgb(S.scheme.light), B = hexToRgb(S.scheme.dark);
  const r = contrastRatio(relLum(...A), relLum(...B));
  $('contrastNote').textContent = `Fill against outline: ${r.toFixed(1)}:1` + (r < 3 ? ' (low, so the edge may get lost)' : '');
}

// ── Rendering ────────────────────────────────────────────────────
const tf = () => (S.translucent ? 0.78 : 1);
const dpr = () => window.devicePixelRatio || 1;

function entryCanvas(entry) {
  const c = document.createElement('canvas');
  c.width = entry.width; c.height = entry.height;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(entry.width, entry.height);
  img.data.set(recolorRGBA(entry.rgba, entry.width, entry.height, S.scheme, tf()));
  ctx.putImageData(img, 0, 0);
  return c;
}

function drawEntry(canvas, entry, display, dot) {
  canvas.width = canvas.height = Math.round(display * dpr());
  canvas.style.width = canvas.style.height = display + 'px';
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr(), 0, 0, dpr(), 0, 0);
  ctx.clearRect(0, 0, display, display);
  if (!entry || !entry.rgba) return;
  ctx.imageSmoothingQuality = 'high';
  const s = display / Math.max(entry.width, entry.height);
  ctx.drawImage(entryCanvas(entry), 0, 0, entry.width * s, entry.height * s);
  if (dot) {
    ctx.fillStyle = '#ff2bd6';
    ctx.beginPath(); ctx.arc((entry.hotX + 0.5) * s, (entry.hotY + 0.5) * s, 2.5, 0, Math.PI * 2); ctx.fill();
  }
}

const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function mountCursor(canvas, c, display, { dot = false, list = timers } = {}) {
  const pick = f => bestPreviewEntry(f.entries, display * dpr());
  drawEntry(canvas, pick(c.frames[0]), display, dot);
  if (c.kind !== 'ani' || c.frames.length < 2 || reduceMotion()) return;
  let step = 0;
  const tick = () => {
    const n = c.timing.order.length;
    drawEntry(canvas, pick(c.frames[c.timing.order[step % n]]), display, dot);
    list.push(setTimeout(tick, c.timing.rates[step % n] || 100));
    step++;
  };
  tick();
}

function cssCursorFrames(c) {
  const frameUrl = f => {
    const e = f.entries.find(x => x.width === 32 && x.rgba) || bestPreviewEntry(f.entries, 32);
    return `url("${entryCanvas(e).toDataURL('image/png')}") ${e.hotX} ${e.hotY}, auto`;
  };
  if (c.kind !== 'ani' || reduceMotion()) return [frameUrl(c.frames[0])];
  const cache = c.frames.map(frameUrl);
  return c.timing.order.map(i => cache[i]);
}

const cursorByRole = key => S.cursors.find(c => c.role && c.role.key === key);
const selectedCursor = () => S.cursors.find(c => c.file === S.selected) || S.cursors[0];
const labelOf = c => `${c.role.name} — ${c.role.label}`;
function select(file) { S.selected = file; render(); }

function render() {
  timers.splice(0).forEach(clearTimeout);
  sceneTimers.splice(0).forEach(clearTimeout);
  sceneKey = null;
  if (!S.cursors.length) return;
  renderGrid();
  renderDesktop();
  renderLive();
}

function renderGrid() {
  const grid = $('grid'); grid.innerHTML = '';
  for (const c of S.cursors) {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'cc-tile' + (c.file === selectedCursor().file ? ' is-selected' : '');
    tile.setAttribute('aria-pressed', c.file === selectedCursor().file);
    tile.setAttribute('aria-label', `${labelOf(c)}. Select to preview.`);
    tile.onclick = () => select(c.file);
    const stage = document.createElement('span'); stage.className = 'cc-tile__stage';
    stage.style.backgroundImage = S.wallURL ? `url("${S.wallURL}")` : '';
    const canvas = document.createElement('canvas'); stage.append(canvas);
    mountCursor(canvas, c, 56, { dot: S.showHotspots });
    tile.style.cursor = cssCursorFrames(c)[0];
    const name = document.createElement('span'); name.className = 'cc-tile__name'; name.textContent = c.role.name;
    const role = document.createElement('span'); role.className = 'cc-tile__role'; role.textContent = c.kind === 'ani' ? `${c.role.label} · animated` : c.role.label;
    tile.append(stage, name, role);
    grid.append(tile);
  }
}

const STATE_ROLES = [['Arrow', 'Normal'], ['IBeam', 'Text'], ['Hand', 'Link'], ['Wait', 'Busy']];
function renderDesktop() {
  const c = selectedCursor();
  $('dpHeroLabel').textContent = labelOf(c);
  mountCursor($('dpHeroDark'), c, 96);
  mountCursor($('dpHeroLight'), c, 96);
  const row = $('dpStateRow'); row.innerHTML = '';
  for (const [key, name] of STATE_ROLES) {
    const sc = cursorByRole(key); if (!sc) continue;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'dp-state';
    b.setAttribute('aria-pressed', sc.file === c.file);
    const cv = document.createElement('canvas'); mountCursor(cv, sc, 40);
    b.onclick = () => select(sc.file);
    b.append(cv, Object.assign(document.createElement('span'), { textContent: name }));
    row.append(b);
  }
}

// Overlay drawn at 32 CSS px: the real size of a cursor at 100% scaling.
const SCENE_SIZE = 32;
function wireScene() {
  const stage = $('dpStage'), canvas = $('dpCursorCanvas');
  let hot = { x: 0, y: 0 };
  stage.addEventListener('mousemove', e => {
    const want = e.target.closest('[data-cursor]')?.dataset.cursor || 'Arrow';
    const c = cursorByRole(want) || cursorByRole('Arrow');
    if (!c) return;
    stage.classList.add('custom-cursor');
    if (c.file !== sceneKey) {
      sceneKey = c.file;
      sceneTimers.splice(0).forEach(clearTimeout);
      mountCursor(canvas, c, SCENE_SIZE, { list: sceneTimers });
      const e0 = c.frames[0].entries[0];
      const s = SCENE_SIZE / Math.max(e0.width, e0.height);
      hot = { x: e0.hotX * s, y: e0.hotY * s };
      $('dpReadout').textContent = c.role.name;
    }
    const r = stage.getBoundingClientRect();
    canvas.hidden = false;
    canvas.style.left = (e.clientX - r.left - hot.x) + 'px';
    canvas.style.top = (e.clientY - r.top - hot.y) + 'px';
  });
  stage.addEventListener('mouseleave', () => { canvas.hidden = true; });
  document.querySelectorAll('[data-scene]').forEach(b => b.onclick = () => {
    stage.classList.toggle('light', b.dataset.scene === 'light');
    stage.classList.toggle('dark', b.dataset.scene === 'dark');
    document.querySelectorAll('[data-scene]').forEach(x => x.setAttribute('aria-pressed', x === b));
  });
}

function renderLive() {
  const c = selectedCursor();
  const picker = $('livePicker'); picker.innerHTML = '';
  for (const pc of S.cursors) {
    const b = document.createElement('button');
    b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', pc.file === c.file);
    const cv = document.createElement('canvas'); drawEntry(cv, bestPreviewEntry(pc.frames[0].entries, 20 * dpr()), 20, false);
    b.append(cv, document.createTextNode(pc.role.name));
    b.onclick = () => select(pc.file);
    picker.append(b);
  }
  const stage = $('liveStage');
  stage.style.backgroundImage = S.wallURL ? `url("${S.wallURL}")` : '';
  const frames = cssCursorFrames(c);
  stage.style.cursor = frames[0];
  $('liveHint').textContent = `${labelOf(c)} · move your mouse here`;
  if (frames.length > 1) {
    let step = 0;
    const tick = () => {
      stage.style.cursor = frames[step % frames.length];
      timers.push(setTimeout(tick, c.timing.rates[step % c.timing.rates.length] || 100));
      step++;
    };
    tick();
  }
}

// Tabs with arrow-key support (WAI-ARIA tabs pattern).
function wireTabs() {
  const tabs = [...document.querySelectorAll('.cc-tab')];
  const show = t => {
    tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $('pane-' + x.dataset.tab).hidden = !on; });
    document.querySelectorAll('.cc-tabs__end').forEach(el => { el.hidden = el.dataset.for !== t.dataset.tab; });
  };
  tabs.forEach((t, i) => {
    t.onclick = () => show(t);
    t.onkeydown = e => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); show(n);
    };
  });
}

// ── Download (real .zip) ─────────────────────────────────────────
const schemeName = () => ($('schemeName').value || 'MyCursors').replace(/[^A-Za-z0-9 _-]/g, '').trim() || 'MyCursors';

function buildInf(scheme) {
  const dir = `%10%\\Cursors\\${scheme}`;
  const byRole = {};
  for (const c of S.cursors) byRole[c.role.key] = c.file;
  const lines = [
    `; ${scheme}: made with Cursor Configurator`, '[Version]', 'signature="$CHICAGO$"', '',
    '[DefaultInstall]', 'CopyFiles = Scheme.Cur', 'AddReg    = Scheme.Reg', '',
    '[DestinationDirs]', `Scheme.Cur = 10,"Cursors\\${scheme}"`, '', '[Scheme.Cur]', ...S.cursors.map(c => c.file), '', '[Scheme.Reg]',
  ];
  for (const r of ROLES) if (byRole[r.key]) lines.push(`HKCU,"Control Panel\\Cursors","${r.key}",0x00020000,"${dir}\\${byRole[r.key]}"`);
  lines.push(`HKCU,"Control Panel\\Cursors",,0x00000000,"${scheme}"`);
  lines.push('HKCU,"Control Panel\\Cursors","Scheme Source",0x00010001,2');
  lines.push(`HKCU,"Control Panel\\Cursors\\Schemes","${scheme}",0x00000000,"${ROLES.map(r => byRole[r.key] ? `${dir}\\${byRole[r.key]}` : '').join(',')}"`);
  return lines.join('\r\n') + '\r\n';
}

function readme(scheme) {
  return [
    `${scheme}: a Windows cursor set made with Cursor Configurator`,
    '',
    'Install',
    '1. Unzip this folder.',
    '2. Right-click install.inf and choose Install (on Windows 11: Show more options > Install).',
    '3. Open Settings > Bluetooth & devices > Mouse > Additional mouse settings > Pointers,',
    `   pick "${scheme}" in the Scheme list and select OK.`,
    '',
    'To go back, pick "Windows Default (system scheme)" in the same list.',
    '',
    `Colours: fill ${S.scheme.light}, accent ${S.scheme.mid}, outline ${S.scheme.dark}.`,
    'Each cursor has 32, 48, 64, 96 and 128 px sizes, so it stays sharp at any display scaling.',
  ].join('\r\n') + '\r\n';
}

function exportPack() {
  const scheme = schemeName();
  const out = [];
  for (const c of S.cursors) {
    let data;
    if (c.kind === 'cur') {
      data = buildCur(c.frames[0].entries.filter(e => e.rgba).map(e => ({ ...e, png: undefined, rgba: recolorRGBA(e.rgba, e.width, e.height, S.scheme, tf()) })));
    } else {
      const src = c.solidBg ? mapAniPixels(c.raw.slice(0), removeDarkBackground) : c.raw;
      data = processAni(src, S.scheme, S.translucent);
      if (c.hotFix) setAniHotspots(data, (w, h) => c.hotFix(w, h));
    }
    out.push({ name: `${scheme}/${c.file}`, data });
  }
  out.push({ name: `${scheme}/install.inf`, data: buildInf(scheme) });
  out.push({ name: `${scheme}/How to install.txt`, data: readme(scheme) });
  const a = document.createElement('a');
  const url = URL.createObjectURL(buildZip(out));
  a.href = url; a.download = `${scheme}.zip`;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
  setStatus(`Downloaded ${scheme}.zip: ${S.cursors.length} cursors with an installer.`);
}

// ── Apply to Windows (demo: changes nothing) ─────────────────────
async function mockApply() {
  const scheme = schemeName();
  const steps = [
    `Recolour ${S.cursors.length} cursors with your colours`,
    `Copy them to <code>%LOCALAPPDATA%\\Microsoft\\Windows\\Cursors\\${scheme}\\</code>`,
    `Point ${S.cursors.length} cursor roles at the new files <code>HKCU\\Control Panel\\Cursors</code>`,
    `Save “${scheme}” as a cursor scheme`,
    `Tell Windows to reload its cursors <code>SystemParametersInfo(SPI_SETCURSORS)</code>`,
  ];
  const list = $('applySteps');
  list.innerHTML = steps.map(s => `<li><span>${s}</span></li>`).join('');
  $('applyResult').textContent = '';
  const dlg = $('applyDialog'); dlg.showModal();
  const wait = ms => new Promise(r => setTimeout(r, reduceMotion() ? 60 : ms));
  for (const li of list.children) {
    if (!dlg.open) return;
    li.className = 'is-doing'; await wait(520); li.className = 'is-done';
  }
  $('applyResult').textContent = `Done, in the desktop app “${scheme}” would now be your cursor. In this browser demo nothing on your computer changed; use Download set to get the files.`;
}

function setStatus(msg) { $('status').textContent = msg; }

// Back link: to the page the visitor came from on this site (case study or
// quick preview); the default in the HTML is the case study.
function wireBackLinks() {
  let from = null;
  try { from = document.referrer ? new URL(document.referrer) : null; } catch { /* ignore */ }
  if (!from || from.origin !== location.origin || !/\/showcase\.html$/.test(from.pathname)) return;
  document.querySelectorAll('[data-cc-back]').forEach(a => {
    a.href = from.href;
    a.querySelector('[data-cc-back-label]').textContent = 'BACK TO THE PROJECT';
  });
}

// ── Start ────────────────────────────────────────────────────────
(async () => {
  wireBackLinks();
  await gate();
  $('cc').hidden = false;
  // Touch screens have no pointer to swap: show the tiles and recolouring only.
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) {
    $('ccTouchNote').hidden = false;
    document.querySelector('.cc-tabs').hidden = true;
  }
  wireControls(); wireTabs(); wireScene();
  buildWallPicker();
  setStatus('Loading the cursor set…');
  try {
    await loadPack();
    setStatus('');
    const first = WALLS[0];
    useWall(first.url, first.canvas, first.button);
  } catch (err) {
    console.error(err);
    setStatus('The cursor set couldn’t load. Refresh the page to try again.');
  }
})();
