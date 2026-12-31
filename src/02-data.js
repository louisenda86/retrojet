/* ───────── DATA: 100 aircraft, 55 weapons, 20 maps, 10 levels ───────── */
const SV = window.SV;

/* ── Aircraft classes. st = speed, hull, shield, guns, energy ── */
SV.CLASSES = [
  { key: 'LI', name: 'Light interceptor', st: [46, 85, 45, 1.00, 1.0], perk: 'Dodge roll recovers 40% faster' },
  { key: 'HF', name: 'Heavy fighter', st: [40, 120, 50, 1.14, 1.0], perk: 'Primary guns hit 14% harder' },
  { key: 'TB', name: 'Twin-boom attacker', st: [39, 115, 50, 1.04, 1.0], perk: 'Double damage to ground and sea targets' },
  { key: 'FF', name: 'Flying fortress', st: [32, 185, 70, 1.10, 1.1], perk: 'Tail turret covers your rear' },
  { key: 'FW', name: 'Flying wing', st: [41, 95, 90, 1.02, 1.1], perk: 'Shield recharges twice as fast' },
  { key: 'JP', name: 'Jet-prop hybrid', st: [49, 95, 50, 1.03, 1.05], perk: 'Boost costs no shield and hits harder' },
  { key: 'SB', name: 'Stealth voxel bomber', st: [38, 105, 60, 1.05, 1.35], perk: 'Enemy aim is worse, heavy meter fills faster' }
];

const names = [
  'P-51X Starfire|Spitfire Laser MK-V|Zero-G Interceptor|Kestrel Mk.II|Hurricane Volt|F4U-X Comet|Yak-9 Photon|Swallowtail|Wasp Seven|Sparrow Ion|Dart Falcon|La-7 Ember|Needlepoint|Bf-109 Arc|Firefly Halo|Raiden Prism|Gnat One|Hayate Quick',
  'P-47 Thunderforge|Tempest Ram|Fw-190 Hammerhead|Typhoon Coil|Beaufighter Rex|Mosquito Vector|Tigercat Omega|Storm Lance|Bulwark|Iron Harrier|Grizzly Mk.IX|Do-335 Push-Pull|Warhound|Hellcat Reactor|Sabretooth|Anvil Major',
  'P-38L Lightning Fork|Fw-189 Owl Eye|P-61 Black Lantern|Vampire Fang|Brushfire Ten|Catamaran|Twin Mantis|Forkbeard|Gemini Raider|Sea Vixen Volt|Tuning Fork|Scorpion Rack|Bident',
  'B-1700 Sky-Fortress|B-29 Superforge|Lancaster Arc|Liberator Prime|Griffon Core|Pe-8 Bastille|Halifax Titan|Sunderland Leviathan|Kalinin Colossus|Six-Shot|Old Cathedral|Thunder Barge|Ark Aloft',
  'Ho-229 Nightfin|YB-49 Crescent|Manta IX|Boomerang Zero|Paper Crane|N-9M Sunskipper|Arrowhead|Moonblade|Stingray Flux|Guillemot|Sickle|Albatross Null|Grey Heron',
  'Me-262 Plasma Wing|XP-81 Silver Bullet|Fireball Ray|Skyshark Turbine|Wyvern Torque|Meteor Twinflare|Salamander 162|Shooting Star Neo|Comet Sledge|Thunderscreech|Kikka Blossom|Turbo Mustang|Arado Blitzwind|Pulse Finch|Long Whistle',
  'Voxel Wraith|Null Spirit|Black Facet|Obsidian|Quiet Storm|Umbra|Low Observable|Dark Lattice|Moth|Silent Meridian|Cinder Veil|Vantablade'
].map(s => s.split('|'));

