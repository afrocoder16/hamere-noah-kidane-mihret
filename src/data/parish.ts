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
  brandName: 'Hamere Noh Kidanemeheret',
  geez: 'ሐመረ ኖኅ ኪዳነ ምሕረት',
  geezFull: 'ሐመረ ኖኅ ኪዳነ ምሕረት የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን',
  city: 'Sioux Falls',
  state: 'South Dakota',

  // (confirmed), public listings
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
  email: 'office@hamerenoah.org',    // TODO: parish office to confirm

  patron: {
    geez: 'ኪዳነ ምሕረት',
    tr: 'Kidane Mihret',
    en: 'The Covenant of Mercy',
    feastEth: 'Yekatit 16',
    feastGeez: 'የካቲት 16',
    feastGreg: 'February 23',
  },

  diocese: 'Ethiopian Orthodox Tewahedo Church, Archdiocese of the United States of America',
} as const;

/* ── online giving ──────────────────────────────────────────────────── */

// Leave a handle empty until the parish council has confirmed it. While it is
// empty the Give page shows "To be confirmed" and offers nothing to copy.
// TODO: parish council: confirm each of these before filling it in.
export const GIVING_HANDLES: Record<'zelle' | 'cashapp' | 'venmo', string> = {
  zelle: '',
  cashapp: '',
  venmo: '',
};

/* ── membership ─────────────────────────────────────────────────────── */

// (confirmed), monthly membership in US dollars, shown on Give and Membership.
export const MEMBERSHIP_MONTHLY_FEE = 50;

/* ── the name, unfolded ─────────────────────────────────────────────── */

/** One of the two names in the parish name, as the Home "Two names. One calling." section shows it. */
export interface NameMeaning {
  /** the name in Ge'ez script, the big title */
  geez: string;
  /** the name in Latin letters (shown in English only) */
  tr: string;
  /** what the name means, in English and in Amharic */
  en: string;
  am: string;
  /** the words under the title: one entry per paragraph (the two languages need not have the same number) */
  body: { en: readonly string[]; am: readonly string[] };
  /** the Bible verses, one ribbon each; write the numbers as plain digits, never Ge'ez numerals */
  verses: readonly { en: string; am: string }[];
}

export const NAME_MEANING: readonly [NameMeaning, NameMeaning] = [
  {
    geez: 'ሐመረ ኖኅ',
    tr: 'Hamere Noah',
    en: 'The Ark of Noah',
    am: 'የኖኅ መርከብ',
    body: {
      en: [
        'Hamere Noah means “The Ark of Noah” and symbolizes the Holy Church. Just as God saved Noah and his family from the waters of the Great Flood through the Ark, so too is the Holy Church an Ark of Salvation, a refuge of hope, and a path to eternal life for the faithful.',
      ],
      am: [
        'ሐመረ ኖኅ ማለት የኖኅ መርከብ ማለት ሲሆን የቅድስት ቤተ ክርስቲያን ምሳሌ ነው። በዘመነ ኖኅ እግዚአብሔር ኖኅንና ቤተሰቡን በመርከብ ከጥፋት ውኃ እንዳዳናቸው፣ እንዲሁም ቅድስት ቤተ ክርስቲያን ለምእመናን የድኅነት መርከብ፣ የተስፋ መጠጊያና የዘላለም ሕይወት መንገድ ናት።',
      ],
    },
    verses: [
      { en: 'Genesis 7:1', am: 'ዘፍጥረት 7፥1' },
      { en: '1 Peter 3:20-21', am: '1ኛ ጴጥሮስ 3፥20-21' },
    ],
  },
  {
    geez: 'ኪዳነ ምሕረት',
    tr: 'Kidane Mihret',
    en: 'The Covenant of Mercy',
    am: 'የምሕረት ቃል ኪዳን',
    body: {
      en: [
        'Kidane Mihret means “The Covenant of Mercy.” Out of her profound love and compassion for humanity, Our Lady, the Holy Virgin Mary, interceded before her beloved Son for the salvation of humankind.',
        'Our Lord and Savior Jesus Christ made a sacred covenant with her, promising to grant mercy to those who seek her intercession, honor her remembrance, and show compassion to those in need.',
      ],
      am: [
        'ኪዳነ ምሕረት ማለት የምሕረት ውል፣ የምሕረት ስምምነት ማለት ነው። እመቤታችን ቅድስት ድንግል ማርያም ለሰው ልጆች ካላት ታላቅ ፍቅርና ርኅራኄ የተነሣ ስለ ሰው ልጆች ድኅነት ለልጇ ለወዳጇ ለመነች። ጌታችንና መድኃኒታችን ኢየሱስ ክርስቶስም በስሟ ለሚማጸኑ፣ መታሰቢያዋን ለሚያደርጉና ለችግረኞች ለሚራሩ ምሕረትን እንዲያደርግላቸው ቃል ኪዳን ገባላት።',
      ],
    },
    verses: [
      { en: 'Luke 1:48-50', am: 'ሉቃስ 1፥48-50' },
      { en: 'John 2:1-11', am: 'ዮሐንስ 2፥1-11' },
    ],
  },
];

