/* Chakra Trainer app. Trainer data lives only on this device (localStorage + IndexedDB for videos).
   Central content comes from library.js and is never written into trainer data, so library updates never wipe a trainer's entries. */
{
const LIB = window.CHAKRA_LIBRARY;
const KEY = 'chakra-trainer-v1';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4);
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const fmtDate = s => { if (!s) return ''; const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }); };
const ICON = {
  star: '<svg viewBox="0 0 24 24"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
  copy: '<svg viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  trash: '<svg viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
  up: '<svg viewBox="0 0 24 24"><path d="m6 15 6-6 6 6"/></svg>',
  down: '<svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>',
  close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  back: '<svg viewBox="0 0 24 24"><path d="m15 6-6 6 6 6"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="M7 5v14l11-7z"/></svg>',
  pause: '<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>'
};

/* ---------------- storage ---------------- */
function blank() { return { v: 1, rides: [], myMoves: [], myCues: [], myCombos: [], stars: { moves: [], cues: [] }, ui: {} }; }
function load() {
  try { const j = JSON.parse(localStorage.getItem(KEY)); if (j && j.v) return Object.assign(blank(), j, { stars: Object.assign({ moves: [], cues: [] }, j.stars || {}) }); } catch (e) {}
  return blank();
}
let S = load();
let storageOk = true;
function save() {
  S.savedAt = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); storageOk = true; } catch (e) { storageOk = false; toast('This browser is not letting the app save. Use Backup to keep a copy.'); }
}
let saveT; const saveSoon = () => { clearTimeout(saveT); saveT = setTimeout(save, 300); };
try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}

// videos for trainers' own moves, kept in IndexedDB on this device
const media = (() => {
  let dbp;
  const open = () => dbp || (dbp = new Promise((res, rej) => {
    try { const r = indexedDB.open('chakra-media', 1); r.onupgradeneeded = () => r.result.createObjectStore('v'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); } catch (e) { rej(e); }
  }));
  const tx = (mode, fn) => open().then(db => new Promise((res, rej) => { const t = db.transaction('v', mode); const q = fn(t.objectStore('v')); t.oncomplete = () => res(q && q.result); t.onerror = () => rej(t.error); }));
  return { put: (k, b) => tx('readwrite', s => s.put(b, k)), get: k => tx('readonly', s => s.get(k)), del: k => tx('readwrite', s => s.delete(k)) };
})();

/* ---------------- helpers ---------------- */
let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2200); }
async function copy(text) {
  try { await navigator.clipboard.writeText(text); toast('Copied'); return; } catch (e) {}
  const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); toast('Copied'); } catch (e) { toast('Copy is blocked here. Press and hold the text to copy.'); }
  ta.remove();
}
const MOVES = LIB.moves;
const moveById = id => MOVES.find(m => m.id === id) || S.myMoves.find(m => m.id === id) || LIB.weights.find(w => w.id === id);
const comboById = id => S.myCombos.find(c => c.id === id);
const animFor = m => m && (LIB.anims[m.id] || (m.animLike && LIB.anims[m.animLike]));
const allCues = () => LIB.cueCats.flatMap(c => c.cues.map(q => ({ ...q, cat: c.id, catName: c.name }))).concat(S.myCues.map(q => ({ t: q.t, cat: q.cat || 'mine', catName: catName(q.cat) || 'My cues', mine: true, id: q.id })));
const catName = id => (LIB.cueCats.find(c => c.id === id) || {}).name;
function firstNum(s) { const m = String(s || '').match(/\d+/); return m ? +m[0] : null; }
function bpmNum(s) { if (/low\s*70/i.test(s)) return 72; return firstNum(s); }
function kindOf(slot) {
  const b = String(slot.bpm || '');
  if (slot.kind === 'weights' || /weight/i.test(b)) return 'weights';
  if (slot.kind === 'cooldown' || /cool/i.test(b)) return 'cool';
  const n = bpmNum(slot.real || b); if (n == null) return 'res';
  return n >= 115 ? 'sprint' : n >= 80 ? 'endur' : 'res';
}
function stripHtml(slots) {
  return `<div class="strip" aria-hidden="true">${slots.map(s => {
    const k = kindOf(s); const n = bpmNum(s.real || s.bpm);
    const h = k === 'weights' ? 30 : k === 'cool' ? 14 : n ? Math.max(10, Math.min(100, (n - 40) / 95 * 100)) : 20;
    return `<i class="${k === 'weights' ? 'w' : k === 'cool' ? 'cd' : k === 'sprint' ? 'sp' : k === 'endur' ? 'en' : ''} ${s.extra ? 'x' : ''}" style="height:${h}%"></i>`;
  }).join('')}</div>`;
}
const parseLen = s => { const m = String(s || '').trim().match(/^(\d+)(?::(\d{1,2}))?$/); return m ? (+m[1]) * 60 + (+(m[2] || 0)) : 0; };
const fmtLen = sec => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
function thumb(el, m, still = true) { const a = animFor(m); if (a && window.ChakraFigure) ChakraFigure.mount(el, a, { still, beat: (a.frames[0].b || 1) + .99, label: m.name }); }

/* ---------------- rides ---------------- */
function newSlot(o = {}) { return { id: uid(), label: '', bpm: '', purpose: '', kind: '', song: '', real: '', len: '', link: '', moves: [], choreo: '', cues: [], notes: '', ...o }; }
function makeRide(levelId, name) {
  const bp = LIB.blueprints.find(b => b.id === levelId);
  const slots = bp ? bp.slots.map(s => newSlot({ label: s.label, bpm: s.bpm, purpose: s.purpose, kind: s.kind || '' })) : [newSlot({ label: 'Warmup' })];
  return { id: uid(), name: name || (bp ? bp.name + ' ride' : 'My ride'), level: levelId, date: today(), slots, magic: { slot: '', text: '' }, created: Date.now(), updated: Date.now() };
}
const rideById = id => S.rides.find(r => r.id === id);
function touch(r) { r.updated = Date.now(); saveSoon(); }

/* ---------------- routing ---------------- */
let ui = { rideView: 'cards', open: null, choreoSeg: 'moves', mf: { q: '', saddle: '', bpm: '', bars: '', muscle: '', family: '', source: '', star: false }, cueCat: 'motivational', cueQ: '', wSeg: 'ex', wGroup: '' };
function route() {
  const h = (location.hash || '#rides').slice(1);
  const tab = h.startsWith('ride-') ? 'rides' : (['rides', 'choreo', 'cues', 'weights'].includes(h) ? h : 'rides');
  $$('nav.tabs a').forEach(a => a.setAttribute('aria-current', a.dataset.tab === tab ? 'page' : 'false'));
  const v = $('#view');
  if (h.startsWith('ride-')) { const r = rideById(h.slice(5)); if (r) return renderRide(v, r); location.hash = '#rides'; return; }
  ({ rides: renderRides, choreo: renderChoreo, cues: renderCues, weights: renderWeights })[tab](v);
}
window.addEventListener('hashchange', () => { closeSheet(); route(); window.scrollTo(0, 0); });

