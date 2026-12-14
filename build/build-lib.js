// Builds app/library.js from the parsed library doc (raw.json) plus blueprints and animation specs.
const fs = require('fs');
const raw = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const out = process.argv[3];

const clean = s => (s || '').replace(/\.$/, '').trim();

// ---------- blueprints (Chakra Training 101, pages 18 to 21) ----------
const W = { label: 'Weights', bpm: 'Weights', purpose: 'Weights track. Always in the middle of the ride. Slow and controlled beats fast every time.', kind: 'weights' };
const CD = (p) => ({ label: 'Cool down', bpm: 'Cool down', purpose: p, kind: 'cooldown' });
const blueprints = [
  { id: 'beginner', name: 'Beginner', focus: 'Comfort, rhythm and confidence. Lower intensities. More recovery. Build the habit.', slots: [
    { label: 'Warmup', bpm: '60', purpose: 'Find the beat. Make sure beginners know what to do. Form check.' },
    { label: 'Settling in', bpm: '65', purpose: 'Increase the gear. Still getting used to the bike.' },
    { label: 'Rhythm building', bpm: '70', purpose: 'Invite beginners to sit if needed.' },
    { label: 'First sprint, seated', bpm: '120', purpose: 'Seated the whole sprint. No standing yet. Get used to sprinting first.' },
    { label: 'Active recovery', bpm: '60', purpose: 'Bring it down. Add some resistance. Breathe. Reset.' },
    { label: 'Rebuild', bpm: '65', purpose: 'Make it really heavy.' },
    W,
    { label: 'Sprint, 4 up 4 down', bpm: '120', purpose: '4 up 4 down at the drop. No choreo during the verse. Ride the beat, stay focused. Light gear.' },
    { label: 'Recovery', bpm: '65', purpose: 'Bring it back. Filler choreo. Let them find their breath.' },
    { label: 'Max resistance', bpm: '50', purpose: 'Super heavy. Build on what you started in the previous song. 24 gears, aim high.' },
    { label: 'Active recovery', bpm: 'Low 70s', purpose: 'Lighter resistance. Rhythm riding. Let the body process the climb.' },
    { label: 'Sprint finale, 4 up 4 down', bpm: '120', purpose: '4 up 4 down at the drop. No choreo during the verse. End with energy. Leave them buzzing.' },
    CD('Stretch. Share. Tell them exactly what they just did.')
  ]},
  { id: 'intermediate', name: 'Intermediate', focus: 'Your go-to playlist once riders have settled.', slots: [
    { label: 'Warmup', bpm: '65', purpose: 'Set intention. Find the beat. Form check, include beginners.' },
    { label: 'Resistance build up', bpm: 'Low 70s', purpose: 'Build resistance. Comfortable pace.' },
    { label: 'Endurance intro', bpm: '75 to low 80s', purpose: 'First endurance track. Seated, if need be. Light gear. Breathe through it.' },
    { label: 'Sprint, seated', bpm: '120', purpose: 'Seated the whole time. Add gear if needed. Choreo on the beat drop. No standing yet.' },
    { label: 'Heavy resistance', bpm: '65', purpose: 'Drop back down. Add resistance.' },
    { label: 'Resistance', bpm: 'Low 70s', purpose: "Add on as much as possible. If riders can't catch the beat, help them catch it first, then add gear." },
    { label: 'Max resistance', bpm: '55', purpose: 'As heavy as possible. 24 gears, aim high.' },
    W,
    { label: 'Endurance', bpm: '85 to 90', purpose: 'In and out of the saddle. Scaled options offered. Ride with them.' },
    { label: 'Sprint', bpm: '120', purpose: '2 up 2 down. Or 4 up 4 down. Or 8 up 8 down.' },
    { label: 'Heavy resistance', bpm: '65', purpose: 'Last chance to push as much as possible on the gear. Make it count.' },
    { label: 'Sprint finale', bpm: '120 to 130', purpose: '30 second sprint only on the LAST beat drop. Before that, choose between 4 up 4 down or 8 up 8 down.' },
    CD('Stretch and share. Honour every rider in that room.')
  ]},
  { id: 'advanced', name: 'Advanced', focus: 'Only when your class is marked as Advanced on the app. Prior permission is required.', slots: [
    { label: 'Warmup', bpm: '65', purpose: 'Set intention. Find the beat. Form check, include beginners.' },
    { label: 'Resistance', bpm: '70', purpose: 'Make it heavy.' },
    { label: 'Endurance', bpm: '80', purpose: 'Light gear, out of the saddle.' },
    { label: 'Tough endurance', bpm: '105 to 110', purpose: 'Resistance in the saddle and sprint at the drop.' },
    { label: 'Sprint', bpm: '120 to 130', purpose: '4 up 4 down or 8 up 8 down.' },
    { label: 'Heavy resistance', bpm: '65', purpose: 'Heavy, seated strength.' },
    W,
    { label: 'Endurance', bpm: '95', purpose: 'Light gear, standing throughout. Provide scaled down options.' },
    { label: 'Max resistance', bpm: '55', purpose: 'Maximum resistance. 24 gears. This is strength.' },
    { label: 'Endurance', bpm: '80 to 88', purpose: 'Out of the saddle, light if needed.' },
    { label: 'Last resistance push', bpm: '70', purpose: 'Make it count.' },
    { label: 'Sprint finale', bpm: '130', purpose: 'Every sprint can be a 30 second standing push.' },
    CD('Honour this ride. Share something real. Let it land.')
  ]},
  { id: 'themed', name: 'Themed', focus: 'Weekends. Resistance songs stay in the 60 to 65 range. Lyric-heavy, vibe-first class.', slots: [
    { label: 'Warmup', bpm: '60 to 65', purpose: 'Set the vibe. Find the beat. Let the theme breathe from the first song.' },
    { label: 'Resistance', bpm: '60 to 65', purpose: 'Add gear. Stay in the saddle. Heavy but rhythmic.' },
    { label: 'Seated sprint', bpm: '120 to 125', purpose: 'Seated the whole sprint. No standing. Stay in the pocket.' },
    { label: 'Heavy resistance', bpm: '60 to 65', purpose: 'Make it count. This is the gear push.' },
    { label: 'Isolation track', bpm: '60 to 65', purpose: 'Upper body isolations, no more than 8 counts. Intentional, not filler.' },
    { label: 'Power push', bpm: '60 to 65', purpose: 'Drive through the resistance. Pure seated strength.' },
    { label: 'Sprint', bpm: '120 to 130', purpose: '4 up 4 down or 8 up 8 down. Light gear, out of the saddle.' },
    W,
    { label: 'Sprint', bpm: '120', purpose: '4 up 4 down or 8 up 8 down. Build the energy.' },
    { label: 'Resistance', bpm: '60 to 65', purpose: 'Bring it back. Keep pushing on the gear.' },
    { label: 'Heavier resistance', bpm: '60 to 65', purpose: 'The last gear push before the finale. Make it heavy.' },
    { label: 'Sprint finale', bpm: '120 to 130', purpose: 'Only on the LAST beat drop, 30 seconds out of the saddle. Before that: 4 up 4 down or 8 up 8 down.' },
    CD('Honour the vibe. Share something real. Let it land.')
  ]}
];
const bufferTip = 'If songs are short and your playlist runs under 42 minutes, add buffer songs to keep the journey intact. For example, a 2.5 minute 65 BPM track gets another 65 right after it.';

