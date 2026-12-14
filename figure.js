/* Chakra rider figure: draws a stick-figure rider on a spin bike and animates a move from its keyframes. */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const rad = d => d * Math.PI / 180;
  const lerp = (a, b, t) => a + (b - a) * t;
  const lp = (p, q, t) => [lerp(p[0], q[0], t), lerp(p[1], q[1], t)];
  const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  const add = (p, d) => [p[0] + d[0], p[1] + d[1]];

  // two-bone IK: returns the joint between a (start) and c (end); pick decides which of the two solutions
  function ik(a, c, l1, l2, pick) {
    let dx = c[0] - a[0], dy = c[1] - a[1], d = Math.hypot(dx, dy) || 0.001;
    const max = l1 + l2 - 0.5, min = Math.abs(l1 - l2) + 0.5;
    if (d > max) { c = [a[0] + dx / d * max, a[1] + dy / d * max]; d = max; }
    if (d < min) d = min;
    const ang = Math.atan2(dy, dx);
    const k = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
    const j1 = [a[0] + l1 * Math.cos(ang + k), a[1] + l1 * Math.sin(ang + k)];
    const j2 = [a[0] + l1 * Math.cos(ang - k), a[1] + l1 * Math.sin(ang - k)];
    return { j: pick(j1, j2) ? j1 : j2, end: c };
  }

  // ---------- side view (rider faces right) ----------
  const SB = { crank: [86, 140], pr: 14, saddle: [58, 96], bo: [121, 76], bi: [116, 78] };
  const SH = { seat: [58, 90], hover: [64, 84], half: [68, 80], stand: [80, 71], back: [61, 78], climb: [70, 74] };
  function sideUpper(p) {
    const h = SH[p.h || 'seat'] || SH.seat;
    const hip = [h[0] + (p.hx || 0), h[1]];
    const lean = rad(p.lean == null ? 38 : p.lean), T = 44;
    const sh = [hip[0] + Math.sin(lean) * T, hip[1] - Math.cos(lean) * T];
    const ctrl = lp(hip, sh, .5);
    const headDir = rad((p.lean == null ? 38 : p.lean) * .55);
    const head = [sh[0] + Math.sin(headDir) * 13 + 2, sh[1] - Math.cos(headDir) * 13];
    const hand = (v, off) => {
      if (v === 'i') return add(SB.bi, off);
      if (v === 'thigh') return [hip[0] + 22, hip[1] - 2];
      if (Array.isArray(v)) return add(sh, v);
      return add(SB.bo, off);
    };
    return { hip, sh, ctrl, head, hn: hand(p.hn || 'o', [0, 0]), hf: hand(p.hf || 'o', [-3, 1]) };
  }
  function drawSide(g, u, phase, db) {
    const out = [];
    const c = SB.crank;
    // bike
    out.push(`<g class="bk"><circle cx="124" cy="136" r="19"/><path d="M58 98 L${c[0]} ${c[1]} L110 94 L114 80 M50 96 h18 M110 94 L118 132 M${c[0]} ${c[1]} L124 136 M36 160 h128 M70 160 l16 -20 l16 20 M124 136 l10 24"/><path d="M110 77 h14" class="bar"/></g>`);
    const legs = (ang, cls) => {
      const foot = [c[0] + Math.cos(ang) * SB.pr, c[1] + Math.sin(ang) * SB.pr];
      const r = ik(u.hip, foot, 36, 36, (a, b) => a[0] > b[0]);
      out.push(`<path class="${cls}" d="M${u.hip} L${r.j} L${r.end} l7 1"/>`);
      out.push(`<line class="crk ${cls}" x1="${c[0]}" y1="${c[1]}" x2="${foot[0]}" y2="${foot[1]}"/>`);
    };
    const arm = (hand, shoulder, cls) => {
      const r = ik(shoulder, hand, 23, 23, (a, b) => a[1] > b[1]);
      out.push(`<path class="${cls}" d="M${shoulder} L${r.j} L${r.end}"/>`);
      if (db) out.push(`<rect class="db" x="${r.end[0] - 5}" y="${r.end[1] - 2.5}" width="10" height="5" rx="2"/>`);
    };
    legs(phase + Math.PI, 'far');
    arm(u.hf, add(u.sh, [-2, 1]), 'far');
    out.push(`<path class="body" d="M${u.hip} Q${u.ctrl} ${u.sh}"/>`);
    out.push(`<line class="body" x1="${u.sh[0]}" y1="${u.sh[1]}" x2="${lerp(u.sh[0], u.head[0], .45)}" y2="${lerp(u.sh[1], u.head[1], .45)}"/><circle class="head" cx="${u.head[0]}" cy="${u.head[1]}" r="8"/>`);
    legs(phase, 'near');
    arm(u.hn, u.sh, 'near');
    g.innerHTML = out.join('');
  }
  // fix control point: perpendicular offset from the hip-shoulder line
  function sideCtrl(u, curve) {
    const dx = u.sh[0] - u.hip[0], dy = u.sh[1] - u.hip[1], d = Math.hypot(dx, dy);
    const nx = -dy / d, ny = dx / d; // perpendicular (points back/up for a forward lean)
    const mid = lp(u.hip, u.sh, .5);
    return [mid[0] + nx * -curve * 10, mid[1] + ny * -curve * 10];
  }

  // ---------- front view (rider faces the viewer) ----------
  const FB = { cx: 100, barY: 84, oX: 40, iX: 13, pedalY: 146 };
  const FH = { seat: 98, hover: 88, half: 84, stand: 76, back: 90, climb: 80 };
  function frontUpper(p) {
    const hy = FH[p.h || 'seat'] || FH.seat;
    const hip = [FB.cx + (p.x || 0), hy];
    const low = p.low || 0, tilt = rad(p.tilt || 0), tw = p.tw || 0;
    const T = 46 * (1 - low * .58);
    const top = [hip[0] + Math.sin(tilt) * T, hip[1] - Math.cos(tilt) * T];
    const sw = 17 * (1 - Math.abs(tw) * .35);
    const px = Math.cos(tilt), py = Math.sin(tilt);
    const shL = [top[0] - px * sw, top[1] - py * sw + (p.sL || 0) + tw * 2];
    const shR = [top[0] + px * sw, top[1] + py * sw + (p.sR || 0) - tw * 2];
    const head = [top[0] + Math.sin(tilt) * 14 + tw * 3, top[1] - Math.cos(tilt) * 14 + low * 9];
    const hand = (v, side) => {
      const sgn = side === 'L' ? -1 : 1, s = side === 'L' ? shL : shR;
      if (v === 'i') return [FB.cx + sgn * FB.iX, FB.barY];
      if (v === 'thigh') return [hip[0] + sgn * 14, hip[1] - 4];
      if (v === 'shL') return add(shL, [2, 3]);
      if (v === 'shR') return add(shR, [-2, 3]);
      if (Array.isArray(v)) return add(s, v);
      return [FB.cx + sgn * FB.oX, FB.barY];
    };
    return { hip, top, shL, shR, head, hL: hand(p.L || 'o', 'L'), hR: hand(p.R || 'o', 'R'), low };
  }
  function drawFront(g, u, phase, db) {
    const out = [], cx = FB.cx;
    out.push(`<g class="bk"><path d="M${cx} 92 V152 M78 160 h44 M${cx} 152 l-14 8 M${cx} 152 l14 8 M${cx} 92 V84" /><rect x="${cx - 6}" y="112" width="12" height="40" rx="5"/><path class="bar" d="M${cx - 46} ${FB.barY} H${cx + 46}"/><path class="bar thin" d="M${cx - 16} ${FB.barY - 3} v6 M${cx + 16} ${FB.barY - 3} v6"/></g>`);
    // legs: knees rise and fall with the pedal stroke
    [[-1, phase], [1, phase + Math.PI]].forEach(([s, a]) => {
      const foot = [cx + s * 15, FB.pedalY + Math.cos(a) * 9];
      const hipJ = [u.hip[0] + s * 9, u.hip[1] + 2];
      const knee = [cx + s * 19 + (u.hip[0] - cx) * .4, Math.min(hipJ[1] + 22, FB.pedalY - 12) - Math.sin(a) * 6 + (98 - u.hip[1]) * .35];
      out.push(`<path class="near" d="M${hipJ} L${knee} L${foot} h${s * 6}"/>`);
    });
    out.push(`<path class="body" d="M${u.hip[0] - 8} ${u.hip[1]} L${u.shL} L${u.shR} L${u.hip[0] + 8} ${u.hip[1]} Z" style="fill:var(--fig-fill)"/>`);
    out.push(`<line class="body" x1="${u.top[0]}" y1="${u.top[1]}" x2="${lerp(u.top[0], u.head[0], .4)}" y2="${lerp(u.top[1], u.head[1], .4)}"/><circle class="head" cx="${u.head[0]}" cy="${u.head[1]}" r="8.5"/>`);
    const arm = (hand, s, side) => {
      const r = ik(s, hand, 24, 24, (a, b) => side < 0 ? a[0] < b[0] : a[0] > b[0]);
      out.push(`<path class="near" d="M${s} L${r.j} L${r.end}"/>`);
      if (db) out.push(`<rect class="db" x="${r.end[0] - 5}" y="${r.end[1] - 2.5}" width="10" height="5" rx="2"/>`);
    };
    arm(u.hL, u.shL, -1); arm(u.hR, u.shR, 1);
    g.innerHTML = out.join('');
  }

  function poseAt(spec, beat) {
    const fr = spec.frames, total = fr.reduce((s, f) => s + (f.b || 1), 0);
    let t = ((beat % total) + total) % total, i = 0;
    while (t > (fr[i].b || 1) && i < fr.length - 1) { t -= (fr[i].b || 1); i++; }
    const prev = fr[(i - 1 + fr.length) % fr.length], cur = fr[i];
    // move from prev to cur in the first beat (or less) of cur, then hold
    const dur = Math.min(cur.b || 1, 1) * .85;
    const k = ease(Math.min(1, t / dur));
    return { a: prev, b: cur, k, count: Math.floor(beat % 8) + 1 };
  }
  function mixSide(a, b, k) {
    const ua = sideUpper(a), ub = sideUpper(b);
    const u = { hip: lp(ua.hip, ub.hip, k), sh: lp(ua.sh, ub.sh, k), head: lp(ua.head, ub.head, k), hn: lp(ua.hn, ub.hn, k), hf: lp(ua.hf, ub.hf, k) };
    u.ctrl = sideCtrl(u, lerp(a.curve || 0, b.curve || 0, k));
    return u;
  }
  function mixFront(a, b, k) {
    const ua = frontUpper(a), ub = frontUpper(b), u = {};
    for (const key of ['hip', 'top', 'shL', 'shR', 'head', 'hL', 'hR']) u[key] = lp(ua[key], ub[key], k);
    return u;
  }

  const live = new Set();
  function mount(el, spec, opts = {}) {
    if (!spec) { el.innerHTML = ''; return null; }
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '20 14 160 152');
    svg.setAttribute('class', 'fig');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', opts.label || 'Animated rider');
    const g = document.createElementNS(NS, 'g');
    svg.appendChild(g);
    let cnt = null;
    if (opts.count) { cnt = document.createElementNS(NS, 'text'); cnt.setAttribute('x', '28'); cnt.setAttribute('y', '42'); cnt.setAttribute('class', 'cnt'); svg.appendChild(cnt); }
    el.innerHTML = ''; el.appendChild(svg);
    const bpm = opts.bpm || spec.bpm || 64;
    const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const inst = { el, spec, g, cnt, bpm, start: performance.now(), playing: !opts.still && !reduce, beat: opts.beat || 0 };
    inst.render = (beat) => {
      const ps = poseAt(spec, beat);
      const phase = beat * Math.PI; // one pedal stroke per beat
      if (spec.v === 'F') drawFront(g, mixFront(ps.a, ps.b, ps.k), phase, spec.db);
      else drawSide(g, mixSide(ps.a, ps.b, ps.k), phase, spec.db);
      if (cnt) cnt.textContent = ps.count;
    };
    inst.render(inst.beat || .9);
    if (inst.playing) live.add(inst);
    inst.toggle = () => { inst.playing = !inst.playing; if (inst.playing) { inst.start = performance.now() - inst.beat * 60000 / inst.bpm; live.add(inst); } else live.delete(inst); return inst.playing; };
    inst.stop = () => live.delete(inst);
    return inst;
  }
  function tick(now) {
    for (const i of live) {
      if (!i.el.isConnected) { live.delete(i); continue; }
      i.beat = (now - i.start) / (60000 / i.bpm);
      i.render(i.beat);
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
  window.ChakraFigure = { mount, stopAll: () => live.clear() };
})();
