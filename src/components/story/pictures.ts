/** The pictures of the parish story, year by year. Every design of the story shows these. */
import type { Text } from './story';

export interface Picture {
  src: string;
  /** width over height, so the frame has the right shape before the picture loads */
  ratio: number;
  alt: string;
  caption: Text;
  /** a portrait of a father or priest: shown in an arch, with the name in crimson */
  face?: boolean;
}

const t = (en: string, am: string): Text => ({ en, am });
const file = (name: string) => `/images/parish/history/${name}.webp`;

const face = (name: string, en: string, am: string): Picture => ({ src: file(name), ratio: 0.8, alt: en, caption: t(en, am), face: true });
const ZENA = face('zena-markos', 'Abune Zena Markos', 'ብፁዕ አቡነ ዜና ማርቆስ');
const MELKE = face('melketsedek', 'Abune Melke Tsedek', 'ብፁዕ አቡነ መልከ ጼዴቅ');
const MERKORIOS = face('merkorios', 'His Holiness Abune Merkorios', 'ብፁዕ ወቅዱስ አቡነ መርቆሬዎስ');
const ZEKARIAS = face('zekarias', 'Abune Zekarias', 'ብፁዕ አቡነ ዘካርያስ');
const ABEBE = face('abebe', 'Melake Berhan Kesis Abebe Lamesgin', 'መልአከ ብርሃን ቀሲስ አበበ ላመስግን');
const ERMIYAS = face('ermiyas', 'Like Berhanat Kesis Ermiyas Sahilu', 'ሊቀ ብርሃናት ቀሲስ ኤርምያስ ሣህሉ');
const GETU = face('getu', 'Megabe Serat Kesis Getu Hailemariam', 'መጋቤ ሥርዓት ቀሲስ ሃይለማርያም መልአከ');

const photo = (name: string, ratio: number, alt: string, caption: Text): Picture => ({ src: file(name), ratio, alt, caption });

/** by chapter id from story.ts, then `today` */
export const PICTURES: Record<string, Picture[]> = {
  homes: [photo('kidane-mihret', 1.27, 'Icon of Pentecost: the Mother of God and the apostles gathered in prayer', t('Gathered in prayer', 'በጸሎት የተሰበሰቡ'))],
  rented: [ZENA, MELKE],
  better: [
    MELKE,
    photo('rented-2000', 0.75, 'A small white church building with the parish name over its door', t('The second rented church', 'ሁለተኛው የኪራይ ቤተ ክርስቲያን')),
    photo('praying', 1.33, 'The faithful bowed in prayer in the small church', t('In prayer', 'በጸሎት')),
  ],
  own: [MERKORIOS, ZENA, MELKE],
  abebe: [ABEBE],
  ermiyas: [ERMIYAS, photo('empty-aisle', 1.78, 'The long hall of the new church before it was painted', t('The new church, before painting', 'አዲሱ ቤተ ክርስቲያን ከመቀባቱ በፊት'))],
  church: [
    photo('church-outside', 3, 'The church building from the street, brick and dark blue, with a gold dome and cross beside it', t('Our church today', 'ዛሬ ያለው ቤተ ክርስቲያናችን')),
    ZEKARIAS,
    GETU,
    photo('blessing-aisle', 1.5, 'A bishop and a priest in gold vestments in the aisle', t('The day of blessing', 'የቡራኬው ቀን')),
    photo('blessing-outside', 1.5, 'A bishop blessing the church from outside, before a large flag', t('Blessing the building', 'ሕንጻውን ሲባርኩ')),
    photo('blessing-service', 1.5, 'A bishop and priests during the service', t('The prayer of consecration', 'ጸሎተ ቡራኬ')),
  ],
  school: [{ src: '/images/parish/clergy/deacons.jpg', ratio: 1.5, alt: 'Deacons of the parish in vestments', caption: t('Deacons of the parish', 'የደብሩ ዲያቆናት') }],
  today: [
    photo('together', 1.5, 'Clergy and young members of the parish before the painted wall', t('Our parish today', 'ዛሬ ደብራችን')),
    photo('clergy-seated', 1.36, 'Clergy seated in front of the painted wall', t('Clergy of the Church', 'ካህናተ ቤተ ክርስቲያን')),
    photo('hall', 1.33, 'A hall of the church with painted walls and pews', t('Inside the church', 'የቤተ ክርስቲያኑ ውስጥ')),
    { src: '/images/parish/church/nave.webp', ratio: 0.75, alt: 'The painted interior and central aisle of Hamere Noah Kidane Mihret Church in Sioux Falls', caption: t('Inside the church', 'የቤተ ክርስቲያኑ ውስጥ') },
  ],
};

/** the front of the church before it was painted, and now */
export const WALL = {
  before: photo('wall-before', 1.5, 'The front wall of the church before it was painted, with three curtains', t('Before painting', 'ከመቀባቱ በፊት')),
  now: photo('wall-now', 1.5, 'The front wall of the church today, with three painted arches', t('As it is now', 'አሁን እንዳለ')),
};