/* ── the order of the week ──────────────────────────────────────────── */

export interface ServiceEntry {
  day: string;
  dayGeez: string;
  title: string;
  geez: string;
  from: string;          // "6:30 PM", parsed for the Ethiopian clock reading
  toLabel?: string;
  note: string;
  kind: 'liturgy' | 'prayer' | 'class' | 'fast';
}

// TODO: parish office: confirm every time below before publishing.
export const SERVICES: ServiceEntry[] = [
  { day: 'Saturday', dayGeez: 'ቅዳሜ', title: 'Wazema: Vespers of the Lord’s Day', geez: 'ውዳሴ ወዜማ',
    from: '5:00 PM', note: 'The evening office that opens Sunday. Sung, not read.', kind: 'prayer' },
  { day: 'Sunday', dayGeez: 'እሑድ', title: 'Kidase: the Divine Liturgy', geez: 'ቅዳሴ',
    from: '6:00 AM', toLabel: '10:30 AM',
    note: 'Matins, then the Liturgy. Communion is given to those who have kept the fast and been to confession.', kind: 'liturgy' },
  { day: 'Sunday', dayGeez: 'እሑድ', title: 'Sunday School', geez: 'ሰንበት ትምህርት ቤት',
    from: '11:00 AM', toLabel: '12:30 PM',
    note: 'Children and youth. Ge’ez reading, church history, and zema, taught in Amharic and English.', kind: 'class' },
  { day: 'Wednesday', dayGeez: 'ረቡዕ', title: 'Evening Prayer', geez: 'የሠርክ ጸሎት',
    from: '6:30 PM', note: 'A fast day. Prayer, and teaching for adults after.', kind: 'prayer' },
  { day: 'Friday', dayGeez: 'ዓርብ', title: 'Prayer of the Cross', geez: 'የመስቀል ጸሎት',
    from: '6:30 PM', note: 'A fast day, kept in memory of the Crucifixion.', kind: 'fast' },
  { day: 'Monthly · 16th', dayGeez: '16', title: 'Kidane Mihret: our patronal commemoration', geez: 'ኪዳነ ምሕረት',
    from: '6:00 AM', note: 'Kept every month, and kept greatly in Yekatit.', kind: 'liturgy' },
];

/* ── Sunday morning ─────────────────────────────────────────────────── */

// The times on Home come from the parish's Google Calendar. These are shown only
// while no calendar is connected. See docs/parish-calendar.md.
// TODO: parish office: confirm.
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

/**
 * The seven sacraments (ሰባቱ ምሥጢራተ ቤተ ክርስቲያን). `geez` is the name in Amharic, `en` its English
 * name, `tr` the sound of it in Latin letters. `body` and `am` say the same thing in English and Amharic
 * (shown by language, not translated by the dictionary), and `refs` are the Bible readings under it.
 * The Amharic follows the teaching of Mahibere Kidusan; the parish priest should review it.
 */
