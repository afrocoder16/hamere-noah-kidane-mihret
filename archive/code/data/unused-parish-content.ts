/**
 * Content removed from src/data/parish.ts because no page uses it:
 *   CHAMBERS   - read only by the archived ThreeChambers.astro component
 *   MODES      - never rendered
 *   MINISTRIES - never rendered
 */

/* ── the three chambers of an Ethiopian church ──────────────────────── */

export const CHAMBERS = [
  {
    geez: 'ቅኔ ማሕሌት',
    tr: 'Qene Mahlet',
    en: 'The Place of Chant',
    role: 'Outer ring',
    body:
      'The outermost ring, where the debtera stand with prayer-staff, sistrum and ' +
      'drum and sing the office. Everyone stands here — this is where the whole ' +
      'congregation gathers, and where the visitor is most welcome.',
    temple: 'answering to the outer court of the Temple',
  },
  {
    geez: 'ቅድስት',
    tr: 'Qeddest',
    en: 'The Holy Place',
    role: 'Middle ring',
    body:
      'The middle ring, where the faithful who have prepared themselves come ' +
      'forward to receive Holy Communion. Men to one side, women to the other, ' +
      'as they have stood for sixteen centuries.',
    temple: 'answering to the Holy Place',
  },
  {
    geez: 'መቅደስ',
    tr: 'Meqdes',
    en: 'The Holy of Holies',
    role: 'Inner sanctuary',
    body:
      'The innermost chamber, where the tabot rests — the tablet of the covenant, ' +
      'consecrated by the bishop, without which no building is a church at all. ' +
      'Only ordained priests may enter. It is opened to the sight of the people ' +
      'once a year, at Timket, when the tabot is carried out to the water.',
    temple: 'answering to the Holy of Holies, where the Ark stood',
  },
] as const;

/* ── St Yared and the three modes ───────────────────────────────────── */

export const MODES = [
  { geez: 'ግዕዝ', tr: 'Ge’ez', en: 'the plain mode',
    body: 'Grave, level, unhurried. The everyday mode of the office, and the ground the other two are measured against.' },
  { geez: 'ዕዝል', tr: 'Ezil', en: 'the mode of mourning',
    body: 'Slow and deep. Sung in Lent, on Good Friday, and at funerals.' },
  { geez: 'አራራይ', tr: 'Araray', en: 'the mode of gladness',
    body: 'Light and quick, sung at the great feasts — the Nativity, Timket, Fasika.' },
] as const;

/* ── ministries ─────────────────────────────────────────────────────── */

export const MINISTRIES = [
  { geez: 'ሰንበት ትምህርት ቤት', tr: 'Sunday School', en: 'Children & Youth',
    body: 'Ge’ez letters, the life of Christ, the saints, and zema. Taught in Amharic and English so that children born here keep both.',
    icon: 'book' },
  { geez: 'ማኅሌት', tr: 'Mahlet', en: 'Chant & Choir',
    body: 'The zema of St Yared, learned by ear as it always has been. Rehearsal before each great feast.',
    icon: 'drum' },
  { geez: 'ሰበካ ጉባኤ', tr: 'Sebeka Gubae', en: 'Parish Council',
    body: 'Elected members of the congregation who hold the building, the accounts, and the practical care of the parish.',
    icon: 'scroll' },
  { geez: 'ማኅበረ ቅዱሳን', tr: 'Mahibere Kidusan', en: 'Young Adults',
    body: 'Study, service, and fellowship for young adults — the generation that will carry this parish next.',
    icon: 'star' },
  { geez: 'የሴቶች ማኅበር', tr: 'Yesetoch Mahiber', en: 'Women’s Fellowship',
    body: 'The women who feed the parish at every feast, visit the sick, and hold the household of the church together.',
    icon: 'hands' },
  { geez: 'ቀብርና ተዝካር', tr: 'Qeber & Tezkar', en: 'Burial & Memorial',
    body: 'The parish stands with a family at a death: the funeral, the prayers of the fortieth day, and the annual tezkar.',
    icon: 'cross' },
] as const;
