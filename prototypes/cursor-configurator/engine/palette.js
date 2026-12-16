'use strict';
// ═══════════════════════════════════════════════════════════════
//  PALETTE — pick up to 3 accent colours from a photo
//  Ported from accent-extractor-main/renderer.js (K-means++, k=20,
//  scored on contrast, saturation, luminance and coverage, then
//  spread by hue). See docs/electron-architecture-brief.md §6.
// ═══════════════════════════════════════════════════════════════

function srgbLin(c) { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
function relLum(r, g, b) { return 0.2126 * srgbLin(r) + 0.7152 * srgbLin(g) + 0.0722 * srgbLin(b); }
function contrastRatio(la, lb) { const h = Math.max(la, lb), l = Math.min(la, lb); return (h + 0.05) / (l + 0.05); }
function hslOf(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), li = (mx + mn) / 2;
  let h = 0, s = 0;
  if (mx !== mn) {
    const d = mx - mn; s = li > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    if (mx === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
    else if (mx === g) h = ((b - r) / d + 2) / 6;
    else h = ((r - g) / d + 4) / 6;
  }
  return { h: h * 360, s, l: li };
}
function toHex(r, g, b) { return '#' + [r, g, b].map(v => Math.round(v).toString(16).padStart(2, '0')).join(''); }
function hueDist(a, b) { const d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; }
function distSq(a, b) { const dr = a[0] - b[0], dg = a[1] - b[1], db = a[2] - b[2]; return dr * dr + dg * dg + db * db; }

function kMeansPP(pixels, k, maxIter = 16) {
  const cents = [[...pixels[Math.floor(Math.random() * pixels.length)]]];
  while (cents.length < k) {
    let total = 0; const w = new Float64Array(pixels.length);
    for (let i = 0; i < pixels.length; i++) {
      let m = Infinity; for (const c of cents) m = Math.min(m, distSq(pixels[i], c));
      w[i] = m; total += m;
    }
    let rnd = Math.random() * total, pushed = false;
    for (let i = 0; i < pixels.length; i++) { rnd -= w[i]; if (rnd <= 0) { cents.push([...pixels[i]]); pushed = true; break; } }
    if (!pushed) cents.push([...pixels[pixels.length - 1]]);
  }
  const asgn = new Int32Array(pixels.length);
  for (let iter = 0; iter < maxIter; iter++) {
    let changed = false;
    for (let i = 0; i < pixels.length; i++) {
      let best = 0, bd = Infinity;
      for (let c = 0; c < k; c++) { const d = distSq(pixels[i], cents[c]); if (d < bd) { bd = d; best = c; } }
      if (asgn[i] !== best) { asgn[i] = best; changed = true; }
    }
    if (!changed) break;
    const sums = Array.from({ length: k }, () => [0, 0, 0, 0]);
    for (let i = 0; i < pixels.length; i++) { const s = sums[asgn[i]]; s[0] += pixels[i][0]; s[1] += pixels[i][1]; s[2] += pixels[i][2]; s[3]++; }
    for (let c = 0; c < k; c++) { const n = sums[c][3]; if (n) cents[c] = [sums[c][0] / n, sums[c][1] / n, sums[c][2] / n]; }
  }
  const counts = new Array(k).fill(0); asgn.forEach(a => counts[a]++);
  return cents.map((c, i) => ({ r: Math.round(c[0]), g: Math.round(c[1]), b: Math.round(c[2]), weight: counts[i] / pixels.length }));
}

// img: a loaded HTMLImageElement or ImageBitmap. Returns up to 3 colour objects ({hex, ...}).
function extractPalette(img) {
  const MAX = 280;
  const iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
  const scale = Math.min(1, MAX / Math.max(iw, ih, 1));
  const w = Math.max(1, Math.round(iw * scale)), h = Math.max(1, Math.round(ih * scale));
  const canvas = document.createElement('canvas'); canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, w, h);
  const { data } = ctx.getImageData(0, 0, w, h);
  const pixels = [];
  for (let i = 0; i < data.length; i += 16) { if (data[i + 3] >= 200) pixels.push([data[i], data[i + 1], data[i + 2]]); }
  if (pixels.length < 20) return [];

  const scored = kMeansPP(pixels, 20, 14).map(c => {
    const { r, g, b, weight } = c; const L = relLum(r, g, b); const hsl = hslOf(r, g, b);
    if (hsl.s < 0.15 || hsl.l < 0.07 || hsl.l > 0.93) return null;
    const score = Math.min(1, Math.min(contrastRatio(L, 0), contrastRatio(L, 1)) / 7) * 0.40
      + Math.pow(Math.max(0, (hsl.s - 0.15) / 0.85), 0.65) * 0.30
      + Math.exp(-Math.pow((L - 0.18) / 0.22, 2)) * 0.20
      + Math.pow(Math.min(weight, 0.15) / 0.15, 0.5) * 0.10;
    return { r, g, b, weight, score, h: hsl.h, s: hsl.s, l: hsl.l, L, hex: toHex(r, g, b) };
  }).filter(Boolean).sort((a, b) => b.score - a.score);

  const sel = scored.length ? [scored[0]] : [];
  for (const c of scored.slice(1)) {
    if (sel.length >= 3) break;
    if (Math.min(...sel.map(s => hueDist(c.h, s.h))) >= 28) sel.push(c);
  }
  while (sel.length < 3) {
    const rem = scored.filter(c => !sel.includes(c)); if (!rem.length) break;
    let best = rem[0], bestGap = -1;
    for (const c of rem) { const g = Math.min(...sel.map(s => hueDist(c.h, s.h))); if (g > bestGap) { bestGap = g; best = c; } }
    sel.push(best);
  }
  return sel.slice(0, 3);
}
