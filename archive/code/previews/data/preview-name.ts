/** PREVIEW ONLY. The words of the Home "Two names. One calling." section, shared by all three designs. Same words as today. */
import { NAME_MEANING, PARISH } from './parish';

export const NAME = {
  kicker: 'The meaning we carry · ስያሜያችን',
  heading: 'Two names. One calling.',
  intro:
    'Our name is more than an inscription above a door. It tells the story of a vessel that carries life, and a promise that mercy will meet us there.',
  // the old previews show the body as one string, in English
  names: NAME_MEANING.map((n) => ({ geez: n.geez, tr: n.tr, en: n.en, body: n.body.en.join(' ') })),
  feastEth: PARISH.patron.feastEth,
  feastGeez: PARISH.patron.feastGeez,
  iconSrc: '/images/parish/decorative/kidane-mihret-icon.webp',
  iconAlt:
    'Ethiopian icon of the Kidane Mihret, the Covenant of Mercy, showing Christ and the Father crowning the Virgin Mary',
} as const;
