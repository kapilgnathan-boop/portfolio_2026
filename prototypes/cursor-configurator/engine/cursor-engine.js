'use strict';
// ═══════════════════════════════════════════════════════════════
//  CURSOR ENGINE — .cur binary parse, recolor, write
//  Format ref: docs/CURSOR_FORMAT_SPEC.md
//  Copied from accent-extractor-main (Electron) and extended for the
//  browser workspace: PNG-in-.cur entries are decoded by hydratePngEntries().
// ═══════════════════════════════════════════════════════════════

// ── Binary helpers ──────────────────────────────────────────────
function toBuffer(data) {
  if (data instanceof ArrayBuffer) return data;
  // Buffer / Uint8Array from IPC — slice to own ArrayBuffer
  return data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength);
}

// ── .cur Parser ─────────────────────────────────────────────────
// Returns { entries: [{ width, height, hotX, hotY, rgba: Uint8Array }] }
function parseCur(rawData) {
  const buffer = toBuffer(rawData);
  const dv     = new DataView(buffer);
  const u8     = new Uint8Array(buffer);

  const idType  = dv.getUint16(2, true);
  const idCount = dv.getUint16(4, true);
  if (idType !== 2) throw new Error('Not a .cur file (idType=' + idType + ')');

  const entries = [];

  for (let i = 0; i < idCount; i++) {
    const base   = 6 + i * 16;
    const bWidth  = dv.getUint8(base)     || 256;
    const bHeight = dv.getUint8(base + 1) || 256;
    const hotX    = dv.getUint16(base + 4, true);
    const hotY    = dv.getUint16(base + 6, true);
    const imgSize = dv.getUint32(base + 8,  true);
    const imgOff  = dv.getUint32(base + 12, true);

    // PNG-compressed entry (Vista+). Decoded later by hydratePngEntries().
    if (u8[imgOff] === 0x89 && u8[imgOff + 1] === 0x50 && u8[imgOff + 2] === 0x4E && u8[imgOff + 3] === 0x47) {
      entries.push({ width: bWidth, height: bHeight, hotX, hotY, rgba: null,
                     png: u8.slice(imgOff, imgOff + imgSize) });
      continue;
    }

    // BITMAPINFOHEADER
    const biW      = dv.getUint32(imgOff + 4,  true);
    const biHdbl   = dv.getInt32 (imgOff + 8,  true);  // doubled height
    const biBits   = dv.getUint16(imgOff + 14, true);

    const w  = biW;
    const h  = Math.abs(biHdbl) / 2;

    // Only handle 32-bit BGRA images
    if (biBits !== 32) {
      entries.push({ width: w, height: h, hotX, hotY, rgba: null });
      continue;
    }

    const xorBase = imgOff + 40; // after 40-byte header
    const rgba    = new Uint8Array(w * h * 4);

    // XOR bitmap is bottom-up BGRA — convert to top-down RGBA
    for (let row = 0; row < h; row++) {
      const srcRow = h - 1 - row;
      for (let col = 0; col < w; col++) {
        const src = xorBase + (srcRow * w + col) * 4;
        const dst = (row * w + col) * 4;
        rgba[dst    ] = u8[src + 2]; // R ← B
        rgba[dst + 1] = u8[src + 1]; // G
        rgba[dst + 2] = u8[src    ]; // B ← R
        rgba[dst + 3] = u8[src + 3]; // A
      }
    }

    entries.push({ width: w, height: h, hotX, hotY, rgba });
  }

  return { entries };
}

// ── Color math ──────────────────────────────────────────────────
function hexToRgb(hex) {
  const v = parseInt(hex.replace('#', ''), 16);
  return [(v >> 16) & 0xff, (v >> 8) & 0xff, v & 0xff];
}

function lerp3(a, b, t) {
  t = Math.max(0, Math.min(1, t));
  return [
    Math.round(a[0] * (1 - t) + b[0] * t),
    Math.round(a[1] * (1 - t) + b[1] * t),
    Math.round(a[2] * (1 - t) + b[2] * t)
  ];
}