/* ---------------- Rides list ---------------- */
function renderRides(v) {
  const rides = [...S.rides].sort((a, b) => (b.date || '').localeCompare(a.date || '') || b.updated - a.updated);
  v.innerHTML = `<section class="hero"><div class="glow"></div><div class="wrap">
    <h1>My rides</h1>
    <p>Pick a blueprint, then fill every song with its BPM, choreo and cues. Everything stays on this phone.</p>
    <div class="row"><button class="btn pri" data-act="newRide">${ICON.plus.replace('<svg', '<svg width="18" height="18" stroke="currentColor" fill="none" stroke-width="2.4"')} New ride</button>
    <span class="note">${rides.length} ${rides.length === 1 ? 'ride' : 'rides'} saved</span></div>
  </div></section>
  <div class="wrap">
    ${rides.length ? `<div class="rides">${rides.map(r => {
      const filled = r.slots.filter(s => s.song).length, total = r.slots.reduce((a, s) => a + parseLen(s.len), 0);
      return `<a class="ridecard" href="#ride-${esc(r.id)}"><h3>${esc(r.name)}</h3>
        <div class="meta"><span class="lvl ${esc(r.level || 'custom')}">${esc(levelName(r.level))}</span><span>${esc(fmtDate(r.date))}</span><span>${filled} of ${r.slots.length} songs filled</span>${total ? `<span>${fmtLen(total)}</span>` : ''}${r.magic && r.magic.text ? '<span>Magic moment set</span>' : ''}</div>
        ${stripHtml(r.slots)}</a>`;
    }).join('')}</div>` : `<div class="empty"><p><b>No rides yet.</b></p><p class="small" style="margin-top:6px">Start with the blueprint for your class. You can add extra songs anywhere to reach 45 minutes.</p><p style="margin-top:14px"><button class="btn pri" data-act="newRide">Plan my first ride</button></p></div>`}
    <div class="box"><h3>The four blueprints</h3><p class="note" style="margin-bottom:10px">From Chakra Training 101. Bar height is the BPM. Magenta is a sprint, yellow is the weights track.</p>
      <div class="lvlpick">${LIB.blueprints.map(b => `<button data-act="newRide" data-level="${b.id}"><b>${esc(b.name)}</b><span class="small muted">${esc(b.focus)}</span>${stripHtml(b.slots)}</button>`).join('')}</div>
    </div>
    <footer>Library updated ${esc(LIB.updated)} · Your rides are saved only on this device. Use Backup to keep a copy.</footer>
  </div>`;
}
const levelName = id => ({ beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced', themed: 'Themed', custom: 'Blank' })[id] || 'Blank';

function openNewRide(level) {
  let pick = level || 'beginner';
  const draw = () => {
    openSheet('New ride', `<div class="fld"><label class="l" for="nrName">Ride name</label><input class="in" id="nrName" placeholder="e.g. Saturday 7am, Taylor vs Sia" value=""></div>
      <div class="two"><div class="fld"><label class="l" for="nrDate">Class date</label><input class="in" type="date" id="nrDate" value="${today()}"></div><div></div></div>
      <label class="l">Blueprint</label>
      <div class="lvlpick">${LIB.blueprints.map(b => `<button aria-pressed="${pick === b.id}" data-pick="${b.id}"><b>${esc(b.name)}</b><span class="small muted">${esc(b.focus)}</span>${stripHtml(b.slots)}</button>`).join('')}
        <button aria-pressed="${pick === 'custom'}" data-pick="custom"><b>Blank</b><span class="small muted">Start from one empty song and build your own structure.</span></button></div>
      <p class="note small" style="margin:12px 0">${esc(LIB.bufferTip)}</p>
      <button class="btn pri" id="nrGo" style="width:100%">Create ride</button>`);
    $$('[data-pick]').forEach(b => b.onclick = () => { pick = b.dataset.pick; $$('[data-pick]').forEach(x => x.setAttribute('aria-pressed', x.dataset.pick === pick)); });
    $('#nrGo').onclick = () => {
      const r = makeRide(pick, $('#nrName').value.trim()); r.date = $('#nrDate').value || today();
      S.rides.push(r); save(); closeSheet(); location.hash = '#ride-' + r.id;
    };
  };
  draw();
}

/* ---------------- Ride editor ---------------- */
function renderRide(v, r) {
  const total = r.slots.reduce((a, s) => a + parseLen(s.len), 0);
  v.innerHTML = `<div class="wrap">
    <div class="rhead">
      <a href="#rides" class="btn ghost sm" style="padding-left:0">${ICON.back.replace('<svg', '<svg width="18" height="18" stroke="currentColor" fill="none" stroke-width="2"')} All rides</a>
      <input class="rname" id="rName" value="${esc(r.name)}" aria-label="Ride name">
      <div class="frow" style="margin-top:8px"><span class="lvl ${esc(r.level || 'custom')}">${esc(levelName(r.level))}</span><input class="in" type="date" id="rDate" value="${esc(r.date || '')}" style="width:auto;min-height:38px;padding:6px 10px" aria-label="Class date"></div>
    </div>
    <div id="rStrip">${stripHtml(r.slots)}</div>
    <div class="stats"><div><b id="stSongs">${r.slots.filter(s => s.song).length}/${r.slots.length}</b><span>Songs filled</span></div><div><b id="stTime">${total ? fmtLen(total) : '0:00'}</b><span>of 45:00 planned</span></div><div><b>${r.magic && r.magic.text ? 'Yes' : 'Not yet'}</b><span>Magic moment</span></div></div>
    <div class="frow" style="justify-content:space-between;margin:6px 0 12px"><div class="seg" role="group" aria-label="View"><button data-act="view" data-v="cards" aria-pressed="${ui.rideView === 'cards'}">Cards</button><button data-act="view" data-v="sheet" aria-pressed="${ui.rideView === 'sheet'}">Sheet</button></div>
      <button class="btn sm" data-act="guide">Blueprint guide</button></div>
    <div id="slots">${ui.rideView === 'sheet' ? sheetView(r) : cardsView(r)}</div>
    ${magicBox(r)}
    <div class="frow" style="margin:16px 0"><button class="btn" data-act="dupRide">Duplicate ride</button><button class="btn" data-act="copyRide">Copy as text</button><button class="btn danger" data-act="delRide">Delete ride</button></div>
  </div>`;
  $('#rName').oninput = e => { r.name = e.target.value; touch(r); };
  $('#rDate').onchange = e => { r.date = e.target.value; touch(r); };
  $$('#slots .shead').length && fillHeadThumbs();
}
function slotSummary(s) {
  const bits = [];
  if (s.moves.length) bits.push(s.moves.map(m => m.name).join(', '));
  if (s.choreo) bits.push(s.choreo);
  if (s.cues.length) bits.push(s.cues.length + (s.cues.length === 1 ? ' cue' : ' cues'));
  return bits.join(' · ');
}
function headHtml(s, i) {
  return `<span class="snum">${s.kind === 'cooldown' || kindOf(s) === 'cool' ? 'CD' : i + 1}</span>
    <span><span class="slabel">${esc(s.label || 'Song')}${s.extra ? '<span class="tag mine">added</span>' : ''}</span>
      <span class="stitle ${s.song ? '' : 'ph'}">${esc(s.song || 'No song yet')}</span>
      <span class="ssum">${esc(slotSummary(s))}</span></span>
    <span class="bpm">${esc(s.real || s.bpm || '–')}<small>${s.real ? 'real BPM' : kindOf(s) === 'weights' || kindOf(s) === 'cool' ? '' : 'target'}</small></span>`;
}
function fillHeadThumbs() {}
function cardsView(r) {
  const n = r.slots.filter(s => kindOf(s) !== 'cool');
  return r.slots.map((s, i) => {
    const k = kindOf(s); const open = ui.open === s.id;
    const idx = n.indexOf(s);
    return `<div class="slot ${k === 'weights' ? 'weights' : k === 'sprint' ? 'sprint' : k === 'endur' ? 'endur' : k === 'cool' ? 'cool' : 'res'} ${open ? 'open' : ''}" id="slot-${s.id}">
      <button class="shead" data-act="toggle" data-slot="${s.id}" aria-expanded="${open}">${headHtml(s, idx < 0 ? i : idx)}</button>
      ${open ? slotBody(r, s, i) : ''}
    </div>
    <div class="insert"><button data-act="insert" data-at="${i + 1}">+ Add a song here</button></div>`;
  }).join('');
}
function slotBody(r, s, i) {
  const k = kindOf(s), isW = k === 'weights';
  return `<div class="sbody">
    ${s.purpose ? `<div class="purpose">${esc(s.purpose)}</div>` : ''}
    <div class="two"><div class="fld"><label class="l">Section</label><input class="in" data-f="label" value="${esc(s.label)}" placeholder="e.g. Endurance"></div>
      <div class="fld"><label class="l">Target BPM</label><input class="in" data-f="bpm" value="${esc(s.bpm)}" placeholder="e.g. 65"></div></div>
    <div class="fld"><label class="l">Song name</label><input class="in" data-f="song" value="${esc(s.song)}" placeholder="Song and artist"></div>
    <div class="three"><div class="fld"><label class="l">Real BPM</label><input class="in" data-f="real" inputmode="numeric" value="${esc(s.real)}" placeholder="${esc(bpmNum(s.bpm) || '')}"></div>
      <div class="fld"><label class="l">Length</label><input class="in" data-f="len" inputmode="numeric" value="${esc(s.len)}" placeholder="3:45"></div>
      <div class="fld"><label class="l">Spotify link</label><input class="in" data-f="link" type="url" value="${esc(s.link)}" placeholder="Paste link"></div></div>
    ${s.link && /^https?:\/\//.test(s.link) ? `<p class="small" style="margin:-4px 0 10px"><a href="${esc(s.link)}" target="_blank" rel="noopener">Open in Spotify</a></p>` : ''}
    <div class="fld"><label class="l">${isW ? 'Weights exercises' : 'Choreo'}</label>
      <div class="picks">${s.moves.map((m, j) => `<span class="pick"><span>${esc(m.name)}${m.counts ? ' · ' + esc(m.counts) : ''}</span><button data-act="rmMove" data-i="${j}" aria-label="Remove ${esc(m.name)}">×</button></span>`).join('')}</div>
      <div class="frow"><button class="btn sm" data-act="pickMoves">${isW ? 'Add exercises' : 'Add choreo'}</button>${isW ? '<button class="btn sm" data-act="sampleTrack">Use a sample track</button>' : ''}${s.moves.some(m => moveById(m.id)) ? '<button class="btn sm ghost" data-act="viewMoves">See them move</button>' : ''}</div>
      <textarea class="ta" data-f="choreo" style="margin-top:8px;min-height:64px" placeholder="${isW ? 'Order, tempo and counts, e.g. curls tempo 32, kickbacks 32, hold 16' : 'Combo and counts, e.g. 4 wide press + 2 tap backs, from the first chorus'}">${esc(s.choreo)}</textarea></div>
    <div class="fld"><label class="l">Cues</label>
      <div class="picks">${s.cues.map((c, j) => `<span class="pick cue"><span>${esc(c)}</span><button data-act="rmCue" data-i="${j}" aria-label="Remove cue">×</button></span>`).join('')}</div>
      <button class="btn sm" data-act="pickCues">Add cues</button></div>
    <div class="fld"><label class="l">Notes</label><textarea class="ta" data-f="notes" style="min-height:64px" placeholder="Beat drop at 0:45, intention for this song, beginner option…">${esc(s.notes)}</textarea></div>
    <div class="slotacts">
      <button class="btn sm" data-act="mv" data-d="-1" ${i === 0 ? 'disabled' : ''}>Move up</button>
      <button class="btn sm" data-act="mv" data-d="1" ${i === r.slots.length - 1 ? 'disabled' : ''}>Move down</button>
      <button class="btn sm" data-act="dupSlot">Add another like this</button>
      <button class="btn sm danger" data-act="delSlot">Remove song</button>
    </div></div>`;
}
function sheetView(r) {
  return `<div class="scroll"><table class="stack"><thead><tr><th>#</th><th>BPM</th><th>Song name</th><th>Real BPM</th><th>Choreo</th><th>Cues</th></tr></thead><tbody>
  ${r.slots.map((s, i) => `<tr data-act="jump" data-slot="${s.id}" style="cursor:pointer"><td class="n" data-l="#">${kindOf(s) === 'cool' ? 'CD' : i + 1}</td><td class="n" data-l="BPM">${esc(s.bpm)}</td><td data-l="Song name">${esc(s.song) || '<span class="muted">–</span>'}</td><td class="n" data-l="Real BPM">${esc(s.real)}</td><td data-l="Choreo">${esc([s.moves.map(m => m.name).join(', '), s.choreo].filter(Boolean).join(' · '))}</td><td data-l="Cues">${s.cues.map(esc).join('<br>')}</td></tr>`).join('')}
  </tbody></table></div><p class="note small" style="margin-top:8px">Tap a row to edit that song.</p>`;
}
function magicBox(r) {
  const m = r.magic || (r.magic = { slot: '', text: '' });
  const starters = (LIB.cueCats.find(c => c.id === 'magic-moment-starters') || { cues: [] }).cues;
  return `<section class="mm"><h3>Magic moment</h3><p class="note small" style="margin:4px 0 12px">${esc(LIB.magic.intro)}</p>
    <div class="fld"><label class="l" for="mmSlot">Where it lands</label><select class="in" id="mmSlot"><option value="">Choose a song</option>${r.slots.map((s, i) => `<option value="${s.id}" ${m.slot === s.id ? 'selected' : ''}>${kindOf(s) === 'cool' ? 'CD' : i + 1}. ${esc(s.label)}${s.song ? ' · ' + esc(s.song) : ''}</option>`).join('')}</select></div>
    <div class="fld"><label class="l" for="mmText">Your words</label><textarea class="ta" id="mmText" style="min-height:120px" placeholder="Write it the way you will say it.">${esc(m.text)}</textarea></div>
    <label class="l">Starters, tap to add</label>
    <div class="chips">${starters.slice(0, 12).map((c, i) => `<button class="chip" data-act="mmAdd" data-i="${i}" style="max-width:260px;white-space:normal;text-align:left">${esc(c.t.length > 60 ? c.t.slice(0, 58) + '…' : c.t)}</button>`).join('')}</div>
    <p class="note small" style="margin-top:8px">Themes to build from: ${LIB.magic.themes.map(esc).join(' · ')}</p></section>`;
}
function refreshRideBits(r) {
  const total = r.slots.reduce((a, s) => a + parseLen(s.len), 0);
  const st = $('#stSongs'); if (st) st.textContent = `${r.slots.filter(s => s.song).length}/${r.slots.length}`;
  const tt = $('#stTime'); if (tt) tt.textContent = total ? fmtLen(total) : '0:00';
  const sp = $('#rStrip'); if (sp) sp.innerHTML = stripHtml(r.slots);
}
function rerenderSlots(r) { $('#slots').innerHTML = ui.rideView === 'sheet' ? sheetView(r) : cardsView(r); refreshRideBits(r); }
function rideText(r) {
  const lines = [`${r.name} (${levelName(r.level)}, ${fmtDate(r.date)})`, ''];
  r.slots.forEach((s, i) => {
    lines.push(`${kindOf(s) === 'cool' ? 'CD' : i + 1}. ${s.label} | BPM ${s.bpm}${s.real ? ' (real ' + s.real + ')' : ''} | ${s.song || '–'}`);
    const ch = [s.moves.map(m => m.name).join(', '), s.choreo].filter(Boolean).join(' · '); if (ch) lines.push('   Choreo: ' + ch);
    s.cues.forEach(c => lines.push('   Cue: ' + c)); if (s.notes) lines.push('   Notes: ' + s.notes);
  });
  if (r.magic && r.magic.text) lines.push('', 'Magic moment: ' + r.magic.text);
  return lines.join('\n');
}

/* ---------------- sheets ---------------- */
let sheetClose = null;
function openSheet(title, html, opts = {}) {
  closeSheet();
  const host = $('#sheetHost');
  host.innerHTML = `<div class="scrim" id="scrim"><div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="grab"></div><div class="sh"><h2>${esc(title)}</h2><button class="ib" id="shX" aria-label="Close">${ICON.close}</button></div><div id="shBody">${html}</div></div></div>`;
  $('#scrim').addEventListener('click', e => { if (e.target.id === 'scrim') closeSheet(); });
  $('#shX').onclick = closeSheet;
  document.body.style.overflow = 'hidden';
  sheetClose = opts.onClose || null;
  const f = opts.focus && $(opts.focus); if (f) setTimeout(() => f.focus(), 50);
  return $('#shBody');
}
function closeSheet() {
  const host = $('#sheetHost'); if (!host || !host.innerHTML) return;
  host.innerHTML = ''; document.body.style.overflow = '';
  const fn = sheetClose; sheetClose = null; fn && fn();
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });

/* --- move picker for a slot --- */
function suggestedRange(s) { const n = bpmNum(s.real || s.bpm); return n; }
function fitsBpm(m, n) { if (!n || !m.range) return true; return n >= m.range[0] - 3 && n <= m.range[1] + 3; }
function openMovePicker(r, s) {
  const isW = kindOf(s) === 'weights';
  const n = suggestedRange(s);
  let q = '', fit = !!n && !isW, src = isW ? 'weights' : 'lib';
  const body = openSheet(isW ? 'Add exercises' : 'Add choreo', `
    <input class="search" id="mpQ" placeholder="${isW ? 'Search exercises' : 'Search moves'}" aria-label="Search">
    <div class="chips" style="margin-top:10px">
      ${isW ? '' : `<button class="chip" data-src="lib" aria-pressed="true">Library</button><button class="chip" data-src="mine" aria-pressed="false">My moves</button><button class="chip" data-src="combos" aria-pressed="false">My combos</button>`}
      ${n && !isW ? `<button class="chip" id="mpFit" aria-pressed="true">Fits ${n} BPM</button>` : ''}
    </div>
    <div class="count" id="mpCount"></div><div id="mpList"></div>`, { onClose: () => rerenderSlots(r) });
  const has = id => s.moves.some(m => m.id === id);
  const draw = () => {
    let items;
    if (src === 'weights') items = LIB.weights;
    else if (src === 'mine') items = S.myMoves;
    else if (src === 'combos') items = S.myCombos.map(c => ({ id: c.id, name: c.name, combo: true, family: c.items.map(it => (moveById(it.id) || {}).name || '').filter(Boolean).join(' + ') }));
    else items = MOVES;
    const qq = q.toLowerCase();
    items = items.filter(m => (!qq || (m.name + ' ' + (m.muscles || '') + ' ' + (m.family || '') + ' ' + (m.group || '')).toLowerCase().includes(qq)) && (!fit || src !== 'lib' || fitsBpm(m, n)));
    if (fit && src === 'lib' && n > 100) items = items.filter(m => m.saddle !== 'Out');
    $('#mpCount', body).textContent = `${items.length} ${src === 'weights' ? 'exercises' : src === 'combos' ? 'combos' : 'moves'}${fit && src === 'lib' ? ' that suit this BPM' : ''}. Tap to add or remove.`;
    $('#mpList', body).innerHTML = items.length ? items.map(m => `<button class="prow" data-id="${esc(m.id)}"><span class="ck ${has(m.id) ? 'on' : ''}"></span><span class="pt" data-th="${esc(m.id)}"></span><span class="px"><b>${esc(m.name)}</b><span class="small muted">${esc(m.combo ? m.family : src === 'weights' ? m.group + ' · ' + m.form : [m.saddle && ('Saddle ' + m.saddle), m.bpm, m.muscles].filter(Boolean).join(' · '))}</span></span></button>`).join('')
      : `<div class="empty">${src === 'mine' ? 'No moves of your own yet. Add them in Choreo, My moves.' : src === 'combos' ? 'No combos yet. Build one in Choreo, Combos.' : 'Nothing matches. Try another word or turn off the BPM filter.'}</div>`;
    $$('[data-th]', body).forEach(el => { const m = moveById(el.dataset.th); if (m) thumb(el, m); });
  };
  body.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.src) { src = b.dataset.src; $$('[data-src]', body).forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }
    else if (b.id === 'mpFit') { fit = !fit; b.setAttribute('aria-pressed', fit); draw(); }
    else if (b.dataset.id) {
      const id = b.dataset.id, i = s.moves.findIndex(m => m.id === id);
      if (i >= 0) s.moves.splice(i, 1);
      else { const m = moveById(id) || comboById(id); s.moves.push({ id, name: m.name }); if (comboById(id)) { const c = comboById(id); if (!s.choreo) s.choreo = c.items.map(it => `${(moveById(it.id) || {}).name || ''}${it.counts ? ' ' + it.counts : ''}`).join(' + '); } }
      $('.ck', b).classList.toggle('on', i < 0); touch(r);
    }
  });
  $('#mpQ', body).oninput = e => { q = e.target.value; draw(); };
  draw();
}