const bpmBands = [
  { range: '50s', name: 'Max resistance', text: 'Push as heavy as possible. Remind riders there are 24 gears, aim high.' },
  { range: '60s', name: 'Warmup or active recovery', text: 'Warm up (first song) or active recovery. Quite heavy on the gear. Fun choreo welcome.' },
  { range: '70s', name: 'Resistance, endurance prep', text: 'Less gear than the 60s but still pushing. Lower 70s: more resistance. Higher 70s: ramp up for endurance tracks ahead.' },
  { range: '80s to 90s', name: 'Endurance', text: 'Building stamina. Always remind riders to lower their gears. Offer scaled-down options. Always ride with them.' },
  { range: '90 to 100', name: 'Tough endurance', text: 'Out of the saddle: light under the legs. Seated: heavier to make sure they are pushing. Combine resistance and sprint drills when the chorus hits.' },
  { range: '105 to 110', name: 'Tough endurance', text: 'Resistance in the saddle and sprinting when the chorus drops.' },
  { range: '120 to 130', name: 'Sprints', text: 'Always build up to the final sprint in the last song. Start seated, then 2 up 2 down. Progressively build until some riders can push 30 seconds out of the saddle to close.' },
  { range: 'Cool down', name: 'Celebrate and reflect', text: 'Bring the energy down. Celebrate your riders. Share a personal anecdote. Body focus.' }
];
const form = [
  ['Core', 'Engaged and tucked in. Your anchor. Stabilises weight, amplifies power. Cue it constantly.'],
  ['Spine', "Elongated. Stand tall, proud, long. Think: 'I own this room.'"],
  ['Chin', 'Up always, never down. Be proud. Own your ride.'],
  ['Knees', 'Track forward, never in or out. Inward knees risk unclipping.'],
  ['Chest', 'Open and out, never collapsed.'],
  ['Elbows', 'Soft, never locked. Stability without rigidity.']
];
const magic = {
  intro: 'Every playlist must have one. Pre-planned. Deeply intentional. Feels completely organic. Longer magic moments work best in the second half of the ride.',
  moments: [
    ['During a climb', 'Building resilience', 'Riders are physically pushing. Remind them of their inner power. Match the burn.'],
    ['Before the drop', 'Breaking through limits', 'They are breathless. Pushing past comfort. Reinforce their resilience before the beat hits.'],
    ['During recovery', 'Self-reflection', 'They are catching their breath. Plant something deeper. Give them a question to sit with.'],
    ['End of class', 'A lasting message', 'Solidify the emotional connection. Leave them with something to carry beyond the studio.']
  ],
  themes: ['60k thoughts', 'Energy', 'Believe in yourself', 'Confidence', 'True colours', 'Honest work', 'Dare to dream']
};