/* paint: [base, belly, accent, trim, glow] */
SV.PAINTS = [
  [0xc9d2d6, 0x8d9aa3, 0xf2b632, 0xd8402a, 0x46e0ff], [0x5d7a4a, 0x9fb3bd, 0xe8dcb4, 0xc93a2b, 0x5dffb0], [0xe9e4d2, 0xb7b7ac, 0xd3402f, 0x26313a, 0xffb03a], [0x2f5d8c, 0xa9c3d1, 0xf4efe0, 0xf0a52b, 0x59d4ff],
  [0xb98d56, 0x8fb2bd, 0x3b4a3b, 0xd64a2c, 0xffd257], [0x274b43, 0x8ea79a, 0xf0d26a, 0xe85b36, 0x55ffd0], [0xd96a32, 0xf0e2c4, 0x23303a, 0xf7f0dd, 0x6af0ff], [0x7a8790, 0xc5ced2, 0x2b7fb8, 0xf2c23c, 0x8cf4ff],
  [0xf3c338, 0xf4ecd4, 0x232b33, 0xd43c2c, 0x5ad8ff], [0x8f2f2a, 0xcab99a, 0xf4e8cd, 0x2a2c30, 0xffa53c], [0x3f8f86, 0xe3e6d8, 0xf26a3d, 0x20363a, 0x7dffe1], [0xa9b48a, 0x7c90a0, 0x4b5a35, 0xf0b83a, 0xc7ff6a],
  [0x4a5160, 0x8a93a3, 0xe7e3d6, 0xe2532f, 0xff7a4d], [0xdfe9ec, 0x9db6c1, 0x4e9fc7, 0xe0452e, 0x57c8ff], [0x6a4a35, 0xbda785, 0xf1e6c8, 0x3f7f73, 0xffc14d], [0x1f2a38, 0x55687a, 0x3cc3b2, 0xf1efe2, 0x3dffe6]
];
SV.STEALTH_PAINTS = [
  [0x23272e, 0x15181d, 0x343b45, 0x4d5663, 0x33e6ff], [0x2a2430, 0x17141c, 0x423650, 0x5c4b6e, 0xff5ac8], [0x1d2b2b, 0x111a1a, 0x2d4544, 0x3d5f5d, 0x54ffc1], [0x2e2a24, 0x1a1815, 0x4a4236, 0x665a49, 0xffb23d]
];
SV.HOSTILE = [
  [0x72586f, 0x483a4c, 0xe23c2a, 0xf0a23a, 0xff5a2a], [0x5c6580, 0x3c4358, 0xf04a2b, 0xd9cfc0, 0xff4a3c], [0x8a4440, 0x4e3034, 0xf2b84a, 0x1f1b22, 0xffa02a], [0x7a7068, 0x4c4642, 0xd8301f, 0xe8c15a, 0xff6a2f]
];

SV.PLANES = [];
names.forEach((list, cat) => list.forEach((name, i) => {
  const id = SV.PLANES.length, t = i / (list.length - 1), c = SV.CLASSES[cat], r = SV.rng(id * 977 + 13);
  const v = () => .94 + r() * .12;
  SV.PLANES.push({
    id, name, cat, idx: i, seed: id * 7919 + 101,
    speed: Math.round(c.st[0] * v() * (1 + t * .10)), hull: Math.round(c.st[1] * v() * (1 + t * .55)), shield: Math.round(c.st[2] * v() * (1 + t * .6)),
    guns: +(c.st[3] * v() * (1 + t * .35)).toFixed(2), energy: +(c.st[4] * v() * (1 + t * .2)).toFixed(2),
    cost: id === 0 ? 0 : i === 0 ? 300 : Math.round((260 + 2600 * t * t + 700 * t + cat * 40) / 10) * 10
  });
}));

/* ── Weapons 01–55 ──
   r shots/s, n barrels, gap between barrels, fan total angle, jit random angle, v speed, d damage, w/l bolt size, c colour */