// ── Recolor one RGBA pixel buffer ──────────────────────────────
//
// The 3color CUR pack uses exactly three source tones:
//   #000000  (brightness 0.000)  → scheme.dark
//   #666666  (brightness 0.400)  → scheme.mid   (102/255 ≈ 0.400)
//   #FFFFFF  (brightness 1.000)  → scheme.light
//
// Anti-aliased pixels are linearly interpolated between these
// anchors so blended edges remain smooth after recoloring.
//
// scheme = { dark: '#xxxxxx', mid: '#xxxxxx', light: '#xxxxxx' }
//
const SRC_MID_NORM = 102 / 255; // 0.4 — the #666666 anchor

function recolorRGBA(rgba, w, h, scheme, transparencyFactor) {
  const darkRgb  = hexToRgb(scheme.dark  || '#000000');
  const midRgb   = hexToRgb(scheme.mid   || '#666666');
  const lightRgb = hexToRgb(scheme.light || '#ffffff');

  const out = new Uint8Array(rgba.length);
  const tf  = (typeof transparencyFactor === 'number') ? transparencyFactor : 1.0;

  for (let i = 0; i < rgba.length; i += 4) {
    const a = rgba[i + 3];
    if (a < 4) { out[i + 3] = 0; continue; }

    // Average brightness (valid since source pixels are always gray: R≈G≈B)
    const brightness = (rgba[i] + rgba[i + 1] + rgba[i + 2]) / (3 * 255);

    let newRgb;
    if (brightness <= SRC_MID_NORM) {
      // Zone: #000000 → #666666
      const t = SRC_MID_NORM > 0 ? brightness / SRC_MID_NORM : 0;
      newRgb = lerp3(darkRgb, midRgb, t);
    } else {
      // Zone: #666666 → #FFFFFF
      const t = (brightness - SRC_MID_NORM) / (1 - SRC_MID_NORM);
      newRgb = lerp3(midRgb, lightRgb, t);
    }

    out[i    ] = newRgb[0];
    out[i + 1] = newRgb[1];
    out[i + 2] = newRgb[2];
    out[i + 3] = Math.min(255, Math.round(a * tf));
  }

  return out;
}

// ── Render entry to canvas ───────────────────────────────────────
// Draws cursor at displaySize (CSS px) on the canvas, centered
function renderEntryToCanvas(entry, canvas, displaySize, scheme, transparencyFactor, sizeMultiplier) {
  if (!entry || !entry.rgba) {
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    return;
  }

  const srcEntry = entry;
  const recolored = recolorRGBA(srcEntry.rgba, srcEntry.width, srcEntry.height, scheme, transparencyFactor);

  const tmpCanvas  = document.createElement('canvas');
  tmpCanvas.width  = srcEntry.width;
  tmpCanvas.height = srcEntry.height;
  const tmpCtx = tmpCanvas.getContext('2d');
  const imgData = tmpCtx.createImageData(srcEntry.width, srcEntry.height);
  imgData.data.set(recolored);
  tmpCtx.putImageData(imgData, 0, 0);

  // HiDPI: back the canvas at physical pixels, render in CSS-pixel space
  const dpr = Math.round(window.devicePixelRatio || 1);
  canvas.width        = displaySize * dpr;
  canvas.height       = displaySize * dpr;
  canvas.style.width  = displaySize + 'px';
  canvas.style.height = displaySize + 'px';
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);                          // all drawing coords stay in CSS px
  ctx.clearRect(0, 0, displaySize, displaySize);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  // Scale cursor within canvas: 0.75 baseline × size multiplier, capped at 100% of canvas
  const maxFit = Math.min(displaySize / srcEntry.width, displaySize / srcEntry.height);
  const scale  = maxFit * Math.min(1.0, 0.75 * (sizeMultiplier || 1.0));
  const dx = (displaySize - srcEntry.width  * scale) / 2;
  const dy = (displaySize - srcEntry.height * scale) / 2;

  ctx.drawImage(tmpCanvas, dx, dy, srcEntry.width * scale, srcEntry.height * scale);
}

