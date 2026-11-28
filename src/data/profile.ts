/*
  All personal content lives here, separate from layout.
  The journey and hero are real. Entries marked "Placeholder" are sample copy
  that must be replaced before anything goes live.
*/

export const isPlaceholder = true;

export const profile = {
  name: 'Daryl Tan',
  // The hero sentence. Words in `redacted` are covered on first load, then revealed.
  hero: {
    before: 'Cyber security engineer focused on penetration testing. I taught economics for ten years before I started',
    redacted: 'breaking into systems',
    after: 'for a living.',
  },
  now: [
    'I am a cyber security engineer with Assurity, forward deployed to Singpass, where my work centres on penetration testing.',
    'Placeholder: what you are learning right now, and the kind of role or collaboration you are looking for next.',
  ],
  email: 'me@thedaryltan.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/thedaryltan' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/thedaryltan' },
  ],
};

export type JourneyEntry = {
  period: string;
  organisation: string;
  role: string;
  summary: string;
  proof?: { label: string; href: string };
};

// Newest first. Real history from Daryl (28 Nov 2026); exact dates still to come.
export const journey: JourneyEntry[] = [
  {
    period: 'Now',
    organisation: 'Assurity Pte Ltd',
    role: 'Cyber security engineer, penetration testing',
    summary:
      'Forward deployed to Singpass, Singapore’s national digital identity platform, focusing on penetration testing.',
  },
  {
    period: '1.5 years',
    organisation: 'Singtel',
    role: 'Managed security services',
    summary:
      'Provided managed security services to clients, specialising in Akamai web application firewall (WAF) solutions.',
  },
  {
    period: 'The switch',
    organisation: 'Red Alpha',
    role: 'Career conversion into cyber security',
    summary: 'After a decade in the classroom, retrained through Red Alpha’s career conversion programme.',
  },
  {
    period: '10 years',
    organisation: 'Singapore junior colleges',
    role: 'Economics teacher',
    summary:
      'Taught economics to junior college students for ten years: explaining complex systems so that people can act on them.',
  },
];

export type WorkItem = {
  title: string;
  problem: string;
  part: string;
  outcome: string;
  href?: string;
};

export const work: WorkItem[] = [
  {
    title: 'Project name',
    problem: 'Placeholder: the problem, in one sentence.',
    part: 'Placeholder: what you did.',
    outcome: 'Placeholder: what changed because of it.',
    href: '#',
  },
  {
    title: 'Project name',
    problem: 'Placeholder: the problem, in one sentence.',
    part: 'Placeholder: what you did.',
    outcome: 'Placeholder: what changed because of it.',
  },
  {
    title: 'This website',
    problem: 'A personal site that is fast, private by default and safe to run.',
    part: 'Built with Astro, deployed by a GitHub Actions pipeline that tests and scans every change before it reaches Hostinger.',
    outcome: 'No server-side code, no trackers, strict security headers.',
    href: 'https://github.com/thedaryltan/thedaryltan',
  },
];

export type Credential = {
  code: string;
  name: string;
  issuer: string;
  /** Month and year earned, e.g. "Mar 2024". To be taken from Daryl's LinkedIn. */
  earned?: string;
  /** Public verification link, e.g. the Credly badge page. */
  verifyUrl?: string;
  /** Daryl's own earned badge image, saved under public/badges/. */
  badge?: string;
};

// From Daryl's LinkedIn (28 Nov 2026). Credential IDs are deliberately not published.
// Verification links and badge images still to come.
export const credentials: Credential[] = [
  { code: 'OSED', name: 'OffSec Exploit Developer', issuer: 'OffSec', earned: 'Dec 2025' },
  {
    code: 'OSCP+',
    name: 'OffSec Certified Professional+',
    issuer: 'OffSec',
    earned: 'Apr 2025, valid to Apr 2028',
  },
  { code: 'OSCP', name: 'OffSec Certified Professional', issuer: 'OffSec', earned: 'Apr 2025' },
  {
    code: 'GCIH',
    name: 'GIAC Certified Incident Handler',
    issuer: 'GIAC',
    earned: 'Jul 2024, valid to Jul 2028',
  },
];

// Smaller items, listed without badges. Newest first.
export const alsoNoted: { title: string; detail: string }[] = [
  { title: 'FIRST CVSS v3.1 Certificate', detail: 'FIRST, Feb 2026' },
  { title: 'TISC 2025 participant', detail: 'Centre for Strategic Infocomm Technologies, Oct 2025' },
  { title: 'Global OSINT Search Party CTF contestant', detail: 'Nov 2024' },
  { title: 'GIAC Advisory Board member', detail: 'GIAC, since Jul 2024' },
];

export const principles: { title: string; body: string }[] = [
  {
    title: 'Placeholder principle',
    body: 'One or two sentences in your own voice about how you work with teams.',
  },
  {
    title: 'Placeholder principle',
    body: 'For example: explain the risk in the business’s terms, not the scanner’s.',
  },
];