/* --- cue picker for a slot or magic moment --- */
const TAG2CAT = { Chest: 'chest', Shoulders: 'shoulders', Triceps: 'triceps', Biceps: 'biceps-and-forearms', Back: 'back-and-lats', Core: 'core-and-obliques', Obliques: 'core-and-obliques', Glutes: 'glutes', Quads: 'quads', Hamstrings: 'hamstrings', Calves: 'calves', Hips: 'hip-flexors', 'Heart and lungs': 'heart-and-lungs', Legs: 'quads' };
function suggestCats(r, s) {
  const k = kindOf(s), lab = (s.label || '').toLowerCase(), out = [];
  if (/warm/.test(lab)) out.push('intro-and-welcome', 'posture-and-form');
  if (k === 'sprint') out.push('sprints', 'transitions-and-bpm-calls');
  if (k === 'endur') out.push('endurance', 'breath');
  if (k === 'res') out.push('resistance-by-feel-never-by-number');
  if (/recover/.test(lab)) out.push('breath');
  if (k === 'cool') out.push('cool-down-and-closing', 'breath');
  s.moves.forEach(m => { const mm = moveById(m.id); (mm && mm.tags || []).forEach(t => TAG2CAT[t] && out.push(TAG2CAT[t])); });
  if (s.moves.length && k !== 'weights') out.push('choreo-calls-and-counting');
  if (r.level === 'beginner') out.push('beginner-inclusion');
  out.push('motivational');
  return [...new Set(out)].filter(id => LIB.cueCats.some(c => c.id === id));
}
function openCuePicker(r, s) {
  const target = s ? s.cues : null;
  const sugg = s ? suggestCats(r, s) : ['magic-moment-starters', 'motivational'];
  let cat = sugg[0], q = '';
  const body = openSheet(s ? 'Add cues' : 'Magic moment ideas', `
    <input class="search" id="cpQ" placeholder="Search every cue" aria-label="Search cues">
    <p class="small muted" style="margin:10px 0 4px">Suggested for this song</p>
    <div class="chips">${sugg.map(id => `<button class="chip" data-cat="${id}" aria-pressed="${id === cat}">${esc(catName(id))}</button>`).join('')}</div>
    <p class="small muted" style="margin:6px 0 4px">All categories</p>
    <div class="chips"><button class="chip" data-cat="starred" aria-pressed="false">Starred</button><button class="chip" data-cat="mine" aria-pressed="false">My cues</button>${LIB.cueCats.filter(c => !sugg.includes(c.id)).map(c => `<button class="chip" data-cat="${c.id}" aria-pressed="false">${esc(c.name)}</button>`).join('')}</div>
    <div id="cpList"></div>
    ${s ? `<div class="box"><label class="l" for="cpOwn">Write your own cue</label><textarea class="ta" id="cpOwn" style="min-height:64px" placeholder="Say how it should feel"></textarea>
      <div class="frow" style="margin-top:8px"><label class="small muted" style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="cpKeep" checked style="width:18px;height:18px;accent-color:var(--mint)"> Also save to My cues</label><span style="flex:1"></span><button class="btn pri sm" id="cpAdd">Add cue</button></div></div>` : ''}`, { onClose: () => route() });
  const draw = () => {
    let list;
    const qq = q.trim().toLowerCase();
    if (qq) list = allCues().filter(c => c.t.toLowerCase().includes(qq));
    else if (cat === 'starred') list = allCues().filter(c => S.stars.cues.includes(c.t));
    else if (cat === 'mine') list = allCues().filter(c => c.mine);
    else list = allCues().filter(c => c.cat === cat);
    const inTarget = t => target ? target.includes(t) : (r.magic.text || '').includes(t);
    $('#cpList', body).innerHTML = list.length ? `<ul class="list">${list.map(c => `<li><button class="ck ${inTarget(c.t) ? 'on' : ''}" data-cue="${esc(c.t)}" aria-label="Add cue" style="background:none;cursor:pointer"></button><span class="tx">${c.k ? `<span class="tag" style="margin-right:6px">${esc(c.k)}</span>` : ''}${esc(c.t)}${qq ? ` <span class="small muted">· ${esc(c.catName)}</span>` : ''}</span></li>`).join('')}</ul>` : '<div class="empty">Nothing here yet.</div>';
    $$('.ck', body).forEach(b => b.classList.toggle('on', inTarget(b.dataset.cue)));
  };
  body.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.cat) { cat = b.dataset.cat; q = ''; $('#cpQ', body).value = ''; $$('[data-cat]', body).forEach(x => x.setAttribute('aria-pressed', x.dataset.cat === cat)); draw(); }
    else if (b.dataset.cue != null) {
      const t = b.dataset.cue;
      if (target) { const i = target.indexOf(t); i >= 0 ? target.splice(i, 1) : target.push(t); }
      else { r.magic.text = (r.magic.text ? r.magic.text.trim() + '\n\n' : '') + t; }
      touch(r); draw();
    } else if (b.id === 'cpAdd') {
      const t = $('#cpOwn', body).value.trim(); if (!t) return;
      target.push(t); if ($('#cpKeep', body).checked && !S.myCues.some(c => c.t === t)) S.myCues.push({ id: uid(), t, cat: cat !== 'starred' && cat !== 'mine' ? cat : '' });
      $('#cpOwn', body).value = ''; touch(r); toast('Cue added'); draw();
    }
  });
  $('#cpQ', body).oninput = e => { q = e.target.value; draw(); };
  draw();
}