// ---------- moves ----------
function bpmRange(s) {
  const nums = [];
  (s || '').replace(/(\d+)(s?)/g, (m, n, x) => { n = +n; nums.push(n); if (x) nums.push(n + 9); });
  if (!nums.length) return [60, 100];
  return [Math.min(...nums), Math.max(...nums)];
}
const MUSCLE_TAGS = [
  ['Chest', /chest|pec/i], ['Shoulders', /shoulder|delt/i], ['Triceps', /tricep/i], ['Biceps', /bicep|forearm/i],
  ['Back', /back|lat|trap|rhomboid/i], ['Core', /core|abs\b|abs,|lower abs|obliq|anti-rotation/i], ['Obliques', /obliq/i],
  ['Glutes', /glute/i], ['Quads', /quad/i], ['Hamstrings', /hamstring/i], ['Calves', /calf|calves/i], ['Hips', /hip/i],
  ['Heart and lungs', /heart|lung|cardio/i], ['Legs', /legs/i], ['Timing', /timing|rhythm|coordination|focus|connection|group|energy/i]
];
function tags(s) { return MUSCLE_TAGS.filter(([, re]) => re.test(s || '')).map(([t]) => t); }

const moves = raw.moves.map(m => {
  const sad = /^out/i.test(m.saddle) ? 'Out' : /^in/i.test(m.saddle) ? 'In' : 'Both';
  const bars = /none/i.test(m.bars || 'None') || !m.bars ? 'Hands off' : /outer/i.test(m.bars) && /inner/i.test(m.bars) ? 'Both' : /inner/i.test(m.bars) ? 'Inner' : /outer/i.test(m.bars) ? 'Outer' : 'Hands off';
  return {
    id: m.id, name: m.name, family: m.family, source: /^manual/i.test(m.source) ? 'Manual' : 'New',
    saddle: sad, saddleNote: clean(m.saddle), bpm: clean(m.bpm), range: bpmRange(m.bpm), bars, barsNote: m.bars ? clean(m.bars) : 'No bars needed',
    counts: m.counts, steps: m.steps, keyframes: m.keyframes, muscles: clean(m.muscles), tags: tags(m.muscles),
    beginner: m.beginner, call: (m.call || '').replace(/^"|"$/g, '')
  };
});