const P = 'primary', S = 'secondary', H = 'heavy';
SV.WEAPONS = [
  { name: 'Plasma Tracers', slot: P, k: 'gun', r: 11, n: 2, gap: 1.5, v: 105, d: 5.6, w: .34, l: 3.4, c: 0x4fe3ff, snd: 'pew', info: 'Balanced twin plasma stream' },
  { name: 'Heavy Kinetic Autocannon', slot: P, k: 'gun', r: 5, n: 2, gap: 2.2, v: 92, d: 14, w: .55, l: 2.6, c: 0xffc24a, aoe: 1.6, snd: 'thud', info: 'Slow, heavy shells with a small blast' },
  { name: 'Vulcan Minigun', slot: P, k: 'gun', r: 24, n: 1, jit: .055, v: 120, d: 5.2, w: .26, l: 2.6, c: 0xffe27a, snd: 'tick', info: 'Relentless stream, slight scatter' },
  { name: 'Beam Laser', slot: P, k: 'beam', n: 1, d: 112, w: .7, c: 0x58ff9e, info: 'Continuous beam, pierces everything in line' },
  { name: 'Flak Cannon', slot: P, k: 'gun', r: 3.6, n: 1, v: 78, d: 32, w: .9, l: 1.4, c: 0xffa23c, aoe: 5.2, prox: 3, snd: 'thud', info: 'Airburst shells shred formations' },
  { name: 'Spread Shot', slot: P, k: 'gun', r: 7, n: 5, fan: .62, v: 95, d: 4.6, w: .36, l: 2, c: 0xff7a4a, snd: 'pew', info: 'Five-way fan' },
  { name: 'Laser Wave', slot: P, k: 'gun', r: 4.4, n: 1, v: 74, d: 24, w: 2.4, l: .7, grow: 6, pierce: 5, c: 0x7dffb8, snd: 'zap', info: 'Widening crescent that cuts through targets' },
  { name: 'Quad-Burst', slot: P, k: 'gun', r: 14, n: 4, gap: 1.2, burst: [4, .28], v: 112, d: 4.4, w: .3, l: 3, c: 0xff5f7a, snd: 'pew', info: 'Four barrels in four-round bursts' },
  { name: 'Helix Driver', slot: P, k: 'gun', r: 10, n: 2, helix: [2.6, 11], v: 88, d: 6.6, w: .5, l: 1.6, pierce: 1, c: 0xb58cff, snd: 'zap', info: 'Two bolts braid round each other' },
  { name: 'Arc Caster', slot: P, k: 'chain', r: 7, d: 9.5, jumps: 4, range: 40, c: 0x9fd8ff, info: 'Lightning that jumps between enemies' },
  { name: 'Needle Storm', slot: P, k: 'gun', r: 20, n: 2, gap: 2.8, jit: .16, v: 130, d: 3.6, w: .18, l: 3.2, c: 0xeafcff, pierce: 1, snd: 'tick', info: 'Cloud of piercing needles' },
  { name: 'Ricochet Discs', slot: P, k: 'gun', r: 5, n: 2, fan: .5, v: 76, d: 10, w: 1.2, l: 1.2, bounce: 3, pierce: 2, c: 0xffe04a, snd: 'zap', info: 'Discs bounce off the screen edges' },
  { name: 'Scatter Slug', slot: P, k: 'gun', r: 2.6, n: 11, fan: .5, jit: .06, v: 98, d: 6.6, w: .34, l: 1.6, life: .55, c: 0xffb15c, snd: 'thud', info: 'Devastating up close' },
  { name: 'Pulse Repeater', slot: P, k: 'gun', r: 9, n: 3, gap: 1.7, v: 100, d: 5.4, w: .55, l: 1.5, c: 0x66a8ff, snd: 'pew', info: 'Three lanes of blue pulses' },
  { name: 'Crescent Cutter', slot: P, k: 'gun', r: 3.4, n: 3, fan: .4, v: 84, d: 13, w: 1.9, l: .6, pierce: 3, c: 0xff8ad4, snd: 'zap', info: 'Three piercing blades' },
  { name: 'Ember Thrower', slot: P, k: 'flame', r: 26, d: 5.2, range: 27, c: 0xff8a2a, info: 'Short-range flame, burns through armour' },
  { name: 'Splitter Rounds', slot: P, k: 'gun', r: 5.5, n: 1, v: 90, d: 16, w: .6, l: 2, split: [.28, 5, .7], c: 0x8effc7, snd: 'pew', info: 'Each round splits into five' },
  { name: 'Twin Beam', slot: P, k: 'beam', n: 2, gap: 2.4, d: 52, w: .5, c: 0xff5a5a, info: 'Two parallel cutting beams' },
  { name: 'Seeker Tracers', slot: P, k: 'gun', r: 9, n: 2, gap: 2, fan: .24, home: 3.4, v: 82, d: 6, w: .36, l: 2.2, c: 0xfff07a, snd: 'pew', info: 'Tracers that curve onto targets' },
  { name: 'Rail Carbine', slot: P, k: 'gun', r: 3, n: 1, v: 230, d: 38, w: .4, l: 9, pierce: 9, c: 0xbdf3ff, snd: 'rail', info: 'Near-instant slug through a whole column' },
  { name: 'Frost Lance', slot: P, k: 'gun', r: 6, n: 1, v: 104, d: 17, w: .7, l: 3.6, slow: 1.6, pierce: 1, c: 0xa8f0ff, snd: 'zap', info: 'Slows whatever it hits' },
  { name: 'Sine Repeater', slot: P, k: 'gun', r: 13, n: 2, helix: [5.5, 7], v: 86, d: 5.6, w: .42, l: 1.6, c: 0x7dff7a, snd: 'pew', info: 'Sweeping waves cover the whole lane' },
  { name: 'Broadside Array', slot: P, k: 'gun', r: 8, n: 2, gap: 1.6, side: 1, v: 96, d: 5.8, w: .36, l: 2.2, c: 0xffcf5a, snd: 'pew', info: 'Fires forward, sideways and behind' },
  { name: 'Nova Cannon', slot: P, k: 'gun', r: 1.7, n: 1, v: 62, d: 88, w: 2.1, l: 2.1, aoe: 6, pierce: 2, c: 0xd78cff, snd: 'boom', info: 'Slow star-hot spheres' },

  { name: 'Homing Swarm Missiles', slot: S, k: 'missile', cd: 5, n: 8, d: 24, aoe: 3, c: 0xffb45a, info: 'Eight missiles, eight targets' },
  { name: 'Napalm Drop', slot: S, k: 'bomb', cd: 5.5, n: 5, d: 26, aoe: 5, burn: 3.5, c: 0xff7a2a, info: 'A line of fire along your path' },
  { name: 'EMP Bomb', slot: S, k: 'emp', cd: 9, d: 20, aoe: 26, stun: 3, c: 0x7ab8ff, info: 'Stuns enemies and wipes their bullets' },
  { name: 'Railgun Piercing Slug', slot: S, k: 'rail', cd: 4.5, d: 150, w: 1.1, c: 0xd9f7ff, info: 'One slug, the whole column' },
  { name: 'Flak Mines', slot: S, k: 'mine', cd: 5, n: 6, d: 34, aoe: 5.5, c: 0xffcf4a, info: 'Scatters proximity mines ahead' },
  { name: 'Iron Bombs', slot: S, k: 'bomb', cd: 3, n: 2, d: 62, aoe: 5.5, c: 0xc8c8c8, info: 'Simple, heavy, quick to reload' },
  { name: 'Cluster Bombs', slot: S, k: 'bomb', cd: 6, n: 1, d: 30, aoe: 4, cluster: 9, c: 0xe8d07a, info: 'Splits into nine bomblets' },
  { name: 'Skimmer Torpedo', slot: S, k: 'torp', cd: 5, n: 2, d: 120, aoe: 5, c: 0x6affd0, info: 'Runs at sea level, wrecks ships' },
  { name: 'Rocket Pods', slot: S, k: 'rocket', cd: 4, n: 10, d: 18, aoe: 3, c: 0xff9a4a, info: 'Ten unguided rockets in a ripple' },
  { name: 'Bunker Buster', slot: S, k: 'bomb', cd: 7, n: 1, d: 210, aoe: 7.5, c: 0xff5a3a, info: 'One huge penetrator' },
  { name: 'Twin Cruise Missiles', slot: S, k: 'missile', cd: 6.5, n: 2, d: 105, aoe: 6, big: 1, c: 0xfff0b0, info: 'Two big warheads that find the toughest target' },
  { name: 'Orbit Drones', slot: S, k: 'drone', cd: 14, n: 3, dur: 8, d: 9, c: 0x7affe0, info: 'Three drones circle you and fire' },
  { name: 'Tail Gunner', slot: S, k: 'tail', cd: 9, dur: 6, d: 8, c: 0xffe68a, info: 'Rapid auto-turret covers every angle' },
  { name: 'Tesla Tether', slot: S, k: 'tesla', cd: 8, dur: 4, d: 60, range: 17, c: 0xa0c8ff, info: 'Constant lightning to everything nearby' },
  { name: 'Smoke Veil', slot: S, k: 'smoke', cd: 11, dur: 3.5, c: 0xb8c4c8, info: 'Bullets cannot find you in the smoke' },
  { name: 'Magnet Mines', slot: S, k: 'mine', cd: 6, n: 4, d: 58, aoe: 6, home: 1, c: 0xff6a9a, info: 'Mines that drift toward enemies' },
  { name: 'Incendiary Rockets', slot: S, k: 'rocket', cd: 5.5, n: 6, d: 26, aoe: 4, burn: 2.5, c: 0xff6a2a, info: 'Rockets that leave fires' },
  { name: 'Decoy Flares', slot: S, k: 'flare', cd: 8, n: 12, c: 0xffe8a0, info: 'Clears bullets nearby and draws missiles' },

  { name: 'Orbital Strike Beacon', slot: H, k: 'orbital', d: 260, n: 5, aoe: 9, c: 0x8fe8ff, info: 'Five columns of light from orbit' },
  { name: 'Mega Laser Beam', slot: H, k: 'mega', dur: 3.2, d: 420, w: 5, c: 0x7affc8, info: 'Three seconds of overwhelming beam' },
  { name: 'Nuclear Airburst', slot: H, k: 'nuke', d: 520, aoe: 60, c: 0xffd98a, info: 'Clears the sky, once' },
  { name: 'Time-Slow Field', slot: H, k: 'slow', dur: 6, c: 0xb8a0ff, info: 'The world crawls while you do not' },
  { name: 'Plasma Shield', slot: H, k: 'shield', dur: 7, d: 120, c: 0x5affff, info: 'Invulnerable, and ramming hurts them' },
  { name: 'Carpet Run', slot: H, k: 'carpet', dur: 3, d: 70, aoe: 6, c: 0xffa04a, info: 'Bombs rain across the full width' },
  { name: 'Missile Storm', slot: H, k: 'storm', dur: 2.6, d: 30, aoe: 3.5, c: 0xffc86a, info: 'Forty homing missiles' },
  { name: 'Gravity Well', slot: H, k: 'well', dur: 4, d: 95, aoe: 24, c: 0xa060ff, info: 'Pulls enemies together, then collapses' },
  { name: 'Ion Rain', slot: H, k: 'rain', dur: 4, d: 48, aoe: 4, c: 0x6ac8ff, info: 'Lightning strikes across the map' },
  { name: 'Squadron Call', slot: H, k: 'squad', dur: 11, d: 9, c: 0xfff0a0, info: 'Four wingmen join the fight' },
  { name: 'Shockwave Ring', slot: H, k: 'shock', d: 240, aoe: 42, c: 0xffffff, info: 'An expanding ring that erases bullets' },
  { name: 'Prism Cannon', slot: H, k: 'prism', dur: 3.5, d: 70, c: 0xff80d0, info: 'Seven beams sweep in a fan' },
  { name: 'Solar Lance', slot: H, k: 'lance', dur: 2.2, d: 900, w: 2.2, c: 0xffe070, info: 'A sunbeam that follows your target' }
];
SV.WEAPONS.forEach((w, i) => { w.id = i; if (w.slot === S && /missile|rocket|bomb|emp|rail|mine|torp/.test(w.k)) w.d = Math.round(w.d * 1.7); w.no = String(i + 1).padStart(2, '0'); const base = w.slot === P ? 0 : w.slot === S ? 24 : 42, n = i - base; w.cost = n === 0 ? 0 : Math.round((180 + n * (w.slot === H ? 190 : 95)) / 10) * 10; });

