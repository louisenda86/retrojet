/* ───────── CORE: maths, seeded noise, entity-component world ───────── */
const SV = window.SV = window.SV || {};
SV.VERSION = '3.0';
/* event bus: gameplay emits, HUD and audio listen */
const bus = {}; SV.on = (k, f) => (bus[k] = bus[k] || []).push(f); SV.emit = (k, d) => (bus[k] || []).forEach(f => f(d));
SV.clamp = (v, a, b) => v < a ? a : v > b ? b : v;
SV.lerp = (a, b, t) => a + (b - a) * t;
SV.damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
SV.smooth = (a, b, v) => { const t = SV.clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
SV.rng = seed => { let s = seed >>> 0; return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
SV.hash = (x, y, s = 0) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(s | 0, 1274126177); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
SV.noise = (x, y, s = 0) => {
  const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  const a = SV.hash(xi, yi, s), b = SV.hash(xi + 1, yi, s), c = SV.hash(xi, yi + 1, s), d = SV.hash(xi + 1, yi + 1, s);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
SV.fbm = (x, y, s = 0, o = 4) => { let v = 0, a = .5, n = 0; for (let i = 0; i < o; i++) { v += a * SV.noise(x, y, s + i * 17); n += a; x *= 2.03; y *= 2.03; a *= .5; } return v / n; };
SV.pick = (arr, r = Math.random()) => arr[Math.min(arr.length - 1, Math.floor(r * arr.length))];

/* Entities are plain objects; a component is a key on the object.
   query('hp','air') returns a live cached list of every entity holding those keys. */
SV.World = class {
  constructor() { this.ents = []; this.queries = new Map(); this.systems = []; this.dead = []; this.id = 1; }
  add(e) {
    e.id = this.id++; e.alive = true; this.ents.push(e);
    for (const q of this.queries.values()) if (q.keys.every(k => k in e)) q.list.push(e);
    return e;
  }
  query(...keys) {
    const k = keys.join('|'); let q = this.queries.get(k);
    if (!q) { q = { keys, list: this.ents.filter(e => e.alive && keys.every(c => c in e)) }; this.queries.set(k, q); }
    return q.list;
  }
  kill(e) { if (e.alive) { e.alive = false; this.dead.push(e); } }
  system(name, fn) { this.systems.push({ name, fn }); return this; }
  run(dt) { for (const s of this.systems) s.fn(dt); this.flush(); }
  flush() {
    if (!this.dead.length) return;
    for (const e of this.dead) e.dispose && e.dispose();
    this.ents = this.ents.filter(e => e.alive);
    for (const q of this.queries.values()) q.list = q.list.filter(e => e.alive);
    this.dead.length = 0;
  }
  clear() { for (const e of this.ents) this.kill(e); this.flush(); }
};