// ── Build .cur file from entries with recolored pixels ──────────
// entries: [{ width, height, hotX, hotY, rgba }]
function buildCur(entries) {
  const N              = entries.length;
  const BMP_HDR        = 40;
  const DIR_ENTRY_SIZE = 16;
  const FILE_HDR       = 6;

  // Pre-compute DIB sizes
  const dibs = entries.map(e => {
    const andStride = Math.ceil(e.width / 32) * 4; // DWORD-aligned
    const andSize   = andStride * e.height;
    const xorSize   = e.width * e.height * 4;
    return { ...e, andStride, andSize, dibSize: BMP_HDR + xorSize + andSize };
  });

  const totalSize = FILE_HDR + DIR_ENTRY_SIZE * N + dibs.reduce((s, d) => s + d.dibSize, 0);
  const buf = new ArrayBuffer(totalSize);
  const dv  = new DataView(buf);
  const u8  = new Uint8Array(buf);

  // ICONDIR header
  dv.setUint16(0, 0, true); // reserved
  dv.setUint16(2, 2, true); // type = 2 (cursor)
  dv.setUint16(4, N, true);

  // Directory entries
  let imgOffset = FILE_HDR + DIR_ENTRY_SIZE * N;
  for (let i = 0; i < N; i++) {
    const { width: w, height: h, hotX, hotY, dibSize } = dibs[i];
    const b = FILE_HDR + i * DIR_ENTRY_SIZE;
    dv.setUint8 (b,      w === 256 ? 0 : w);
    dv.setUint8 (b + 1,  h === 256 ? 0 : h);
    dv.setUint8 (b + 2,  0);
    dv.setUint8 (b + 3,  0);
    dv.setUint16(b + 4,  hotX, true);
    dv.setUint16(b + 6,  hotY, true);
    dv.setUint32(b + 8,  dibSize, true);
    dv.setUint32(b + 12, imgOffset, true);
    imgOffset += dibSize;
  }

  // Image data (BMP DIBs)
  let pos = FILE_HDR + DIR_ENTRY_SIZE * N;
  for (const { width: w, height: h, hotX, hotY, rgba, andStride, andSize } of dibs) {
    // BITMAPINFOHEADER
    dv.setUint32(pos,      40,    true); // biSize
    dv.setUint32(pos + 4,  w,     true); // biWidth
    dv.setInt32 (pos + 8,  h * 2, true); // biHeight DOUBLED
    dv.setUint16(pos + 12, 1,     true); // biPlanes
    dv.setUint16(pos + 14, 32,    true); // biBitCount
    // remaining fields are 0 (compression, etc.)
    pos += 40;

    // XOR bitmap: RGBA top-down → BGRA bottom-up
    for (let row = 0; row < h; row++) {
      const srcRow = h - 1 - row;
      for (let col = 0; col < w; col++) {
        const src = (srcRow * w + col) * 4;
        const dst = pos + (row * w + col) * 4;
        u8[dst    ] = rgba[src + 2]; // B ← R
        u8[dst + 1] = rgba[src + 1]; // G
        u8[dst + 2] = rgba[src    ]; // R ← B
        u8[dst + 3] = rgba[src + 3]; // A
      }
    }
    pos += w * h * 4;

    // AND mask: all zeros (correct for 32-bit RGBA cursors)
    pos += andSize;
  }

  return buf;
}

// ── Full pipeline: parse + recolor + pack per-size ───────────────
// Returns { entries, curBuffer }
// scheme = { dark, mid, light }
function processCur(rawData, scheme, transparencyFactor, sizeMultiplier) {
  const { entries } = parseCur(rawData);
  const tf = transparencyFactor ? 0.78 : 1.0;

  const recolored = entries.map(e => {
    if (!e.rgba) return e;
    return {
      ...e,
      rgba: recolorRGBA(e.rgba, e.width, e.height, scheme, tf)
    };
  });

  const curBuffer = buildCur(recolored);
  return { entries: recolored, curBuffer };
}