export const SACRAMENTS = [
  { geez: 'ምሥጢረ ጥምቀት', tr: 'Timqet', en: 'Holy Baptism',
    body: 'In the name of the Father, the Son, and the Holy Spirit, we are born again of water and the Holy Spirit and become children of God. In our Church’s order, a boy is baptised on the fortieth day and a girl on the eightieth.',
    am: 'በስመ አብ ወወልድ ወመንፈስ ቅዱስ ከውኃና ከመንፈስ ቅዱስ ዳግመኛ በመወለድ የእግዚአብሔር ልጆች የምንሆንበት ቅዱስ ምሥጢር ነው። በቤተ ክርስቲያናችን ሥርዓት ወንድ ሕፃን በአርባ ቀኑ፣ ሴት ሕፃን በሰማንያ ቀኗ ይጠመቃሉ።',
    refs: { en: 'John 3:5 · Matthew 28:19', am: 'ዮሐንስ 3፥5 · ማቴዎስ 28፥19' } },
  { geez: 'ምሥጢረ ሜሮን', tr: 'Meron', en: 'Holy Chrismation',
    body: 'After baptism we are anointed with the holy myron. We receive the grace of the Holy Spirit, and the sonship we were given in baptism is made firm.',
    am: 'ከጥምቀት ቀጥሎ በቅዱስ ሜሮን በመቀባት ጸጋ መንፈስ ቅዱስን የምንቀበልበትና በጥምቀት ያገኘነው ልጅነት የሚጸናበት ቅዱስ ምሥጢር ነው።',
    refs: { en: '2 Corinthians 1:21-22', am: '2ኛ ቆሮንቶስ 1፥21-22' } },
  { geez: 'ምሥጢረ ንስሐ', tr: 'Nisiha', en: 'Holy Repentance and Confession',
    body: 'We are sorry from the heart for the sins we have committed, we resolve not to wrong again, and we confess our sins before our father-confessor, and so receive God’s forgiveness.',
    am: 'ስለሠራነው ኃጢአት ከልባችን ተጸጽተን፣ ዳግመኛ ላለመበደል ወስነን፣ በንስሐ አባታችን ፊት ኃጢአታችንን በመናዘዝ ከእግዚአብሔር የኃጢአት ሥርየት የምናገኝበት ቅዱስ ምሥጢር ነው።',
    refs: { en: 'John 20:22-23 · 1 John 1:9', am: 'ዮሐንስ 20፥22-23 · 1ኛ ዮሐንስ 1፥9' } },
  { geez: 'ምሥጢረ ቁርባን', tr: 'Qurban', en: 'Holy Eucharist',
    body: 'During the Liturgy the bread and wine become, by the power of the Holy Spirit, the true Body and Blood of our Lord and Savior Jesus Christ. By receiving his holy Body and precious Blood we become one with Christ.',
    am: 'በቅዳሴ ጊዜ ኅብስቱና ወይኑ በመንፈስ ቅዱስ ኃይል ወደ ጌታችንና መድኃኒታችን ኢየሱስ ክርስቶስ እውነተኛ ሥጋና ደም ይለወጣሉ። ቅዱስ ሥጋውንና ክቡር ደሙን በመቀበል ከክርስቶስ ጋር አንድ እንሆናለን።',
    refs: { en: 'John 6:53-56 · Matthew 26:26-28', am: 'ዮሐንስ 6፥53-56 · ማቴዎስ 26፥26-28' } },
  { geez: 'ምሥጢረ ተክሊል', tr: 'Teklil', en: 'Holy Matrimony',
    body: 'A man and a woman are joined in holy marriage and, by the prayer and blessing of the priests, become one flesh. They receive grace to live together in love, faithfulness, and holiness.',
    am: 'ወንድና ሴት በቅዱስ ጋብቻ ተሳስረው፣ በካህናት ጸሎትና ቡራኬ አንድ ሥጋ የሚሆኑበትና በፍቅር፣ በታማኝነትና በቅድስና አብረው ለመኖር ጸጋን የሚቀበሉበት ቅዱስ ምሥጢር ነው።',
    refs: { en: 'Genesis 2:24 · Matthew 19:6', am: 'ዘፍጥረት 2፥24 · ማቴዎስ 19፥6' } },
  { geez: 'ምሥጢረ ክህነት', tr: 'Kihnet', en: 'Holy Orders',
    body: 'Those chosen for holy service receive the grace and authority of the priesthood through the bishop’s laying on of hands and prayer. The three orders of the priesthood are deacon, priest, and bishop.',
    am: 'ለቅዱስ አገልግሎት የተመረጡ ሰዎች በጳጳስ አንብሮተ ዕድና ጸሎት ጸጋና ሥልጣነ ክህነትን የሚቀበሉበት ቅዱስ ምሥጢር ነው። የክህነት ሦስቱ መሠረታዊ ማዕርጋት ዲቁና፣ ቅስናና ጵጵስና ናቸው።',
    refs: { en: 'Acts 6:6 · 2 Timothy 1:6', am: 'የሐዋርያት ሥራ 6፥6 · 2ኛ ጢሞቴዎስ 1፥6' } },
  { geez: 'ምሥጢረ ቀንዲል', tr: 'Qendil', en: 'Holy Unction of the Sick',
    body: 'The priests pray over the sick and anoint them with blessed oil, asking healing for body and soul and forgiveness of their sins.',
    am: 'ካህናት በሕሙማን ላይ በመጸለይና በተቀደሰ ዘይት በመቀባት ለሥጋቸውና ለነፍሳቸው ፈውስ፣ ለኃጢአታቸውም ሥርየት እንዲያገኙ የሚለምኑበት ቅዱስ ምሥጢር ነው።',
    refs: { en: 'James 5:14-15', am: 'ያዕቆብ 5፥14-15' } },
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
    nameAm: 'ሊቀ ብርሃናት ቀሲስ ኤርምያስ ሣህሉ',
    role: 'Director of Evangelism',
    roleAm: 'የስብከተ ወንጌል ኃላፊ',
    image: '/images/parish/clergy/kesis-ermiyas-sahilu.jpg',
    alt: 'Portrait of Like Berhanat Kesis Ermiyas Sahilu',
  },
  {
    name: 'Megabe Serat Kesis Getu Hailemariam',
    nameAm: 'መጋቤ ሥርዓት ቀሲስ ሃይለማርያም መልአከ',
    role: 'Manager of Sacred Vessels',
    roleAm: 'ቄሰ ገበዝ',
    image: '/images/parish/clergy/kesis-getu-hailemariam.jpg',
    alt: 'Portrait of Megabe Serat Kesis Getu Hailemariam',
  },
] as const;