/* --- sample weights track into a slot --- */
function matchExercise(text) {
  const t = text.toLowerCase().replace(/ (tempo|slow|singles|ladder|each side|double time to finish)$/g, '').replace(/ (tempo|slow|singles|ladder|each side)$/g, '').trim();
  return LIB.weights.find(w => w.name.toLowerCase() === t) || LIB.weights.find(w => w.name.toLowerCase().includes(t)) || LIB.weights.find(w => w.name.toLowerCase().startsWith(t)) || LIB.weights.find(w => t.startsWith(w.name.toLowerCase().split(' ')[0]) && w.name.toLowerCase().includes(t.split(' ').slice(-1)[0]));
}
function applySample(s, tr) {
  s.moves = tr.items.map(it => { const w = matchExercise(it.text); return { id: w ? w.id : 'x-' + uid(), name: it.text, counts: it.counts ? it.counts + ' counts' : '' }; });
  s.choreo = `${tr.id} ${tr.name}: ` + tr.items.map(it => `${it.text}${it.counts ? ' (' + it.counts + ')' : ''}`).join(' + ');
}
function openSamplePicker(r, s) {
  const body = openSheet('Sample weights tracks', `<p class="note" style="margin-bottom:10px">${esc(LIB.weightsGuide.sampleNote)}</p>${LIB.weightsGuide.samples.map(t => sampleCard(t, `<button class="btn sm pri" data-tr="${t.id}">Use this track</button>`)).join('')}`, { onClose: () => rerenderSlots(r) });
  body.addEventListener('click', e => { const b = e.target.closest('[data-tr]'); if (!b) return; applySample(s, LIB.weightsGuide.samples.find(t => t.id === b.dataset.tr)); touch(r); closeSheet(); toast('Track added to this song'); });
}
function sampleCard(t, action = '') {
  const tot = t.items.reduce((a, it) => a + (it.counts || 0), 0) || 1;
  return `<div class="box"><div class="frow" style="justify-content:space-between"><h3 style="margin:0">${esc(t.id)} ${esc(t.name)}</h3><span class="lvl ${t.level.toLowerCase().split(' ')[0] === 'all' ? 'custom' : esc(t.level.toLowerCase())}">${esc(t.level)}</span></div>
    <div style="display:flex;gap:2px;margin:12px 0 8px;height:10px">${t.items.map((it, i) => `<i style="flex:${it.counts || 8};border-radius:3px;background:${['var(--mag)', 'var(--vio)', 'var(--blue)', 'var(--cyan)', 'var(--yel)', 'var(--mint)'][i % 6]}"></i>`).join('')}</div>
    <ol class="blist">${t.items.map(it => `<li>${esc(it.text)}${it.counts ? ` <span class="muted">· ${it.counts} counts</span>` : ''}</li>`).join('')}</ol>
    <p class="small muted" style="margin-top:6px">${tot} counts in all</p>${action ? `<div style="margin-top:10px">${action}</div>` : ''}</div>`;
}

/* --- add something to a ride (from library screens) --- */
function openAddToRide(kind, payload) {
  if (!S.rides.length) { openSheet('Add to a ride', `<div class="empty">You have no rides yet.<br><br><button class="btn pri" id="atNew">Plan a ride first</button></div>`); $('#atNew').onclick = () => { closeSheet(); openNewRide(); }; return; }
  const rides = [...S.rides].sort((a, b) => b.updated - a.updated);
  const body = openSheet('Add to a ride', `<div class="fld"><label class="l" for="atRide">Ride</label><select class="in" id="atRide">${rides.map(r => `<option value="${r.id}">${esc(r.name)} · ${esc(fmtDate(r.date))}</option>`).join('')}</select></div>
    <div class="fld"><label class="l" for="atSlot">Song</label><select class="in" id="atSlot"></select></div>
    <p class="note small" style="margin-bottom:12px">${kind === 'cue' ? 'Cue: ' + esc(payload) : kind === 'track' ? 'Track: ' + esc(payload.id + ' ' + payload.name) : 'Move: ' + esc(payload.name)}</p>
    <button class="btn pri" id="atGo" style="width:100%">Add</button>`);
  const fill = () => { const r = rideById($('#atRide').value); const pref = kind === 'track' || (payload && payload.group) ? r.slots.findIndex(s => kindOf(s) === 'weights') : -1; $('#atSlot').innerHTML = r.slots.map((s, i) => `<option value="${s.id}" ${i === pref ? 'selected' : ''}>${kindOf(s) === 'cool' ? 'CD' : i + 1}. ${esc(s.label)} · ${esc(s.bpm)}${s.song ? ' · ' + esc(s.song) : ''}</option>`).join(''); };
  $('#atRide').onchange = fill; fill();
  $('#atGo').onclick = () => {
    const r = rideById($('#atRide').value), s = r.slots.find(x => x.id === $('#atSlot').value);
    if (kind === 'cue') { if (!s.cues.includes(payload)) s.cues.push(payload); }
    else if (kind === 'track') applySample(s, payload);
    else if (!s.moves.some(m => m.id === payload.id)) s.moves.push({ id: payload.id, name: payload.name });
    touch(r); save(); closeSheet(); toast(`Added to ${r.name}`);
  };
}