// ── Pick best entry for a given target pixel size ───────────────
// targetPixels = displaySize * devicePixelRatio (physical pixels needed)
// Picks the smallest entry >= targetPixels; if none, picks the largest available.
function bestPreviewEntry(entries, targetPixels) {
  if (!entries || entries.length === 0) return null;
  const valid = entries.filter(e => e.rgba);
  if (!valid.length) return entries[0] || null;
  if (!targetPixels) {
    return valid.find(e => e.width === 32) || valid[0];
  }
  const sorted = valid.slice().sort((a, b) => a.width - b.width);
  return sorted.find(e => e.width >= targetPixels) || sorted[sorted.length - 1];
}

// ═══════════════════════════════════════════════════════════════
//  ANI FORMAT SUPPORT — RIFF ACON parser + in-place recoloring
// ═══════════════════════════════════════════════════════════════

// ── FourCC reader ────────────────────────────────────────────────
function readFcc(u8, off) {
  return String.fromCharCode(u8[off], u8[off+1], u8[off+2], u8[off+3]);
}

// ── Parse CUR or ICO frame stored inside an ANI ──────────────────
// Accepts idType 1 (ICO) and 2 (CUR); hotspot only read for CUR.
function parseCurFrame(buffer) {
  const dv    = new DataView(buffer);
  const u8    = new Uint8Array(buffer);
  const type  = dv.getUint16(2, true);
  const count = dv.getUint16(4, true);
  const isCur = (type === 2);
  const entries = [];
  for (let i = 0; i < count; i++) {
    const b      = 6 + i * 16;
    const hotX   = isCur ? dv.getUint16(b + 4, true) : 0;
    const hotY   = isCur ? dv.getUint16(b + 6, true) : 0;
    const imgOff = dv.getUint32(b + 12, true);
    const biW    = dv.getUint32(imgOff + 4,  true);
    const biH    = Math.abs(dv.getInt32(imgOff + 8, true)) / 2;
    const bits   = dv.getUint16(imgOff + 14, true);
    if (bits !== 32) { entries.push({ width: biW, height: biH, hotX, hotY, rgba: null }); continue; }
    const xb   = imgOff + 40;
    const rgba = new Uint8Array(biW * biH * 4);
    for (let row = 0; row < biH; row++) {
      const sr = biH - 1 - row;
      for (let col = 0; col < biW; col++) {
        const src = xb + (sr * biW + col) * 4;
        const dst = (row * biW + col) * 4;
        rgba[dst]   = u8[src+2]; rgba[dst+1] = u8[src+1];
        rgba[dst+2] = u8[src];   rgba[dst+3] = u8[src+3];
      }
    }
    entries.push({ width: biW, height: biH, hotX, hotY, rgba });
  }
  return { entries };
}

// ── .ani Parser ──────────────────────────────────────────────────
// Returns { frames: [{ entries }], aniHeader, rates, seq }
// Each frame has the same shape as parseCur() output.
function parseAni(rawData) {
  const buffer = toBuffer(rawData);
  const u8     = new Uint8Array(buffer);
  const dv     = new DataView(buffer);
  if (readFcc(u8, 0) !== 'RIFF' || readFcc(u8, 8) !== 'ACON')
    throw new Error('Not a valid .ani (RIFF ACON) file');
  const riffSz = dv.getUint32(4, true);
  const end    = Math.min(8 + riffSz, buffer.byteLength);
  const result = { frames: [], aniHeader: null, rates: null, seq: null };
  let pos = 12;
  while (pos + 8 <= end) {
    const id = readFcc(u8, pos);
    const sz = dv.getUint32(pos + 4, true);
    const dp = pos + 8;
    if (id === 'anih' && sz >= 36) {
      result.aniHeader = {
        cbSiz: dv.getUint32(dp, true),      nFrames:  dv.getUint32(dp+4,  true),
        nSteps: dv.getUint32(dp+8, true),   iWidth:   dv.getUint32(dp+12, true),
        iHeight: dv.getUint32(dp+16, true), iBitCount: dv.getUint32(dp+20, true),
        nPlanes: dv.getUint32(dp+24, true), iDispRate: dv.getUint32(dp+28, true),
        bfAttributes: dv.getUint32(dp+32, true),
      };
    } else if (id === 'rate') {
      result.rates = Array.from({ length: sz >> 2 }, (_, i) => dv.getUint32(dp + i*4, true));
    } else if (id === 'seq ') {
      result.seq   = Array.from({ length: sz >> 2 }, (_, i) => dv.getUint32(dp + i*4, true));
    } else if (id === 'LIST' && sz >= 4 && readFcc(u8, dp) === 'fram') {
      let fp = dp + 4, fe = dp + sz;
      while (fp + 8 <= fe) {
        const fid = readFcc(u8, fp);
        const fsz = dv.getUint32(fp + 4, true);
        if (fid === 'icon') {
          try   { result.frames.push(parseCurFrame(buffer.slice(fp + 8, fp + 8 + fsz))); }
          catch { result.frames.push({ entries: [] }); }
        }
        fp += 8 + fsz + (fsz & 1);
      }
    }
    pos += 8 + sz + (sz & 1);
  }
  return result;
}

