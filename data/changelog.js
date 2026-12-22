/* ============================================================
   WHAT'S NEW + NEW BADGES — read by assets/js/features.js.
   EDITING: add a line at the top of CHANGELOG whenever the guidebook
   changes. Newest first. Dates are ISO (YYYY-MM-DD). The footer
   "Updated …" stamp and the What's New strip both read from it.
   ============================================================ */
const CHANGELOG = [
  { date: '2026-12-22', text: 'The guidebook is now the battle book for Invention Rangers, counselors, and Trulaske students: the proposed <a href="#schedule">2027 schedule</a>, a <a href="#pathway">pathway tracker to Eagle</a>, and a <a href="#teach">kit for each of 18 badges</a> with pamphlet details, a session plan, and slides. Everything for Scouts is still here, under <a href="#scouts">For Scouts</a>.' },
  { date: '2026-10-19', text: 'First edition, for review: the four stages, an <a href="#notebook">Inventor\'s Notebook</a> that saves on your device, the pilot <a href="#ladder">Young Inventor Ladder</a>, the <a href="#badges">badge and arena map</a>, nine patrol challenges, and a Playbook of the questions every young inventor asks.' }
];

/* Resources added recently, by exact card title -> ISO date.
   Anything dated within the last 45 days gets a NEW badge automatically. */
const RESOURCE_ADDED = {};
