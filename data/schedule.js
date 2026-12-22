/* ============================================================
   SCHEDULE — the 2027 merit badge Saturdays, from the 2027 Operating
   Plan (draft for discussion, December 2026). Drives the Schedule
   section, the class dates on every badge kit, the pathway tracker, and
   calendar.ics.
   SCHEDULE_CONFIRMED: leave false until Invention Scouts finalizes the
   schedule. While it is false the page says "proposed" and no date goes
   into the calendar feed. Set it to true and run
   node scripts/build-ics.mjs to publish the dates.
   Fields:
     date     YYYY-MM-DD
     label    optional: 'Full day', 'Make-up day'
     cap      optional: most Scouts per class
     classes  { badge, by, slots, title?, sections? }
              badge   a data/kits.js id
              by      'scouts' (Invention Scouts) or 'trulaske'
              slots   ['am'], ['pm'], ['am','pm'] (taught twice),
                      ['full'], or ['tba'] when no time is given
              sections  how many identical classes run at once (default 1)
   ============================================================ */
const SCHEDULE_CONFIRMED = false;
const SLOT_TIMES = {
  am: { label: 'AM', time: '8:30–11:30' },
  pm: { label: 'PM', time: '12:30–3:30' },
  full: { label: 'Full day', time: '8:30–3:30, lunch at 11:30' },
  tba: { label: 'Time to be set', time: '' }
};
const SCHEDULE = [
  { date: '2027-01-09', classes: [
    { badge: 'sustainability', by: 'scouts', slots: ['tba'] }] },
  { date: '2027-02-06', classes: [
    { badge: 'citizenship-world', by: 'scouts', slots: ['am', 'pm'] },
    { badge: 'entrepreneurship', by: 'trulaske', slots: ['am'] },
    { badge: 'salesmanship', by: 'trulaske', slots: ['pm'] }] },
  { date: '2027-03-06', classes: [
    { badge: 'citizenship-nation', by: 'scouts', slots: ['am', 'pm'] },
    { badge: 'artificial-intelligence', by: 'trulaske', slots: ['am'] },
    { badge: 'digital-technology', by: 'trulaske', slots: ['pm'] }] },
  { date: '2027-05-01', classes: [
    { badge: 'personal-fitness', by: 'scouts', slots: ['am', 'pm'] },
    { badge: 'cybersecurity', by: 'trulaske', slots: ['am'] },
    { badge: 'programming', by: 'trulaske', slots: ['pm'] }] },
  { date: '2027-06-05', label: 'Full day', classes: [
    { badge: 'cooking', by: 'scouts', slots: ['full'] },
    { badge: 'communication', by: 'trulaske', slots: ['full'] }] },
  { date: '2027-08-07', classes: [
    { badge: 'emergency-preparedness', by: 'scouts', slots: ['am', 'pm'] },
    { badge: 'model-design', by: 'trulaske', slots: ['am', 'pm'] }] },
  { date: '2027-09-04', label: 'Full day', classes: [
    { badge: 'inventing', by: 'trulaske', slots: ['full'], sections: 2, title: 'Inventing with Eagle project planning' }] },
  { date: '2027-10-02', label: 'Full day', classes: [
    { badge: 'first-aid', by: 'scouts', slots: ['full'] },
    { badge: 'communication', by: 'trulaske', slots: ['full'] }] },
  { date: '2027-11-06', classes: [
    { badge: 'sustainability', by: 'scouts', slots: ['am', 'pm'] },
    { badge: 'american-business', by: 'trulaske', slots: ['am', 'pm'] }] },
  { date: '2027-12-04', label: 'Make-up day', cap: 6, classes: [
    { badge: 'citizenship-world', by: 'scouts', slots: ['am', 'pm'] },
    { badge: 'citizenship-nation', by: 'scouts', slots: ['am', 'pm'] },
    { badge: 'emergency-preparedness', by: 'scouts', slots: ['am', 'pm'] },
    { badge: 'entrepreneurship', by: 'trulaske', slots: ['am'] },
    { badge: 'salesmanship', by: 'trulaske', slots: ['am'] },
    { badge: 'artificial-intelligence', by: 'trulaske', slots: ['am'] },
    { badge: 'digital-technology', by: 'trulaske', slots: ['pm'] },
    { badge: 'programming', by: 'trulaske', slots: ['pm'] },
    { badge: 'personal-management', by: 'trulaske', slots: ['pm'] }] }
];
