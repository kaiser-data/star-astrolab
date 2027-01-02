// Names on the map, as on a road map: the important ones first, none on top of another.
// Drawn on a 2D canvas above the stars, because text in WebGL costs a texture per name.

const SANS = '"Geist Variable", system-ui, sans-serif';
const SERIF = '"Hoefler Text", "Iowan Old Style", "EB Garamond", Palatino, Georgia, serif';
const GOLD = '#e2b953';
const overlap = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
const clip = (text) => (text.length > 26 ? `${text.slice(0, 25)}…` : text);

export class Names {
  constructor(canvas, model, calm) {
    this.ink = canvas.getContext('2d');
    this.canvas = canvas;
    this.model = model;
    this.calm = calm;
    this.fade = new Map(); // star → opacity, so names ease in instead of popping
    this.drawn = [];       // what is on screen now: { x, y, w, h, i } or { …, field }
    this.order = model.stars.map((s) => s.i)
      .sort((a, b) => model.stars[b].size - model.stars[a].size || model.stars[b].node.stars - model.stars[a].node.stars);
    this.fields = model.fields.filter((f) => f.name).sort((a, b) => b.n - a.n);
  }

  resize(w, h, ratio) {
    this.w = w; this.h = h;
    this.canvas.width = w * ratio; this.canvas.height = h * ratio;
    this.ink.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  /** The name under a point, if any. */
  hit(x, y) {
    return this.drawn.find((b) => x >= b.x - 4 && x <= b.x + b.w + 4 && y >= b.y - 6 && y <= b.y + b.h + 6) ?? null;
  }

  /**
   * @param v { sx, sy, sz, lit, px, dist, focus, special, keep, hover, today, phone, blocked, locate }
   *   sx/sy/sz: star positions on screen; px: pixels a unit covers at distance 1;
   *   special: stars that are named first; keep: the lit collection or null;
   *   blocked: rectangles of the controls; locate(field): its place on screen or null
   * @returns true while names are still fading in
   */
  draw(v, dt) {
    const { ink, model } = this;
    const { stars } = model, { today } = v;
    ink.clearRect(0, 0, this.w, this.h);
    this.taken = v.blocked.map((r) => ({ x: r.x - 4, y: r.y - 4, w: r.width + 8, h: r.height + 8 }));
    this.drawn = [];
    const now = new Map();
    const radius = (i, k) => (stars[i].size * v.px) / v.sz[i] * k;

    const put = (i, strong) => {
      const x = v.sx[i], y = v.sy[i];
      if (v.sz[i] < 4 || x < -20 || x > this.w + 20 || y < -20 || y > this.h + 20) return false;
      const fs = strong ? 16 : Math.min(15, 11.5 + stars[i].size / 5);
      const rad = Math.min(26, radius(i, 0.42));
      const text = clip(i === today && !strong ? `Today: ${stars[i].short}` : stars[i].short);
      ink.font = `${strong ? 600 : 450} ${fs}px ${SANS}`;
      const w = ink.measureText(text).width;
      const ringed = v.focus === i || (i === today && v.focus == null);
      const gap = ringed ? Math.max(rad, 13) + 11 : rad + 5;
      const box = { x: x + gap, y: y - fs * 0.62, w, h: fs * 1.24, i };
      if (box.x + w > this.w - 6) box.x = x - gap - w;
      if (!strong && this.taken.some((b) => overlap(box, b))) return false;
      this.taken.push({ x: box.x - 5, y: box.y - 2, w: w + 10, h: box.h + 4 });
      now.set(i, { text, fs, box, strong });
      return true;
    };

    // Whatever is open comes first, then today's star, then what the pointer is on.
    if (v.focus != null) put(v.focus, true);
    v.special.forEach((i) => now.has(i) || put(i, false));
    if (today != null && !v.keep && !now.has(today)) put(today, false);
    if (v.hover != null && !now.has(v.hover)) put(v.hover, true);
    if (v.keep) {
      let n = 0;
      for (const i of this.order) {
        if (n > (v.phone ? 9 : 18)) break;
        if (v.keep.has(i) && !now.has(i) && put(i, false)) n += 1;
      }
    }
    // Field names claim their place before the small stars, and fade out up close.
    const strength = Math.min(1, Math.max(0, (v.dist - 330) / 260)) * (v.keep ? 0.4 : v.focus != null ? 0.5 : 1);
    if (strength > 0.02) this.#fieldNames(v, strength);

    const limit = Math.round((v.phone ? 16 : 34) * Math.min(1.5, Math.max(0.35, 900 / v.dist)));
    for (const i of this.order) {
      if (now.size >= limit) break;
      if (now.has(i) || v.lit[i] < 0.5) continue;
      if (v.dist > 1500 && stars[i].node.stars < 20000) continue;
      put(i, false);
    }

    let fading = false;
    for (const [i, l] of now) {
      const a = Math.min(1, (this.fade.get(i) ?? (this.calm ? 1 : 0)) + dt / 180);
      this.fade.set(i, a);
      if (a < 1) fading = true;
      ink.font = `${l.strong ? 600 : 450} ${l.fs}px ${SANS}`;
      this.#text(l.text, l.box.x, l.box.y + l.fs * 0.97, l.strong || i === today ? '#f3d488' : '#e6e2d6', a, 3.5);
      this.drawn.push(l.box);
    }
    for (const i of this.fade.keys()) if (!now.has(i)) this.fade.delete(i);

    if (v.focus != null) this.#ring(v, v.focus, 13, radius);
    else if (today != null && !v.keep) this.#ring(v, today, 8, radius);
    ink.globalAlpha = 1;
    return fading;
  }

  #fieldNames(v, strength) {
    const { ink } = this;
    for (const f of this.fields) {
      const at = v.locate(f);
      if (!at || at.x < 0 || at.x > this.w || at.y < 0 || at.y > this.h) continue;
      const wanted = (v.phone ? 9 : 11) + Math.sqrt(f.n) * 0.62 * Math.min(1.5, 1700 / v.dist);
      const fs = Math.min(v.phone ? 17 : 25, Math.max(12.5, wanted));
      ink.font = `500 ${fs}px ${SERIF}`;
      ink.letterSpacing = `${fs * 0.13}px`; // Safari before 17 ignores it, which only looks tighter
      const w = ink.measureText(f.name).width;
      // In the middle of its field, or a little above or below if something is there already.
      const box = [0, -2, 2].map((k) => ({ x: at.x - w / 2, y: at.y + (k - 0.6) * fs, w, h: fs * 1.2 }))
        .find((b) => !this.taken.some((t) => overlap(b, t)));
      if (box) {
        this.taken.push({ x: box.x - 6, y: box.y - 4, w: w + 12, h: box.h + 8 });
        this.#text(f.name, box.x, box.y + fs * 0.93, '#e9c877', strength, 4);
        this.drawn.push({ ...box, field: f });
      }
      ink.letterSpacing = '0px';
    }
  }

  #text(text, x, y, colour, alpha, outline) {
    const { ink } = this;
    ink.globalAlpha = alpha;
    ink.lineJoin = 'round';
    ink.lineWidth = outline;
    ink.strokeStyle = 'rgb(7 11 24 / .88)';
    ink.strokeText(text, x, y);
    ink.fillStyle = colour;
    ink.fillText(text, x, y);
  }

  // A ring with four ticks, like the pointer on an astrolabe.
  #ring(v, i, least, radius) {
    if (v.sz[i] < 4) return;
    const { ink } = this;
    const x = v.sx[i], y = v.sy[i], r = Math.max(least, radius(i, 0.62));
    ink.globalAlpha = 1;
    ink.strokeStyle = GOLD;
    ink.lineWidth = 1.6;
    ink.beginPath(); ink.arc(x, y, r, 0, 7); ink.stroke();
    ink.beginPath();
    for (const [c, s] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) { ink.moveTo(x + c * r, y + s * r); ink.lineTo(x + c * (r + 6), y + s * (r + 6)); }
    ink.stroke();
  }
}
