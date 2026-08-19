/**
 * Centralized registry of OFFICIAL government resources.
 *
 * IMPORTANT: Every link here must point to a genuine official government domain.
 * `lastVerified` records when a human last confirmed the URL. Administrators
 * should update these centrally when government websites change — no link is
 * hard-coded anywhere else in the app.
 *
 * We deliberately do NOT claim any integration with these portals. We only
 * route the citizen to the official site to submit themselves.
 */

export interface OfficialLink {
  id: string;
  name: string;
  description: string;
  url: string;
  authority: string;
  /** 'central' | a state name | 'all'. */
  scope: string;
  lastVerified: string; // ISO date
  active: boolean;
}

export const OFFICIAL_LINKS: OfficialLink[] = [
  {
    id: 'cpgrams',
    name: 'CPGRAMS — Public Grievance Portal',
    description:
      'Government of India Centralised Public Grievance Redress and Monitoring System.',
    url: 'https://pgportal.gov.in/',
    authority: 'Department of Administrative Reforms & Public Grievances (DARPG)',
    scope: 'central',
    lastVerified: '2026-08-19',
    active: true,
  },
  {
    id: 'cpgrams_status',
    name: 'CPGRAMS — Track your grievance',
    description: 'Check the status of a grievance already registered on CPGRAMS.',
    url: 'https://pgportal.gov.in/Status',
    authority: 'DARPG',
    scope: 'central',
    lastVerified: '2026-08-19',
    active: true,
  },
  {
    id: 'india_gov',
    name: 'National Government Services Portal',
    description: 'Directory of government services across India.',
    url: 'https://services.india.gov.in/',
    authority: 'National Informatics Centre',
    scope: 'central',
    lastVerified: '2026-08-19',
    active: true,
  },
  {
    id: 'consumer_helpline',
    name: 'National Consumer Helpline',
    description: 'For grievances against private companies / consumer matters.',
    url: 'https://consumerhelpline.gov.in/',
    authority: 'Department of Consumer Affairs',
    scope: 'central',
    lastVerified: '2026-08-19',
    active: true,
  },
  {
    id: 'pension_cpengrams',
    name: 'Pension Grievance Portal (CPENGRAMS)',
    description: 'Centralised Pension Grievance Redress and Monitoring System.',
    url: 'https://pgportal.gov.in/pension/',
    authority: 'Department of Pension & Pensioners’ Welfare',
    scope: 'central',
    lastVerified: '2026-08-19',
    active: true,
  },
  {
    id: 'karnataka_ipgrs',
    name: 'Karnataka — Janaspandana / IPGRS',
    description: 'Karnataka State integrated public grievance redressal.',
    url: 'https://mygov.karnataka.gov.in/',
    authority: 'Government of Karnataka',
    scope: 'Karnataka',
    lastVerified: '2026-08-19',
    active: true,
  },
  {
    id: 'tn_cmcell',
    name: 'Tamil Nadu — CM Helpline / Public Grievance',
    description: 'Tamil Nadu State public grievance redressal.',
    url: 'https://cmhelpline.tn.gov.in/',
    authority: 'Government of Tamil Nadu',
    scope: 'Tamil Nadu',
    lastVerified: '2026-08-19',
    active: true,
  },
];

export function getLink(id: string): OfficialLink | undefined {
  return OFFICIAL_LINKS.find((l) => l.id === id && l.active);
}

export function getLinks(ids: string[]): OfficialLink[] {
  return ids.map(getLink).filter((l): l is OfficialLink => Boolean(l));
}

/** Official national emergency helpline numbers (India). */
export const EMERGENCY_NUMBERS = [
  { key: 'emergency.police', number: '112' },
  { key: 'emergency.ambulance', number: '108' },
  { key: 'emergency.fire', number: '101' },
  { key: 'emergency.women', number: '1091' },
  { key: 'emergency.child', number: '1098' },
];