/* ---------------- move detail ---------------- */
let detailFig = null;
function openMove(id) {
  const m = moveById(id); if (!m) return;
  const isW = !!m.group, mine = S.myMoves.includes(m);
  const starred = S.stars.moves.includes(m.id);
  const spec = animFor(m);
  const tempo = { bpm: (spec && spec.bpm) || (m.range ? Math.max(56, Math.min(m.range[0], 100)) : 64) };
  const body = openSheet(m.name, `
    ${mine && (m.video || m.link) ? `<div id="mvVid" style="margin-bottom:12px"></div>` : ''}
    ${spec ? `<div class="figbig" id="mvFig"></div>
    <div class="figbar"><button class="btn sm" id="mvPlay">${ICON.pause.replace('<svg', '<svg width="16" height="16" stroke="currentColor" fill="none" stroke-width="2.4"')} Pause</button>
      <button class="btn sm" id="mvSlow" aria-label="Slower">−</button><span class="btn sm ghost" id="mvBpm" aria-live="polite">${tempo.bpm} BPM</span><button class="btn sm" id="mvFast" aria-label="Faster">+</button></div>
    <p class="note small" style="text-align:center;margin:-4px 0 8px">${spec.v === 'F' ? 'Front view, as your riders see you.' : 'Side view.'} The number counts the beat.</p>` : `<div class="empty small">No animation for this move yet.${mine ? ' Pick one under "Animate like" when you edit it, or add a video.' : ''}</div>`}
    ${isW ? `<div class="facts"><div><span>Muscle group</span>${esc(m.group)}</div><div><span>Source</span>${esc(m.source)}</div><div><span>Position</span>Seated</div></div>
      <dl class="dl"><dt>How</dt><dd>${esc(m.how)}</dd><dt>Form cues</dt><dd>${esc(m.form)}</dd><dt>Golden rules</dt><dd>${esc(LIB.weightsGuide.rules)}</dd></dl>`
    : `<div class="facts"><div><span>Saddle</span>${esc(m.saddle || '–')}</div><div><span>BPM</span>${esc(m.bpm || '–')}</div><div><span>Bars</span>${esc(m.bars || '–')}</div></div>
      ${m.call ? `<p class="call">“${esc(m.call)}”</p>` : ''}
      <dl class="dl">
        ${m.counts ? `<dt>Counts</dt><dd>${esc(m.counts)}</dd>` : ''}
        ${m.steps ? `<dt>How to do it</dt><dd>${esc(m.steps)}</dd>` : ''}
        ${m.keyframes ? `<dt>Positions</dt><dd>${esc(m.keyframes)}</dd>` : ''}
        ${m.muscles ? `<dt>Muscles</dt><dd>${esc(m.muscles)}</dd>` : ''}
        ${m.beginner ? `<dt>Beginner option</dt><dd>${esc(m.beginner)}</dd>` : ''}
        ${m.barsNote && m.barsNote !== m.bars ? `<dt>Bars</dt><dd>${esc(m.barsNote)}</dd>` : ''}
        ${m.saddleNote && m.saddleNote !== m.saddle ? `<dt>Saddle</dt><dd>${esc(m.saddleNote)}</dd>` : ''}
        ${m.family ? `<dt>Family</dt><dd>${esc(m.family)}${m.source ? ' · ' + esc(m.source) : ''}</dd>` : ''}
      </dl>`}
    <div class="frow" style="margin-top:16px">
      <button class="btn pri" id="mvAdd">Add to a ride</button>
      <button class="btn" id="mvStar">${starred ? 'Starred' : 'Star'}</button>
      ${(m.tags || []).filter(t => TAG2CAT[t]).slice(0, 1).map(t => `<button class="btn" id="mvCues" data-cat="${TAG2CAT[t]}">${esc(t)} cues</button>`).join('')}
      ${mine ? '<button class="btn" id="mvEdit">Edit</button>' : ''}
    </div>`, { onClose: () => { detailFig && detailFig.stop(); detailFig = null; } });
  if (spec) {
    detailFig = ChakraFigure.mount($('#mvFig', body), spec, { bpm: tempo.bpm, count: true, label: m.name + ' animation' });
    const setB = d => { tempo.bpm = Math.max(40, Math.min(135, tempo.bpm + d)); detailFig.bpm = tempo.bpm; detailFig.start = performance.now() - detailFig.beat * 60000 / tempo.bpm; $('#mvBpm').textContent = tempo.bpm + ' BPM'; };
    $('#mvSlow').onclick = () => setB(-4); $('#mvFast').onclick = () => setB(4);
    $('#mvPlay').onclick = e => { const on = detailFig.toggle(); e.currentTarget.innerHTML = (on ? ICON.pause : ICON.play).replace('<svg', '<svg width="16" height="16" stroke="currentColor" fill="none" stroke-width="2.4"') + (on ? ' Pause' : ' Play'); };
    if (!detailFig.playing) $('#mvPlay').innerHTML = ICON.play.replace('<svg', '<svg width="16" height="16" stroke="currentColor" fill="none" stroke-width="2.4"') + ' Play';
  }
  if (mine) showVideo(m, $('#mvVid', body));
  $('#mvAdd', body).onclick = () => openAddToRide('move', m);
  $('#mvStar', body).onclick = e => { const i = S.stars.moves.indexOf(m.id); i >= 0 ? S.stars.moves.splice(i, 1) : S.stars.moves.push(m.id); save(); e.target.textContent = i >= 0 ? 'Star' : 'Starred'; };
  const mc = $('#mvCues', body); if (mc) mc.onclick = () => { ui.cueCat = mc.dataset.cat; ui.cueQ = ''; closeSheet(); location.hash = '#cues'; route(); };
  const me = $('#mvEdit', body); if (me) me.onclick = () => openMoveForm(m);
}
async function showVideo(m, el) {
  if (!el) return;
  if (m.video) { try { const b = await media.get(m.id); if (b) { const u = URL.createObjectURL(b); el.innerHTML = `<video controls playsinline src="${u}"></video>`; return; } } catch (e) {} }
  if (m.link) el.innerHTML = `<a class="btn" href="${esc(m.link)}" target="_blank" rel="noopener">Watch the video</a>`;
}

