/* ───────── FX 3: cumulus fireballs, bead smoke, capsule tracers, dithered ribbons, inked splashes, torn plate debris ───────── */
import * as THREE from 'three';
const SV = window.SV, { scene, balls, shots, rings, ribbons, U } = SV.R, FX = SV.fx = {}, rnd = Math.random, { clamp, lerp } = SV;
const C = h => [(h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255]; FX.rgb = C;
/* gameplay hands over loud values; bring them back to flat paint */
const flat = (c, g = .72) => { const m = Math.max(1, c[0], c[1], c[2]); return [Math.pow(c[0] / m, g), Math.pow(c[1] / m, g), Math.pow(c[2] / m, g)]; };
const paint = c => c.q || (c.q = flat(c)), soft = c => c.s || (c.s = flat(c, .46));

/* ── particles. k: 1 fire that cools to soot, 0 matte smoke, 2 white water, 3 spark line, 4 glint ── */
const MAXP = 1500, pool = []; FX.live = [];
const SOOT = [.24, .21, .27], ASH = [.56, .53, .6];
FX.p = (x, y, z, o) => {
  if (FX.live.length > MAXP * SV.R.splatScale + 150) return; const p = pool.pop() || {}, c = o.c0 || SOOT, hot = (o.glow || 0) >= .4; p.k = o.k ?? (o.stretch ? 3 : o.flat ? 2 : hot && c[0] > c[2] * 1.9 && c[0] >= c[1] ? 1 : hot ? 4 : 0); if (o.life < .08) p.k = 4;
  p.x = x; p.y = y; p.z = z; p.vx = o.vx || 0; p.vy = o.vy || 0; p.vz = o.vz || 0; p.t = 0; p.T = o.life || 1; const m = p.k === 3 || p.k === 4 ? 1 : 1.2; p.s0 = (o.s0 ?? 1) * m; p.s1 = (o.s1 ?? o.s0 ?? 1) * m; p.c = p.k === 0 ? soft(c) : paint(c); p.c1 = o.c1 && p.k === 0 ? soft(o.c1) : null; p.h = o.heat ?? 1.05; p.drag = o.drag || 0; p.gr = o.grav || 0; p.w = o.world ?? 1; p.tb = o.turb || 0; p.sd = rnd() * 9; p.id = o.id ?? 5; p.sq = o.flat ? .42 : o.sq || .95; p.st = o.stretch || 0; p.keep = o.keep || 0; FX.live.push(p); return p;
};
let eid = 200; const boomId = () => (eid = eid >= 248 ? 200 : eid + 1);
FX.fire = (x, y, z, s, n, id = 6) => { for (let i = 0; i < n; i++) { const a = rnd() * 6.28, d = Math.sqrt(rnd()) * s * .5, v = s * (1.5 + rnd() * 4); FX.p(x + Math.cos(a) * d, y + (rnd() - .3) * s * .5, z + Math.sin(a) * d, { k: 1, vx: Math.cos(a) * v, vy: s * (.6 + rnd() * 2.4), vz: Math.sin(a) * v, life: .4 + rnd() * .5, s0: s * (.3 + rnd() * .3), s1: s * (.55 + rnd() * .55), drag: 4, heat: .8 + rnd() * .45, id }); } };
FX.smoke = (x, y, z, s, n, c = SOOT, life = 1.3) => { for (let i = 0; i < n; i++) { const a = rnd() * 6.28, v = s * (.6 + rnd() * 1.4); FX.p(x + Math.cos(a) * s * .4, y + rnd() * s * .4, z + Math.sin(a) * s * .4, { k: 0, vx: Math.cos(a) * v, vy: 1 + rnd() * 2, vz: Math.sin(a) * v, life: life * (.6 + rnd() * .6), s0: s * .35, s1: s * (.75 + rnd() * .4), c0: c, drag: 2, id: 5 }); } };
FX.smokers = []; FX.column = (x, y, z, s, t) => { if (FX.smokers.length > 7) FX.smokers.shift(); FX.smokers.push({ x, y, z, s, t, n: 0 }); };
FX.sparks = (x, y, z, n, c, v = 26, s = .16) => { for (let i = 0; i < n; i++) { const a = rnd() * 6.28, b = rnd() * 2 - .7, q = v * (.4 + rnd() * .8); FX.p(x, y, z, { k: 3, vx: Math.cos(a) * q, vy: b * q * .6, vz: Math.sin(a) * q, life: .16 + rnd() * .26, s0: s, c0: c, drag: 3, stretch: .05, grav: 18, world: 0 }); } };
const ringL = []; FX.ring = (x, y, z, r, c, n = 26, life = .45) => { if (ringL.length > 24) ringL.shift(); ringL.push({ x, y, z, r, c: paint(c), t: 0, T: life }); };
FX.splash = (x, z, s) => { const id = boomId(), n = Math.ceil(4 + s * 5); for (let i = 0; i < n; i++) { const a = rnd() * 6.28, v = (1 + rnd() * 3) * s; FX.p(x + Math.cos(a) * s * .3, .2, z + Math.sin(a) * s * .3, { k: 2, vx: Math.cos(a) * v, vy: 1 + rnd() * 3, vz: Math.sin(a) * v, life: .4 + rnd() * .3, s0: .2 * s + .15, s1: .55 * s + .1, c0: [1, 1, 1], grav: 9, id }); } for (let i = 0; i < 5; i++) FX.p(x, .3, z, { k: 2, vy: (6 + i * 3.4) * Math.sqrt(s), vx: (rnd() - .5) * s, vz: (rnd() - .5) * s, life: .42 + i * .05, s0: .42 * s + .12, s1: (.4 - i * .05) * s + .1, c0: [1, 1, 1], grav: 26, id }); };
FX.explode = (x, y, z, s, o = {}) => {
  const q = SV.R.splatScale, id = boomId(), P = (a, d, r, h, T, vy = 0, v = 0) => FX.p(x + Math.cos(a) * d, y + (rnd() - .35) * d * .7, z + Math.sin(a) * d, { k: 1, vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy, drag: 4.5, life: T, s0: r * .55, s1: r, heat: h, id, keep: .35 });
  FX.p(x, y, z, { k: 1, life: .09, s0: s * 1.5, s1: s * 1.9, heat: 2, id: 7 }); P(0, 0, s * .95, 1.3, .55 + s * .1, s); const n = Math.ceil((5 + s * 3.4) * q); for (let i = 0; i < n; i++) { const a = i / n * 6.283 + rnd() * .5, ou = i % 2; P(a, s * (ou ? .95 : .5) * (.8 + rnd() * .4), s * (ou ? .42 : .6) * (.8 + rnd() * .5), ou ? .75 + rnd() * .3 : 1.1 + rnd() * .2, (ou ? .5 : .62) + rnd() * .3 + s * .1, 1 + rnd() * 2.5, s * (ou ? 5 : 2.4)); }
  for (let i = 0; i < Math.ceil((2 + s * 2) * q); i++) { const a = rnd() * 6.28; FX.p(x + Math.cos(a) * s * .8, y + s * .3, z + Math.sin(a) * s * .8, { k: 0, vy: 2.4 + rnd() * 2, vx: Math.cos(a) * s * 1.4, vz: Math.sin(a) * s * 1.4, drag: 1.4, life: .9 + rnd() * .7 + s * .1, s0: s * .2, s1: s * (.42 + rnd() * .3), c0: SOOT, c1: ASH, id: 5 }); }
  FX.sparks(x, y, z, Math.ceil((4 + s * 4) * q), [1, .82, .4], 22 + s * 8); if (s > 1.35) { SV.R.shock(x, y, z, s); SV.terrain.push(x, y, z, s * 3.4); } if (y < 5 && s > .8) SV.terrain.scorch(x, z, s * 2.6); if (s > 1.8) FX.ring(x, y, z, s * 4.4, [1, .92, .7]); SV.audio && SV.audio.boom(s); SV.shake && SV.shake(s * .16);
};
const c3 = [0, 0, 0], mixc = (a, b, t) => { c3[0] = lerp(a[0], b[0], t); c3[1] = lerp(a[1], b[1], t); c3[2] = lerp(a[2], b[2], t); return c3; };
FX.updateParticles = (dt, scrollV) => {
  const L = FX.live, T = SV.G.t, px = U.ppu.value;
  for (let i = FX.smokers.length - 1; i >= 0; i--) { const q = FX.smokers[i]; q.t -= dt; q.z += scrollV * dt; if (q.t < 0 || q.z > 40) { FX.smokers.splice(i, 1); continue; } if ((q.n -= dt) < 0) { q.n = .15 / SV.R.splatScale; const a = rnd() * 6.28, f = Math.min(1, q.t); FX.p(q.x + Math.cos(a) * q.s * .4, q.y, q.z + Math.sin(a) * q.s * .4, rnd() < .3 ? { k: 1, vy: 4, life: .8, s0: q.s * .4, s1: q.s * .6, heat: .9, id: 5 } : { k: 0, vy: 5 + rnd() * 2.4, vx: 1.2 + rnd(), life: (1.7 + rnd() * .7) * f, s0: q.s * .4, s1: q.s * 1.05, c0: SOOT, c1: ASH, turb: 5, id: 5 }); } }
  for (let i = ringL.length - 1; i >= 0; i--) { const q = ringL[i]; q.t += dt; q.z += scrollV * dt; const k = q.t / q.T; if (k >= 1) { ringL.splice(i, 1); continue; } rings.push(q.x, q.y, q.z, q.r * (.2 + .8 * Math.sqrt(k)), q.c[0], q.c[1], q.c[2], 1 - k); }
  for (let i = L.length - 1; i >= 0; i--) {
    const p = L[i]; p.t += dt; if (p.t >= p.T) { L[i] = L[L.length - 1]; L.pop(); pool.push(p); continue; }
    if (p.drag) { const k = Math.exp(-p.drag * dt); p.vx *= k; p.vy *= k; p.vz *= k; } p.vy -= p.gr * dt; if (p.tb) { const k = p.tb * dt; p.vx += Math.sin(p.y * .55 + T * 1.7 + p.sd) * k; p.vz += Math.cos(p.x * .5 - T * 1.3 + p.sd) * k; } p.x += p.vx * dt; p.y += p.vy * dt; p.z += (p.vz + p.w * scrollV) * dt; if (p.y < .1 && p.gr) { p.y = .1; p.vy *= -.2; }
    const k = p.t / p.T; if (p.k === 3) { shots.push(p.x, p.y, p.z, .75, p.x - p.vx * p.st, p.y - p.vy * p.st, p.z - p.vz * p.st, 1, p.c[0], lerp(p.c[1], p.c[1] * .5, k), p.c[2] * (1 - k), 0); continue; } if (p.k === 4) { const r = Math.max(1, lerp(p.s0, p.s1, k) * px * .8); shots.push(p.x, p.y, p.z, r, p.x, p.y, p.z, r > 2 ? 0 : 1, p.c[0], p.c[1], p.c[2], 0); continue; }
    const g = 1 - (1 - k) * (1 - k), sh = k > .5 ? 1 - (k - .5) * 2 : 1, r = (p.s0 + (p.s1 - p.s0) * g) * (p.k === 1 ? Math.pow(sh, .6) : Math.sqrt(sh)); if (r * px < .9) continue;
    if (p.k === 1) balls.push(p.x, p.y, p.z, r, 0, 0, 0, 1, p.h * Math.pow(1 - k, .85), p.id, 5, p.sq); else if (p.k === 2) balls.push(p.x, p.y, p.z, r, 1, 1, .98, 2, 0, p.id, 6, p.sq); else { const c = mixc(p.c, p.c1 || p.c, Math.min(1, k * 1.5)); balls.push(p.x, p.y, p.z, r, c[0], c[1], c[2], 0, 0, p.id, 4, p.sq); }
  }
  /* ribbons drift back with the world */
  for (const [k, t] of trails) { for (let i = t.p.length - 1; i >= 0; i--) { const q = t.p[i]; q[3] += dt; q[2] += scrollV * dt; if (q[3] > t.T) { t.p.splice(0, i + 1); break; } } if (!t.p.length) trails.delete(k); }
};
const trails = new Map(); FX.trail = (key, x, y, z, w = .14, c = [1, .99, .95], T = .7) => { let t = trails.get(key); if (!t) trails.set(key, t = { p: [], w, c, T }); t.w = w; const l = t.p[t.p.length - 1]; if (l && Math.hypot(l[0] - x, l[1] - y, l[2] - z) < .35) { l[0] = x; l[1] = y; l[2] = z; l[3] = 0; } else t.p.push([x, y, z, 0]); };
FX.clear = () => { FX.smokers.length = ringL.length = 0; while (FX.live.length) pool.push(FX.live.pop()); deb.length = 0; trails.clear(); };

/* ── torn plates with bounce ── */
const DN = 420, dk = new SV.Kit(); dk.slab([[-.5, -.4], [.3, -.5], [.55, .1], [.1, .5], [-.45, .3]], -.14, .14, 0xffffff, 0xffffff); const deb = [], debMesh = new THREE.InstancedMesh(dk.build().geo, SV.cel(), DN); debMesh.castShadow = true; debMesh.frustumCulled = false; debMesh.count = 0; debMesh.setColorAt(0, new THREE.Color(1, 1, 1)); debMesh.onBeforeRender = (r, s, c, g, m) => { if (m.uniforms) { m.uniforms.uId.value = 40; m.uniformsNeedUpdate = true; } }; scene.add(debMesh);
const o3 = new THREE.Object3D(), col = new THREE.Color(), v3 = new THREE.Vector3();
FX.debris = (samples, mat, n, power = 12, size = .4, vel) => { n = Math.ceil(n * .55 * (.4 + .6 * SV.R.splatScale)); for (let i = 0; i < n; i++) { const s = samples[Math.floor(rnd() * samples.length)]; v3.set(s[0], s[1], s[2]).applyMatrix4(mat); const d = { x: v3.x, y: v3.y, z: v3.z, vx: (rnd() - .5) * power + (vel ? vel.x : 0), vy: rnd() * power * .8 + 2, vz: (rnd() - .5) * power + (vel ? vel.z : 0), rx: rnd() * 6, ry: rnd() * 6, sx: (rnd() - .5) * 14, sy: (rnd() - .5) * 14, s: size * (.9 + rnd() * 1.5), t: 1 + rnd() * 1.4, r: s[3], g: s[4], b: s[5], sm: rnd() < .16 }; if (deb.length >= DN) deb.shift(); deb.push(d); } };
FX.updateDebris = (dt, scrollV) => {
  for (let i = deb.length - 1; i >= 0; i--) { const d = deb[i]; d.t -= dt; d.vy -= 30 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.z += (d.vz + scrollV) * dt; d.rx += d.sx * dt; d.ry += d.sy * dt; if (d.sm && rnd() < dt * 24) FX.p(d.x, d.y, d.z, { k: 1, life: .55, s0: .22, s1: .42, heat: .9, id: 5 }); if (d.y < 3 && d.vy < 0) { const w = SV.terrain.height(d.x, d.z) < 0, h = w ? 0 : SV.terrain.vis(SV.terrain.last()); if (d.y < h + .1) { if (w) { if (rnd() < .3) FX.splash(d.x, d.z, .4); d.t = 0; } else { d.y = h + .1; d.vy *= -.36; d.vx *= .6; d.vz *= .6; d.sx *= .5; d.sy *= .5; } } } if (d.t <= 0) deb.splice(i, 1); }
  debMesh.count = deb.length; for (let i = 0; i < deb.length; i++) { const d = deb[i]; o3.position.set(d.x, d.y, d.z); o3.rotation.set(d.rx, d.ry, 0); o3.scale.setScalar(d.s * Math.min(1, d.t * 2)); o3.updateMatrix(); debMesh.setMatrixAt(i, o3.matrix); debMesh.setColorAt(i, col.setRGB(d.r, d.g, d.b)); } debMesh.instanceMatrix.needsUpdate = true; if (debMesh.instanceColor) debMesh.instanceColor.needsUpdate = true;
};

/* ── tracers, beams, enemy orbs ── */
FX.box = (x, y, z, dx, dy, dz, w, h, l, r, g, b) => { const c = flat([r, g, b]), P = U.ppu.value, q = l * .5; shots.push(x - dx * q, y - dy * q, z - dz * q, clamp(w * P * .52, 1.15, 26), x + dx * q, y + dy * q, z + dz * q, 0, c[0], c[1], c[2], 2); };
FX.line = (x0, y0, z0, x1, y1, z1, w, c, k = 1) => { if (Math.min(c[0], c[1], c[2]) >= 2.2) return; const p = paint(c), P = U.ppu.value, r = w * P * .5; if (r < 1.2) shots.push(x0, y0, z0, .7, x1, y1, z1, 1, p[0], p[1], p[2], 2); else shots.push(x0, y0, z0, r, x1, y1, z1, 0, p[0], p[1], p[2], 3); };
FX.bolt = (x0, y0, z0, x1, y1, z1, w, c, seg = 6, jit = 1.6) => { const p = paint(c); let px = x0, py = y0, pz = z0; for (let i = 1; i <= seg; i++) { const t = i / seg, j = i < seg ? jit : 0, nx = lerp(x0, x1, t) + (rnd() - .5) * 2 * j, ny = lerp(y0, y1, t) + (rnd() - .5) * j, nz = lerp(z0, z1, t) + (rnd() - .5) * 2 * j; shots.push(px, py, pz, 1.9, nx, ny, nz, 0, p[0], p[1], p[2], 3); px = nx; py = ny; pz = nz; } };
FX.orb = (x, y, z, s, rx, r, g, b) => { const c = flat([r, g, b]); shots.push(x, y, z, Math.max(2.6, s * U.ppu.value * .3), x, y, z, 2, c[0], c[1], c[2], 6); };

/* ── small models placed fresh each frame ── */
const sets = {}, setFor = (k, m, cap, mat) => sets[k] || (sets[k] = (() => { const mesh = new THREE.InstancedMesh(m.geo, mat || SV.mat, cap), id = SV.nextId(); mesh.frustumCulled = false; mesh.castShadow = true; mesh.onBeforeRender = (r, s, c, g, mt) => { if (mt.uniforms) { mt.uniforms.uId.value = id; mt.uniformsNeedUpdate = true; } }; scene.add(mesh); return { mesh, n: 0, cap }; })());
for (const k of ['missile', 'foemissile', 'bomb', 'mine']) setFor(k, SV.smallModel(k), 120); setFor('prop', SV.propellerModel(), 120, SV.cel({ ink: 0 }));
FX.addSet = (k, m, cap) => setFor(k, m, cap);
FX.model = (k, x, y, z, dx, dy, dz, s) => { const q = sets[k]; if (!q || q.n >= q.cap) return; o3.position.set(x, y, z); o3.rotation.set(Math.asin(clamp(dy, -1, 1)), Math.atan2(-dx, -dz), 0, 'YXZ'); o3.scale.setScalar(s); o3.updateMatrix(); o3.rotation.order = 'XYZ'; q.mesh.setMatrixAt(q.n++, o3.matrix); };
const mA = new THREE.Matrix4(), mB = new THREE.Matrix4(), rot = new THREE.Matrix4();
FX.spinner = (parent, p, ang) => { const q = sets.prop; if (q.n >= q.cap) return; mA.makeTranslation(p[0], p[1], p[2]); rot.makeRotationZ(ang); mB.makeScale(p[3], p[3], 1); mA.multiply(rot).multiply(mB); mB.multiplyMatrices(parent, mA); q.mesh.setMatrixAt(q.n++, mB); };
const mC = new THREE.Matrix4(); FX.sail = (k, x, y, z, f, ang) => { const q = sets[k]; if (!q || q.n >= q.cap) return; mC.makeRotationZ(ang); mA.fromArray(f); mA.setPosition(x, y, z); mA.multiply(mC); q.mesh.setMatrixAt(q.n++, mA); };
for (const k of ['blades', 'bigdish']) setFor(k, SV.animModel(k), 30, SV.cel({ keep: 0 }));
/* exhaust: a coloured capsule with a white heart, longer on boost */
FX.jet = (parent, p, len, c) => { v3.set(p[0], p[1], p[2]).applyMatrix4(parent); const x = v3.x, y = v3.y, z = v3.z, P = U.ppu.value; v3.set(0, 0, 1).transformDirection(parent); const l = len * p[3] * (.55 + rnd() * .3); shots.push(x, y, z, .3 * p[3] * P * .72, x + v3.x * l, y + v3.y * l, z + v3.z * l, 0, c[0], c[1], c[2], -1); };
FX.beginFrame = () => { for (const k in sets) sets[k].n = 0; balls.begin(); shots.begin(); rings.begin(); ribbons.begin(); };
FX.endFrame = () => { for (const t of trails.values()) { const P = t.p, n = P.length; for (let i = 1; i < n; i++) { const a = P[i - 1], b = P[i], ka = 1 - a[3] / t.T, kb = 1 - b[3] / t.T; ribbons.seg(a, b, t.w * (.5 + .5 * ka), t.w * (.5 + .5 * kb), t.c, ka * 1.25, kb * 1.25); } } balls.end(); shots.end(); rings.end(); ribbons.end(); for (const k in sets) { sets[k].mesh.count = sets[k].n; sets[k].mesh.instanceMatrix.needsUpdate = true; } };