SV.PERKS = [
  { name: 'Salvage Magnet', info: 'Pickups fly to you from twice as far' }, { name: 'Reinforced Hull', info: '+30% hull' }, { name: 'Auto-Loader', info: 'Secondary reloads 30% faster' },
  { name: 'Overcharger', info: 'Heavy meter fills 40% faster' }, { name: 'Ace Reflex', info: 'Rolls last longer and damage what you pass' }, { name: 'Combo Keeper', info: 'Combo takes twice as long to fade' },
  { name: 'Scavenger', info: '+50% salvage' }, { name: 'Glass Cannon', info: '+45% damage, −35% hull' }, { name: 'Wingman', info: 'One escort flies with you all mission' }, { name: 'Field Repair', info: 'Slowly mends hull below half' }
];
SV.PERKS.forEach((p, i) => { p.id = i; p.cost = i === 0 ? 0 : 200 + i * 110; });
SV.UPGRADES = [
  { key: 'hull', name: 'Hull plating', per: '+10% hull' }, { key: 'shield', name: 'Shield cells', per: '+12% shield' }, { key: 'guns', name: 'Gun mounts', per: '+7% primary damage' },
  { key: 'pods', name: 'Weapon pods', per: '+10% secondary and heavy damage' }, { key: 'engine', name: 'Engine tune', per: '+5% speed' }
];

