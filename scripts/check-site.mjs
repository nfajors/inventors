#!/usr/bin/env node
/* Consistency check: the static <head> tags, robots.txt, and sitemap.xml must
   all carry the same permanent address as SITE.url in data/site.js, and every
   id one data file uses from another (stage resources, stage badges, ladder
   badges, door contacts) must exist. Run: node scripts/check-site.mjs */
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve(new URL('.', import.meta.url).pathname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const files = ['site', 'stages', 'resources', 'badges', 'kits', 'schedule', 'pathway', 'ladder', 'challenges', 'opportunities', 'glossary', 'contacts', 'beyond', 'inventors', 'stories', 'wins', 'prompts', 'knowledge', 'spotlight', 'changelog'].map(f => `data/${f}.js`);
const D = new Function(files.map(read).join('\n') + '\nreturn { SITE, STAGES, PATH_STEPS, RESOURCES, BADGES, KITS, SCHEDULE, SLOT_TIMES, PATHWAY, ROUTE, ARENAS, LADDER, CHALLENGES, OPPORTUNITIES, GLOSSARY, CONTACTS, DOORS, BEYOND, INVENTORS, STORIES, WINS, STUDIO_PROMPTS, CHANGELOG };')();
const html = read('index.html');
const problems = [];
const expect = (cond, msg) => { if (!cond) problems.push(msg); };

const url = D.SITE.url;
expect(/\/$/.test(url), 'SITE.url should end with a slash');
expect(html.includes(`<link rel="canonical" href="${url}" />`), `canonical tag does not match SITE.url (${url})`);
expect(html.includes(`<meta property="og:url" content="${url}" />`), 'og:url does not match SITE.url');
expect(html.includes(`"url": "${url}"`), 'JSON-LD url does not match SITE.url');
expect(read('robots.txt').includes(`Sitemap: ${url}sitemap.xml`), 'robots.txt sitemap line does not match SITE.url');
expect(read('sitemap.xml').includes(`<loc>${url}</loc>`), 'sitemap.xml loc does not match SITE.url');
expect(!/googletagmanager|gtag\(/.test(html), 'an analytics tag is in index.html; see docs/PRIVACY.md before adding one');

const unique = (list, label) => { const s = new Set(list.map(x => x.id)); expect(s.size === list.length, `duplicate ${label} ids`); return s; };
const res = unique(D.RESOURCES, 'resource'), badges = unique(D.BADGES, 'badge'), contacts = unique(D.CONTACTS, 'contact');
unique(D.CHALLENGES, 'challenge');
for (const s of D.STAGES) {
  for (const id of s.resources) expect(res.has(id), `stage ${s.n} references unknown resource "${id}"`);
  for (const id of s.badges || []) expect(badges.has(id), `stage ${s.n} references unknown badge "${id}"`);
  if (s.n > 0) expect((D.PATH_STEPS[s.n] || []).length > 0, `stage ${s.n} has no PATH_STEPS`);
}
for (const r of D.RESOURCES) expect(r.who && r.cost && r.time, `resource "${r.id}" is missing who/cost/time`);
for (const b of D.BADGES) expect(/^https:\/\//.test(b.url) && b.stages.length, `badge "${b.id}" needs a url and stages`);
const reqIds = new Set();
for (const r of D.LADDER) {
  if (r.badge) expect(badges.has(r.badge), `ladder rung "${r.id}" references unknown badge "${r.badge}"`);
  for (const q of r.reqs) { expect(!reqIds.has(q.id), `duplicate ladder requirement id "${q.id}"`); reqIds.add(q.id); }
}
for (const d of D.DOORS) for (const id of d.contacts) expect(contacts.has(id), `door "${d.id}" references unknown contact "${id}"`);
// The battle book: every class has a kit, every kit fits its class time and has slides.
const kits = unique(D.KITS, 'kit');
const taught = new Set();
let trulaske = 0;
for (const k of D.KITS) {
  expect(badges.has(k.id), `kit "${k.id}" has no badge in data/badges.js`);
  const total = k.plan.reduce((a, p) => a + p[0], 0), want = k.length === 'half' ? 180 : 420;
  expect(total === want, `kit "${k.id}" plans ${total} minutes, not ${want}`);
  if (k.length === 'full') { let t = 0; const lunch = k.plan.find(p => { if (/^Lunch/.test(p[1])) return true; t += p[0]; return false; }); expect(lunch && t === 180 && lunch[0] === 60, `kit "${k.id}" does not break for lunch 11:30 to 12:30`); }
  expect(fs.existsSync(path.join(root, 'slides', k.id + '.pptx')), `kit "${k.id}" has no slides; run node scripts/build-slides.mjs`);
}
for (const d of D.SCHEDULE) {
  expect(new Date(d.date + 'T12:00:00Z').getUTCDay() === 6, `${d.date} is not a Saturday`);
  for (const c of d.classes) {
    taught.add(c.badge);
    expect(kits.has(c.badge), `class "${c.badge}" on ${d.date} has no kit`);
    const k = D.KITS.find(x => x.id === c.badge);
    if (k) {
      expect(k.by === c.by, `"${c.badge}" on ${d.date} and its kit disagree on who teaches it`);
      expect(c.slots.every(s => D.SLOT_TIMES[s] && (s === 'tba' || (s === 'full') === (k.length === 'full'))), `"${c.badge}" on ${d.date} and its kit disagree on length`);
    }
    if (c.by === 'trulaske') trulaske += c.sections || c.slots.length;
  }
}
for (const k of D.KITS) expect(taught.has(k.id), `kit "${k.id}" is not on the schedule`);
for (const p of D.PATHWAY) for (const b of p.badges) expect(kits.has(b), `pathway step "${p.id}" references unknown kit "${b}"`);
const seen = {};
for (const r of D.ROUTE) {
  const day = D.SCHEDULE.find(d => d.date === r.date);
  expect(day && day.classes.some(c => c.badge === r.badge && c.slots.includes(r.slot)), `sample year: no ${r.badge} class on ${r.date} ${r.slot}`);
  const used = seen[r.date] = seen[r.date] || [];
  expect(!used.length || (used.length === 1 && used[0] !== r.slot && [used[0], r.slot].every(s => s === 'am' || s === 'pm')), `sample year: two classes clash on ${r.date}`);
  used.push(r.slot);
}
const names = new Set();
for (const o of D.OPPORTUNITIES) {
  expect(!names.has(o.name), `duplicate calendar entry "${o.name}"`); names.add(o.name);
  expect(['tbd', 'rolling', 'annual', 'dated'].includes(o.cycle), `calendar entry "${o.name}" has an unknown cycle`);
  if (o.cycle === 'tbd') expect(o.season, `calendar entry "${o.name}" is tbd but has no season text`);
  if (o.cycle === 'annual') expect(o.opens && o.closes, `calendar entry "${o.name}" has no opens/closes`);
  if (o.cycle === 'dated') expect(o.closesOn && o.confirmed, `calendar entry "${o.name}" is dated but not confirmed`);
}
expect(D.GLOSSARY.some(g => g.start), 'no glossary term is marked start: true');
for (const d of Object.values(D.SITE.reviewed)) expect(/^\d{4}-\d{2}-\d{2}$/.test(d), `bad reviewed date ${d}`);
for (const n of D.SITE.nav) expect(html.includes(`id="${n.id}"`), `nav item "${n.id}" has no section in index.html`);
for (const c of D.CHANGELOG) expect(/^\d{4}-\d{2}-\d{2}$/.test(c.date), `bad changelog date ${c.date}`);

if (problems.length) { console.error('check-site: ' + problems.length + ' problem(s)\n - ' + problems.join('\n - ')); process.exit(1); }
console.log(`check-site: ok (${D.RESOURCES.length} resources, ${D.BADGES.length} badges, ${D.KITS.length} kits, ${D.SCHEDULE.length} Saturdays, ${trulaske} Trulaske classes, ${D.CHALLENGES.length} challenges, ${D.OPPORTUNITIES.length} calendar entries, ${D.GLOSSARY.length} glossary terms, url ${url})`);