/* ---------------- Choreo tab ---------------- */
function renderChoreo(v) {
  v.innerHTML = `<section class="hero"><div class="glow"></div><div class="wrap"><h1>Choreo</h1>
    <p>${MOVES.filter(m => m.source === 'Manual').length} foundation moves from the manual and ${MOVES.filter(m => m.source === 'New').length} new ones, each with a moving figure. Always start on your left, the riders' right.</p>
    <div class="row"><div class="seg" role="group" aria-label="Choreo sections">
      <button data-act="cseg" data-v="moves" aria-pressed="${ui.choreoSeg === 'moves'}">Moves</button><button data-act="cseg" data-v="combos" aria-pressed="${ui.choreoSeg === 'combos'}">Combos</button><button data-act="cseg" data-v="mine" aria-pressed="${ui.choreoSeg === 'mine'}">My moves</button></div></div>
  </div></section><div class="wrap" id="cBody"></div>`;
  const b = $('#cBody');
  if (ui.choreoSeg === 'moves') movesBrowser(b);
  else if (ui.choreoSeg === 'combos') combosView(b);
  else myMovesView(b);
}
function movesBrowser(b) {
  const f = ui.mf;
  const fam = [...new Set(MOVES.map(m => m.family))];
  const muscles = ['Chest', 'Shoulders', 'Triceps', 'Biceps', 'Back', 'Core', 'Obliques', 'Glutes', 'Quads', 'Hamstrings', 'Calves', 'Hips', 'Heart and lungs'];
  const sel = (id, label, opts, val) => `<select class="in" id="${id}" aria-label="${label}"><option value="">${label}: any</option>${opts.map(o => `<option value="${esc(o[0])}" ${val === o[0] ? 'selected' : ''}>${esc(o[1])}</option>`).join('')}</select>`;
  b.innerHTML = `<div class="filters" style="margin-top:16px">
    <input class="search" id="mfQ" value="${esc(f.q)}" placeholder="Search moves, muscles or cues" aria-label="Search moves">
    <div class="frow">
      ${sel('mfBpm', 'BPM', [['50', '50s'], ['60', '60s'], ['70', '70s'], ['85', '80s to 90s'], ['100', '100'], ['120', '120 to 130']], f.bpm)}
      ${sel('mfSaddle', 'Saddle', [['In', 'In the saddle'], ['Out', 'Out of the saddle']], f.saddle)}
      ${sel('mfBars', 'Bars', [['Outer', 'Outer bar'], ['Inner', 'Inner bar'], ['Hands off', 'Hands off']], f.bars)}
      ${sel('mfMuscle', 'Muscle', muscles.map(m => [m, m]), f.muscle)}
      ${sel('mfFam', 'Family', fam.map(x => [x, x]), f.family)}
      <button class="chip" id="mfStar" aria-pressed="${f.star}">Starred</button>
    </div></div><div class="count" id="mfCount"></div><div class="grid" id="mfGrid"></div>`;
  const draw = () => {
    const q = f.q.trim().toLowerCase(), n = +f.bpm || null;
    const list = MOVES.filter(m => (!q || [m.name, m.muscles, m.steps, m.call, m.family].join(' ').toLowerCase().includes(q))
      && (!f.saddle || m.saddle === f.saddle || m.saddle === 'Both')
      && (!n || fitsBpm(m, n)) && (!(n > 100) || m.saddle !== 'Out')
      && (!f.bars || m.bars === f.bars || (m.bars === 'Both' && f.bars !== 'Hands off'))
      && (!f.muscle || m.tags.includes(f.muscle)) && (!f.family || m.family === f.family) && (!f.star || S.stars.moves.includes(m.id)));
    $('#mfCount').textContent = `${list.length} of ${MOVES.length} moves`;
    $('#mfGrid').innerHTML = list.length ? list.map(m => `<button class="card" data-move="${m.id}"><span class="thumb" data-th="${m.id}"></span><b>${esc(m.name)}</b><span class="t"><span class="tag ${m.saddle === 'Out' ? 'out' : m.saddle === 'In' ? 'inn' : ''}">${m.saddle === 'Both' ? 'In or out' : m.saddle === 'In' ? 'Seated' : 'Standing'}</span><span class="tag">${esc(m.bpm.replace(/\s*\(.*\)/, ''))}</span>${m.source === 'Manual' ? '<span class="tag m">Manual</span>' : ''}</span></button>`).join('') : '<div class="empty" style="grid-column:1/-1">No moves match these filters.</div>';
    $$('#mfGrid [data-th]').forEach(el => thumb(el, moveById(el.dataset.th)));
  };
  $('#mfQ').oninput = e => { f.q = e.target.value; draw(); };
  [['mfBpm', 'bpm'], ['mfSaddle', 'saddle'], ['mfBars', 'bars'], ['mfMuscle', 'muscle'], ['mfFam', 'family']].forEach(([id, k]) => $('#' + id).onchange = e => { f[k] = e.target.value; draw(); });
  $('#mfStar').onclick = e => { f.star = !f.star; e.currentTarget.setAttribute('aria-pressed', f.star); draw(); };
  draw();
}
function combosView(b) {
  const C = LIB.combo;
  const table = (head, rows) => `<div class="scroll"><table class="stack"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td data-l="${esc(head[i])}">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  b.innerHTML = `<div class="sec"><div class="frow" style="justify-content:space-between"><h2 style="margin:0">My combos</h2><button class="btn pri sm" data-act="newCombo">New combo</button></div>
    ${S.myCombos.length ? `<div style="margin-top:10px">${S.myCombos.map(c => `<button class="prow" data-act="editCombo" data-id="${c.id}"><span class="px"><b>${esc(c.name)}</b><span class="small muted">${esc(c.items.map(it => ((moveById(it.id) || {}).name || '?') + (it.counts ? ' ' + it.counts : '')).join(' + '))}</span></span></button>`).join('')}</div>` : '<p class="note" style="margin-top:8px">Build a combo from the move cards, save it, then add it to any song.</p>'}</div>
    <div class="box"><h3>The six-step method</h3><p class="note small" style="margin-bottom:10px">${esc(C.intro)}</p><ol class="steps">${C.method.map(s => `<li>${esc(s)}</li>`).join('')}</ol><p class="note small" style="margin-top:10px">${esc(C.methodNote || '')}</p></div>
    <div class="box"><h3>Moves that pair well</h3>${table(['Pairing', 'Why it works', 'Examples'], C.pairs)}<p class="small muted" style="margin:12px 0 4px">Avoid pairing</p><ul class="blist">${C.avoid.map(a => `<li>${esc(a)}</li>`).join('')}</ul></div>
    <div class="box"><h3>Count and layering patterns</h3>${table(['Pattern', 'Shape', 'Example'], C.patterns)}<p class="note small" style="margin-top:10px">${esc(C.patternNote || '')}</p></div>
    <div class="box"><h3>BPM and saddle guide</h3>${table(['BPM', 'Saddle', 'Combo style'], C.bpmGuide)}</div>
    <div class="box"><h3>Before you teach a new combo</h3><ul class="list">${C.checklist.map(c => `<li><span class="ck"></span><span class="tx">${esc(c)}</span></li>`).join('')}</ul></div>`;
}
function openComboForm(c) {
  const isNew = !c; c = c ? JSON.parse(JSON.stringify(c)) : { id: uid(), name: '', items: [{ id: 'F02', counts: '4' }], notes: '' };
  const all = [...MOVES, ...S.myMoves];
  const body = openSheet(isNew ? 'New combo' : 'Edit combo', `<div class="fld"><label class="l" for="coName">Name</label><input class="in" id="coName" value="${esc(c.name)}" placeholder="e.g. Press, tap, tap"></div>
    <label class="l">Moves in order, with counts</label><div class="combo" id="coItems"></div>
    <button class="btn sm" id="coAddItem">Add a move</button>
    <div class="fld" style="margin-top:12px"><label class="l" for="coNotes">Notes</label><textarea class="ta" id="coNotes" placeholder="Which chorus, how you build it up">${esc(c.notes)}</textarea></div>
    <div class="frow"><button class="btn pri" id="coSave">Save combo</button>${isNew ? '' : '<button class="btn danger" id="coDel">Delete</button>'}</div>`);
  const drawItems = () => { $('#coItems').innerHTML = c.items.map((it, i) => `<div class="ci"><select class="in" data-i="${i}" aria-label="Move ${i + 1}">${all.map(m => `<option value="${m.id}" ${m.id === it.id ? 'selected' : ''}>${esc(m.name)}</option>`).join('')}</select><input class="in" data-c="${i}" value="${esc(it.counts)}" placeholder="Counts" aria-label="Counts"><button class="ib" data-rm="${i}" aria-label="Remove">${ICON.close}</button></div>`).join(''); };
  drawItems();
  body.addEventListener('change', e => { if (e.target.dataset.i) c.items[+e.target.dataset.i].id = e.target.value; });
  body.addEventListener('input', e => { if (e.target.dataset.c) c.items[+e.target.dataset.c].counts = e.target.value; });
  body.addEventListener('click', e => { const rm = e.target.closest('[data-rm]'); if (rm) { c.items.splice(+rm.dataset.rm, 1); drawItems(); } });
  $('#coAddItem').onclick = () => { c.items.push({ id: 'F01', counts: '4' }); drawItems(); };
  $('#coSave').onclick = () => {
    c.name = $('#coName').value.trim() || 'My combo'; c.notes = $('#coNotes').value;
    const i = S.myCombos.findIndex(x => x.id === c.id); i >= 0 ? S.myCombos[i] = c : S.myCombos.push(c); c.updated = Date.now(); save(); closeSheet(); route(); toast('Combo saved');
  };
  const del = $('#coDel'); if (del) del.onclick = () => { if (del.dataset.arm) { S.myCombos = S.myCombos.filter(x => x.id !== c.id); save(); closeSheet(); route(); } else { del.dataset.arm = 1; del.textContent = 'Tap again to delete'; } };
}
function myMovesView(b) {
  b.innerHTML = `<div class="sec"><div class="frow" style="justify-content:space-between"><h2 style="margin:0">My moves</h2><button class="btn pri sm" data-act="newMove">Add a move</button></div>
    <p class="note" style="margin-top:6px">Your own choreo, private to this phone. Record a video or paste a link, and pick a library move to animate it like.</p></div>
    ${S.myMoves.length ? `<div class="grid">${S.myMoves.map(m => `<button class="card" data-move="${m.id}"><span class="thumb" data-th="${m.id}"></span><b>${esc(m.name)}</b><span class="t"><span class="tag mine">Mine</span>${m.video ? '<span class="tag">Video</span>' : m.link ? '<span class="tag">Link</span>' : ''}${m.bpm ? `<span class="tag">${esc(m.bpm)}</span>` : ''}</span></button>`).join('')}</div>` : '<div class="empty">No moves of your own yet.</div>'}`;
  $$('[data-th]', b).forEach(el => thumb(el, moveById(el.dataset.th)));
}
function openMoveForm(m) {
  const isNew = !m; m = m ? { ...m } : { id: 'M' + uid(), name: '', saddle: 'Both', bpm: '', bars: 'Outer', counts: '', steps: '', muscles: '', beginner: '', call: '', link: '', animLike: '', video: false, tags: [] };
  let pendingVideo = null, dropVideo = false;
  const body = openSheet(isNew ? 'Add a move' : 'Edit move', `
    <div class="fld"><label class="l" for="fmName">Name</label><input class="in" id="fmName" value="${esc(m.name)}" placeholder="What you call it on the mic"></div>
    <div class="three"><div class="fld"><label class="l" for="fmSad">Saddle</label><select class="in" id="fmSad">${['In', 'Out', 'Both'].map(x => `<option ${m.saddle === x ? 'selected' : ''}>${x}</option>`).join('')}</select></div>
      <div class="fld"><label class="l" for="fmBpm">BPM</label><input class="in" id="fmBpm" value="${esc(m.bpm)}" placeholder="60s to 80s"></div>
      <div class="fld"><label class="l" for="fmBars">Bars</label><select class="in" id="fmBars">${['Outer', 'Inner', 'Both', 'Hands off'].map(x => `<option ${m.bars === x ? 'selected' : ''}>${x}</option>`).join('')}</select></div></div>
    <div class="fld"><label class="l" for="fmCounts">Counts</label><input class="in" id="fmCounts" value="${esc(m.counts)}" placeholder="1 rep = 2 counts, sets of 8"></div>
    <div class="fld"><label class="l" for="fmSteps">How to do it</label><textarea class="ta" id="fmSteps">${esc(m.steps)}</textarea></div>
    <div class="fld"><label class="l" for="fmMus">Muscles</label><input class="in" id="fmMus" value="${esc(m.muscles)}" placeholder="Chest, triceps, core"></div>
    <div class="fld"><label class="l" for="fmBeg">Beginner option</label><input class="in" id="fmBeg" value="${esc(m.beginner)}"></div>
    <div class="fld"><label class="l" for="fmCall">Mic call</label><input class="in" id="fmCall" value="${esc(m.call)}"></div>
    <div class="fld"><label class="l" for="fmAnim">Animate like</label><select class="in" id="fmAnim"><option value="">No animation</option>${MOVES.map(x => `<option value="${x.id}" ${m.animLike === x.id ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></div>
    <div class="box"><label class="l" for="fmVid">Video from your phone</label><input type="file" id="fmVid" accept="video/*" class="in" style="padding:8px">
      <p class="small muted" style="margin-top:6px">${m.video ? 'A video is saved. Choosing a new one replaces it.' : 'On a phone this lets you record a new video or pick one from your gallery.'}</p>
      ${m.video ? '<button class="btn sm danger" id="fmVidDel" style="margin-top:6px">Remove saved video</button>' : ''}
      <label class="l" for="fmLink" style="margin-top:12px">Or a video link</label><input class="in" id="fmLink" type="url" value="${esc(m.link)}" placeholder="Instagram, YouTube, Drive…"></div>
    <div class="frow" style="margin-top:6px"><button class="btn pri" id="fmSave">Save move</button>${isNew ? '' : '<button class="btn danger" id="fmDel">Delete</button>'}</div>`);
  $('#fmVid').onchange = e => { pendingVideo = e.target.files[0] || null; };
  const vd = $('#fmVidDel'); if (vd) vd.onclick = () => { dropVideo = true; vd.textContent = 'Video will be removed'; vd.disabled = true; };
  $('#fmSave').onclick = async () => {
    Object.assign(m, { name: $('#fmName').value.trim() || 'My move', saddle: $('#fmSad').value, bpm: $('#fmBpm').value.trim(), bars: $('#fmBars').value, counts: $('#fmCounts').value.trim(), steps: $('#fmSteps').value.trim(), muscles: $('#fmMus').value.trim(), beginner: $('#fmBeg').value.trim(), call: $('#fmCall').value.trim(), animLike: $('#fmAnim').value, link: $('#fmLink').value.trim(), source: 'Mine', family: 'My moves', updated: Date.now() });
    const nums = (m.bpm.match(/\d+/g) || []).map(Number); m.range = nums.length ? [Math.min(...nums), Math.max(...nums) + (/\ds/.test(m.bpm) ? 9 : 0)] : null;
    m.tags = Object.keys(TAG2CAT).filter(t => new RegExp(t.split(' ')[0].slice(0, 5), 'i').test(m.muscles));
    try {
      if (pendingVideo) { await media.put(m.id, pendingVideo); m.video = true; }
      else if (dropVideo) { await media.del(m.id); m.video = false; }
    } catch (e) { toast('Could not store the video on this device. Try a video link instead.'); }
    const i = S.myMoves.findIndex(x => x.id === m.id); i >= 0 ? S.myMoves[i] = m : S.myMoves.push(m);
    save(); closeSheet(); ui.choreoSeg = 'mine'; if (location.hash !== '#choreo') location.hash = '#choreo'; else route(); toast('Move saved');
  };
  const del = $('#fmDel'); if (del) del.onclick = () => { if (del.dataset.arm) { S.myMoves = S.myMoves.filter(x => x.id !== m.id); media.del(m.id).catch(() => {}); save(); closeSheet(); route(); } else { del.dataset.arm = 1; del.textContent = 'Tap again to delete'; } };
}

/* ---------------- Cues tab ---------------- */
function renderCues(v) {
  const total = LIB.cueCats.reduce((a, c) => a + c.cues.length, 0);
  const sit = LIB.cueCats.filter(c => c.group === 'situation'), mus = LIB.cueCats.filter(c => c.group === 'muscle');
  const chip = (id, name) => `<button class="chip" data-act="cueCat" data-cat="${id}" aria-pressed="${ui.cueCat === id}">${esc(name)}</button>`;
  v.innerHTML = `<section class="hero"><div class="glow"></div><div class="wrap"><h1>Cue bank</h1>
    <p>${total} cues in ${LIB.cueCats.length} categories. None names a gear: every cue says how it should feel. Lines marked Manual come from Training 101.</p>
    <div class="row"><button class="btn pri" data-act="newCue">Add my own cue</button></div></div></section>
  <div class="wrap">
    <input class="search" id="cueQ" value="${esc(ui.cueQ)}" placeholder="Search every cue" aria-label="Search cues" style="margin-top:16px">
    <p class="small muted" style="margin:12px 0 4px">Moments</p><div class="chips">${chip('starred', 'Starred')}${chip('mine', 'My cues')}${sit.map(c => chip(c.id, c.name)).join('')}</div>
    <p class="small muted" style="margin:6px 0 4px">Muscles</p><div class="chips">${mus.map(c => chip(c.id, c.name)).join('')}</div>
    <div id="cueList"></div>
  </div>`;
  $('#cueQ').oninput = e => { ui.cueQ = e.target.value; drawCueList(); };
  drawCueList();
  const on = $(`[data-cat="${ui.cueCat}"]`); if (on) on.scrollIntoView({ block: 'nearest', inline: 'center' });
}
function cueRow(c, showCat) {
  const st = S.stars.cues.includes(c.t);
  return `<li><span class="tx">${c.m ? '<span class="tag m" style="margin-right:6px">Manual</span>' : ''}${c.mine ? '<span class="tag mine" style="margin-right:6px">Mine</span>' : ''}${esc(c.t)}${showCat ? ` <span class="small muted">· ${esc(c.catName)}</span>` : ''}</span>
    <span class="ac"><button class="ib" data-act="copyCue" data-t="${esc(c.t)}" aria-label="Copy">${ICON.copy}</button><button class="ib ${st ? 'on' : ''}" data-act="starCue" data-t="${esc(c.t)}" aria-label="${st ? 'Unstar' : 'Star'}">${ICON.star}</button><button class="ib" data-act="cueToRide" data-t="${esc(c.t)}" aria-label="Add to a ride">${ICON.plus}</button>${c.mine ? `<button class="ib" data-act="delCue" data-id="${esc(c.id)}" aria-label="Delete">${ICON.trash}</button>` : ''}</span></li>`;
}
function drawCueList() {
  const el = $('#cueList'); if (!el) return;
  const q = ui.cueQ.trim().toLowerCase();
  if (q) { const l = allCues().filter(c => c.t.toLowerCase().includes(q)); el.innerHTML = `<p class="count">${l.length} cues match</p><ul class="list">${l.map(c => cueRow(c, true)).join('')}</ul>`; return; }
  if (ui.cueCat === 'starred') { const l = allCues().filter(c => S.stars.cues.includes(c.t)); el.innerHTML = l.length ? `<ul class="list" style="margin-top:10px">${l.map(c => cueRow(c, true)).join('')}</ul>` : '<div class="empty">Tap the star on any cue to keep it here.</div>'; return; }
  if (ui.cueCat === 'mine') { const l = allCues().filter(c => c.mine); el.innerHTML = l.length ? `<ul class="list" style="margin-top:10px">${l.map(c => cueRow(c, true)).join('')}</ul>` : '<div class="empty">Cues you write are saved here, on this phone only.</div>'; return; }
  const cat = LIB.cueCats.find(c => c.id === ui.cueCat) || LIB.cueCats[0];
  const mine = S.myCues.filter(c => c.cat === cat.id).map(c => ({ t: c.t, mine: true, id: c.id }));
  if (cat.group === 'muscle') {
    const kinds = ['Technical', 'Feel it', 'Drive'];
    const label = { Technical: 'What the muscle is doing', 'Feel it': 'Where to feel it', Drive: 'How to push it' };
    el.innerHTML = `<div class="sec" style="padding-top:14px"><h2>${esc(cat.name)}</h2>${cat.moves ? `<p class="note">Moves: ${esc(cat.moves)}</p>` : ''}</div>
      ${kinds.map(k => { const l = cat.cues.filter(c => c.k === k); return l.length ? `<p class="small muted" style="margin:14px 0 2px">${label[k]}</p><ul class="list">${l.map(c => cueRow(c)).join('')}</ul>` : ''; }).join('')}
      ${mine.length ? `<p class="small muted" style="margin:14px 0 2px">Mine</p><ul class="list">${mine.map(c => cueRow(c)).join('')}</ul>` : ''}`;
  } else {
    el.innerHTML = `<div class="sec" style="padding-top:14px"><h2>${esc(cat.name)}</h2></div><ul class="list">${cat.cues.map(c => cueRow(c)).join('')}${mine.map(c => cueRow(c)).join('')}</ul>`;
  }
}
function openNewCue() {
  openSheet('Add my own cue', `<div class="fld"><label class="l" for="ncCat">Category</label><select class="in" id="ncCat"><option value="">My cues</option>${LIB.cueCats.map(c => `<option value="${c.id}" ${ui.cueCat === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select></div>
    <div class="fld"><label class="l" for="ncT">Cue</label><textarea class="ta" id="ncT" placeholder="Say how it should feel, never a gear number"></textarea></div><button class="btn pri" id="ncGo" style="width:100%">Save cue</button>`, { focus: '#ncT' });
  $('#ncGo').onclick = () => { const t = $('#ncT').value.trim(); if (!t) return; S.myCues.push({ id: uid(), t, cat: $('#ncCat').value }); save(); closeSheet(); renderCues($('#view')); toast('Cue saved to My cues'); };
}

/* ---------------- Weights tab ---------------- */
function renderWeights(v) {
  const G = LIB.weightsGuide, groups = [...new Set(LIB.weights.map(w => w.group))];
  v.innerHTML = `<section class="hero"><div class="glow"></div><div class="wrap"><h1>Weights</h1>
    <p>${LIB.weights.length} seated dumbbell exercises for the bike, with form cues. Weights are always seated.</p>
    <div class="row"><div class="seg" role="group" aria-label="Weights sections"><button data-act="wseg" data-v="ex" aria-pressed="${ui.wSeg === 'ex'}">Exercises</button><button data-act="wseg" data-v="track" aria-pressed="${ui.wSeg === 'track'}">Build a track</button></div></div></div></section>
  <div class="wrap" id="wBody"></div>`;
  const b = $('#wBody');
  if (ui.wSeg === 'ex') {
    b.innerHTML = `<div class="box" style="border-left:3px solid var(--yel)"><b>Golden rules.</b> ${esc(G.rules)}</div>
      <div class="chips"><button class="chip" data-act="wg" data-g="" aria-pressed="${!ui.wGroup}">All</button>${groups.map(g => `<button class="chip" data-act="wg" data-g="${esc(g)}" aria-pressed="${ui.wGroup === g}">${esc(g)}</button>`).join('')}</div>
      ${groups.filter(g => !ui.wGroup || g === ui.wGroup).map(g => `<div class="sec"><h2>${esc(g)}</h2><div class="grid">${LIB.weights.filter(w => w.group === g).map(w => `<button class="card" data-move="${w.id}"><span class="thumb" data-th="${w.id}"></span><b>${esc(w.name)}</b><span class="small muted">${esc(w.form)}</span><span class="t">${w.source === 'Manual' ? '<span class="tag m">Manual</span>' : '<span class="tag">New</span>'}</span></button>`).join('')}</div></div>`).join('')}`;
    $$('[data-th]', b).forEach(el => thumb(el, moveById(el.dataset.th)));
  } else {
    b.innerHTML = `<div class="box"><h3>How a weights track works</h3><p>${esc(G.intro)}</p></div>
      <div class="box"><h3>Tempo tools</h3><div class="scroll"><table class="stack"><thead><tr><th>Tool</th><th>Counts</th><th>When to use it</th></tr></thead><tbody>${G.tempo.map(r => `<tr><td data-l="Tool"><b>${esc(r[0])}</b></td><td data-l="Counts">${esc(r[1])}</td><td data-l="When">${esc(r[2])}</td></tr>`).join('')}</tbody></table></div></div>
      <div class="box"><h3>Building one</h3><ol class="steps">${G.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol></div>
      <div class="sec"><h2>Sample tracks</h2><p class="note">${esc(G.sampleNote)}</p></div>
      ${G.samples.map(t => sampleCard(t, `<button class="btn sm pri" data-act="trackToRide" data-id="${t.id}">Use in a ride</button>`)).join('')}`;
  }
}

/* ---------------- guide + backup ---------------- */
function openGuide() {
  openSheet('Ride guide', `
    <div class="box"><h3>BPM ranges</h3><ul class="list">${LIB.bpmBands.map(b => `<li><span class="bb" style="font-size:22px;width:96px;flex:none">${esc(b.range)}</span><span class="tx"><b>${esc(b.name)}.</b> ${esc(b.text)}</span></li>`).join('')}</ul>
      <p class="note small" style="margin-top:10px">Never tell riders what gear to be at. Always explain how they should be feeling.</p></div>
    <div class="box"><h3>Blueprints</h3>${LIB.blueprints.map(b => `<details style="margin:8px 0"><summary style="cursor:pointer;min-height:36px"><b>${esc(b.name)}</b> <span class="muted small">${esc(b.focus)}</span></summary>
      <table style="margin-top:6px"><tbody>${b.slots.map((s, i) => `<tr><td class="n">${s.kind === 'cooldown' ? 'CD' : i + 1}</td><td class="n">${esc(s.bpm)}</td><td><b>${esc(s.label)}</b><br><span class="small muted">${esc(s.purpose)}</span></td></tr>`).join('')}</tbody></table></details>`).join('')}
      <p class="note small">${esc(LIB.bufferTip)}</p></div>
    <div class="box"><h3>Form</h3><ul class="list">${LIB.form.map(f => `<li><b style="width:70px;flex:none">${esc(f[0])}</b><span class="tx">${esc(f[1])}</span></li>`).join('')}</ul></div>
    <div class="box"><h3>Magic moments</h3><p class="note" style="margin-bottom:8px">${esc(LIB.magic.intro)}</p><ul class="list">${LIB.magic.moments.map(m => `<li><span class="tx"><b>${esc(m[0])}: ${esc(m[1])}.</b> ${esc(m[2])}</span></li>`).join('')}</ul></div>`);
}
function backupPayload() { return JSON.stringify({ app: 'chakra-trainer', v: 1, exported: new Date().toISOString(), data: S }); }
function openBackup() {
  const n = S.rides.length, last = S.savedAt ? new Date(S.savedAt).toLocaleString() : 'not yet';
  const body = openSheet('Back up my rides', `
    <p class="note" style="margin-bottom:12px">Your ${n} ${n === 1 ? 'ride' : 'rides'}, ${S.myMoves.length} own moves, ${S.myCues.length} own cues and ${S.myCombos.length} combos live only on this phone. Last saved ${esc(last)}.</p>
    <div class="box"><h3>Save a backup</h3><p class="small muted" style="margin-bottom:10px">Keep the file somewhere safe, like Google Drive, email to yourself or WhatsApp to yourself. Videos you recorded stay on the phone and are not in the file; video links are.</p>
      <div class="frow"><button class="btn pri" id="bkSave">Save backup file</button><button class="btn" id="bkCopy">Copy backup text</button></div></div>
    <div class="box"><h3>Restore</h3><p class="small muted" style="margin-bottom:10px">Use this on a new phone, or after clearing the browser. Rides already here are kept; anything in the backup is added or updated.</p>
      <input type="file" id="bkFile" accept="application/json,.json,text/plain" class="in" style="padding:8px">
      <details style="margin-top:10px"><summary class="small" style="cursor:pointer;min-height:32px">Or paste backup text</summary><textarea class="ta" id="bkText" placeholder="Paste the copied backup here"></textarea><button class="btn sm" id="bkPaste" style="margin-top:8px">Restore from text</button></details></div>
    <div class="box"><h3>Put the app on your home screen</h3>
      <p><b>iPhone:</b> open the link in Safari, tap the Share button, then Add to Home Screen.</p>
      <p style="margin-top:6px"><b>Android:</b> open the link in Chrome, tap the three dots, then Add to Home screen or Install app.</p>
      <p class="small muted" style="margin-top:6px">After the first open it works without internet.</p></div>
    <p class="small muted">Library version ${esc(LIB.updated)}. Library updates add new moves and cues and never touch your rides.</p>`);
  $('#bkSave').onclick = async () => {
    const name = `chakra-rides-${today()}.json`, blob = new Blob([backupPayload()], { type: 'application/json' });
    try { const file = new File([blob], name, { type: 'application/json' }); if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: 'Chakra rides backup' }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    if (window.self !== window.top) { toast('Saving files is blocked in this preview. Use Copy backup text.'); return; }
    try { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); toast('Backup saved to downloads'); } catch (e) { toast('Saving files is blocked here. Use Copy backup text.'); }
  };
  $('#bkCopy').onclick = () => copy(backupPayload());
  $('#bkFile').onchange = async e => { const f = e.target.files[0]; if (f) restore(await f.text()); };
  $('#bkPaste').onclick = () => restore($('#bkText').value);
}
function restore(text) {
  let j; try { j = JSON.parse(text); } catch (e) { toast('That is not a Chakra backup'); return; }
  const d = j && j.data; if (!d || !Array.isArray(d.rides)) { toast('That is not a Chakra backup'); return; }
  const merge = (key) => { (d[key] || []).forEach(x => { const i = S[key].findIndex(y => y.id === x.id); if (i < 0) S[key].push(x); else if ((x.updated || 0) >= (S[key][i].updated || 0)) S[key][i] = x; }); };
  ['rides', 'myMoves', 'myCues', 'myCombos'].forEach(merge);
  S.stars.moves = [...new Set([...S.stars.moves, ...((d.stars || {}).moves || [])])];
  S.stars.cues = [...new Set([...S.stars.cues, ...((d.stars || {}).cues || [])])];
  save(); closeSheet(); route(); toast(`Restored ${d.rides.length} rides`);
}

/* ---------------- events ---------------- */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act],[data-move]'); if (!b || b.closest('#sheetHost') && !b.dataset.act) { if (b && b.dataset.move) openMove(b.dataset.move); return; }
  if (b.dataset.move && !b.dataset.act) { openMove(b.dataset.move); return; }
  const act = b.dataset.act, h = location.hash.slice(1);
  const r = h.startsWith('ride-') ? rideById(h.slice(5)) : null;
  const slotEl = b.closest('.slot'); const s = r && slotEl ? r.slots.find(x => 'slot-' + x.id === slotEl.id) : null;
  switch (act) {
    case 'newRide': openNewRide(b.dataset.level); break;
    case 'view': ui.rideView = b.dataset.v; $$('[data-act=view]').forEach(x => x.setAttribute('aria-pressed', x === b)); rerenderSlots(r); break;
    case 'guide': openGuide(); break;
    case 'toggle': ui.open = ui.open === b.dataset.slot ? null : b.dataset.slot; rerenderSlots(r); if (ui.open) $('#slot-' + ui.open).scrollIntoView({ block: 'nearest' }); break;
    case 'jump': ui.rideView = 'cards'; ui.open = b.dataset.slot; renderRide($('#view'), r); $('#slot-' + ui.open).scrollIntoView({ block: 'start' }); break;
    case 'insert': { const at = +b.dataset.at, prev = r.slots[at - 1] || {}; const ns = newSlot({ label: prev.label || 'Extra song', bpm: prev.bpm || '', kind: prev.kind === 'weights' || prev.kind === 'cooldown' ? '' : prev.kind, extra: true, purpose: '' }); r.slots.splice(at, 0, ns); ui.open = ns.id; touch(r); rerenderSlots(r); $('#slot-' + ns.id).scrollIntoView({ block: 'nearest' }); toast('Song added. Change its BPM if you need to.'); break; }
    case 'mv': { const i = r.slots.indexOf(s), j = i + (+b.dataset.d); if (j < 0 || j >= r.slots.length) break; [r.slots[i], r.slots[j]] = [r.slots[j], r.slots[i]]; touch(r); rerenderSlots(r); break; }
    case 'dupSlot': { const i = r.slots.indexOf(s); const ns = newSlot({ label: s.label, bpm: s.bpm, kind: s.kind, extra: true }); r.slots.splice(i + 1, 0, ns); ui.open = ns.id; touch(r); rerenderSlots(r); toast('Another ' + (s.bpm || 'song') + ' added below'); break; }
    case 'delSlot': if (b.dataset.arm) { r.slots.splice(r.slots.indexOf(s), 1); ui.open = null; touch(r); rerenderSlots(r); } else { b.dataset.arm = 1; b.textContent = 'Tap again to remove'; } break;
    case 'rmMove': s.moves.splice(+b.dataset.i, 1); touch(r); rerenderSlots(r); break;
    case 'rmCue': s.cues.splice(+b.dataset.i, 1); touch(r); rerenderSlots(r); break;
    case 'pickMoves': openMovePicker(r, s); break;
    case 'sampleTrack': openSamplePicker(r, s); break;
    case 'viewMoves': { const m = s.moves.find(x => moveById(x.id)); if (m) openMove(m.id); break; }
    case 'pickCues': openCuePicker(r, s); break;
    case 'mmAdd': { const st = LIB.cueCats.find(c => c.id === 'magic-moment-starters').cues[+b.dataset.i]; r.magic.text = (r.magic.text ? r.magic.text.trim() + '\n\n' : '') + st.t; touch(r); $('#mmText').value = r.magic.text; break; }
    case 'dupRide': { const c = JSON.parse(JSON.stringify(r)); c.id = uid(); c.name = r.name + ' (copy)'; c.slots.forEach(x => x.id = uid()); c.magic.slot = ''; c.created = c.updated = Date.now(); S.rides.push(c); save(); location.hash = '#ride-' + c.id; toast('Ride duplicated'); break; }
    case 'copyRide': copy(rideText(r)); break;
    case 'delRide': if (b.dataset.arm) { S.rides = S.rides.filter(x => x !== r); save(); location.hash = '#rides'; toast('Ride deleted'); } else { b.dataset.arm = 1; b.textContent = 'Tap again to delete'; } break;
    case 'cseg': ui.choreoSeg = b.dataset.v; renderChoreo($('#view')); break;
    case 'newCombo': openComboForm(); break;
    case 'editCombo': openComboForm(comboById(b.dataset.id)); break;
    case 'newMove': openMoveForm(); break;
    case 'cueCat': ui.cueCat = b.dataset.cat; ui.cueQ = ''; $('#cueQ').value = ''; $$('[data-act=cueCat]').forEach(x => x.setAttribute('aria-pressed', x.dataset.cat === ui.cueCat)); drawCueList(); break;
    case 'copyCue': copy(b.dataset.t); break;
    case 'starCue': { const t = b.dataset.t, i = S.stars.cues.indexOf(t); i >= 0 ? S.stars.cues.splice(i, 1) : S.stars.cues.push(t); save(); b.classList.toggle('on', i < 0); toast(i < 0 ? 'Starred' : 'Unstarred'); if (ui.cueCat === 'starred') drawCueList(); break; }
    case 'cueToRide': openAddToRide('cue', b.dataset.t); break;
    case 'delCue': S.myCues = S.myCues.filter(c => c.id !== b.dataset.id); save(); drawCueList(); break;
    case 'newCue': openNewCue(); break;
    case 'wseg': ui.wSeg = b.dataset.v; renderWeights($('#view')); break;
    case 'wg': ui.wGroup = b.dataset.g; renderWeights($('#view')); break;
    case 'trackToRide': openAddToRide('track', LIB.weightsGuide.samples.find(t => t.id === b.dataset.id)); break;
  }
});
document.addEventListener('input', e => {
  const f = e.target.dataset.f; const h = location.hash.slice(1);
  if (h.startsWith('ride-')) {
    const r = rideById(h.slice(5)); if (!r) return;
    if (e.target.id === 'mmText') { r.magic.text = e.target.value; touch(r); return; }
    if (!f) return;
    const slotEl = e.target.closest('.slot'); const s = r.slots.find(x => 'slot-' + x.id === slotEl.id);
    s[f] = e.target.value; touch(r);
    const head = $('.shead', slotEl); if (head) head.innerHTML = headHtml(s, [...r.slots].filter(x => kindOf(x) !== 'cool').indexOf(s) >= 0 ? r.slots.filter(x => kindOf(x) !== 'cool').indexOf(s) : r.slots.indexOf(s));
    if (f === 'len' || f === 'song' || f === 'real' || f === 'bpm') refreshRideBits(r);
  }
});
document.addEventListener('change', e => {
  if (e.target.id === 'mmSlot') { const r = rideById(location.hash.slice(6)); if (r) { r.magic.slot = e.target.value; touch(r); } }
});
$('#guideBtn').onclick = openGuide;
$('#backupBtn').onclick = openBackup;
window.addEventListener('pagehide', save);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') save(); });

// offline support where the host allows it
if ('serviceWorker' in navigator && location.protocol === 'https:') { try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {} }

route();
}
