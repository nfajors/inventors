#!/usr/bin/env node
/* Builds one PowerPoint deck per badge kit: slides/<id>.pptx, from
   data/kits.js. Every block of the session plan becomes a slide, and the
   counselor text becomes the speaker notes, so the page and the slides
   cannot drift apart. Re-run after editing data/kits.js.
   Needs pptxgenjs once (the site itself needs nothing installed):
     npm install --no-save pptxgenjs@4.0.1
     node scripts/build-slides.mjs            all decks
     node scripts/build-slides.mjs inventing  one deck */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const root = path.resolve(new URL('.', import.meta.url).pathname, '..');
const require = createRequire(process.env.PPTX_MODULES ? path.join(process.env.PPTX_MODULES, 'x.js') : import.meta.url);
const Pptx = require('pptxgenjs');
const JSZip = createRequire(require.resolve('pptxgenjs'))('jszip');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const { SITE, KITS, BADGES } = new Function(['site', 'badges', 'kits'].map(f => read(`data/${f}.js`)).join('\n') + '\nreturn { SITE, KITS, BADGES };')();

/* Same colors as assets/css/guidebook.css. */
const COLORS = { dk1: '13233A', lt1: 'FFFFFF', dk2: '3D4C60', lt2: 'EDF1F5', accent1: 'F7941D', accent2: 'FDE9D0', accent3: '13233A', accent4: '3D4C60', accent5: 'C96F0A', accent6: '8A96A5', hlink: '13233A', folHlink: '3D4C60' };
const W = 13.33, H = 7.5, M = 0.7;