// ---------- weights ----------
const weights = raw.weights.map(w => ({ ...w, tags: tags(w.group + ' ' + w.name) }));
const wl = raw.weightsGuide.lines;
function table(lines, startIdx) {
  const rows = [];
  for (let i = startIdx; i < lines.length && lines[i].startsWith('|'); i++) rows.push(lines[i].replace(/^\|\s*|\s*\|$/g, '').split(' | '));
  return rows;
}
const tempoIdx = wl.findIndex(l => l.startsWith('| Tool'));
const buildIdx = wl.findIndex(l => l.startsWith('Building one'));
const trackIdx = wl.findIndex(l => l.startsWith('| Track'));
const weightsGuide = {
  intro: wl[0],
  rules: raw.weightsGuide.intro.filter(l => l.startsWith('Golden')).map(l => l.replace(/^Golden rules \(from the manual\):\s*/, ''))[0],
  about: raw.weightsGuide.intro[0],
  tempo: table(wl, tempoIdx).slice(1),
  steps: wl.slice(buildIdx + 1).filter(l => l.startsWith('- ')).map(l => l.slice(2)),
  sampleNote: wl.find(l => l.startsWith('Sample tracks')),
  samples: table(wl, trackIdx).slice(1).map(([t, level, seq]) => {
    const [id, ...n] = t.split(' ');
    return { id, name: n.join(' '), level, items: seq.split(' + ').map(s => {
      const mm = s.match(/^(.*?)\s*\((\d+)\)$/); return { text: mm ? mm[1] : s, counts: mm ? +mm[2] : null };
    }) };
  })
};

// ---------- combo toolkit ----------
const c = raw.combo;
const tbl = arr => arr.filter(l => l.startsWith('|')).map(l => l.replace(/^\|\s*|\s*\|$/g, '').split(' | '));
const combo = {
  intro: c._intro[0].replace(/\s*Move codes.*$/, ''),
  method: c['The six-step method (from the manual)'].filter(l => l.startsWith('- ')).map(l => l.slice(2)),
  methodNote: c['The six-step method (from the manual)'].find(l => !l.startsWith('- ')),
  pairs: tbl(c['Picking moves that pair well']).slice(1),
  avoid: c['Picking moves that pair well'].filter(l => l.startsWith('- ')).map(l => l.slice(2)),
  patterns: tbl(c['Count and layering patterns']).slice(1),
  patternNote: c['Count and layering patterns'].find(l => !l.startsWith('|')),
  bpmGuide: tbl(c['BPM and saddle guide']).slice(1),
  checklist: c['Checklist before you teach a new combo'].filter(l => l.startsWith('- ')).map(l => l.slice(2))
};

