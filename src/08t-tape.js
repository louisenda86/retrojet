/* ───────── THE TAPE: the enemy films every flight and studies it. Habits over the last four encounters decide what they fit next.
   They never get tougher skins or harder shots, only answers. Every answer has a way round it, and the film can be burned ───────── */
const SV = window.SV, { clamp } = SV, X = SV.tape = {}, KEEP = 4, NEED = 2, LIMIT = .6;
/* habit → what they fit, how it reads on the radio, how to beat it */
X.HABITS = {
  guns: { name: 'Guns', gear: 'Nose plates', say: 'They have plated their noses. Guns slide off head-on.', beat: 'Missiles, bombs or a shot from the side' },
  gadget: { name: 'Secondary weapon', gear: 'Decoy flares', say: 'They are carrying flares now. Missiles chase the light.', beat: 'Guns, or fire twice: each has one flare' },
  heavy: { name: 'Heavy weapon', gear: 'Surge shields', say: 'Leaders shield up when they see your heavy weapon light.', beat: 'Kill the leader first, then use it' },
  high: { name: 'Flying high', gear: 'Radar flak', say: 'Flak is zeroed on your usual height.', beat: 'Go low, or cut the radar’s power' },
  low: { name: 'Flying low', gear: 'Barrage balloons', say: 'Balloons on cables. They expect you on the deck.', beat: 'Climb, or pop one: hydrogen spreads' },
  quiet: { name: 'Staying unseen', gear: 'Paired pickets', say: 'Patrols fly in pairs with their own radar tonight.', beat: 'Smoke, cloud, or draw them off with a bang' },
  lane: { name: 'Same lane', gear: 'Sky mines', say: 'They have mined the lane you always fly.', beat: 'Fly a different line. Mines set off mines' }
};
const blank = () => ({ k: 0, guns: 0, gadget: 0, heavy: 0, t: 0, high: 0, quiet: 0, lane: [0, 0, 0] }); let cur = blank();
const S = () => { const s = SV.save; s.tape = s.tape || []; return s; };
X.kill = src => { cur.k++; if (src === 'p') cur.guns++; else if (src === 's') cur.gadget++; else if (src === 'h') cur.heavy++; };
X.tick = (dt, high, quiet, lane) => { cur.t += dt; if (high) cur.high += dt; if (quiet) cur.quiet += dt; cur.lane[lane] += dt; };
/* close an encounter. Short or empty ones are thrown away */
X.cut = () => { if (cur.t < 9 && cur.k < 3) return; const t = Math.max(.1, cur.t), r = v => Math.round(v * 100) / 100, k = Math.max(1, cur.k), s = S(); s.tape.push({ guns: r(cur.guns / k), gadget: r(cur.gadget / k), heavy: r(cur.heavy / k), high: r(cur.high / t), low: r(1 - cur.high / t), quiet: r(cur.quiet / t), lane: r(Math.max(...cur.lane) / t), li: cur.lane.indexOf(Math.max(...cur.lane)), k: cur.k }); while (s.tape.length > KEEP) s.tape.shift(); cur = blank(); };
X.drop = () => { cur = blank(); };
X.rates = () => { const l = S().tape, o = {}; for (const k in X.HABITS) { let a = 0, w = 0; for (const e of l) { const q = k === 'guns' || k === 'gadget' || k === 'heavy' ? Math.min(e.k, 12) + .1 : 1; a += (e[k] || 0) * q; w += q; } o[k] = w ? a / w : 0; } return o; };
X.laneOf = () => { const n = [0, 0, 0]; for (const e of S().tape) n[e.li ?? 1]++; return n.indexOf(Math.max(...n)); };
/* phase 1 answers one habit at a time, phase 2 two, phase 3 three */
X.phase = l => l < 3 ? 1 : l < 7 ? 2 : 3;
X.counters = l => { const s = S(); if (s.blind > 0 || s.tape.length < NEED || l < 1) return []; const r = X.rates(); return Object.keys(r).filter(k => r[k] > LIMIT && !(s.noarm > 0 && (k === 'guns' || k === 'gadget' || k === 'heavy'))).sort((a, b) => r[b] - r[a]).slice(0, X.phase(l)).map(k => ({ key: k, rate: r[k], tier: r[k] > .8 ? 2 : 1 })); };
X.burn = n => { const s = S(); s.blind = Math.max(s.blind || 0, n); s.tape.length = 0; cur = blank(); };
/* three losses at one checkpoint: they look away a little more often, and Lantern lets something slip. Never announced */
X.fail = k => { const s = S(); s.fail = s.fail || {}; s.fail[k] = (s.fail[k] || 0) + 1; }; X.pass = k => { const f = S().fail; if (f) delete f[k]; }; X.mercy = k => ((S().fail || {})[k] || 0) >= 3;