// ── Recolor CUR/ICO pixel bytes in-place (stored as BGRA) ────────
function _recolorIconBytes(u8, dv, off, size, darkRgb, midRgb, lightRgb, tf) {
  const type = dv.getUint16(off + 2, true);
  if (type !== 1 && type !== 2) return; // not a recognised icon format
  const count = dv.getUint16(off + 4, true);
  const MID   = 102 / 255;
  for (let i = 0; i < count; i++) {
    const imgOff = off + dv.getUint32(off + 6 + i * 16 + 12, true);
    if (imgOff + 40 > off + size) continue;
    const biW  = dv.getUint32(imgOff + 4,  true);
    const biH  = Math.abs(dv.getInt32(imgOff + 8, true)) / 2;
    const bits = dv.getUint16(imgOff + 14, true);
    if (bits !== 32) continue;
    const xb = imgOff + 40;
    for (let row = 0; row < biH; row++) {
      for (let col = 0; col < biW; col++) {
        const p = xb + (row * biW + col) * 4;
        const a = u8[p+3];
        if (a < 4) continue;
        // Bytes stored as BGRA — R≈G≈B for grayscale so brightness is channel-order-independent
        const br = (u8[p] + u8[p+1] + u8[p+2]) / (3 * 255);
        const nr = br <= MID
          ? lerp3(darkRgb,  midRgb,   MID > 0 ? br / MID : 0)
          : lerp3(midRgb,   lightRgb, (br - MID) / (1 - MID));
        u8[p] = nr[2]; u8[p+1] = nr[1]; u8[p+2] = nr[0]; // write back as BGR
        u8[p+3] = Math.min(255, Math.round(a * tf));
      }
    }
  }
}

// ── Recolor .ani — returns new recolored ArrayBuffer ─────────────
// Copies the RIFF buffer and recolors every icon chunk in-place.
// scheme = { dark, mid, light }
function processAni(rawData, scheme, transparencyFactor) {
  const src = toBuffer(rawData);
  const buf = src.slice(0); // work on a copy so original is untouched
  const u8  = new Uint8Array(buf);
  const dv  = new DataView(buf);
  if (readFcc(u8, 0) !== 'RIFF' || readFcc(u8, 8) !== 'ACON') throw new Error('Not ANI');
  const tf       = transparencyFactor ? 0.78 : 1.0;
  const darkRgb  = hexToRgb(scheme.dark  || '#000000');
  const midRgb   = hexToRgb(scheme.mid   || '#666666');
  const lightRgb = hexToRgb(scheme.light || '#ffffff');
  const riffSz   = dv.getUint32(4, true);
  const end      = Math.min(8 + riffSz, buf.byteLength);
  let pos = 12;
  while (pos + 8 <= end) {
    const id = readFcc(u8, pos);
    const sz = dv.getUint32(pos + 4, true);
    const dp = pos + 8;
    if (id === 'LIST' && sz >= 4 && readFcc(u8, dp) === 'fram') {
      let fp = dp + 4, fe = dp + sz;
      while (fp + 8 <= fe) {
        const fid = readFcc(u8, fp);
        const fsz = dv.getUint32(fp + 4, true);
        if (fid === 'icon') _recolorIconBytes(u8, dv, fp + 8, fsz, darkRgb, midRgb, lightRgb, tf);
        fp += 8 + fsz + (fsz & 1);
      }
    }
    pos += 8 + sz + (sz & 1);
  }
  return buf; // recolored ArrayBuffer
}

