// HeroWipe: plays the mode-switch wipes on one canvas that sits between the hero
// background and the character. Built to be lifted into site/script.js as-is.
//
//   Neutral → Creative: the "ribbon pass-over" file, scaled to cover the hero.
//   Neutral → Factual:  one continuous wave. Every column in the Figma file is the same
//                        animation started a little later, so we draw a set number of pillars
//                        (10 by default) spread evenly across the hero with gaps between, each
//                        exactly like the file's column, with start times spread so one wave
//                        crosses the whole width.
//   Back to Neutral:    the same wipe, played in reverse.

(() => {
  const { LottieLite } = window.LottieLite;

  // First and last frame at which anything in `layers` actually changes.
  const activeRange = (layers) => {
    let start = Infinity;
    let end = -Infinity;
    const scan = (node) => {
      if (Array.isArray(node)) { node.forEach(scan); return; }
      if (!node || typeof node !== "object") return;
      const keys = node.k;
      if (Array.isArray(keys) && keys.length > 1 && typeof keys[0] === "object" && keys[0] && "t" in keys[0]) {
        for (let i = 1; i < keys.length; i += 1) {
          const before = JSON.stringify(keys[i - 1].s);
          const now = JSON.stringify(keys[i].s ?? keys[i - 1].e);
          if (before !== now) {
            start = Math.min(start, keys[i - 1].t);
            end = Math.max(end, keys[i].t);
          }
        }
      }
      Object.values(node).forEach((v) => { if (v && typeof v === "object") scan(v); });
    };
    scan(layers);
    return { start, end };
  };

  // The easing curve a file uses most (its "graph editor" curve), e.g. [0.42, 0, 0.58, 1].
  const dominantEase = (data) => {
    const counts = new Map();
    const one = (v) => (Array.isArray(v) ? v[0] : v);
    const scan = (node) => {
      if (Array.isArray(node)) { node.forEach(scan); return; }
      if (!node || typeof node !== "object") return;
      const keys = node.k;
      if (Array.isArray(keys) && keys[0] && typeof keys[0] === "object" && "t" in keys[0]) {
        keys.forEach((key) => {
          if (!key.o || !key.i) return;
          const curve = [one(key.o.x), one(key.o.y), one(key.i.x), one(key.i.y)].map((n) => Math.round(n * 1000) / 1000);
          const id = curve.join(",");
          counts.set(id, { curve, n: (counts.get(id)?.n ?? 0) + 1 });
        });
      }
      Object.values(node).forEach((v) => { if (v && typeof v === "object") scan(v); });
    };
    scan(data);
    return [...counts.values()].sort((a, b) => b.n - a.n)[0]?.curve ?? [0.42, 0, 0.58, 1];
  };

  // Re-time every movement in `data` onto one easing curve. Figma bakes motion as a key on
  // every frame; we keep only the points where a value starts, stops or turns round, and let
  // the curve carry the motion between them. Same start, end and timing, new speed graph.
  const retimeWithEase = (data, [ox, oy, ix, iy]) => {
    const clone = structuredClone(data);
    const direction = (a, b) => {
      const av = Array.isArray(a) ? a : [a];
      const bv = Array.isArray(b) ? b : [b];
      let biggest = 0;
      av.forEach((v, i) => { const d = (bv[i] ?? v) - v; if (Math.abs(d) > Math.abs(biggest)) biggest = d; });
      return Math.abs(biggest) < 1e-4 ? 0 : Math.sign(biggest);
    };
    const scan = (node) => {
      if (Array.isArray(node)) { node.forEach(scan); return; }
      if (!node || typeof node !== "object") return;
      const keys = node.k;
      if (Array.isArray(keys) && keys.length > 2 && typeof keys[0] === "object" && keys[0] && "t" in keys[0] && keys.every((key) => key.s)) {
        const keep = [0];
        for (let i = 1; i < keys.length - 1; i += 1) {
          if (direction(keys[i - 1].s, keys[i].s) !== direction(keys[i].s, keys[i + 1].s)) keep.push(i);
        }
        keep.push(keys.length - 1);
        node.k = keep.map((i) => ({ t: keys[i].t, s: keys[i].s, o: { x: [ox], y: [oy] }, i: { x: [ix], y: [iy] } }));
        return;
      }
      Object.values(node).forEach((v) => { if (v && typeof v === "object") scan(v); });
    };
    scan(clone.layers);
    scan(clone.assets);
    return clone;
  };

  class ColumnWave {
    constructor(anim) {
      this.anim = anim;
      // Columns are precomp layers laid side by side; the template is the one that starts first.
      const columns = anim.layers
        .filter((layer) => layer.ty === 0 && anim.assets[layer.refId])
        .map((layer) => ({ layer, x: (layer.ks.p.k?.[0] ?? 0), range: activeRange(anim.assets[layer.refId].layers) }))
        .sort((a, b) => a.range.start - b.range.start);
      if (!columns.length) throw new Error("No columns found in the Factual file");
      this.template = columns[0];
      this.columnWidth = this.template.layer.w;
      this.columnSpan = this.template.range.end - this.template.range.start;
      const stagger = columns[columns.length - 1].range.start - columns[0].range.start;
      // Share of the total time one column takes; the rest is the left-to-right stagger.
      this.columnShare = this.columnSpan / (this.columnSpan + stagger);
      this.sourceColumns = columns.length;
    }

    // `count` pillars spread across the full width with equal gaps, edges included
    // (gap is a share of one pillar's width). Pillars keep the file's height; their width
    // stretches to fit, which is safe because each pillar is plain gradient rectangles.
    draw(ctx, width, height, progress, { columnShare = this.columnShare, count = 10, gap = 0.6 } = {}) {
      const scaleY = height / this.anim.height;
      const colW = width / (count + (count + 1) * gap);
      const gapW = colW * gap;
      const scaleX = colW / this.columnWidth;
      const asset = this.anim.assets[this.template.layer.refId];
      for (let i = 0; i < count; i += 1) {
        const startAt = count > 1 ? (i / (count - 1)) * (1 - columnShare) : 0;
        const local = Math.min(1, Math.max(0, (progress - startAt) / columnShare));
        if (local <= 0 || local >= 1) continue;
        const frame = this.template.range.start + local * this.columnSpan;
        ctx.save();
        ctx.translate(gapW + i * (colW + gapW), 0);
        ctx.scale(scaleX, scaleY);
        ctx.beginPath();
        ctx.rect(0, 0, this.columnWidth, this.anim.height);
        ctx.clip();
        this.anim.renderLayers(ctx, asset.layers, frame, {});
        ctx.restore();
      }
      return count;
    }
  }

  class HeroWipe {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.wipes = {};
      this.coverage = {};
      this.raf = 0;
      this.factualOptions = { count: 10, gap: 0.6, eased: true };
      this.resize = this.resize.bind(this);
      new ResizeObserver(this.resize).observe(canvas);
      this.resize();
    }

    async load({ creative, factual }) {
      const [creativeData, factualData] = await Promise.all([
        window.LottieLite.loadAnimation(creative),
        window.LottieLite.loadAnimation(factual),
      ]);
      const creativeAnim = new LottieLite(creativeData);
      const factualAnim = new LottieLite(factualData);
      // Factual can borrow Creative's easing curve so both wipes move with the same feel.
      this.creativeEase = dominantEase(creativeData);
      const factualEasedAnim = new LottieLite(retimeWithEase(factualData, this.creativeEase));
      this.wipes.creative = {
        anim: creativeAnim,
        draw: (ctx, w, h, p) => {
          // Cover the hero, centred: the file is 16:9, so very wide or tall heroes crop its edges.
          const scale = Math.max(w / creativeAnim.width, h / creativeAnim.height);
          ctx.save();
          ctx.translate((w - creativeAnim.width * scale) / 2, (h - creativeAnim.height * scale) / 2);
          ctx.scale(scale, scale);
          creativeAnim.render(ctx, creativeAnim.inPoint + p * (creativeAnim.outPoint - creativeAnim.inPoint));
          ctx.restore();
        },
      };
      const waveOriginal = new ColumnWave(factualAnim);
      const waveEased = new ColumnWave(factualEasedAnim);
      const wave = () => (this.factualOptions.eased ? waveEased : waveOriginal);
      this.wipes.factual = {
        anim: factualAnim,
        get wave() { return wave(); },
        draw: (ctx, w, h, p) => wave().draw(ctx, w, h, p, this.factualOptions),
      };
      return this.info();
    }

    info() {
      const c = this.wipes.creative.anim;
      const f = this.wipes.factual;
      return {
        creative: { size: `${c.width}×${c.height}`, seconds: c.duration, skipped: c.skipped, unsupported: [...c.unsupported] },
        factual: {
          size: `${f.anim.width}×${f.anim.height}`, seconds: f.anim.duration, skipped: f.anim.skipped,
          unsupported: [...f.anim.unsupported], sourceColumns: f.wave.sourceColumns, columnShare: f.wave.columnShare, ease: this.creativeEase,
        },
      };
    }

    resize() {
      const box = this.canvas.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      this.width = box.width;
      this.height = box.height;
      this.canvas.width = Math.round(box.width * dpr);
      this.canvas.height = Math.round(box.height * dpr);
      this.dpr = dpr;
      this.coverage = {};
      if (this.lastDraw) this.drawAt(...this.lastDraw);
    }

    clear() {
      this.ctx.setTransform(1, 0, 0, 1, 0, 0);
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      this.lastDraw = null;
    }

    drawAt(name, progress) {
      const wipe = this.wipes[name];
      if (!wipe) return;
      this.ctx.setTransform(1, 0, 0, 1, 0, 0);
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      const count = wipe.draw(this.ctx, this.width, this.height, progress);
      this.lastDraw = [name, progress];
      return count;
    }

    // Where the wipe hides the most of the hero: the moment to swap the mode underneath.
    peak(name) {
      const key = `${name}:${Math.round(this.width)}x${Math.round(this.height)}:${this.factualOptions.count}:${this.factualOptions.gap}:${this.factualOptions.eased}`;
      if (this.coverage[key]) return this.coverage[key];
      const w = 160;
      const h = Math.max(1, Math.round((160 * this.height) / Math.max(1, this.width)));
      const probe = document.createElement("canvas");
      probe.width = w;
      probe.height = h;
      const ctx = probe.getContext("2d", { willReadFrequently: true });
      let best = { at: 0.5, cover: 0 };
      const curve = [];
      for (let i = 1; i < 40; i += 1) {
        const p = i / 40;
        ctx.clearRect(0, 0, w, h);
        this.wipes[name].draw(ctx, w, h, p);
        const data = ctx.getImageData(0, 0, w, h).data;
        let covered = 0;
        for (let k = 3; k < data.length; k += 4) if (data[k] > 128) covered += 1;
        const cover = covered / (w * h);
        curve.push(cover);
        if (cover > best.cover) best = { at: p, cover };
      }
      this.coverage[key] = { ...best, curve };
      return this.coverage[key];
    }

    // Play `name` from 0→1 (or 1→0 when reverse), calling onSwap once at swapAt.
    play(name, { duration = 1, reverse = false, swapAt = 0.5, speed = 1, onSwap, onFrame, onEnd } = {}) {
      cancelAnimationFrame(this.raf);
      const total = (duration * 1000) / speed;
      const started = performance.now();
      let swapped = false;
      const tick = (now) => {
        const t = Math.min(1, (now - started) / total);
        const p = reverse ? 1 - t : t;
        this.drawAt(name, p);
        onFrame?.(t);
        if (!swapped && t >= (reverse ? 1 - swapAt : swapAt)) { swapped = true; onSwap?.(); }
        if (t < 1) this.raf = requestAnimationFrame(tick);
        else { if (!swapped) onSwap?.(); this.clear(); onEnd?.(); }
      };
      this.raf = requestAnimationFrame(tick);
    }

    stop() { cancelAnimationFrame(this.raf); }
  }

  window.HeroWipe = HeroWipe;
})();
