/* ============================================================
   SITE — one place for the guidebook's identity, addresses, and dates.
   Everything on the page that names the program, the URL, the email, or
   a "last reviewed" date reads from here (see stampSite in
   assets/js/render.js). To adopt this guidebook for another council,
   start with this file — see ADOPTING.md.
   ============================================================ */
const SITE = {
  name: "The Young Inventor's Guidebook",
  tagline: 'The battle book for Invention Rangers, counselors, and Trulaske students',
  program: 'Invention Scouts',
  council: 'Great Rivers Council, Scouting America',
  councilShort: 'Great Rivers Council',
  partner: 'Center for Entrepreneurship & Innovation, Trulaske College of Business, University of Missouri',
  partnerShort: 'Trulaske CEI',
  brand: 'Invention Scouts × Trulaske CEI',

  /* Permanent address of this page. The canonical tag, share links, the
     calendar feed, and the sitemap all read from here. */
  url: 'https://nfajors.github.io/inventors/',
  repoUrl: 'https://github.com/nfajors/inventors',

  /* Where "I built something", mentor requests, and nominations go.
     Every one of those emails is written to be sent by, or copied to, a
     parent or guardian. Confirm with the Council who receives them
     (plan Section 15) before the guidebook is announced. */
  email: 'cei@missouri.edu',
  phone: '573-882-6688',
  phoneHref: 'tel:+15738826688',
  councilUrl: 'https://greatriversscouting.org/',
  councilPhone: '573-449-2561',
  councilPhoneHref: 'tel:+15734492561',
  /* inventionscouts.org refused connections in October 2026, so the program
     link points at the Invention Campus page until it is back. */
  programUrl: 'https://lakeoftheozarksscoutreservation.org/about/sinquefield-invention-campus/',
  partnerUrl: 'https://business.missouri.edu/centers-institutes/center-entrepreneurship-and-innovation',
  feedbackUrl: null,       // a feedback form; null falls back to an email to `email`

  /* Optional forms. Leave null and the page falls back to a prefilled
     email (with a parent copied) to `email` above. */
  builtUrl: null,          // "I built something" — the self-nomination form for the registry
  mentorUrl: null,         // a mentor-request form
  nominationUrl: null,     // nominate a Scout, a win, or a resource

  /* One sentence used by the share buttons and the printable flyer. */
  shareText: "Teaching a merit badge with Invention Scouts? Session plans, slides, and pamphlet details for 18 badges, plus the 2027 schedule and the pathway to Eagle.",

  /* "Last reviewed" stamps, one per section that carries one.
     ISO dates. Update the date when you re-verify the section. */
  reviewed: {
    badges: '2026-12-22',
    schedule: '2026-12-22',
    kits: '2026-12-22',
    calendar: '2026-10-19',
    resources: '2026-10-19',
    beyond: '2026-10-19',
    ai: '2026-10-19'
  },
  /* When the next scheduled review is due (see EDITORIAL.md). */
  nextReview: '2027-01-15',

  /* Primary navigation. id = section id on the page. Sections that are
     hidden drop out of the menu automatically. `more: true` keeps an item
     out of the top bar (it still appears in the phone menu and the footer). */
  nav: [
    { id: 'schedule', label: 'Schedule' },
    { id: 'pathway', label: 'Pathway to Eagle' },
    { id: 'teach', label: 'Badge kits', more: true },
    { id: 'mentors', label: 'For mentors' },
    { id: 'scouts', label: 'For Scouts' },
    { id: 'stages', label: 'Stages', more: true },
    { id: 'path', label: 'My Path', more: true },
    { id: 'notebook', label: 'Notebook' },
    { id: 'ladder', label: 'Ladder', more: true },
    { id: 'badges', label: 'Badge map', more: true },
    { id: 'howto', label: 'Playbook' },
    { id: 'challenges', label: 'Challenges' },
    { id: 'calendar', label: 'Events', more: true },
    { id: 'tools', label: 'Workbench', more: true },
    { id: 'ai', label: 'AI', more: true },
    { id: 'resources', label: 'Resources', more: true },
    { id: 'glossary', label: 'Glossary', more: true },
    { id: 'beyond', label: 'Beyond', more: true },
    { id: 'inventors', label: 'Inventors', more: true },
    { id: 'people', label: 'People', more: true },
    { id: 'safety', label: 'Safety' }
  ]
};
