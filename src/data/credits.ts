/**
 * credits.ts: who built the website, and the free software and fonts it uses.
 * Shown on the Website credits & licences page (src/pages/credits.astro).
 *
 * To add a person, add a line to BUILDERS. A person with `links` becomes a
 * clickable card (LinkedIn, a portfolio, or any other address); a person
 * without links is shown as a name only.
 */

export interface BuilderLink {
  label: string;
  href: string;
}

export interface Builder {
  name: string;
  links?: BuilderLink[];
}

export const BUILDERS: Builder[] = [
  { name: 'Samson Tadesse', links: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/samsontadesse' }] },
  { name: 'Kaleab Debela' },
  { name: 'Frezer Berhanu', links: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/frezer-berhanu-a01302223/' }] },
  { name: 'Darik Kebede', links: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/darikkebede/' }] },
];

export interface LicensedItem {
  name: string;
  href: string;
  role: string;
  licence: string;
  licenceHref: string;
}

const MIT = { licence: 'MIT', licenceHref: 'https://opensource.org/license/mit' };
const MPL = { licence: 'MPL 2.0', licenceHref: 'https://www.mozilla.org/en-US/MPL/2.0/' };
const OFL = { licence: 'SIL OFL 1.1', licenceHref: 'https://openfontlicense.org/open-font-license-official-text/' };
const ODBL = { licence: 'ODbL', licenceHref: 'https://opendatacommons.org/licenses/odbl/1-0/' };

export const LICENCE_GROUPS: Array<{ heading: string; items: LicensedItem[] }> = [
  {
    heading: 'Software',
    items: [
      { name: 'Astro', href: 'https://astro.build', role: 'Builds the site into plain pages', ...MIT },
      { name: 'Tailwind CSS', href: 'https://tailwindcss.com', role: 'Styling', ...MIT },
      { name: 'ical.js', href: 'https://github.com/kewisch/ical.js', role: 'Reads the parish Google Calendar', ...MPL },
    ],
  },
  {
    heading: 'Typefaces',
    items: [
      { name: 'Cinzel', href: 'https://fonts.google.com/specimen/Cinzel', role: 'Headings', ...OFL },
      { name: 'EB Garamond', href: 'https://fonts.google.com/specimen/EB+Garamond', role: 'Reading text', ...OFL },
      { name: 'Instrument Serif', href: 'https://fonts.google.com/specimen/Instrument+Serif', role: 'The name beside our emblem', ...OFL },
      { name: 'Jost', href: 'https://fonts.google.com/specimen/Jost', role: 'Labels and buttons', ...OFL },
      { name: 'Noto Serif Ethiopic', href: 'https://fonts.google.com/noto/specimen/Noto+Serif+Ethiopic', role: 'All the Ge’ez and Amharic', ...OFL },
    ],
  },
  {
    heading: 'Map',
    items: [
      { name: '© OpenStreetMap contributors', href: 'https://www.openstreetmap.org/copyright', role: 'The map on the Visit page', ...ODBL },
    ],
  },
];
