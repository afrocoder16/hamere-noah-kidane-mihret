/**
 * The gallery. Every description below was written after looking at the
 * photograph it belongs to — nothing is captioned from its filename.
 * Credits and licences come verbatim from the Wikimedia Commons record
 * for each file (see src/data/image-credits.json).
 */

export interface Piece {
  file: string;
  geez: string;
  title: string;
  place: string;
  body: string;
  credit: string;
  ratio: string;
  group: 'painting' | 'architecture' | 'manuscript' | 'metalwork' | 'living';
}

export interface ImageCredit {
  file: string;
  title: string;
  license: string;
  artist: string;
  source: string;
  /** how the copy on this site differs from the source, as CC licences require */
  changes?: string;
}

export const PIECES: Piece[] = [
  {
    file: 'gondar-wall.jpg', group: 'painting',
    geez: 'ግድግዳ ሥዕል', title: 'A painted doorway', place: 'Debre Berhan Selassie, Gondar',
    body:
      'The arch of an inner door, painted over every surface — figures ranked in registers ' +
      'above and beside the opening, so that passing through it means passing through the ' +
      'company of the saints.',
    credit: 'Chuck Moravec · CC BY 2.0', ratio: '4 / 3',
  },
  {
    file: 'icon-2.jpg', group: 'painting',
    geez: 'መጋረጃ', title: 'Behind the curtain', place: 'Ethiopia',
    body:
      'Painted panels flanking the heavy curtain that veils the sanctuary. The curtain is ' +
      'drawn back only at particular moments of the Liturgy, and closed again after.',
    credit: 'Felitsata · CC BY-SA 4.0', ratio: '3 / 4',
  },
  {
    file: 'bete-giyorgis-sunset.jpg', group: 'architecture',
    geez: 'ቤተ ጊዮርጊስ', title: 'Bete Giyorgis at sunset', place: 'Lalibela, Amhara · c. 1200',
    body:
      'A church in the shape of a Greek cross, cut downward out of solid rock — roof first, ' +
      'then walls, then the interior. There is no masonry anywhere in it. It was subtracted, ' +
      'not built.',
    credit: 'Thomas Fuhrmann · CC BY-SA 4.0', ratio: '4 / 3',
  },
  {
    file: 'bete-giyorgis.jpg', group: 'architecture',
    geez: 'ውቅር', title: 'The roof, from above', place: 'Lalibela, Amhara',
    body:
      'The cross cut into the roof, level with the surrounding ground. The whole church sits ' +
      'in a pit quarried out around it — one of eleven at Lalibela, joined by tunnels and ' +
      'trenches, made to stand as a new Jerusalem when the old one had become unreachable.',
    credit: 'Bernard Gagnon · CC BY-SA 3.0', ratio: '4 / 3',
  },
  {
    file: 'ura-exterior.jpg', group: 'architecture',
    geez: 'ክብ ቤተ ክርስቲያን', title: 'A round church', place: 'Ura Kidane Mehret, Lake Tana',
    body:
      'The circular plan with a conical roof, indigenous to Ethiopia and standard since the ' +
      'sixteenth century: three concentric rings around a square sanctuary at the centre.',
    credit: 'Bernard Gagnon · CC BY-SA 3.0', ratio: '4 / 3',
  },
  {
    file: 'ura-interior.jpg', group: 'architecture',
    geez: 'ቅኔ ማሕሌት', title: 'The outer ambulatory', place: 'Ura Kidane Mehret, Lake Tana',
    body:
      'The qene mahlet — the outermost ring, walled in timber, where the congregation stands ' +
      'and the debtera sing the office. The painted sanctuary is the drum of masonry within.',
    credit: 'Indrik myneur · CC BY 2.0', ratio: '4 / 3',
  },
  {
    file: 'cross-detail.jpg', group: 'metalwork',
    geez: 'የእጅ መስቀል', title: 'A hand cross, engraved', place: 'Ethiopia',
    body:
      'The flat plate form of hand cross, engraved with lines of Ge’ez and a row of standing ' +
      'figures beneath. It is held out to the faithful to be kissed, and used to bless.',
    credit: 'A. Davey · CC BY 2.0', ratio: '1 / 1',
  },
];

export const GROUPS = [
  { key: 'painting',     geez: 'ሥዕል',            en: 'Painting' },
  { key: 'architecture', geez: 'ሕንፃ',            en: 'Architecture' },
  { key: 'manuscript',   geez: 'ብራና',            en: 'Manuscripts' },
  { key: 'metalwork',    geez: 'ብረት ሥራ',         en: 'Metalwork' },
  { key: 'living',       geez: 'ሕያው ቤተ ክርስቲያን', en: 'The living Church' },
] as const;