async function build(kit) {
  const badge = BADGES.find(b => b.id === kit.id);
  const name = kit.deckTitle || badge.name;
  const pres = new Pptx();
  pres.layout = 'LAYOUT_WIDE';
  pres.title = name + ' merit badge';
  pres.author = 'Invention Scouts and Trulaske CEI';
  pres.theme = { headFontFace: 'Cambria', bodyFontFace: 'Calibri' };
  const C = pres.SchemeColor;
  const ph = (n, type, x, y, w, h, o) => ({ placeholder: { options: { name: n, type, x, y, w, h, margin: 0, ...o }, text: '' } });
  const num = color => ({ x: W - M - 0.8, y: H - 0.55, w: 0.8, h: 0.3, align: 'right', fontSize: 11, color, margin: 0 });
  const foot = color => ({ text: { text: name + ' · Invention Scouts × Trulaske', options: { x: M, y: H - 0.55, w: 8, h: 0.3, fontSize: 11, color, margin: 0, isTextBox: true } } });
  pres.defineSlideMaster({ title: 'Title', background: { color: C.text1 }, objects: [
    ph('title', 'title', M, 2.0, 10.6, 2.3, { fontSize: 60, bold: true, color: C.background1, valign: 'bottom', align: 'left' }),
    ph('body', 'body', M, 4.6, 9.5, 1.3, { fontSize: 24, color: C.background2, valign: 'top' })] });
  pres.defineSlideMaster({ title: 'Content', background: { color: C.background1 }, slideNumber: num(C.text2), objects: [
    ph('title', 'title', M, 0.55, W - 2 * M, 0.9, { fontSize: 38, bold: true, color: C.text1, valign: 'middle', align: 'left' }), foot(C.text2)] });
  pres.defineSlideMaster({ title: 'Activity', background: { color: C.background1 }, slideNumber: num(C.text2), objects: [
    { rect: { x: 0, y: 0, w: 4.7, h: H, fill: { color: C.text1 } } },
    ph('title', 'title', M, 1.3, 3.6, 2.6, { fontSize: 36, bold: true, color: C.background1, valign: 'top', align: 'left' })] });
  pres.defineSlideMaster({ title: 'Break', background: { color: C.accent1 }, objects: [
    ph('title', 'title', M, 2.1, W - 2 * M, 1.7, { fontSize: 80, bold: true, color: C.text1, valign: 'bottom', align: 'left' }),
    ph('body', 'body', M, 4.1, 9, 1, { fontSize: 28, color: C.text1, valign: 'top' })] });

  const text = (s, t, x, y, w, h, o) => s.addText(t, { x, y, w, h, margin: 0, isTextBox: true, color: C.text1, valign: 'top', ...o });
  const card = (s, x, y, w, h, color) => s.addShape(pres.ShapeType.rect, { x, y, w, h, fill: { color } });
  const dot = (s, n, x, y) => s.addText(String(n), { shape: pres.ShapeType.ellipse, x, y, w: 0.55, h: 0.55, margin: 0, align: 'center', valign: 'middle', fontSize: 18, bold: true, color: C.text1, fill: { color: C.accent1 } });

  // Title
  let s = pres.addSlide({ masterName: 'Title' });
  s.addText(name, { placeholder: 'title' });
  s.addText(kit.spark, { placeholder: 'body' });
  text(s, 'Merit badge class · Invention Scouts × Trulaske', M, 0.7, 9, 0.4, { fontSize: 16, color: C.accent1, bold: true });
  s.addNotes('BEFORE YOU TEACH\nOpen the current requirements at ' + badge.url + ' and match each activity to a requirement. This deck covers the topics; the official page has the wording.\nAdd your name and one story of your own to this slide.\n\nBRING\n- ' + kit.gather.join('\n- ') + '\n\nSCOUTS DID BEFORE CLASS\n- ' + kit.before.join('\n- '));

  // Two aims
  s = pres.addSlide({ masterName: 'Content' });
  s.addText('Why this badge matters', { placeholder: 'title' });
  [['To other people', kit.citizen, C.accent2], ['To your invention', kit.invent, C.background2]].forEach((c, i) => {
    const w = 5.8, x = M + i * (w + 0.33);
    card(s, x, 1.9, w, 4.3, c[2]);
    text(s, c[0], x + 0.45, 2.3, w - 0.9, 0.5, { fontSize: 20, bold: true });
    text(s, c[1], x + 0.45, 3.0, w - 0.9, 2.9, { fontSize: 24 });
  });
  s.addNotes('Every class has two aims: build citizenship, and spark interest in something new. Ask one Scout to add an example of each.');

  // Today
  s = pres.addSlide({ masterName: 'Content' });
  s.addText('What we do today', { placeholder: 'title' });
  const rows = Math.ceil(kit.plan.length / 2), rh = Math.min(0.85, 4.9 / rows);
  kit.plan.forEach((p, i) => {
    const x = M + Math.floor(i / rows) * 6.15, y = 1.8 + (i % rows) * rh, brk = p[4] === 'break';
    s.addText(p[0] + ' min', { shape: pres.ShapeType.roundRect, rectRadius: 0.08, x, y, w: 1.05, h: 0.5, margin: 0, align: 'center', valign: 'middle', fontSize: 15, bold: true, color: C.text1, fill: { color: brk ? C.background2 : p[4] === 'talk' ? C.accent2 : C.accent1 } });
    text(s, p[1], x + 1.25, y, 4.6, 0.5, { fontSize: 19, valign: 'middle', color: brk ? C.text2 : C.text1 });
  });
  s.addNotes('Hands-on parts are in orange. ' + (kit.length === 'half' ? 'AM classes start at 8:30 and PM classes at 12:30.' : 'The day runs 8:30 to 3:30 with lunch at 11:30.') + ' Tell Scouts that most people leave with a partial, and that this is normal.');

  // One slide per block; the last block becomes the closing slide.
  const last = kit.plan[kit.plan.length - 1];
  for (const [min, title, notes, bullets, kind] of kit.plan.slice(0, -1)) {
    const n = bullets.length;
    if (kind === 'break') {
      s = pres.addSlide({ masterName: 'Break' });
      s.addText(title, { placeholder: 'title' });
      s.addText(title.startsWith('Lunch') ? 'Back at 12:30' : min + ' minutes', { placeholder: 'body' });
      if (n) text(s, bullets.map((b, i) => ({ text: b, options: { bullet: true, breakLine: i < n - 1 } })), M, 5.0, 9, 1.6, { fontSize: 20, paraSpaceAfter: 6 });
    } else if (kind === 'talk') {
      s = pres.addSlide({ masterName: 'Content' });
      s.addText(title, { placeholder: 'title' });
      const cols = n === 3 ? 3 : 2;
      const cw = (W - 2 * M - 0.3 * (cols - 1)) / cols, rs = Math.ceil(n / cols), ch = (4.7 - 0.3 * (rs - 1)) / rs;
      bullets.forEach((b, i) => {
        const wide = n === 5 && i === 4;
        const x = M + (i % cols) * (cw + 0.3), y = 1.8 + Math.floor(i / cols) * (ch + 0.3), w = wide ? W - 2 * M : cw;
        card(s, x, y, w, ch, i === n - 1 ? C.accent2 : C.background2);
        text(s, b, x + 0.4, y + 0.15, w - 0.8, ch - 0.3, { fontSize: n >= 5 ? 22 : 26, valign: 'middle' });
      });
    } else {
      s = pres.addSlide({ masterName: 'Activity' });
      s.addText(title, { placeholder: 'title' });
      text(s, kind === 'check' ? 'One at a time' : 'Hands-on', M, 0.7, 3.6, 0.4, { fontSize: 16, bold: true, color: C.accent1 });
      text(s, [{ text: String(min), options: { fontSize: 72, bold: true, breakLine: true } }, { text: 'minutes', options: { fontSize: 20 } }], M, 4.6, 3.6, 2.0, { color: C.background1, valign: 'bottom' });
      const step = Math.min(1.35, 5.8 / n), top = (H - step * n) / 2;
      bullets.forEach((b, i) => {
        dot(s, i + 1, 5.4, top + i * step + (step - 0.55) / 2);
        text(s, b, 6.25, top + i * step, W - M - 6.25, step, { fontSize: 24, valign: 'middle' });
      });
    }
    s.addNotes(min + ' minutes\n' + notes);
  }

  // Close
  s = pres.addSlide({ masterName: 'Content' });
  s.addText(last[1], { placeholder: 'title' });
  card(s, M, 1.8, 7.2, 4.6, C.background2);
  text(s, 'Before you go', M + 0.45, 2.15, 6.3, 0.5, { fontSize: 20, bold: true });
  text(s, last[3].map((a, i) => ({ text: a, options: { bullet: true, breakLine: i < last[3].length - 1 } })), M + 0.45, 2.9, 6.3, 3.3, { fontSize: 24, paraSpaceAfter: 8 });
  card(s, 8.2, 1.8, W - M - 8.2, 4.6, C.accent2);
  text(s, 'Next on your pathway', 8.6, 2.15, 3.7, 0.5, { fontSize: 20, bold: true });
  text(s, 'Track your badges and pick your next class in the guidebook.', 8.6, 2.8, 3.7, 1.5, { fontSize: 20 });
  s.addText([{ text: SITE.url.replace(/^https:\/\/|\/$/g, ''), options: { hyperlink: { url: SITE.url + '#pathway' } } }], { x: 8.6, y: 4.6, w: 3.8, h: 0.5, margin: 0, fontSize: 18, bold: true, isTextBox: true, color: C.text1 });
  s.addNotes(last[0] + ' minutes\n' + last[2] + '\n\nOFTEN UNFINISHED\n- ' + kit.after.join('\n- ') + '\n\nOnly a registered counselor approved for this badge can sign off. Record what each Scout finished, and give every Scout with open items a way to reach the counselor through a parent or leader.');

  const file = path.join(root, 'slides', kit.id + '.pptx');
  const zip = await JSZip.loadAsync(await pres.write({ outputType: 'nodebuffer' }));
  for (const f of Object.keys(zip.files).filter(f => /^ppt\/theme\/theme\d+\.xml$/.test(f))) {
    const xml = await zip.file(f).async('string');
    zip.file(f, xml.replace(/<a:clrScheme[\s\S]*?<\/a:clrScheme>/, '<a:clrScheme name="Invention Scouts">' + Object.entries(COLORS).map(([k, v]) => `<a:${k}><a:srgbClr val="${v}"/></a:${k}>`).join('') + '</a:clrScheme>'));
  }
  // Folder entries in the ZIP can stop cloud services from opening the deck.
  for (const f of Object.keys(zip.files)) if (zip.files[f].dir) delete zip.files[f];
  fs.writeFileSync(file, await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' }));
  return kit.id;
}
fs.mkdirSync(path.join(root, 'slides'), { recursive: true });
const only = process.argv.slice(2);
const done = [];
for (const k of KITS.filter(k => !only.length || only.includes(k.id))) done.push(await build(k));
console.log('slides: ' + done.length + ' deck(s) — ' + done.join(', '));
