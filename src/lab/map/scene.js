// The map itself: a plate of stars under a camera that dragging moves, like a road map.
// Plain three.js, one draw call for all stars; it draws only while something changes.
// React (MapPage.jsx) owns everything around it and tells it what is open.

import {
  AdditiveBlending, BufferAttribute, BufferGeometry, CanvasTexture, Color, Float32BufferAttribute, LineBasicMaterial,
  LineSegments, Mesh, MeshBasicMaterial, MOUSE, PerspectiveCamera, PlaneGeometry, Points, PointsMaterial, Scene,
  ShaderMaterial, Spherical, TOUCH, Vector3, Matrix4, WebGLRenderer,
} from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { STAGE_TINT } from './model.js';
import { Names } from './names.js';

const NIGHT = '#070b18', BRASS = '#e2b953';
const RIM = 1235;                      // outer edge of the brass rim
const NEAREST = 55, FARTHEST = 3600;   // zoom limits
const TILT = { whole: 0.46, field: 0.6, star: 0.72 }; // camera angle from straight above
const FIELD_TINTS = ['#3b5aa8', '#2f7480', '#6a4a86', '#8a5a34', '#41689a', '#5c6a3a', '#7c4258'];

const VERTEX = `
attribute vec3 col; attribute float siz, lit, sd; uniform float px, t, tw; varying vec3 c; varying float a, big, near, clear;
void main() {
  vec4 m = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * m;
  float s = siz * px / -m.z;                       // size on screen
  float mag = smoothstep(4.5, 9.2, siz);           // importance: bright from afar, the rest stays faint
  float w = 1. + tw * .16 * sin(t * (1. + sd * 2.) + sd * 40.);
  float show = mix(.5, 1., smoothstep(.1, 1., lit)); // dimmed stars also shrink, or they turn into grey discs
  big = smoothstep(9., 30., s) * smoothstep(.5, 1., lit);
  near = smoothstep(3., 14., s);
  clear = smoothstep(.3, 1., lit);                 // dimmed stars keep their colour instead of a grey core
  gl_PointSize = lit <= .001 ? 0. : clamp(s * 3.1 * w * show, lit > 1.5 ? 13. : mix(2.4, 9., mag * mag), 170.);
  c = col; a = min(1., lit) * (lit > 1.5 ? 1. : mix(mix(.38, 1., mag), 1., near));
}`;
const FRAGMENT = `
varying vec3 c; varying float a, big, near, clear;
void main() {
  vec2 p = gl_PointCoord * 2. - 1.; float r = length(p); if (r > 1.) discard;
  float core = exp(-r * r * mix(9., 22., near)), halo = pow(1. - r, 2.6) * mix(.35, .5, near);
  float ray = big * .5 * (max(0., 1. - abs(p.x) * 22.) + max(0., 1. - abs(p.y) * 22.)) * pow(1. - r, 1.6);
  gl_FragColor = vec4(mix(pow(c, vec3(1.45)), vec3(1.), core * mix(.25, .8, near) * clear) * (core * 1.15 + halo + ray), a);
}`;