// ── Decode PNG entries in place (browser only, async) ────────────
// parseCur leaves rgba null for PNG entries; call this before rendering.
// Exports always write BMP entries, as the format spec recommends.
async function hydratePngEntries(parsed) {
  for (const e of parsed.entries) {
    if (!e.png || e.rgba) continue;
    const bmp = await createImageBitmap(new Blob([e.png], { type: 'image/png' }));
    const c = document.createElement('canvas');
    c.width = bmp.width; c.height = bmp.height;
    const ctx = c.getContext('2d');
    ctx.drawImage(bmp, 0, 0);
    e.width = bmp.width; e.height = bmp.height;
    e.rgba = new Uint8Array(ctx.getImageData(0, 0, bmp.width, bmp.height).data);
  }
  return parsed;
}

// ── Rewrite hotspots inside an .ani (in place, returns the buffer) ─
// hotFor(width, height, frameIndex) → { x, y } for each icon entry.
// Every frame gets the same hotspot, as the spec requires (§5.2).
function setAniHotspots(buf, hotFor) {
  const u8 = new Uint8Array(buf), dv = new DataView(buf);
  const end = Math.min(8 + dv.getUint32(4, true), buf.byteLength);
  let pos = 12, frame = 0;
  while (pos + 8 <= end) {
    const id = readFcc(u8, pos), sz = dv.getUint32(pos + 4, true), dp = pos + 8;
    if (id === 'LIST' && sz >= 4 && readFcc(u8, dp) === 'fram') {
      let fp = dp + 4; const fe = dp + sz;
      while (fp + 8 <= fe) {
        const fsz = dv.getUint32(fp + 4, true), off = fp + 8;
        if (readFcc(u8, fp) === 'icon') {
          dv.setUint16(off + 2, 2, true);                    // make sure it's a cursor (idType 2)
          const n = dv.getUint16(off + 4, true);
          for (let i = 0; i < n; i++) {
            const b = off + 6 + i * 16;
            const h = hotFor(u8[b] || 256, u8[b + 1] || 256, frame);
            dv.setUint16(b + 4, h.x, true); dv.setUint16(b + 6, h.y, true);
          }
          frame++;
        }
        fp += 8 + fsz + (fsz & 1);
      }
    }
    pos += 8 + sz + (sz & 1);
  }
  return buf;
}

// ═══════════════════════════════════════════════════════════════
//  SOLID-BACKGROUND REMOVAL
//  Some cursors (e.g. extras/wait.ani) are fully opaque: the art was
//  smoothed onto a black square. This turns that square transparent.
// ═══════════════════════════════════════════════════════════════

// True when every pixel is opaque and the whole outer ring is one dark colour.
function hasSolidDarkBackground(rgba, w, h) {
  for (let i = 3; i < rgba.length; i += 4) if (rgba[i] < 255) return false;
  const lum = i => (rgba[i] + rgba[i + 1] + rgba[i + 2]) / 3;
  for (let x = 0; x < w; x++) for (const y of [0, h - 1]) if (lum((y * w + x) * 4) > 12) return false;
  for (let y = 0; y < h; y++) for (const x of [0, w - 1]) if (lum((y * w + x) * 4) > 12) return false;
  return true;
}

