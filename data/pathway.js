/* ============================================================
   THE INVENTION PATHWAY TO EAGLE — from the 2027 Operating Plan.
   Read by assets/js/battlebook.js (the pathway tracker).
   PATHWAY fields: id, title, text, badges (data/kits.js ids), need (how
   many to earn; the tracker marks the step done at that number), project:
   true for the step that is not a badge.
   ELSEWHERE: Eagle-required badges the 2027 Saturdays do not teach.
   Source for the 13 required and 21 total: Scouting America's
   Eagle-required page and 2026 program update (Citizenship in Society was
   discontinued February 27, 2026). Re-check each semester.
   ROUTE: one worked example, a class per half day, with no clashes.
   scripts/check-site.mjs verifies every stop against data/schedule.js.
   ============================================================ */
const EAGLE_TOTALS = { required: 13, total: 21 };
const PATHWAY = [
  { id: 'make', title: 'Make', need: 2, text: 'Pick two or three. Learn a tool you can build with.',
    badges: ['artificial-intelligence', 'digital-technology', 'cybersecurity', 'programming', 'model-design'] },
  { id: 'invent', title: 'Invent', need: 1, text: 'Turn a problem you care about into a working model, and plan an Eagle project with it.',
    badges: ['inventing'] },
  { id: 'business', title: 'Build the business', need: 2, first: 'entrepreneurship', text: 'Entrepreneurship, plus Salesmanship or American Business.',
    badges: ['entrepreneurship', 'salesmanship', 'american-business'] },
  { id: 'eagle', title: 'Eagle-required', need: 9, text: 'Communication and Personal Management with Trulaske. The rest with Invention Scouts.',
    badges: ['communication', 'personal-management', 'sustainability', 'citizenship-nation', 'citizenship-world', 'personal-fitness', 'cooking', 'emergency-preparedness', 'first-aid'] },
  { id: 'project', title: 'Eagle project', need: 1, project: true, badges: [],
    text: 'Tie it to an invention and plan it in the Sep 4 class. It must help a school, a religious institution, or your community, not Scouting, and the proposal must be approved before you start.' }
];
const ELSEWHERE = ['Citizenship in the Community', 'Family Life', 'Camping', 'Swimming, Hiking, or Cycling'];
const ROUTE = [
  { date: '2027-01-09', slot: 'tba', badge: 'sustainability' },
  { date: '2027-02-06', slot: 'am', badge: 'entrepreneurship' },
  { date: '2027-02-06', slot: 'pm', badge: 'citizenship-world' },
  { date: '2027-03-06', slot: 'am', badge: 'artificial-intelligence' },
  { date: '2027-03-06', slot: 'pm', badge: 'citizenship-nation' },
  { date: '2027-05-01', slot: 'am', badge: 'personal-fitness', note: 'Finish 12 weeks later, on July 24' },
  { date: '2027-05-01', slot: 'pm', badge: 'programming' },
  { date: '2027-06-05', slot: 'full', badge: 'cooking' },
  { date: '2027-08-07', slot: 'am', badge: 'emergency-preparedness', note: 'Stays a partial until First Aid is done' },
  { date: '2027-08-07', slot: 'pm', badge: 'model-design' },
  { date: '2027-09-04', slot: 'full', badge: 'inventing', note: 'Start your 13-week budget by today' },
  { date: '2027-10-02', slot: 'full', badge: 'first-aid' },
  { date: '2027-11-06', slot: 'am', badge: 'american-business' },
  { date: '2027-12-04', slot: 'pm', badge: 'personal-management', note: 'Bring your finished 13-week budget' }
];