// ---------- animation specs ----------
// v: 'S' side view or 'F' front view. frames: poses reached over b beats. bpm: animation tempo.
// Side pose: h (seat|stand|back|hover|half), lean (deg forward), curve (-1 arched .. 1 rounded), hn/hf hands ('o','i','thigh' or [dx,dy] from shoulder)
// Front pose: h, x (hip shift), tilt (deg, + leans to screen right), low (0..1 forward fold), tw (twist -1..1), L/R hands (screen sides) ('o','i','thigh','shL','shR' or [dx,dy] from that shoulder), sL/sR shoulder lift
const P = (o, b = 1) => ({ ...o, b });
const press = (lo = .1, hi = .72, b = 1, extra = {}) => [P({ h: 'seat', low: lo, ...extra }, b), P({ h: 'seat', low: hi, ...extra }, b)];
const A = {
  F01: { v: 'S', frames: [P({ h: 'stand', lean: 28 }), P({ h: 'back', lean: 52 })] },
  F02: { v: 'F', frames: press() },
  F03: { v: 'F', bpm: 84, frames: [P({ low: .62 }, .5), P({ low: .52 }, .5)] },
  F04: { v: 'S', frames: [P({ h: 'seat', lean: 34, hn: 'i', hf: 'i' }), P({ h: 'seat', lean: 66, curve: .5, hn: 'i', hf: 'i' })] },
  F05: { v: 'F', frames: [P({ low: .1 }), P({ low: .68, tilt: 14, x: 6 }), P({ low: .1 }), P({ low: .68, tilt: 14, x: 6 }), P({ low: .1 }), P({ low: .68, tilt: -14, x: -6 }), P({ low: .1 }), P({ low: .68, tilt: -14, x: -6 })] },
  F06: { v: 'F', frames: [P({ low: .15 }), P({ low: .15, R: 'shL' }), P({ low: .15 }), P({ low: .15, L: 'shR' })] },
  F07: { v: 'F', frames: [P({ low: .2, tilt: 16, x: 3 }), P({ low: .2, tilt: -16, x: -3 })] },
  F08: { v: 'F', frames: [P({ low: .15 }), P({ low: .15, tilt: 12, R: [26, 34] }, 1), P({ low: .15 }), P({ low: .15, tilt: -12, L: [-26, 34] })] },
  F09: { v: 'F', frames: [P({ low: .65, tilt: 16, x: 6 }), P({ low: .75 }), P({ low: .65, tilt: -16, x: -6 }), P({ low: .1 })] },
  F10: { v: 'F', frames: [P({ low: .05, tw: -.4, R: [-40, -34] }, 1), P({ low: .2, tw: .4, tilt: 8, R: [24, 46] }, 1)] },
  F11: { v: 'S', frames: [P({ h: 'seat', lean: 30 }), P({ h: 'seat', lean: 68, curve: .4 }), P({ h: 'seat', lean: 48, curve: -.6, hx: 6 }), P({ h: 'seat', lean: 30 })] },
  F12: { v: 'F', frames: [P({ low: .7, tilt: 14, x: 5 }), P({ low: .7, tilt: -14, x: -5 }), P({ low: .05, tilt: 12, x: 5 }), P({ low: .05, tilt: -12, x: -5 })] },
  F13: { v: 'F', frames: [P({ low: .3, tilt: 16, x: 7 }), P({ low: .75 }), P({ low: .3, tilt: -16, x: -7 }), P({ low: 0 })] },
  F14: { v: 'S', frames: [P({ h: 'hover', lean: 36, hn: 'i', hf: 'i' }, 8)] },
  N01: { v: 'F', frames: press(.1, .66, 1, { L: 'thigh', tilt: 6 }) },
  N02: { v: 'F', frames: press(.1, .66, 1, { R: 'i', tilt: -6 }) },
  N03: { v: 'F', frames: [P({ low: .1 }), P({ low: .72 }), P({ low: .72 }, 6)] },
  N04: { v: 'F', bpm: 72, frames: press(.1, .4, .5) },
  N05: { v: 'F', bpm: 88, frames: press(.1, .72, 2) },
  N06: { v: 'S', bpm: 86, frames: [P({ h: 'seat', lean: 62, curve: .4, hn: 'i', hf: 'i' }, .5), P({ h: 'seat', lean: 55, curve: .3, hn: 'i', hf: 'i' }, .5)] },
  N07: { v: 'F', frames: [P({ low: .66, tilt: 14, x: 6 }), P({ low: .1 }), P({ low: .72 }), P({ low: .1 }), P({ low: .66, tilt: -14, x: -6 }), P({ low: .1 })] },
  N08: { v: 'S', frames: [P({ h: 'seat', lean: 58 }), P({ h: 'seat', lean: 22, curve: -.3 })] },
  N09: { v: 'S', frames: [P({ h: 'seat', lean: 34, hn: 'i', hf: 'i' }), P({ h: 'seat', lean: 54, curve: 1, hn: 'i', hf: 'i' })] },
  N10: { v: 'F', frames: [P({ low: .1 }), P({ low: .35, tilt: 22, x: 4 }), P({ low: .1 }), P({ low: .35, tilt: -22, x: -4 })] },
  N11: { v: 'S', frames: [P({ h: 'seat', lean: 30, hn: 'i', hf: 'i' }), P({ h: 'seat', lean: 62, curve: 1, hn: 'i', hf: 'i' })] },
  N12: { v: 'S', frames: [P({ h: 'seat', lean: 44, curve: 1, hn: 'i', hf: 'i' }, 2), P({ h: 'seat', lean: 44, curve: -.8, hn: 'i', hf: 'i' }, 2)] },
  N13: { v: 'F', frames: [P({ h: 'hover', low: .3, x: 10 }), P({ h: 'hover', low: .3, x: -10 })] },
  N14: { v: 'S', frames: [P({ h: 'hover', lean: 40, hn: 'i', hf: 'i' }, 8)] },
  N15: { v: 'S', frames: [P({ h: 'back', lean: 52 }, .5), P({ h: 'half', lean: 44 }, .5), P({ h: 'back', lean: 52 }, .5), P({ h: 'stand', lean: 28 }, .5)] },
  N16: { v: 'S', frames: [P({ h: 'stand', lean: 28 }), P({ h: 'back', lean: 52 }), P({ h: 'back', lean: 52 }, 6)] },
  N17: { v: 'F', frames: [P({ h: 'stand', low: .2 }), P({ h: 'back', low: .45, x: 12, tilt: -4 }), P({ h: 'stand', low: .2 }), P({ h: 'back', low: .45, x: -12, tilt: 4 })] },
  N18: { v: 'S', frames: [P({ h: 'seat', lean: 34 }, 2), P({ h: 'half', lean: 36 }, 2), P({ h: 'stand', lean: 30 }, 2), P({ h: 'seat', lean: 34 }, 2)] },
  N19: { v: 'S', bpm: 58, frames: [P({ h: 'seat', lean: 30, hn: 'i', hf: 'i' }, 8)] },
  N20: { v: 'S', bpm: 62, frames: [P({ h: 'climb', lean: 34 }, 8)] },
  N21: { v: 'S', bpm: 90, frames: [P({ h: 'stand', lean: 16, hn: 'i', hf: 'i' }, 8)] },
  N22: { v: 'S', bpm: 120, frames: [P({ h: 'seat', lean: 36, hn: 'i', hf: 'i' }, 1), P({ h: 'seat', lean: 36, hn: 'i', hf: 'i' }, 3), P({ h: 'stand', lean: 26, hn: 'i', hf: 'i' }, 1), P({ h: 'stand', lean: 26, hn: 'i', hf: 'i' }, 3)] },
  N23: { v: 'S', bpm: 120, frames: [P({ h: 'seat', lean: 38, hn: 'i', hf: 'i' }, 8)] },
  N24: { v: 'S', bpm: 64, frames: [P({ h: 'seat', lean: 30, hn: 'i', hf: 'i' }, 1), P({ h: 'seat', lean: 30, hn: 'i', hf: 'i' }, 7), P({ h: 'climb', lean: 34 }, 1), P({ h: 'climb', lean: 34 }, 7)] },
  N25: { v: 'S', frames: [P({ h: 'seat', lean: 8, hn: [44, 2], hf: [12, 16] }, 1), P({ h: 'seat', lean: 8, hn: [12, 16], hf: [44, 2] }, 1)] },
  N26: { v: 'F', frames: [P({ low: .05 }), P({ low: 0, tilt: -6, R: [6, -46] }), P({ low: .05 }), P({ low: 0, tilt: 6, L: [-6, -46] })] },
  N27: { v: 'F', frames: [P({ low: 0, L: [-14, -44], R: [14, -44] }), P({ low: 0, L: [-24, 2], R: [24, 2] })] },
  N28: { v: 'F', frames: [P({ low: 0, L: [-40, -18], R: [40, -18] }), P({ low: 0, L: [-6, -24], R: [6, -24] })] },
  N29: { v: 'F', frames: [P({ low: 0, L: [-22, -42], R: [22, -42] }), P({ low: 0, L: [-1, -48], R: [1, -48] })] },
  N30: { v: 'F', frames: [P({ low: 0, L: 'thigh', R: 'thigh', sL: -7, sR: -7 }, 2), P({ low: .04, L: 'thigh', R: 'thigh', sL: 3, sR: 3 }, 2)] },
  N31: { v: 'S', frames: [P({ h: 'seat', lean: 46, hn: [-4, 20], hf: [-4, 20] }), P({ h: 'seat', lean: 46, hn: [-46, 10], hf: [-46, 10] })] },
  N32: { v: 'F', frames: [P({ low: .1 }, 2), P({ low: .05, tw: .7, R: [44, -8] }, 2), P({ low: .1 }, 2), P({ low: .05, tw: -.7, L: [-44, -8] }, 2)] },
  N33: { v: 'S', frames: [P({ h: 'seat', lean: 22, curve: -.6, hx: 4 }), P({ h: 'seat', lean: 34, curve: -.2, hx: 6 }), P({ h: 'seat', lean: 46, curve: .6, hx: 2 }), P({ h: 'seat', lean: 30 })] },
  N34: { v: 'S', frames: [P({ h: 'seat', lean: 30 }), P({ h: 'seat', lean: 14, curve: -.3 }), P({ h: 'seat', lean: 66, curve: .2, hx: 4 }), P({ h: 'seat', lean: 30 })] },
  N35: { v: 'F', frames: [P({ low: .65, tilt: 16, x: 6 }), P({ low: .05 }), P({ low: .65, tilt: -16, x: -6 }), P({ low: .05 })] },
  N36: { v: 'F', frames: [P({ h: 'back', low: .45 }), P({ h: 'stand', low: .2, tilt: 12, x: 6 }), P({ h: 'back', low: .45 }), P({ h: 'stand', low: .2, tilt: -12, x: -6 })] },
  N37: { v: 'F', frames: [P({ low: .2, tw: .35 }, .5), P({ low: .2, tw: -.35 }, .5)] },
  N38: { v: 'S', frames: [P({ h: 'seat', lean: 24, hn: 'i', hf: 'i' }), P({ h: 'seat', lean: 62, hn: 'i', hf: 'i' })] },
  N39: { v: 'F', frames: [P({ low: .2 }, 4), P({ low: .2, L: 'i', R: 'i' }, 4)] },
  N40: { v: 'F', frames: [P({ low: .15, sR: -8 }), P({ low: .15 }), P({ low: .15, sL: -8 }), P({ low: .15 })] },
  N41: { v: 'F', frames: [P({ low: .2, tilt: 16, x: 3 }), P({ low: .68, tilt: 10, x: 4 }), P({ low: .2, tilt: -16, x: -3 }), P({ low: .68, tilt: -10, x: -4 })] },
  N42: { v: 'S', frames: [P({ h: 'seat', lean: 44, curve: 1, hn: 'i', hf: 'i' }), P({ h: 'seat', lean: 50, curve: -.4, hx: 6, hn: 'i', hf: 'i' }), P({ h: 'seat', lean: 66, curve: .4, hn: 'i', hf: 'i' }), P({ h: 'seat', lean: 30, hn: 'i', hf: 'i' })] },
  N43: { v: 'F', frames: [...press(.1, .72, 2), ...press(.1, .72, 1), ...press(.1, .72, 1), ...press(.1, .72, .5), ...press(.1, .72, .5), ...press(.1, .72, .5), ...press(.1, .72, .5)] },
  N44: { v: 'S', bpm: 56, frames: [P({ h: 'seat', lean: 30, hn: 'i', hf: 'i' }, 8)] },
  N45: { v: 'F', frames: [...press(), ...press(), P({ low: .72 }, 4)] },
  N46: { v: 'S', frames: [P({ h: 'seat', lean: 32 }, 8), P({ h: 'stand', lean: 28 }), P({ h: 'back', lean: 52 }), P({ h: 'stand', lean: 28 }), P({ h: 'back', lean: 52 })] },
  N47: { v: 'F', frames: [...press(), ...press(), P({ low: .1 }, 4)] },
  N48: { v: 'F', frames: [P({ low: .1 }, 3), P({ low: .72 }), P({ low: .1 }), P({ low: .1 }, 3)] }
};
// weights animations by name keyword (seated, dumbbells)
function weightAnim(w) {
  const n = w.name.toLowerCase(); const db = true;
  const S = (frames, bpm) => ({ v: 'S', db, bpm, frames });
  const F = (frames, bpm) => ({ v: 'F', db, bpm, frames });
  const s = (hn, hf, lean = 6, b = 2, curve = 0) => P({ h: 'seat', lean, curve, hn, hf }, b);
  const f = (L, R, b = 2, o = {}) => P({ low: 0, L, R, ...o }, b);
  if (/zottman|reverse curl|hammer|curl|21s/.test(n)) {
    if (/side|wide/.test(n)) return F([f([-20, 40], [20, 40]), f([-30, 4], [30, 4])]);
    if (/alternating/.test(n)) return S([s([14, 4], [4, 42], 6, 1), s([4, 42], [4, 42], 6, 1), s([4, 42], [14, 4], 6, 1), s([4, 42], [4, 42], 6, 1)]);
    if (/pulse/.test(n)) return S([s([22, 16], [22, 16], 6, .5), s([20, 10], [20, 10], 6, .5)]);
    if (/isometric|hold/.test(n)) return S([s([22, 14], [22, 14], 6, 8)]);
    if (/reverse/.test(n)) return S([s([4, 42], [4, 42]), s([26, 18], [26, 18])]);
    return S([s([4, 42], [4, 42]), s([14, 4], [14, 4])]);
  }
  if (/arnold|shoulder press|overhead press/.test(n)) return F(/pulse/.test(n) ? [f([-10, -38], [10, -38], .5), f([-14, -30], [14, -30], .5)] : [f([-24, 0], [24, 0]), f([-8, -44], [8, -44])]);
  if (/front raise/.test(n)) return S(/hold/.test(n) ? [s([44, 0], [44, 0], 6, 8)] : [s([8, 42], [8, 42]), s([44, 0], [44, 0])]);
  if (/lateral/.test(n)) return F([f([-16, 40], [16, 40]), f([-44, 0], [44, 0])]);
  if (/y raise/.test(n)) return F([f([-16, 40], [16, 40]), f([-30, -36], [30, -36])]);
  if (/face pull/.test(n)) return F([f([-8, -4], [8, -4], 2, { low: 0 }), f([-34, -10], [34, -10])]);
  if (/rear delt|reverse fly/.test(n)) return F(/pulse/.test(n) ? [f([-38, 10], [38, 10], .5, { low: .35 }), f([-42, 4], [42, 4], .5, { low: .35 })] : [f([-8, 30], [8, 30], 2, { low: .35 }), f([-42, 6], [42, 6], 2, { low: .35 })]);
  if (/halo/.test(n)) return F([f([-4, -30], [4, -30], 1), f([10, -40], [18, -40], 1), f([-4, -48], [4, -48], 1), f([-18, -40], [-10, -40], 1)]);
  if (/single-arm overhead/.test(n)) return F([f('o', [6, -44]), f('o', [-10, -16])]);
  if (/overhead ext/.test(n)) return F([f([-3, -46], [3, -46]), f([-6, -18], [6, -18])]);
  if (/pullover/.test(n)) return S([s([10, -44], [10, -44], 4), s([-6, -36], [-6, -36], 4)]);
  if (/kickback/.test(n)) return S(/pulse/.test(n) ? [s([-44, 12], [-44, 12], 40, .5), s([-42, 6], [-42, 6], 40, .5)] : /hold|tricep hold/.test(n) ? [s([-44, 10], [-44, 10], 40, 8)] : [s([-4, 22], [-4, 22], 40), s([-44, 10], [-44, 10], 40)]);
  if (/tricep hold/.test(n)) return S([s([-44, 10], [-44, 10], 40, 8)]);
  if (/close-grip/.test(n)) return F([f([-3, 8], [3, 8]), f([-3, -40], [3, -40])]);
  if (/uppercut/.test(n)) return S([s([30, -6], [10, 22], 6, 1), s([10, 22], [30, -6], 6, 1)]);
  if (/cross punch/.test(n)) return F([f([-10, 10], [-30, -4], 1, { tw: -.4 }), f([30, -4], [10, 10], 1, { tw: .4 })]);
  if (/punch|chest press/.test(n)) return S([s([44, 2], [12, 14], 6, 1), s([12, 14], [44, 2], 6, 1)]);
  if (/squeeze/.test(n)) return F([f([-4, 6], [4, 6], 8)]);
  if (/fly|pec deck/.test(n)) return F([f([-40, -16], [40, -16]), f([-6, -22], [6, -22])]);
  if (/upright/.test(n)) return F([f([-6, 40], [6, 40]), f([-8, 2], [8, 2])]);
  if (/single-arm row/.test(n)) return S([s([12, 40], 'o', 40), s([-8, 18], 'o', 40)]);
  if (/row/.test(n)) return S([s([16, 40], [16, 40], 40), s([-10, 18], [-10, 18], 40)]);
  if (/twist/.test(n)) return F([f([-6, 8], [6, 8], 2, { tw: .5 }), f([-6, 8], [6, 8], 2, { tw: -.5 })]);
  if (/side bend/.test(n)) return F([f([-4, -44], [4, -44], 2, { tilt: 14 }), f([-4, -44], [4, -44], 2, { tilt: -14 })]);
  return S([s([4, 42], [4, 42]), s([14, 4], [14, 4])]);
}
weights.forEach(w => { A[w.id] = weightAnim(w); });

const cueCats = raw.cueCats;

const library = {
  version: '2026-12-14', updated: '14 Dec 2026',
  blueprints, bufferTip, bpmBands, form, magic, moves, combo, cueCats, weights, weightsGuide, anims: A
};
fs.writeFileSync(out, '/* Chakra trainer library: central content. Edit this file to update choreo, cues, weights and blueprints for every trainer.\n   Trainer rides and their own moves and cues are stored on each phone and are never touched by updates here. */\nwindow.CHAKRA_LIBRARY = ' + JSON.stringify(library, null, 1) + ';\n');
console.log('moves', moves.length, 'weights', weights.length, 'cats', cueCats.length, 'anims', Object.keys(A).length);
const missing = moves.filter(m => !A[m.id]).map(m => m.id); if (missing.length) console.log('MISSING ANIM', missing);