// Unblend art from a black background (grayscale art, like the 3color packs).
// - near-black → transparent
// - "core" pixels (not touching the background) stay exactly as they are,
//   so gray↔white blends inside the art remain opaque
// - edge pixels (touching the background) take the colour of the nearest core
//   pixel that is at least as bright — i.e. the tone they were smoothed from —
//   and alpha = value / that tone, so there is no dark fringe
function removeDarkBackground(rgba, w, h) {
  const BG = 6, N = w * h;
  const v = new Float32Array(N);
  for (let p = 0; p < N; p++) v[p] = (rgba[p * 4] + rgba[p * 4 + 1] + rgba[p * 4 + 2]) / 3;
  const edge = new Uint8Array(N);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const p = y * w + x; if (v[p] <= BG) continue;
    for (let dy = -1; dy <= 1 && !edge[p]; dy++) for (let dx = -1; dx <= 1; dx++) {
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= w || ny >= h || v[ny * w + nx] <= BG) { edge[p] = 1; break; }
    }
  }
  const out = new Uint8Array(rgba.length);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const p = y * w + x, o = p * 4;
    if (v[p] <= BG) continue;
    if (!edge[p]) { out.set(rgba.subarray(o, o + 4), o); continue; }
    let best = -1, bestV = Infinity, brightest = p;
    for (let r = 1; r <= 3 && best < 0; r++) {
      for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
        const q = ny * w + nx;
        if (v[q] > v[brightest]) brightest = q;
        if (!edge[q] && v[q] > BG && v[q] >= v[p] - 2 && v[q] < bestV) { bestV = v[q]; best = q; }
      }
    }
    const ref = best >= 0 ? best : brightest;
    const qi = ref * 4;
    out[o] = rgba[qi]; out[o + 1] = rgba[qi + 1]; out[o + 2] = rgba[qi + 2];
    out[o + 3] = Math.round(255 * Math.min(1, v[p] / Math.max(1, v[ref])));
  }
  return out;
}

// Run fn(rgba, w, h) → new rgba over every 32-bit frame image of an .ani,
// writing the result back (BGRA, bottom-up) and clearing the AND mask.
function mapAniPixels(buf, fn) {
  const u8 = new Uint8Array(buf), dv = new DataView(buf);
  const end = Math.min(8 + dv.getUint32(4, true), buf.byteLength);
  let pos = 12;
  while (pos + 8 <= end) {
    const id = readFcc(u8, pos), sz = dv.getUint32(pos + 4, true), dp = pos + 8;
    if (id === 'LIST' && sz >= 4 && readFcc(u8, dp) === 'fram') {
      let fp = dp + 4; const fe = dp + sz;
      while (fp + 8 <= fe) {
        const fsz = dv.getUint32(fp + 4, true), off = fp + 8;
        if (readFcc(u8, fp) === 'icon') {
          const n = dv.getUint16(off + 4, true);
          for (let i = 0; i < n; i++) {
            const img = off + dv.getUint32(off + 6 + i * 16 + 12, true);
            if (dv.getUint32(img, true) !== 40 || dv.getUint16(img + 14, true) !== 32) continue;
            const w = dv.getUint32(img + 4, true), h = Math.abs(dv.getInt32(img + 8, true)) / 2, xb = img + 40;
            const rgba = new Uint8Array(w * h * 4);
            for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) {
              const s = xb + ((h - 1 - r) * w + c) * 4, d = (r * w + c) * 4;
              rgba[d] = u8[s + 2]; rgba[d + 1] = u8[s + 1]; rgba[d + 2] = u8[s]; rgba[d + 3] = u8[s + 3];
            }
            const res = fn(rgba, w, h);
            for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) {
              const s = (r * w + c) * 4, d = xb + ((h - 1 - r) * w + c) * 4;
              u8[d] = res[s + 2]; u8[d + 1] = res[s + 1]; u8[d + 2] = res[s]; u8[d + 3] = res[s + 3];
            }
            u8.fill(0, xb + w * h * 4, xb + w * h * 4 + Math.ceil(w / 32) * 4 * h); // AND mask: alpha rules
          }
        }
        fp += 8 + fsz + (fsz & 1);
      }
    }
    pos += 8 + sz + (sz & 1);
  }
  return buf;
}