const ease = (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

export class MapScene {
  /**
   * @param host   element to draw into
   * @param on     { star(i), nothing(), touch(), drawn() }: a star was tapped, empty sky was tapped, first contact, first picture
   * @param calm   true for people who prefer reduced motion
   */
  constructor(host, model, { on, calm, label }) {
    Object.assign(this, { host, model, on, calm });
    const n = model.stars.length;
    this.sky = Object.assign(document.createElement('canvas'), { className: 'am-sky', tabIndex: 0 });
    this.sky.setAttribute('aria-label', label);
    this.sky.setAttribute('role', 'application');
    const over = Object.assign(document.createElement('canvas'), { className: 'am-names' });
    over.setAttribute('aria-hidden', 'true');
    host.append(this.sky, over);

    this.gl = new WebGLRenderer({ canvas: this.sky, antialias: true, powerPreference: 'high-performance' });
    this.gl.setClearColor(NIGHT);
    this.scene = new Scene();
    this.cam = new PerspectiveCamera(42, 1, 2, 9000);
    this.cam.position.set(0, 2600, 1500);
    this.names = new Names(over, model, calm);

    this.pos = new Float32Array(n * 3);
    this.lit = new Float32Array(n).fill(1);
    this.sx = new Float32Array(n); this.sy = new Float32Array(n); this.sz = new Float32Array(n);
    this.view = { free: { x: 0, y: 0, w: 1, h: 1 }, phone: false, blocked: [] };
    this.open = { focus: null, keep: null };
    this.layers = { quiet: false, lines: false, today: true, full: true };
    this.special = new Set();
    this.hover = null;
    this.off = [0, 0]; this.offTo = [0, 0]; // shifts the picture so its subject stays beside the card
    this.fly = null;
    this.dirty = 2;

    this.glow = []; // what only full quality shows
    this.#stars();
    this.#plate();
    this.#fields();
    this.web = this.#lines(new Float32Array(0), '#8ea6e6', 0.07);
    this.web.visible = false;
    this.ties = this.#lines(new Float32Array(0), BRASS, 0.75);
    this.#controls();
    this.#pointer();
    this.#light();
    // Phones take the graphics memory back while another app is in front. three.js rebuilds
    // everything on return, but draws nothing until it is asked to.
    this.sky.addEventListener('webglcontextrestored', () => this.wake(), { signal: this.gone.signal });

    let last = performance.now(), drawnAt = 0;
    const frame = (now) => {
      this.raf = requestAnimationFrame(frame);
      const dt = Math.min(50, now - last);
      last = now;
      if (document.hidden) return;
      this.#move(now, dt);
      const twinkle = !calm && this.layers.full && !this.view.phone && now - drawnAt > 42;
      if (!this.dirty && !twinkle) return;
      drawnAt = now;
      this.#draw(now, dt);
    };
    this.raf = requestAnimationFrame(frame);
    document.fonts?.ready.then(() => this.wake());
  }

  wake() { this.dirty = Math.max(this.dirty, 2); }

  dispose() {
    cancelAnimationFrame(this.raf);
    this.gone?.abort();
    this.ctl.dispose();
    this.scene.traverse((o) => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose(); });
    this.gl.dispose();
    this.gl.forceContextLoss(); // browsers allow only a handful of live contexts
    this.host.replaceChildren();
  }

  // ── What React tells the map ──────────────────────────────────────────────

  /** Room for the map: `free` is the part no card or bar covers, `blocked` the controls names keep clear of. */
  setView({ free, phone, blocked }) {
    this.view = { free, phone, blocked };
    const w = this.host.clientWidth, h = this.host.clientHeight;
    // Light: fewer pixels and no glow. Names stay sharp either way, they cost little.
    const dpr = devicePixelRatio || 1, ratio = Math.min(dpr, this.layers.full ? (phone ? 3 : 2) : 1.5);
    const first = !this.w;
    if (w && h && (w !== this.w || h !== this.h || ratio !== this.ratio)) {
      Object.assign(this, { w, h, ratio });
      this.gl.setPixelRatio(ratio);
      this.gl.setSize(w, h, false);
      this.names.resize(w, h, Math.min(dpr, 2));
      this.cam.aspect = w / h;
      this.px = h / (2 * Math.tan((this.cam.fov * Math.PI) / 360)); // css pixels per unit at distance 1
      this.starUniforms.px.value = this.px * ratio;
      this.cam.updateProjectionMatrix();
    }
    this.offTo = [this.w / 2 - (free.x + free.w / 2), this.h / 2 - (free.y + free.h / 2)];
    if (first) { this.off = [...this.offTo]; this.showAll(true); }
    this.wake();
  }

  /** What is open: one star with its relatives, or a set of stars, or nothing. */
  setOpen({ focus = null, ids = null }) {
    this.open = { focus, keep: ids ? new Set(ids) : null };
    this.special = focus != null ? new Set([focus, ...this.model.stars[focus].near.map((r) => r.i)]) : new Set(ids && ids.length <= 3 ? ids : []);
    this.#light();
  }

  setLayers(layers) {
    this.layers = layers;
    this.web.visible = layers.lines;
    if (layers.lines && !this.web.geometry.attributes.position.count) this.#connect(this.web, this.#allPairs());
    for (const o of this.glow) o.visible = layers.full;
    if (this.w) this.setView(this.view); // another quality means another number of pixels
    this.#light();
  }

  /** The descriptions, links and today's star have arrived: same stars, more to show. */
  addDetails() {
    if (this.layers.lines) this.#connect(this.web, this.#allPairs());
    this.#light();
  }

  // ── Camera ────────────────────────────────────────────────────────────────

  /** Fit the whole plate into the free part of the screen. */
  showAll(instant = false) {
    const { free, phone } = this.view;
    const v = Math.tan((this.cam.fov * Math.PI) / 360);
    const fit = (RIM / Math.min((v * free.h) / this.h, (v * free.w) / this.h)) * (phone ? 0.74 : 0.9 * 1.16);
    this.#flyTo(new Vector3(0, 0, 55), Math.min(fit, FARTHEST), { polar: TILT.whole, azimuth: 0, ms: instant ? 1 : 1200 });
  }

  flyToStar(i) {
    const far = this.cam.position.distanceTo(this.ctl.target);
    this.#flyTo(new Vector3(...this.model.stars[i].at), clamp(far * 0.5, 190, 300), { polar: TILT.star, ms: 1150 });
  }

  flyToStars(ids) {
    if (!ids.length) return; // nowhere to go, and dividing by zero would lose the camera for good
    const at = ids.map((i) => new Vector3(...this.model.stars[i].at));
    const mid = at.reduce((s, p) => s.add(p), new Vector3()).divideScalar(at.length);
    const r = Math.max(70, ...at.map((p) => p.distanceTo(mid)));
    this.#flyTo(mid, Math.min(r * 3.1 * (this.view.phone ? 1.5 : 1), 3300), { polar: 0.5 });
  }

  flyToField(f) { this.#flyTo(new Vector3(f.x, 0, f.y), Math.max(260, f.r * 3.4), { polar: TILT.field }); }

  zoom(factor) {
    const d = this.cam.position.distanceTo(this.ctl.target);
    this.#flyTo(this.ctl.target.clone(), clamp(d * factor, 60, 3400), { ms: 380 });
  }

  #flyTo(target, distance, { polar, azimuth, ms = 1100 } = {}) {
    // An update without damping throws away leftover momentum, which would push the target off course.
    this.ctl.enableDamping = false; this.ctl.update(); this.ctl.enableDamping = !this.calm;
    const from = new Spherical().setFromVector3(this.cam.position.clone().sub(this.ctl.target));
    let az = azimuth ?? from.theta;
    while (az - from.theta > Math.PI) az -= 2 * Math.PI;
    while (az - from.theta < -Math.PI) az += 2 * Math.PI;
    this.fly = { t0: performance.now(), ms: this.calm ? 1 : ms, a: this.ctl.target.clone(), b: target, from, to: new Spherical(distance, polar ?? from.phi, az) };
    this.ctl.enabled = false;
    this.wake();
  }

  #controls() {
    const c = new OrbitControls(this.cam, this.sky);
    Object.assign(c, {
      enableDamping: !this.calm, dampingFactor: 0.085, zoomToCursor: true, zoomSpeed: 1.15, rotateSpeed: 0.55, keyPanSpeed: 28,
      screenSpacePanning: false, minPolarAngle: 0.02, maxPolarAngle: 1.12, minDistance: NEAREST, maxDistance: FARTHEST,
      mouseButtons: { LEFT: MOUSE.PAN, MIDDLE: MOUSE.DOLLY, RIGHT: MOUSE.ROTATE },
      touches: { ONE: TOUCH.PAN, TWO: TOUCH.DOLLY_ROTATE },
    });
    c.addEventListener('change', () => this.wake());
    c.listenToKeyEvents(this.sky);
    this.ctl = c;
  }

  #move(now, dt) {
    const { ctl, cam, fly } = this;
    if (fly) {
      const x = Math.min(1, (now - fly.t0) / fly.ms), q = ease(x), mix = (a, b) => a + (b - a) * q;
      const s = new Spherical(Math.exp(mix(Math.log(fly.from.radius), Math.log(fly.to.radius))), mix(fly.from.phi, fly.to.phi), mix(fly.from.theta, fly.to.theta)).makeSafe();
      ctl.target.lerpVectors(fly.a, fly.b, q);
      cam.position.setFromSpherical(s).add(ctl.target);
      cam.lookAt(ctl.target);
      if (x === 1) { this.fly = null; ctl.enabled = true; }
      this.wake();
    } else {
      ctl.update();
      const lim = 1150; // the plate can't be dragged out of sight
      if (ctl.target.length() > lim) {
        const back = ctl.target.clone().setLength(lim).sub(ctl.target);
        ctl.target.add(back); cam.position.add(back);
      }
    }
    const dx = this.offTo[0] - this.off[0], dy = this.offTo[1] - this.off[1];
    if (Math.abs(dx) + Math.abs(dy) > 0.4) {
      const k = this.calm ? 1 : 1 - Math.exp(-dt / 110);
      this.off[0] += dx * k; this.off[1] += dy * k;
      this.wake();
    }
  }

  // ── Drawing ───────────────────────────────────────────────────────────────

  #draw(now, dt) {
    if (!this.w) return;
    const moved = this.dirty > 0;
    if (moved) this.dirty -= 1;
    this.starUniforms.t.value = now / 1000;
    this.cam.setViewOffset(this.w, this.h, this.off[0], this.off[1], this.w, this.h);
    this.cam.updateMatrixWorld();
    this.gl.render(this.scene, this.cam);
    if (!this.shown) { this.shown = true; this.on.drawn?.(); }
    if (!moved) return; // twinkling moves no names
    this.#project();
    const v = new Vector3();
    const fading = this.names.draw({
      sx: this.sx, sy: this.sy, sz: this.sz, lit: this.lit, px: this.px, dist: this.cam.position.distanceTo(this.ctl.target),
      focus: this.open.focus, keep: this.open.keep, special: this.special, hover: this.hover, today: this.layers.today ? this.model.today : null, phone: this.view.phone, blocked: this.view.blocked,
      locate: (f) => { v.set(f.x, 0, f.y).project(this.cam); return v.z > 1 ? null : { x: ((v.x + 1) * this.w) / 2, y: ((1 - v.y) * this.h) / 2 }; },
    }, dt);
    if (fading) this.dirty = Math.max(this.dirty, 1);
  }

  #project() {
    const e = new Matrix4().multiplyMatrices(this.cam.projectionMatrix, this.cam.matrixWorldInverse).elements;
    const { pos, sx, sy, sz, w, h } = this;
    for (let i = 0; i < sx.length; i++) {
      const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2], q = e[3] * x + e[7] * y + e[11] * z + e[15];
      sz[i] = q;
      sx[i] = (((e[0] * x + e[4] * y + e[8] * z + e[12]) / q + 1) * w) / 2;
      sy[i] = ((1 - (e[1] * x + e[5] * y + e[9] * z + e[13]) / q) * h) / 2;
    }
  }

  // 0 = hidden, below 1 = in the background, 1 = normal, 2 = part of the open collection
  #light() {
    const { focus, keep } = this.open, near = focus != null ? this.special : null;
    for (const s of this.model.stars) {
      const base = s.node.lifecycle_stage === 'Abandoned' && !this.layers.quiet ? 0 : 1;
      this.lit[s.i] = near ? (near.has(s.i) ? 1 : base * 0.34) : keep ? (keep.has(s.i) ? 2 : base * 0.12) : base;
    }
    this.litAttribute.needsUpdate = true;
    this.#connect(this.ties, focus != null ? this.model.stars[focus].near.map((r) => [focus, r.i]) : []);
    this.wake();
  }

  #allPairs() {
    const out = [], seen = new Set();
    for (const s of this.model.stars) for (const r of s.near) {
      const key = s.i < r.i ? `${s.i}-${r.i}` : `${r.i}-${s.i}`;
      if (!seen.has(key)) { seen.add(key); out.push([s.i, r.i]); }
    }
    return out;
  }

  #connect(lines, pairs) {
    const a = new Float32Array(pairs.length * 6);
    pairs.forEach(([p, q], k) => { a.set(this.pos.subarray(p * 3, p * 3 + 3), k * 6); a.set(this.pos.subarray(q * 3, q * 3 + 3), k * 6 + 3); });
    lines.geometry.dispose(); // frees the old buffer on the graphics card
    lines.geometry.setAttribute('position', new BufferAttribute(a, 3));
  }

  #lines(points, color, opacity) {
    const geometry = new BufferGeometry().setAttribute('position', new Float32BufferAttribute(points, 3));
    const lines = new LineSegments(geometry, new LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false }));
    lines.frustumCulled = false;
    this.scene.add(lines);
    return lines;
  }

  #stars() {
    const n = this.model.stars.length;
    const col = new Float32Array(n * 3), siz = new Float32Array(n), sd = new Float32Array(n), c = new Color();
    for (const s of this.model.stars) {
      this.pos.set(s.at, s.i * 3);
      c.set(STAGE_TINT[s.node.lifecycle_stage] ?? '#ffffff').toArray(col, s.i * 3);
      siz[s.i] = s.size;
      sd[s.i] = (s.i * 0.618) % 1; // each star twinkles in its own time
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(this.pos, 3));
    g.setAttribute('col', new BufferAttribute(col, 3));
    g.setAttribute('siz', new BufferAttribute(siz, 1));
    g.setAttribute('sd', new BufferAttribute(sd, 1));
    this.litAttribute = new BufferAttribute(this.lit, 1);
    g.setAttribute('lit', this.litAttribute);
    this.starUniforms = { px: { value: 1 }, t: { value: 0 }, tw: { value: this.calm ? 0 : 1 } };
    const points = new Points(g, new ShaderMaterial({
      uniforms: this.starUniforms, vertexShader: VERTEX, fragmentShader: FRAGMENT, transparent: true, depthWrite: false, blending: AdditiveBlending,
    }));
    points.frustumCulled = false;
    this.scene.add(points);

    // A few far stars behind the plate give depth when it tilts.
    const back = [];
    let s = 7;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 900; i++) {
      const u = rnd() * 2 - 1, t = rnd() * 6.283, q = Math.sqrt(1 - u * u) * 4200;
      back.push(q * Math.cos(t), u * 4200, q * Math.sin(t));
    }
    const far = new Points(new BufferGeometry().setAttribute('position', new Float32BufferAttribute(back, 3)),
      new PointsMaterial({ color: '#8d9ac4', size: 1.4, sizeAttenuation: false, transparent: true, opacity: 0.5, depthWrite: false }));
    this.glow.push(far);
    this.scene.add(far);
  }

  // The plate: a graduated brass rim and two fine circles, as on an astrolabe.
  #plate() {
    const turn = (d) => (d * Math.PI) / 180;
    const ring = (r, step) => {
      const p = [];
      for (let d = 0; d < 360; d += step) for (const q of [d, d + step]) p.push(Math.cos(turn(q)) * r, -14, Math.sin(turn(q)) * r);
      return p;
    };
    const rim = [1090, 1140, 1210].flatMap((r) => ring(r, 2));
    for (let d = 0; d < 360; d++) {
      const out = d % 30 === 0 ? 1210 : d % 10 === 0 ? 1175 : d % 5 === 0 ? 1158 : 1150;
      for (const r of [1140, out]) rim.push(Math.cos(turn(d)) * r, -14, Math.sin(turn(d)) * r);
    }
    this.#lines(rim, BRASS, 0.42);
    this.#lines([360, 725].flatMap((r) => ring(r, 3)), '#8fa3d8', 0.13);
  }

  // Faint tints under the fields, as in an atlas.
  #fields() {
    const cv = Object.assign(document.createElement('canvas'), { width: 128, height: 128 });
    const x = cv.getContext('2d'), g = x.createRadialGradient(64, 64, 4, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(0.55, 'rgba(255,255,255,.42)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    const map = new CanvasTexture(cv), plane = new PlaneGeometry(2, 2).rotateX(-Math.PI / 2);
    this.model.fields.forEach((f, k) => {
      const m = new Mesh(plane, new MeshBasicMaterial({ map, color: FIELD_TINTS[k % FIELD_TINTS.length], transparent: true, depthWrite: false, blending: AdditiveBlending, opacity: 0.3 }));
      m.position.set(f.x, -18, f.y);
      m.scale.setScalar(f.r * 1.45);
      m.renderOrder = -1;
      this.glow.push(m);
      this.scene.add(m);
    });
  }

  // ── Tap and hover ─────────────────────────────────────────────────────────

  #pick(x, y, reach) {
    const name = this.names.hit(x, y);
    if (name) return name;
    let best = null, least = Infinity;
    for (let i = 0; i < this.sx.length; i++) {
      if (this.sz[i] < 4 || this.lit[i] < 0.1) continue;
      const edge = Math.min(14, ((this.model.stars[i].size * this.px) / this.sz[i]) * 0.4);
      const d = Math.hypot(this.sx[i] - x, this.sy[i] - y) - edge;
      if (d < reach && d + this.sz[i] * 0.004 < least) { least = d + this.sz[i] * 0.004; best = { i }; }
    }
    return best;
  }

  #pointer() {
    this.gone = new AbortController();
    const { signal } = this.gone, { sky } = this;
    let down = null, fingers = 0;
    // First in line, so a drag can interrupt a flight before the controls look at it.
    sky.addEventListener('pointerdown', () => { if (this.fly) { this.fly = null; this.ctl.enabled = true; } }, { signal, capture: true });
    sky.addEventListener('pointerdown', (e) => {
      fingers += 1;
      down = fingers === 1 ? { x: e.clientX, y: e.clientY, t: performance.now() } : null;
      sky.classList.add('is-dragging');
      this.on.touch?.();
    }, { signal });
    addEventListener('pointerup', (e) => {
      fingers = Math.max(0, fingers - 1);
      sky.classList.remove('is-dragging');
      const d = down;
      down = null;
      if (!d || e.target !== sky || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 7 || performance.now() - d.t > 500 || e.button > 0) return;
      const hit = this.#pick(e.clientX, e.clientY, e.pointerType === 'mouse' ? 9 : 22);
      if (hit?.field) this.flyToField(hit.field);
      else if (hit) this.on.star(hit.i);
      else this.on.nothing();
    }, { signal });
    addEventListener('pointercancel', () => { fingers = 0; down = null; sky.classList.remove('is-dragging'); }, { signal });
    sky.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || e.buttons) return;
      const hit = this.#pick(e.clientX, e.clientY, 7), over = hit && !hit.field ? hit.i : null;
      sky.classList.toggle('is-over', Boolean(hit));
      if (over !== this.hover) { this.hover = over; this.wake(); }
    }, { signal });
    sky.addEventListener('pointerleave', () => { if (this.hover != null) { this.hover = null; this.wake(); } }, { signal });
    // Safari zooms the whole page on a pinch unless told otherwise.
    document.addEventListener('gesturestart', (e) => e.preventDefault(), { signal });
  }
}
