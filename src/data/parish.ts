/**
 * parish.ts: the facts and copy about this parish that several pages share.
 *
 * Edit a value here and every page that shows it follows. Values marked
 * (confirmed) come from public listings. Values marked TODO still need the
 * parish office's confirmation; search for TODO to find them all.
 */

export const PARISH = {
  name: 'Hamere Noah Kidane Mihret',
  nameFull: 'Hamere Noah Kidane Mihret Ethiopian Orthodox Tewahedo Church',
  // the wording beside the emblem in the header, spelled as in the parish's own logo
  brandName: 'Hamere Noh Kidanemeheret Sioux Falls',
  geez: 'ሐመረ ኖኅ ኪዳነ ምሕረት',
  geezFull: 'ሐመረ ኖኅ ኪዳነ ምሕረት የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን',
  city: 'Sioux Falls',
  state: 'South Dakota',

  // (confirmed) — public listings
  address: {
    street: '1609 W 11th Street',
    city: 'Sioux Falls',
    state: 'SD',
    zip: '57104',
    get full() { return `${this.street}, ${this.city}, ${this.state} ${this.zip}`; },
    maps: 'https://maps.google.com/?q=1609+W+11th+St,+Sioux+Falls,+SD+57104',
  },
  phone: '(605) 838-6273',           // (confirmed)
  phoneHref: 'tel:+16058386273',
  email: 'office@hamerenoah.org',    // TODO — parish office to confirm

  patron: {
    geez: 'ኪዳነ ምሕረት',
    tr: 'Kidane Mihret',
    en: 'The Covenant of Mercy',
    feastEth: 'Yekatit 16',
    feastGeez: 'የካቲት ፲፮',
    feastGreg: 'February 23',
  },

  diocese: 'Ethiopian Orthodox Tewahedo Church — Archdiocese of the United States of America',
} as const;

/* ── online giving ──────────────────────────────────────────────────── */

// Leave a handle empty until the parish council has confirmed it. While it is
// empty the Give page shows "To be confirmed" and offers nothing to copy.
// TODO — parish council: confirm each of these before filling it in.
export const GIVING_HANDLES: Record<'zelle' | 'cashapp' | 'venmo', string> = {
  zelle: '',
  cashapp: '',
  venmo: '',
};

/* ── membership ─────────────────────────────────────────────────────── */

// (confirmed) — monthly membership in US dollars, shown on Give and Membership.
export const MEMBERSHIP_MONTHLY_FEE = 50;

/* ── the name, unfolded ─────────────────────────────────────────────── */

export const NAME_MEANING = [
  {
    geez: 'ሐመረ ኖኅ',
    tr: 'Hamere Noah',
    en: 'The Ark of Noah',
    body:
      'ሐመር is a ship, and Hamere Noah is the Ark — one of the oldest names the ' +
      'Church gives herself. Outside the vessel the waters rose; inside it, every ' +
      'living thing was carried through. The Fathers read the Ark as the Church ' +
      'and the flood as the world, and so a parish that takes this name is saying ' +
      'plainly what it is for.',
  },
  {
    geez: 'ኪዳነ ምሕረት',
    tr: 'Kidane Mihret',
    en: 'The Covenant of Mercy',
    body:
      'The covenant Our Lord swore to His mother: that whoever calls on her name, ' +
      'or gives alms in her memory — even a cup of cold water — will find mercy. ' +
      'The Church keeps that promise on Yekatit 16, and again on the sixteenth of ' +
      'every month of the year.',
  },
] as const;

/* ── the order of the week ──────────────────────────────────────────── */

export interface ServiceEntry {
  day: string;
  dayGeez: string;
  title: string;
  geez: string;
  from: string;          // "6:30 PM" — parsed for the Ethiopian clock reading
  toLabel?: string;
  note: string;
  kind: 'liturgy' | 'prayer' | 'class' | 'fast';
}