/* ── the story: each mission closes one question and opens another, and leaves something you can see but not open ── */
SV.LOOPS = [
  { closes: 'Manta is down and will not report home.', asks: 'Its camera was on you, not the islands. Who wanted the film?', seal: { need: 'bomb', name: 'Hatch under the lagoon', map: 0 }, side: 'codes', gives: 29, frag: 'A film can. Your take-off, shot from inside the base.', hint: 'Sealed hatch in the atoll. The mark on it is a bomb.' },
  { closes: 'Halberd is on the bottom.', asks: 'Her helm went over before you fired. How did they know?', seal: { need: 'torp', name: 'Hum below the harbour', map: 10 }, side: 'cargo', gives: 41, frag: 'A cable, still live. It runs to your own radio room.', hint: 'Something is humming under the harbour. Only a torpedo runs that deep.' },
  { closes: 'Iron Meridian is sunk. This time she stayed down.', asks: 'She had a cinema aboard. Every reel had your name on it.', seal: { need: 'rail', name: 'Armoured projection hall', map: 12 }, side: 'wing', gives: 31, frag: 'Row upon row of seats. The dust says nobody ever sat in them.', hint: 'A hall with walls a metre thick. A rail slug would go through.' },
  { closes: 'Caldera Battery is cold.', asks: 'It was guarding an empty room with a mirror in it. Why?', seal: { need: 'emp', name: 'Room behind the lava', map: 2 }, side: 'codes', gives: 26, frag: 'Not a mirror. A screen. It showed you, one second late.', hint: 'That door is held shut by current, not by bolts.' },
  { closes: 'Behemoth has stopped rolling.', asks: 'Its orders were signed Mirror. No officer has that name.', seal: { need: 'tesla', name: 'Dead switching house', map: 15 }, side: 'cargo', gives: 27, frag: 'A machine that learns from film. Serial number one. Built at your base.', hint: 'The switching house wants power. A lot, and from the air.' },
  { closes: 'Nocturne fell on its own searchlights.', asks: 'It broadcast all night on Lantern’s frequency. To whom?', seal: { need: 'flare', name: 'Unlit rooftop pad', map: 17 }, side: 'wing', gives: 37, frag: 'A landing pad for somebody who never came. The call sign is yours.', hint: 'A dark pad on a roof. It is waiting for a light.' },
  { closes: 'Tidebreaker’s deck is burning.', asks: 'Her pilots flew like you. Exactly like you.', seal: { need: 'bunker', name: 'Iron shell on the reef', map: 7 }, side: 'codes', gives: 33, frag: 'Forty flight suits, all in your size.', hint: 'That shell laughs at bombs. It would need a bunker buster.' },
  { closes: 'Abyssal will not surface again.', asks: 'The oldest reel is from before the war. You are in it.', seal: { need: 'smoke', name: 'Vent in the mountain', map: 14 }, side: 'cargo', gives: 38, frag: 'Smoke came back out of the vent in Lantern’s office.', hint: 'Air is moving in that vent. Smoke would show where it goes.' },
  { closes: 'Aeolus is falling, and it is a long way down.', asks: 'It said goodnight to you by name, in Lantern’s voice.', seal: { need: 'mine', name: 'Iron door in the clouds', map: 9 }, side: 'wing', gives: 39, frag: 'The door opened from the inside. The lights were still warm.', hint: 'The latch is on the far side. Something magnetic might move it.' },
  { closes: 'Mirror is blind and the Bastion is dark.', asks: 'The tape is still running. Who is holding the camera?', seal: { need: 'heavy', name: 'The last door', map: 19 }, side: null, gives: 45, frag: 'Reel two. The label says: play from the start.', hint: 'The last door has every mark on it at once. Use everything.' }
];
SV.NEEDS = { bomb: { w: 29, k: ['bomb'] }, torp: { w: 31, k: ['torp'] }, rail: { w: 27, k: ['rail'] }, emp: { w: 26, k: ['emp'] }, tesla: { w: 37, k: ['tesla', 'chain'] }, flare: { w: 41, k: ['flare'] }, bunker: { w: 33, k: ['bomb'], id: 33 }, smoke: { w: 38, k: ['smoke'] }, mine: { w: 39, k: ['mine'], id: 39 }, heavy: { w: 42, k: null, slot: 'h' } };
SV.SIDES = { film: { name: 'Burn the film depot', win: 'Their film is ash. They cannot study you for two missions.', next: 'No answers to your habits for two missions' }, cargo: { name: 'Destroy the supply dump', win: 'That was their plating and flares, two missions’ worth.', next: 'No plates, flares or shields for two missions' }, codes: { name: 'Listen in at the radio mast', win: 'Got their codes. Their sites will be on your map next time.', next: 'Their sites show on your map before you reach them' }, wing: { name: 'Signal the downed pilot', win: 'She is up and flying. She will be on your wing next time.', next: 'A wingman joins you next mission' } };