/* ── 20 maps: 5 island, 5 ocean, 5 port, 5 city ── */
const day = { top: 0x3f8fc4, hor: 0xbfe0e6, sun: 0xfff0d2, si: 3.4, el: 58, az: 40, amb: .95, fog: 0xa9d2dc };
const L = (o) => ({ ...day, ...o });
SV.MAPS = [
  { name: 'Coral Atoll', type: 'Island', gen: 'atoll', sky: L({}), water: { deep: 0x0b5c8a, shal: 0x35d3c4, amp: .5 }, pal: { sand: 0xf2dfa8, grass: 0x6fbf4b, grass2: 0x4c9c42, rock: 0x9b9079, rock2: 0x776d5d }, clouds: 7 },
  { name: 'Palm Archipelago', type: 'Island', gen: 'isles', sky: L({ top: 0x4a86c8, hor: 0xffe2b8, sun: 0xffdca0, az: -50, el: 44, fog: 0xc4d6cc }), water: { deep: 0x125f86, shal: 0x3cc9ae, amp: .5 }, pal: { sand: 0xeccf92, grass: 0x7fb23c, grass2: 0x4f8a34, rock: 0x8d8371, rock2: 0x675f53 }, clouds: 8 },
  { name: 'Volcanic Caldera', type: 'Island', gen: 'volcano', weather: 'ash', sky: L({ top: 0x5f4a60, hor: 0xe08a5a, sun: 0xffc090, si: 3.4, el: 42, az: -60, amb: 1.15, fog: 0x94605a }), water: { deep: 0x23364c, shal: 0x4f7a78, amp: .8 }, pal: { sand: 0x7b6c70, grass: 0x7a7a50, grass2: 0x636848, rock: 0x6a5e66, rock2: 0x51474f }, clouds: 6, cloudCol: 0x9a7068 },
  { name: 'Jungle Outpost', type: 'Island', gen: 'jungle', sky: L({ top: 0x6f9aa2, hor: 0xcfe0c8, sun: 0xf6f0c8, si: 2.7, amb: 1.05, fog: 0x9dbba6 }), water: { deep: 0x1f5a50, shal: 0x4a9a78, amp: .25 }, pal: { sand: 0xb59c66, grass: 0x4f9238, grass2: 0x2f6e30, rock: 0x6f7a62, rock2: 0x505b49 }, clouds: 12 },
  { name: 'Red Canyon', type: 'Island', gen: 'canyon', sky: L({ top: 0x4f7fb4, hor: 0xffc98a, sun: 0xffe0b4, si: 3.1, el: 44, az: 62, amb: 1.05, fog: 0xe0b48c }), water: { deep: 0x1c6a72, shal: 0x55b59a, amp: .3 }, pal: { sand: 0xe0a765, grass: 0xc87a42, grass2: 0xb0602f, rock: 0xb4532f, rock2: 0x8c3d28 }, clouds: 4 },

  { name: 'Shallow Shoals', type: 'Ocean', gen: 'shoals', sky: L({ top: 0x3b93cf, hor: 0xcdeef0 }), water: { deep: 0x0f6f9a, shal: 0x55e0cf, amp: .4 }, pal: { sand: 0xf4e4b8, grass: 0x8fc06a, grass2: 0x6da654, rock: 0xa79c86, rock2: 0x857b69 }, clouds: 8 },
  { name: 'Stormy Open Sea', type: 'Ocean', gen: 'storm', weather: 'storm', sky: L({ top: 0x2a3540, hor: 0x74858c, sun: 0xb9c8d0, si: 1.7, amb: .9, el: 50, fog: 0x5d6f78 }), water: { deep: 0x15303c, shal: 0x3b6a70, amp: 1.9 }, pal: { sand: 0x6d6f69, grass: 0x59675a, grass2: 0x4a574d, rock: 0x4a5357, rock2: 0x343c40 }, clouds: 14, cloudCol: 0x7d8a90 },
  { name: 'Carrier Strike Group', type: 'Ocean', gen: 'open', sky: L({ top: 0x2f78ba, hor: 0xbcd9e8, el: 52 }), water: { deep: 0x0a4474, shal: 0x2f9fb8, amp: 1 }, pal: { sand: 0xe6d6aa, grass: 0x76ad54, grass2: 0x5a9145, rock: 0x8d8a80, rock2: 0x6a675f }, clouds: 10 },
  { name: 'Ice Floes', type: 'Ocean', gen: 'ice', weather: 'snow', sky: L({ top: 0x5f86a8, hor: 0xf1dfe0, sun: 0xffe6da, si: 2.7, el: 30, az: -40, amb: 1.1, fog: 0xc6d5de }), water: { deep: 0x1a4a66, shal: 0x4fb0bd, amp: .3 }, pal: { sand: 0xdfeef2, grass: 0xf6fbfd, grass2: 0xe2eff5, rock: 0xa9cfe0, rock2: 0x7fb1cb }, clouds: 6 },
  { name: 'Sea of Clouds', type: 'Ocean', gen: 'cloudsea', sky: L({ top: 0x3c4f9a, hor: 0xffb99a, sun: 0xffd0a8, si: 3.2, el: 28, az: 50, amb: 1, fog: 0xf0b8a8 }), water: { deep: 0xb57f96, shal: 0xffe6d8, amp: .2, deck: 1 }, pal: { sand: 0xa58a94, grass: 0x8a7382, grass2: 0x74606f, rock: 0x6d5a6c, rock2: 0x53455a }, clouds: 24, cloudCol: 0xffe2d6 },

  { name: 'Shipping Harbor', type: 'Port', gen: 'harbor', sky: L({ top: 0x5a94bd, hor: 0xe4e6d8, sun: 0xfff0cc, az: -35 }), water: { deep: 0x1a566c, shal: 0x3f9d97, amp: .35 }, pal: { sand: 0xb9b2a0, grass: 0xa7a294, grass2: 0x8f8b80, rock: 0x7d7a72, rock2: 0x5f5d58 }, clouds: 6 },
  { name: 'Naval Dockyard', type: 'Port', gen: 'dockyard', sky: L({ top: 0x4d7fa3, hor: 0xd6d9d2, sun: 0xfff0d8, si: 3 }), water: { deep: 0x204a5e, shal: 0x43868c, amp: .35 }, pal: { sand: 0x9da2a0, grass: 0x8c9291, grass2: 0x767d7e, rock: 0x6b7072, rock2: 0x4e5356 }, clouds: 7 },
  { name: 'Crane Terminal', type: 'Port', gen: 'terminal', sky: L({ top: 0x55507f, hor: 0xff9a62, sun: 0xffa968, si: 3, el: 26, az: 58, amb: .85, fog: 0xc98270 }), water: { deep: 0x2c3f62, shal: 0x5f7f92, amp: .4 }, pal: { sand: 0xa7968a, grass: 0x93857d, grass2: 0x7c706c, rock: 0x6b6162, rock2: 0x4e474c }, clouds: 6, cloudCol: 0xffc4a4, lamps: .7 },
  { name: 'Dry Docks', type: 'Port', gen: 'drydock', sky: L({ top: 0x8596a0, hor: 0xdadfdc, sun: 0xf0f0e4, si: 2.3, amb: 1.15, fog: 0xb2bdc0 }), water: { deep: 0x2c4c54, shal: 0x4f7f80, amp: .3 }, pal: { sand: 0xb3aa98, grass: 0xa29b8d, grass2: 0x8c867a, rock: 0x77736a, rock2: 0x5a5852 }, clouds: 9, cloudCol: 0xd8dcdc },
  { name: 'Submarine Pens', type: 'Port', gen: 'subpens', sky: L({ top: 0x0d1420, hor: 0x233848, sun: 0xa8c8e4, si: 1.95, el: 62, amb: 1.35, fog: 0x24394a }), water: { deep: 0x07222e, shal: 0x1b6a6a, amp: .25 }, pal: { sand: 0x7b868e, grass: 0x68737c, grass2: 0x58636c, rock: 0x535c66, rock2: 0x3e464f }, clouds: 4, cloudCol: 0x54708a, lamps: 1 },

  { name: 'Industrial Rail Yards', type: 'City', gen: 'railyard', weather: 'ash', sky: L({ top: 0x7d7a78, hor: 0xe8b070, sun: 0xffe4bc, si: 2.9, el: 42, az: -52, amb: 1.05, fog: 0xc4a080 }), water: { deep: 0x3c4c48, shal: 0x6b7f6c, amp: .2 }, pal: { sand: 0x8a7c6a, grass: 0x7d7264, grass2: 0x6b6258, rock: 0x5a524b, rock2: 0x443f3c }, clouds: 8, cloudCol: 0xcdb69c, lamps: .5 },
  { name: 'Bridge Crossings', type: 'City', gen: 'bridges', sky: L({ top: 0x5b93c4, hor: 0xf7ddc0, sun: 0xffe2b4, el: 40, az: 48 }), water: { deep: 0x1d5a70, shal: 0x4a9c98, amp: .4 }, pal: { sand: 0xc4b89e, grass: 0x7da35a, grass2: 0x678c4d, rock: 0x8d877c, rock2: 0x6b675f }, clouds: 7 },
  { name: 'Skyscraper Canyons', type: 'City', gen: 'canyoncity', weather: 'rain', sky: L({ top: 0x10142c, hor: 0x4a3a66, sun: 0xa8b4ee, si: 1.7, el: 60, amb: 1.05, fog: 0x343258 }), water: { deep: 0x0c1c34, shal: 0x24506a, amp: .3 }, pal: { sand: 0x4c5064, grass: 0x3f4458, grass2: 0x363a4c, rock: 0x32364a, rock2: 0x262a3c }, clouds: 5, cloudCol: 0x6a6890, lamps: 1 },
  { name: 'Coastal Suburbs', type: 'City', gen: 'suburbs', sky: L({ top: 0x4c9ad2, hor: 0xe6f1dc }), water: { deep: 0x126a92, shal: 0x46cfc0, amp: .5 }, pal: { sand: 0xf0dcac, grass: 0x82bb55, grass2: 0x68a247, rock: 0x9a9484, rock2: 0x767163 }, clouds: 7 },
  { name: 'Capital Metropolis', type: 'City', gen: 'capital', sky: L({ top: 0x1a1a38, hor: 0xb8505a, sun: 0xffb8a4, si: 1.98, el: 38, az: -44, amb: 1.2, fog: 0x6e465c }), water: { deep: 0x16213e, shal: 0x3c5a78, amp: .4 }, pal: { sand: 0x6d6270, grass: 0x5d5563, grass2: 0x504956, rock: 0x484252, rock2: 0x343040 }, clouds: 6, cloudCol: 0xc07a82, lamps: 1 }
];
SV.MAPS.forEach((m, i) => { m.id = i; m.seed = 1000 + i * 131; });

