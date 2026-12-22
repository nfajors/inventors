/* ============================================================
   BATTLE BOOK — the teaching side of the guidebook: the 2027 schedule,
   the pathway tracker, and the badge kits. Reads data/schedule.js,
   data/pathway.js, data/kits.js, and data/badges.js. Loads after
   render.js (esc, byId, badgeById) and features.js (yigGet, yigSet).
   The tracker saves to the visitor's own browser and sends nothing.
   ============================================================ */
const BY_NAME = { scouts: 'Invention Scouts', trulaske: 'Trulaske' };
function kitById(id) { return KITS.find(k => k.id === id); }
function sessionDate(iso, long) { return new Date(iso + 'T12:00:00').toLocaleDateString('en-US', long ? { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' } : { month: 'short', day: 'numeric' }); }
/* Every bookable class for a badge: [{ key, date, slot, label }] */
function sessionsFor(badge) {
  const out = [];
  SCHEDULE.forEach(d => d.classes.filter(c => c.badge === badge).forEach(c => c.slots.forEach(s => out.push({
    key: d.date + '|' + s, date: d.date, slot: s, label: sessionDate(d.date) + ' · ' + SLOT_TIMES[s].label + (d.cap ? ' (make-up)' : '') }))));
  return out;
}
function kitLink(id, text) {
  return '<a href="#kit-' + esc(id) + '" onclick="openKit(\'' + esc(id) + '\'); return false;">' + esc(text || badgeById(id).name) + '</a>';
}

/* ---------- 1. The schedule ---------- */
function renderSchedule() {
  const host = byId('scheduleGrid');
  if (!host) return;
  const today = todayIso();
  const next = SCHEDULE.find(d => d.date >= today);
  host.innerHTML = SCHEDULE.map(d => {
    const cell = by => {
      const list = d.classes.filter(c => c.by === by);
      if (!list.length) return '<span class="sch-none">No class</span>';
      return '<ul>' + list.map(c => '<li>' + kitLink(c.badge, c.title) + ' <span class="sch-slot">'
        + esc(c.slots.map(s => SLOT_TIMES[s].label).join(' and ')) + (c.sections ? ' · ' + c.sections + ' identical classes' : '') + '</span></li>').join('') + '</ul>';
    };
    return '<div class="sch-row' + (d === next ? ' next' : '') + (d.date < today ? ' past' : '') + '" role="row">'
      + '<div class="sch-date" role="cell"><b>' + sessionDate(d.date) + '</b>'
      + (d === next ? '<span class="arena-flag">Next</span>' : '') + (d.label ? '<span class="sch-label">' + esc(d.label) + (d.cap ? ', ' + d.cap + ' Scouts per class' : '') + '</span>' : '') + '</div>'
      + '<div role="cell"><span class="sch-by">Invention Scouts teaches</span>' + cell('scouts') + '</div>'
      + '<div role="cell"><span class="sch-by">Trulaske teaches</span>' + cell('trulaske') + '</div></div>';
  }).join('');
  const st = byId('scheduleStatus');
  if (st) st.innerHTML = SCHEDULE_CONFIRMED
    ? '<b>Confirmed.</b> Your unit leader registers you with the council.'
    : '<b>Proposed schedule.</b> Invention Scouts has not confirmed these dates here yet. Check with the council before you register or book travel.';
}

/* ---------- 2. The pathway tracker ---------- */
const PW_KEY = 'yig_pathway_v1';
function pwState() { return yigGet(PW_KEY, { earned: [], plan: {}, updated: null }); }
function pwSave(s) { s.updated = new Date().toISOString(); yigSet(PW_KEY, s); renderPathway(); }
function pwToggle(id) {
  const s = pwState(), at = s.earned.indexOf(id);
  if (at === -1) s.earned.push(id); else s.earned.splice(at, 1);
  pwSave(s);
  const el = byId('pw-' + id); if (el) el.focus();
}
function pwPlan(sel) {
  const s = pwState();
  if (sel.value) s.plan[sel.dataset.badge] = sel.value; else delete s.plan[sel.dataset.badge];
  const id = sel.id;
  pwSave(s);
  const el = byId(id); if (el) el.focus();
}
function pwUseRoute() {
  const s = pwState();
  if (Object.keys(s.plan).length && !window.confirm('Replace the classes you have picked with the sample year?')) return;
  s.plan = {};
  ROUTE.forEach(r => { s.plan[r.badge] = r.date + '|' + r.slot; });
  pwSave(s);
}
function pwReset() {
  if (!window.confirm('Clear your pathway tracker on this device?')) return;
  yigDel(PW_KEY); renderPathway();
}
/* Two picks clash on the same date unless one is AM and the other PM. */
function pwClashes(plan) {
  const ids = Object.keys(plan), out = [];
  ids.forEach((a, i) => ids.slice(i + 1).forEach(b => {
    const [da, sa] = plan[a].split('|'), [db, sb] = plan[b].split('|');
    if (da === db && !(sa !== sb && [sa, sb].every(x => x === 'am' || x === 'pm'))) out.push([a, b, da]);
  }));
  return out;
}
function pwStepDone(p, earned) {
  if (p.project) return earned.indexOf('eagle-project') !== -1;
  return p.badges.filter(b => earned.indexOf(b) !== -1).length >= p.need && (!p.first || earned.indexOf(p.first) !== -1);
}
function renderPathway() {
  const host = byId('pathwaySteps');
  if (!host) return;
  const s = pwState();
  const plan = {};
  // Drop saved picks whose class has since moved, and plans for badges already earned.
  Object.keys(s.plan).forEach(b => { if (s.earned.indexOf(b) === -1 && sessionsFor(b).some(x => x.key === s.plan[b])) plan[b] = s.plan[b]; });
  const clashes = pwClashes(plan);
  const box = (id, label) => '<button class="path-check" id="pw-' + id + '" aria-pressed="' + (s.earned.indexOf(id) !== -1) + '" onclick="pwToggle(\'' + id + '\')"><span class="path-box" aria-hidden="true">✓</span><span class="path-text">' + esc(label) + '</span></button>';
  host.innerHTML = PATHWAY.map((p, i) => {
    const done = pwStepDone(p, s.earned);
    const rows = p.project ? '<li class="pw-row">' + box('eagle-project', 'Proposal approved and project complete') + '</li>'
      : p.badges.map(b => {
        const bad = clashes.some(c => c[0] === b || c[1] === b);
        return '<li class="pw-row' + (bad ? ' clash' : '') + '">' + box(b, badgeById(b).name)
          + (s.earned.indexOf(b) !== -1 ? '<span class="pw-earned">Earned</span>'
            : '<select class="wb-input" id="pws-' + b + '" data-badge="' + b + '" aria-label="Class for ' + esc(badgeById(b).name) + '" onchange="pwPlan(this)"><option value="">Pick a class</option>'
              + sessionsFor(b).map(x => '<option value="' + x.key + '"' + (plan[b] === x.key ? ' selected' : '') + '>' + esc(x.label) + '</option>').join('') + '</select>') + '</li>';
      }).join('');
    return '<div class="pw-step' + (done ? ' done' : '') + '"><div class="rung-head"><div class="rung-num">' + (done ? '✓' : i + 1) + '</div><div><h3>' + esc(p.title) + '</h3><p>' + esc(p.text) + '</p></div></div><ul>' + rows + '</ul></div>';
  }).join('');
  const all = PATHWAY.reduce((a, p) => a.concat(p.badges), []);
  const n = all.filter(b => s.earned.indexOf(b) !== -1).length;
  byId('pwEarned').textContent = n;
  byId('pwPlanned').textContent = Object.keys(plan).length;
  byId('pwSteps').textContent = PATHWAY.filter(p => pwStepDone(p, s.earned)).length + ' of ' + PATHWAY.length;
  byId('pwBar').style.width = Math.round(PATHWAY.filter(p => pwStepDone(p, s.earned)).length / PATHWAY.length * 100) + '%';
  byId('pwWarn').innerHTML = clashes.map(c => '<p><b>Clash on ' + sessionDate(c[2]) + '.</b> ' + esc(badgeById(c[0]).name) + ' and ' + esc(badgeById(c[1]).name) + ' meet at the same time. Move one.</p>').join('');
  const dates = Object.keys(plan).sort((a, b) => plan[a] < plan[b] ? -1 : 1);
  byId('pwCalendar').innerHTML = dates.length ? dates.map(b => { const x = sessionsFor(b).find(y => y.key === plan[b]); return '<li><time>' + esc(x.label) + '</time> ' + kitLink(b) + '</li>'; }).join('')
    : '<li class="pw-empty">Pick classes and your year appears here.</li>';
}
function renderRoute() {
  const host = byId('routeList');
  if (!host) return;
  host.innerHTML = ROUTE.map(r => '<li><time>' + sessionDate(r.date) + (r.slot === 'tba' ? '' : ' · ' + SLOT_TIMES[r.slot].label) + '</time><span>' + kitLink(r.badge) + (r.note ? '<em>' + esc(r.note) + '</em>' : '') + '</span></li>').join('');
  const el = byId('elsewhereList'); if (el) el.innerHTML = ELSEWHERE.map(e => '<li>' + esc(e) + '</li>').join('');
}

/* ---------- 3. Badge kits ---------- */
function clock(min) { const h = Math.floor(min / 60), m = min % 60; return ((h + 11) % 12 + 1) + ':' + String(m).padStart(2, '0'); }
const KIND_LABEL = { talk: 'Talk', do: 'Hands-on', check: 'One Scout at a time', break: 'Break' };
function kitHtml(k) {
  const b = badgeById(k.id);
  const list = a => '<ul>' + a.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>';
  let t = 0;
  const pm = k.length === 'half';
  const rows = k.plan.map(p => {
    const a = clock(510 + t), c = clock(750 + t); t += p[0];
    return '<tr class="k-' + p[4] + '"><td class="kp-time">' + a + (pm ? '<span>' + c + '</span>' : '') + '</td><td class="kp-min">' + p[0] + ' min</td><td><b>' + esc(p[1]) + '</b><span class="kp-kind">' + KIND_LABEL[p[4]] + '</span><p>' + esc(p[2]) + '</p></td></tr>';
  }).join('');
  const pam = k.pamphlet;
  const pamphlet = pam.url
    ? '<p><a href="' + esc(pam.url) + '" target="_blank" rel="noopener">Open the official pamphlet (PDF, ' + esc(pam.printing) + ' printing) ↗</a></p><p class="kit-sub">Read these chapters first</p><ul class="kit-ch">' + pam.chapters.map(c => '<li>' + esc(c[0]) + '<span>p. ' + c[1] + '</span></li>').join('') + '</ul>'
    : '<p>' + esc(pam.note) + '</p>' + (pam.links.length ? '<ul class="kit-ch">' + pam.links.map(l => '<li><a href="' + esc(l[1]) + '" target="_blank" rel="noopener">' + esc(l[0]) + ' ↗</a></li>').join('') + '</ul>' : '');
  return '<details class="kit" id="kit-' + k.id + '" data-by="' + k.by + '" data-subject="' + esc(k.subject) + '">'
    + '<summary><span class="kit-meta"><span class="tag">' + esc(k.subject) + '</span>' + (b.eagle ? '<span class="pill-open">' + (b.eagle === 'option' ? 'Eagle option' : 'Eagle-required') + '</span>' : '') + '<span class="phase-pill">' + BY_NAME[k.by] + '</span></span>'
    + '<span class="kit-title">' + esc(b.name) + '</span><span class="kit-dates">' + esc(sessionsFor(k.id).map(x => x.label).join('; ')) + '</span><span class="ch-open" aria-hidden="true">+</span></summary>'
    + '<div class="kit-body">'
    + '<div class="kit-actions"><a class="path-btn primary" href="slides/' + k.id + '.pptx" download>Download the slides (PowerPoint)</a><a class="path-btn" href="' + esc(b.url) + '" target="_blank" rel="noopener">Current requirements ↗</a><button class="path-btn" type="button" onclick="printKit(\'' + k.id + '\')">⎙ Print this kit</button></div>'
    + '<div class="kit-aims"><p><b>Spark</b>' + esc(k.spark) + '</p><p><b>Citizenship</b>' + esc(k.citizen) + '</p><p><b>Invention link</b>' + esc(k.invent) + '</p></div>'
    + '<div class="kit-cols"><div><h4>Pamphlet details</h4>' + pamphlet + '</div><div><h4>Scouts do before class</h4>' + list(k.before) + '</div><div><h4>Gather</h4>' + list(k.gather) + '</div></div>'
    + '<h4>Session plan <span>' + (k.length === 'half' ? '3 hours. AM start on top, PM start below' : 'Full day, 8:30 to 3:30') + '</span></h4>'
    + '<table class="kit-plan"><thead><tr><th scope="col">Time</th><th scope="col">Length</th><th scope="col">What you do</th></tr></thead><tbody>' + rows + '</tbody></table>'
    + '<div class="kit-after"><h4>Expect these to be unfinished</h4>' + list(k.after) + '<p>Record a partial and tell the Scout how to reach the counselor. Check every item against the current requirements: this plan covers the topics, not the wording.</p></div>'
    + '</div></details>';
}
function renderKits() {
  const host = byId('kitList');
  if (!host) return;
  const subjects = KITS.map(k => k.subject).filter((s, i, a) => a.indexOf(s) === i);
  host.innerHTML = subjects.map(s => '<h3 class="kit-subject" data-subject="' + esc(s) + '">' + esc(s) + '</h3>' + KITS.filter(k => k.subject === s).map(kitHtml).join('')).join('');
}
function filterKits(btn) {
  const by = btn.dataset.by;
  document.querySelectorAll('#kitChips .cei-chip').forEach(c => { c.classList.toggle('on', c === btn); c.setAttribute('aria-pressed', c === btn); });
  document.querySelectorAll('#kitList .kit').forEach(k => { k.hidden = by !== 'all' && k.dataset.by !== by; });
  document.querySelectorAll('#kitList .kit-subject').forEach(h => { h.hidden = !document.querySelector('#kitList .kit[data-subject="' + h.dataset.subject + '"]:not([hidden])'); });
}
function openKit(id) {
  const el = byId('kit-' + id);
  if (!el) return;
  if (el.hidden) filterKits(document.querySelector('#kitChips [data-by="all"]'));
  el.open = true;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  history.replaceState(null, '', '#kit-' + id);
}
function printKit(id) {
  document.body.classList.add('printing-kit');
  const el = byId('kit-' + id); el.classList.add('print-kit');
  window.addEventListener('afterprint', function done() { document.body.classList.remove('printing-kit'); el.classList.remove('print-kit'); window.removeEventListener('afterprint', done); });
  printSection('teach');
}

(function bootBattlebook() {
  renderSchedule(); renderKits(); renderPathway(); renderRoute();
  const n = byId('kitCount'); if (n) n.textContent = KITS.length;
  const d = byId('sessionDayCount'); if (d) d.textContent = SCHEDULE.length;
  const c = byId('trulaskeClassCount'); if (c) c.textContent = SCHEDULE.reduce((a, x) => a + x.classes.filter(y => y.by === 'trulaske').reduce((q, y) => q + (y.sections || y.slots.length), 0), 0);
  const m = /^#kit-([\w-]+)$/.exec(location.hash); if (m) openKit(m[1]);
})();
