// lottie-lite: a tiny .lottie reader and canvas renderer, no library.
// It draws only what the hero-wipe files use: shape and precomp layers, paths, rectangles,
// solid and linear/radial gradient fills and strokes, trim paths, layer transforms and opacity.
// Anything else in a file is skipped (and listed in `unsupported`), so a re-export that adds
// new effects shows up as a warning in the lab instead of silently looking wrong.

(() => {
  // ---------- .lottie (zip) reader ----------
  const readZipEntries = async (buffer) => {
    const view = new DataView(buffer);
    let eocd = -1;
    for (let i = buffer.byteLength - 22; i >= Math.max(0, buffer.byteLength - 65557); i -= 1) {
      if (view.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) throw new Error("Not a zip / .lottie file");
    const count = view.getUint16(eocd + 10, true);
    let ptr = view.getUint32(eocd + 16, true);
    const decoder = new TextDecoder();
    const entries = {};
    for (let n = 0; n < count; n += 1) {
      const method = view.getUint16(ptr + 10, true);
      const compressedSize = view.getUint32(ptr + 20, true);
      const nameLength = view.getUint16(ptr + 28, true);
      const extraLength = view.getUint16(ptr + 30, true);
      const commentLength = view.getUint16(ptr + 32, true);
      const localOffset = view.getUint32(ptr + 42, true);
      const name = decoder.decode(new Uint8Array(buffer, ptr + 46, nameLength));
      ptr += 46 + nameLength + extraLength + commentLength;
      const localNameLength = view.getUint16(localOffset + 26, true);
      const localExtraLength = view.getUint16(localOffset + 28, true);
      const start = localOffset + 30 + localNameLength + localExtraLength;
      const raw = new Uint8Array(buffer, start, compressedSize);
      entries[name] = async () => {
        if (method === 0) return decoder.decode(raw);
        if (method === 8) {
          const stream = new Blob([raw]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
          return await new Response(stream).text();
        }
        throw new Error(`Unsupported zip method ${method} in ${name}`);
      };
    }
    return entries;
  };

  const loadAnimation = async (url) => {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${url}: ${response.status}`);
    if (/\.json($|\?)/.test(url)) return response.json();
    const entries = await readZipEntries(await response.arrayBuffer());
    let id = null;
    if (entries["manifest.json"]) {
      const manifest = JSON.parse(await entries["manifest.json"]());
      id = manifest.animations?.[0]?.id ?? null;
    }
    const key = (id && entries[`animations/${id}.json`]) ? `animations/${id}.json`
      : Object.keys(entries).find((name) => name.startsWith("animations/") && name.endsWith(".json"));
    if (!key) throw new Error("No animation inside the .lottie file");
    return JSON.parse(await entries[key]());
  };

  // ---------- keyframes ----------
  const bezierEase = (x1, y1, x2, y2) => {
    if (x1 === y1 && x2 === y2) return (t) => t;
    const at = (a, b, t) => 3 * a * (1 - t) * (1 - t) * t + 3 * b * (1 - t) * t * t + t * t * t;
    return (x) => {
      let lo = 0, hi = 1, t = x;
      for (let i = 0; i < 24; i += 1) {
        const v = at(x1, x2, t);
        if (Math.abs(v - x) < 1e-5) break;
        if (v < x) lo = t; else hi = t;
        t = (lo + hi) / 2;
      }
      return at(y1, y2, t);
    };
  };
  const first = (v, fallback) => (Array.isArray(v) ? v[0] : v ?? fallback);
  const lerp = (a, b, p) => {
    if (typeof a === "number") return a + (b - a) * p;
    if (Array.isArray(a)) return a.map((v, i) => lerp(v, b[i], p));
    if (a && a.v) return { ...a, v: lerp(a.v, b.v, p), i: lerp(a.i, b.i, p), o: lerp(a.o, b.o, p) };
    return a;
  };
  const isAnimated = (prop) => Array.isArray(prop?.k) && prop.k.length > 0 && typeof prop.k[0] === "object" && prop.k[0] !== null && "t" in prop.k[0];
  const value = (prop, frame) => {
    if (!prop) return undefined;
    if (!isAnimated(prop)) return prop.k;
    const keys = prop.k;
    if (frame <= keys[0].t) return keys[0].s;
    for (let i = 0; i < keys.length - 1; i += 1) {
      const a = keys[i];
      const b = keys[i + 1];
      if (frame < b.t) {
        const start = a.s;
        const end = b.s ?? a.e ?? start;
        if (a.h === 1 || !a.o || !a.i) return start;
        if (!a._ease) a._ease = bezierEase(first(a.o.x, 0), first(a.o.y, 0), first(a.i.x, 1), first(a.i.y, 1));
        return lerp(start, end, a._ease((frame - a.t) / (b.t - a.t)));
      }
    }
    const last = keys[keys.length - 1];
    return last.s ?? keys[keys.length - 2]?.e ?? keys[keys.length - 2]?.s;
  };
  const num = (v, fallback = 0) => (Array.isArray(v) ? v[0] : v ?? fallback);
  const pt = (v) => (Array.isArray(v) ? v : [0, 0]);

  // ---------- geometry ----------
  const SAMPLES = 24;
  const shapeToPolyline = (shape) => {
    const s = Array.isArray(shape) ? shape[0] : shape;
    const points = [];
    const n = s.v.length;
    if (!n) return points;
    const segments = s.c ? n : n - 1;
    points.push(s.v[0]);
    for (let j = 0; j < segments; j += 1) {
      const p0 = s.v[j];
      const p3 = s.v[(j + 1) % n];
      const p1 = [p0[0] + s.o[j][0], p0[1] + s.o[j][1]];
      const p2 = [p3[0] + s.i[(j + 1) % n][0], p3[1] + s.i[(j + 1) % n][1]];
      for (let k = 1; k <= SAMPLES; k += 1) {
        const t = k / SAMPLES;
        const u = 1 - t;
        points.push([
          u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
          u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
        ]);
      }
    }
    return points;
  };
  const rectPolyline = (size, center) => {
    const [w, h] = size;
    const [x, y] = center;
    return [[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2], [x - w / 2, y - h / 2]];
  };
  const trimPolyline = (points, start, end) => {
    if (start <= 0 && end >= 1) return [points];
    const lengths = [0];
    for (let i = 1; i < points.length; i += 1) {
      lengths.push(lengths[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
    }
    const total = lengths[lengths.length - 1] || 1;
    const slice = (a, b) => {
      const from = a * total;
      const to = b * total;
      if (to - from <= 0.01) return null;
      const out = [];
      for (let i = 1; i < points.length; i += 1) {
        const l0 = lengths[i - 1];
        const l1 = lengths[i];
        if (l1 < from || l0 > to) continue;
        const span = l1 - l0 || 1;
        const p0 = points[i - 1];
        const p1 = points[i];
        const at = (l) => { const t = (l - l0) / span; return [p0[0] + (p1[0] - p0[0]) * t, p0[1] + (p1[1] - p0[1]) * t]; };
        if (!out.length) out.push(l0 < from ? at(from) : p0);
        out.push(l1 > to ? at(to) : p1);
      }
      return out.length > 1 ? out : null;
    };
    // Offset can push the window past the end: wrap it round.
    const pieces = [];
    const s = ((start % 1) + 1) % 1;
    const len = end - start;
    if (len >= 1) return [points];
    if (s + len <= 1) pieces.push(slice(s, s + len));
    else { pieces.push(slice(s, 1)); pieces.push(slice(0, s + len - 1)); }
    return pieces.filter(Boolean);
  };

  // ---------- paint ----------
  const gradientStops = (g, frame) => {
    const count = g.p;
    const raw = value(g.k, frame);
    const colours = [];
    for (let i = 0; i < count; i += 1) colours.push({ at: raw[i * 4], rgb: raw.slice(i * 4 + 1, i * 4 + 4) });
    const alphas = [];
    for (let i = count * 4; i + 1 < raw.length; i += 2) alphas.push({ at: raw[i], a: raw[i + 1] });
    const sampleRgb = (at) => {
      if (at <= colours[0].at) return colours[0].rgb;
      for (let i = 0; i < colours.length - 1; i += 1) {
        const a = colours[i]; const b = colours[i + 1];
        if (at <= b.at) return lerp(a.rgb, b.rgb, (at - a.at) / ((b.at - a.at) || 1));
      }
      return colours[colours.length - 1].rgb;
    };
    const sampleAlpha = (at) => {
      if (!alphas.length) return 1;
      if (at <= alphas[0].at) return alphas[0].a;
      for (let i = 0; i < alphas.length - 1; i += 1) {
        const a = alphas[i]; const b = alphas[i + 1];
        if (at <= b.at) return a.a + (b.a - a.a) * ((at - a.at) / ((b.at - a.at) || 1));
      }
      return alphas[alphas.length - 1].a;
    };
    const positions = [...new Set([...colours.map((c) => c.at), ...alphas.map((a) => a.at)])].sort((a, b) => a - b);
    return positions.map((at) => {
      const [r, gg, b] = sampleRgb(at);
      return [Math.min(1, Math.max(0, at)), `rgba(${Math.round(r * 255)},${Math.round(gg * 255)},${Math.round(b * 255)},${sampleAlpha(at)})`];
    });
  };
  const makePaint = (ctx, item, frame, recolour) => {
    if (item.ty === "fl" || item.ty === "st") {
      const c = value(item.c, frame);
      const rgb = recolour ? recolour(c) : c;
      return `rgb(${Math.round(rgb[0] * 255)},${Math.round(rgb[1] * 255)},${Math.round(rgb[2] * 255)})`;
    }
    const s = pt(value(item.s, frame));
    const e = pt(value(item.e, frame));
    const gradient = item.t === 2
      ? ctx.createRadialGradient(s[0], s[1], 0, s[0], s[1], Math.hypot(e[0] - s[0], e[1] - s[1]))
      : ctx.createLinearGradient(s[0], s[1], e[0], e[1]);
    gradientStops(item.g, frame).forEach(([at, colour]) => gradient.addColorStop(at, colour));
    return gradient;
  };

  // ---------- render ----------
  const applyTransform = (ctx, ks, frame) => {
    if (!ks) return 1;
    const p = ks.p?.s ? [num(value(ks.p.x, frame)), num(value(ks.p.y, frame))] : pt(value(ks.p, frame));
    const a = pt(value(ks.a, frame));
    const s = pt(value(ks.s, frame) ?? [100, 100]);
    const r = num(value(ks.r, frame));
    ctx.translate(p[0] ?? 0, p[1] ?? 0);
    if (r) ctx.rotate((r * Math.PI) / 180);
    ctx.scale((s[0] ?? 100) / 100, (s[1] ?? 100) / 100);
    ctx.translate(-(a[0] ?? 0), -(a[1] ?? 0));
    return num(value(ks.o, frame), 100) / 100;
  };

  const SUPPORTED = new Set(["gr", "sh", "rc", "fl", "st", "gf", "gs", "tm", "tr"]);

  class LottieLite {
    constructor(data, { skipBackground = true } = {}) {
      this.data = data;
      this.width = data.w;
      this.height = data.h;
      this.fps = data.fr;
      this.inPoint = data.ip;
      this.outPoint = data.op;
      this.assets = Object.fromEntries((data.assets ?? []).map((asset) => [asset.id, asset]));
      this.unsupported = new Set();
      this.layers = data.layers.slice();
      // Figma exports add a full-frame solid background as the bottom layer: drop it
      // so the wipe sits on a transparent canvas over the hero.
      if (skipBackground) {
        const bottom = this.layers[this.layers.length - 1];
        if (bottom && this.isFullFrameBackground(bottom)) {
          this.skipped = bottom.nm;
          this.layers.pop();
        }
      }
    }

    isFullFrameBackground(layer) {
      if (layer.ty === 1) return true;
      if (layer.ty !== 4) return false;
      const items = layer.shapes?.[0]?.it ?? layer.shapes ?? [];
      const rect = items.find((it) => it.ty === "rc");
      const size = rect && value(rect.s, 0);
      const onlyFill = items.every((it) => ["rc", "fl", "tr"].includes(it.ty));
      return Boolean(onlyFill && size && Math.abs(size[0] - this.width) < 2 && Math.abs(size[1] - this.height) < 2);
    }

    get duration() { return (this.outPoint - this.inPoint) / this.fps; }

    // Draw the animation at `frame` into ctx (already set up in composition space).
    render(ctx, frame, options = {}) {
      this.renderLayers(ctx, this.layers, frame, options);
    }

    renderLayers(ctx, layers, frame, options) {
      for (let i = layers.length - 1; i >= 0; i -= 1) this.renderLayer(ctx, layers[i], frame, options);
    }

    renderLayer(ctx, layer, frame, options) {
      if (layer.hd) return;
      if (frame < layer.ip || frame >= layer.op) return;
      ctx.save();
      const opacity = applyTransform(ctx, layer.ks, frame);
      ctx.globalAlpha *= opacity;
      if (ctx.globalAlpha > 0.001) {
        if (layer.ty === 4) this.renderItems(ctx, layer.shapes ?? [], frame, options);
        else if (layer.ty === 0) {
          const asset = this.assets[layer.refId];
          if (asset) {
            const local = (frame - (layer.st ?? 0)) / (layer.sr ?? 1);
            if (layer.w && layer.h) { ctx.beginPath(); ctx.rect(0, 0, layer.w, layer.h); ctx.clip(); }
            this.renderLayers(ctx, asset.layers, local, options);
          }
        } else if (layer.ty !== 3) this.unsupported.add(`layer type ${layer.ty}`);
      }
      ctx.restore();
    }

    renderItems(ctx, items, frame, options) {
      const paths = [];
      const paints = [];
      let transform = null;
      for (const item of items) {
        if (item.hd) continue;
        if (!SUPPORTED.has(item.ty)) { this.unsupported.add(item.ty); continue; }
        if (item.ty === "tr") transform = item;
        else if (item.ty === "sh") paths.push(shapeToPolyline(value(item.ks, frame)));
        else if (item.ty === "rc") paths.push(rectPolyline(value(item.s, frame), value(item.p, frame)));
        else if (item.ty === "tm") {
          const s = num(value(item.s, frame)) / 100;
          const e = num(value(item.e, frame)) / 100;
          const o = num(value(item.o, frame)) / 360;
          const from = Math.min(s, e) + o;
          const to = Math.max(s, e) + o;
          const trimmed = paths.splice(0).flatMap((poly) => trimPolyline(poly, from, to));
          paths.push(...trimmed);
        } else if (item.ty === "gr") paints.push({ group: item });
        else paints.push({ paint: item, paths: paths.slice() });
      }
      ctx.save();
      if (transform) ctx.globalAlpha *= applyTransform(ctx, transform, frame);
      // Earlier items sit on top in Lottie, so paint from the last one up.
      for (let i = paints.length - 1; i >= 0; i -= 1) {
        const entry = paints[i];
        if (entry.group) { this.renderItems(ctx, entry.group.it ?? [], frame, options); continue; }
        const { paint } = entry;
        if (!entry.paths.length) continue;
        ctx.save();
        ctx.globalAlpha *= num(value(paint.o, frame), 100) / 100;
        const style = makePaint(ctx, paint, frame, options.recolour);
        ctx.beginPath();
        entry.paths.forEach((poly) => {
          if (!poly.length) return;
          ctx.moveTo(poly[0][0], poly[0][1]);
          for (let k = 1; k < poly.length; k += 1) ctx.lineTo(poly[k][0], poly[k][1]);
        });
        if (paint.ty === "fl" || paint.ty === "gf") {
          ctx.fillStyle = style;
          ctx.fill(paint.r === 2 ? "evenodd" : "nonzero");
        } else {
          ctx.strokeStyle = style;
          ctx.lineWidth = num(value(paint.w, frame), 1);
          ctx.lineCap = ["butt", "butt", "round", "square"][paint.lc ?? 1] ?? "butt";
          ctx.lineJoin = ["miter", "miter", "round", "bevel"][paint.lj ?? 1] ?? "miter";
          ctx.miterLimit = paint.ml ?? 4;
          ctx.stroke();
        }
        ctx.restore();
      }
      ctx.restore();
    }
  }

  window.LottieLite = { loadAnimation, LottieLite };
})();