// TODO — parish office: confirm every time below before publishing.
export const SERVICES: ServiceEntry[] = [
  { day: 'Saturday', dayGeez: 'ቅዳሜ', title: 'Wazema — Vespers of the Lord’s Day', geez: 'ውዳሴ ወዜማ',
    from: '5:00 PM', note: 'The evening office that opens Sunday. Sung, not read.', kind: 'prayer' },
  { day: 'Sunday', dayGeez: 'እሑድ', title: 'Kidase — the Divine Liturgy', geez: 'ቅዳሴ',
    from: '6:00 AM', toLabel: '10:30 AM',
    note: 'Matins, then the Liturgy. Communion is given to those who have kept the fast and been to confession.', kind: 'liturgy' },
  { day: 'Sunday', dayGeez: 'እሑድ', title: 'Sunday School', geez: 'ሰንበት ትምህርት ቤት',
    from: '11:00 AM', toLabel: '12:30 PM',
    note: 'Children and youth. Ge’ez reading, church history, and zema, taught in Amharic and English.', kind: 'class' },
  { day: 'Wednesday', dayGeez: 'ረቡዕ', title: 'Evening Prayer', geez: 'የሠርክ ጸሎት',
    from: '6:30 PM', note: 'A fast day. Prayer, and teaching for adults after.', kind: 'prayer' },
  { day: 'Friday', dayGeez: 'ዓርብ', title: 'Prayer of the Cross', geez: 'የመስቀል ጸሎት',
    from: '6:30 PM', note: 'A fast day, kept in memory of the Crucifixion.', kind: 'fast' },
  { day: 'Monthly · 16th', dayGeez: '፲፮', title: 'Kidane Mihret — our patronal commemoration', geez: 'ኪዳነ ምሕረት',
    from: '6:00 AM', note: 'Kept every month, and kept greatly in Yekatit.', kind: 'liturgy' },
];

/* ── Sunday morning ─────────────────────────────────────────────────── */

// The times on Home come from the parish's Google Calendar. These are shown only
// while no calendar is connected. See docs/parish-calendar.md.
// TODO — parish office: confirm.
export const SUNDAY_USUAL_TIMES = [
  { title: 'ማኅሌት', start: '01:00', end: '05:00' },
  { title: 'ኪዳን', start: '05:00', end: '06:00' },
  { title: 'ቅዳሴ', start: '06:00', end: '09:30' },
  { title: 'ስብከት', start: '09:30', end: '10:00' },
];

/**
 * What the site knows about each part of Sunday. A calendar entry whose title
 * contains one of the `names` is shown with that part's English name and
 * explanation. Any other entry is shown as it was typed.
 */
export const SUNDAY_PARTS = [
  { geez: 'ማኅሌት', tr: 'Mahlet', en: 'The night chant',
    names: ['ማኅሌት', 'ማህሌት', 'ማሕሌት', 'Mahlet'],
    body: 'The night chant, sung by the debtera with prayer-staff, sistrum and drum in the mode appointed for the day.' },
  { geez: 'ሰዓታት', tr: 'Se’atat', en: 'The hours',
    names: ['ሰዓታት', 'ሰአታት', 'Se’atat', 'Seatat'],
    body: 'The morning office of psalms and prayers, read before the sun is properly up.' },
  { geez: 'ኪዳን', tr: 'Kidan', en: 'The dawn prayer',
    names: ['ኪዳን', 'Kidan'],
    body: 'Prayers of praise and blessing offered at dawn, before the Divine Liturgy begins.' },
  { geez: 'ቅዳሴ', tr: 'Kidase', en: 'The Divine Liturgy',
    names: ['ቅዳሴ', 'Kidase', 'Qidase', 'Divine Liturgy'],
    body: 'The Eucharistic liturgy, celebrated in Ge’ez according to the Church’s received order.' },
  { geez: 'ቁርባን', tr: 'Qurban', en: 'Holy Communion',
    names: ['ቁርባን', 'Qurban', 'Holy Communion'],
    body: 'The Body and Blood of Christ, received with preparation according to the guidance of the Church.' },
  { geez: 'ተአምረ ማርያም', tr: 'Ta’amre Maryam', en: 'Miracles of the Virgin Mary',
    names: ['ተአምረ ማርያም', 'ተኣምረ ማርያም', 'Ta’amre Maryam', 'Teamre Maryam'],
    body: 'A devotional reading from the Ethiopian tradition of the miracles of the Virgin Mary.' },
  { geez: 'ስብከት', tr: 'Sibket', en: 'Sermon / preaching',
    names: ['ስብከት', 'ስብከተ ወንጌል', 'Sibket', 'Sibket Wengel', 'Sermon', 'Preaching'],
    body: 'Teaching and exhortation from the Gospel and the life of the Church, offered to the gathered community.' },
  { geez: 'ሰንበት ትምህርት ቤት', tr: 'Senbet Timhirt Bet', en: 'Sunday school',
    names: ['ሰንበት ትምህርት ቤት', 'ሰንበት ትምህርት', 'Sunday School', 'Senbet Timhirt Bet'],
    body: 'Children and young people learn the faith, the order of the Church, and its hymns.' },
] as const;