/* ── 10 levels, two sectors each, so the campaign crosses every map ── */
SV.LEVELS = [
  { name: 'Outer Archipelago', sub: 'Tutorial and recon', maps: [0, 1], air: ['scout', 'scout', 'fighter'], land: ['tank', 'flak'], sea: ['patrol'], boss: 'manta', radio: ['Vanguard, this is Lantern. Shake the rust off over the atolls.', 'Enemy recon flying boat ahead. Do not let it report home.'] },
  { name: 'Coastal Patrol', sub: 'Naval skirmish', maps: [5, 10], air: ['scout', 'fighter', 'jet'], land: ['tank', 'flak', 'truck'], sea: ['patrol', 'patrol', 'amphib'], boss: 'halberd', radio: ['Patrol boats are using the sandbars as cover. Go low and strafe.', 'Destroyer Halberd is steaming out of harbour.'] },
  { name: 'Heavy Port Seizure', sub: 'Docks and battleships', maps: [11, 12], air: ['fighter', 'boomer', 'scout'], land: ['flak', 'truck', 'heavy', 'rocket'], sea: ['patrol', 'destroyer'], ally: 1, boss: 'meridian', radio: ['Our armour is on the quays. Clear a road for them.', 'Battleship Iron Meridian has cast off. Kill the turrets first.'] },
  { name: 'Island Stronghold', sub: 'Volcano and AA batteries', maps: [2, 3], air: ['fighter', 'ace', 'scout'], land: ['flak', 'flak', 'coast', 'rocket'], sea: ['patrol', 'amphib'], ally: 1, boss: 'caldera', radio: ['Flak is thick at height. Change altitude to break their aim.', 'Caldera Battery is waking up inside the hill.'] },
  { name: 'Canyon Run', sub: 'Canyon and industrial complex', maps: [4, 15], air: ['jet', 'fighter', 'boomer'], land: ['tank', 'rocket', 'train', 'rail', 'truck', 'walker'], sea: ['patrol'], ally: 1, boss: 'behemoth', radio: ['Stay in the canyon and they cannot see you coming.', 'Something enormous is rolling down the yard.'] },
  { name: 'Metropolitan Air Raid', sub: 'Skyscrapers and bridges', maps: [16, 17], air: ['ace', 'jet', 'bomber', 'scout'], land: ['flak', 'heavy', 'rocket'], sea: ['patrol', 'destroyer'], boss: 'zeppelin', mid: 'goliath', radio: ['Drop the bridges, stop the convoys.', 'Airship Nocturne is above the towers.'] },
  { name: 'Open Ocean Fleet Clash', sub: 'Carrier assault', maps: [6, 7], air: ['fighter', 'ace', 'wing', 'jet'], land: ['flak'], sea: ['destroyer', 'patrol', 'sub'], boss: 'tidebreaker', radio: ['Weather is foul and their fleet is in it. Good hunting.', 'Carrier Tidebreaker is launching everything.'] },
  { name: 'Subterranean Dock', sub: 'Port fortress', maps: [13, 14], air: ['stealth', 'boomer', 'fighter'], land: ['flak', 'heavy', 'rail', 'walker'], sea: ['sub', 'patrol'], ally: 1, boss: 'abyssal', radio: ['The pens are under the mountain. Lights are few, guns are many.', 'Abyssal is surfacing. That is not a submarine, that is a city.'] },
  { name: 'Stratospheric Armada', sub: 'Sky command', maps: [8, 9], air: ['wing', 'ace', 'bomber', 'stealth', 'jet'], land: ['flak'], sea: ['sub', 'destroyer'], boss: 'aeolus', mid: 'goliath', radio: ['Thin air up here. Their best squadrons like it.', 'Sky Command Aeolus fills the whole horizon.'] },
  { name: 'The Capital Bastion', sub: 'Final fortress', maps: [18, 19], air: ['ace', 'bomber', 'wing', 'stealth', 'jet'], land: ['flak', 'heavy', 'walker', 'rocket', 'coast', 'truck'], sea: ['destroyer', 'patrol'], ally: 1, boss: 'bastion', radio: ['Last map on the wall, Vanguard. Bring it down.', 'The Bastion is live. All guns, all batteries, all of it.'] }
];
SV.BOSSES = {
  goliath: { name: 'Goliath', title: 'B-1700 flying fortress', kind: 'air', hp: 6900, map: 9, tip: 'Four engines, five gun positions, one bomb bay' },
  manta: { name: 'Manta', title: 'Recon flying boat', kind: 'air', hp: 1900 }, halberd: { name: 'Halberd', title: 'Fleet destroyer', kind: 'sea', hp: 2100 }, meridian: { name: 'Iron Meridian', title: 'Battleship', kind: 'sea', hp: 3200 },
  caldera: { name: 'Caldera Battery', title: 'Mountain fortress', kind: 'land', hp: 3700 }, behemoth: { name: 'Behemoth', title: 'Land cruiser', kind: 'land', hp: 4300 }, zeppelin: { name: 'Nocturne', title: 'Armoured airship', kind: 'air', hp: 4800 },
  tidebreaker: { name: 'Tidebreaker', title: 'Fleet carrier', kind: 'sea', hp: 5600 }, abyssal: { name: 'Abyssal', title: 'Submarine fortress', kind: 'sea', hp: 6300 }, aeolus: { name: 'Aeolus', title: 'Sky command wing', kind: 'air', hp: 7200 }, bastion: { name: 'The Bastion', title: 'Capital fortress', kind: 'land', hp: 8800 }
};
const BM = { manta: 1, halberd: 10, meridian: 12, caldera: 3, behemoth: 15, zeppelin: 17, tidebreaker: 7, abyssal: 14, aeolus: 9, bastion: 19 };
const TIP = { manta: 'Two wing turrets and a dorsal gun', halberd: 'Forward guns outrange you, so keep moving', meridian: 'Kill the turrets, then the bridge', caldera: 'Four flak towers round a molten core', behemoth: 'The main gun fires fans, the hull hides missiles', zeppelin: 'Ring guns on the envelope', tidebreaker: 'Launches fighters until the deck is clear', abyssal: 'Twin spiral batteries amidships', aeolus: 'Seven turrets across the wing', bastion: 'Eight batteries, then the keep' };
for (const k in BM) { SV.BOSSES[k].map = BM[k]; SV.BOSSES[k].tip = TIP[k]; }