/* ── the seven sacraments ───────────────────────────────────────────── */

export const SACRAMENTS = [
  { geez: 'ጥምቀት', tr: 'Timqet', en: 'Baptism',
    body: 'Boys on the fortieth day, girls on the eightieth — the child is immersed three times and named. Adults are received after instruction.' },
  { geez: 'ሜሮን', tr: 'Meron', en: 'Chrismation',
    body: 'Anointing with holy myron, given together with baptism. The seal of the Holy Spirit.' },
  { geez: 'ንስሓ', tr: 'Nisiha', en: 'Confession',
    body: 'Made to one’s father-confessor. The ordinary preparation before approaching the chalice.' },
  { geez: 'ቁርባን', tr: 'Qurban', en: 'Holy Communion',
    body: 'The Body and Blood of Our Lord, received fasting. The centre of everything else on this page.' },
  { geez: 'ተክሊል', tr: 'Teklil', en: 'Holy Matrimony',
    body: 'The crowning of husband and wife. Arranged with the priest well in advance, with counsel beforehand.' },
  { geez: 'ክህነት', tr: 'Kihinet', en: 'Holy Orders',
    body: 'The ordination of deacons and priests, conferred by the bishop of the archdiocese.' },
  { geez: 'ቀንዲል', tr: 'Qendil', en: 'Anointing of the Sick',
    body: 'Prayer and oil for the sick, the aged, and the dying — at home or in hospital. Call the priest at any hour.' },
] as const;

/* ── the church departments ─────────────────────────────────────────── */

/** In the order they appear in the menu and on the Church Departments page. */
export const DEPARTMENTS = [
  { href: '/departments/sebeka-gubae', name: 'Sebeka Gubae', geez: 'ሰበካ ጉባኤ' },
  { href: '/departments/sebkete-wengel', name: 'Sebkete Wengel', geez: 'ስብከተ ወንጌል' },
  { href: '/departments/senbet-timhirt-bet', name: 'Senbet Timhirt Bet', geez: 'ሰንበት ትምህርት ቤት' },
  { href: '/departments/hisanat-kifel', name: 'Hisanat Kifel', geez: 'ሕፃናት ክፍል' },
] as const;

/* ── the clergy ─────────────────────────────────────────────────────── */

export const CLERGY = [
  {
    name: 'Melake Berhan Kesis Abebe Lamesgin',
    nameAm: 'መልአከ ብርሃን ቀሲስ አበበ ላመስግን',
    role: 'Head Priest',
    roleAm: 'አስተዳዳሪ',
    image: '/images/parish/clergy/kesis-abebe-lamesgin.jpg',
    alt: 'Portrait of Melake Berhan Kesis Abebe Lamesgin',
  },
  {
    name: 'Like Berhanat Kesis Ermiyas Sahilu',
    nameAm: 'ሊቀ ብርሃናት ቀሲስ ኤርምያስ ሳህሉ',
    role: 'Director of Evangelism',
    roleAm: 'የስብከተ ወንጌል ኃላፊ',
    image: '/images/parish/clergy/kesis-ermiyas-sahilu.jpg',
    alt: 'Portrait of Like Berhanat Kesis Ermiyas Sahilu',
  },
  {
    name: 'Megabe Serat Kesis Getu Hailemariam',
    nameAm: 'መጋቤ ሥርዓት ቀሲስ ጌቱ ሃይለማርያም',
    role: 'Manager of Sacred Vessels',
    roleAm: 'ቄሰ ገበዝ',
    image: '/images/parish/clergy/kesis-getu-hailemariam.jpg',
    alt: 'Portrait of Megabe Serat Kesis Getu Hailemariam',
  },
] as const;
