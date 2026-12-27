/**
 * The parish's two Google Forms. The website shows its own design and sends the
 * answers to these forms, so they arrive exactly as if filled in on Google.
 * The numbers name each question inside Google Forms. If a question is added,
 * removed or reworded there, update this file (the build notices and, until then,
 * links visitors to the Google Form instead).
 */

export interface Question {
  /** Google's number for the question */
  entry: number;
  /** which section of the Google Form it is on, counted from 0 */
  page: number;
  required: boolean;
  /** the exact words of each choice; Google refuses anything else */
  options?: readonly string[];
}

export interface ParishForm<Name extends string = string> {
  /** from the form's public address: docs.google.com/forms/d/e/<id>/viewform */
  id: string;
  questions: Record<Name, Question>;
}

/** የሰንበት ትምህርት ቤት አባላት መመዝገቢያ ቅጽ · Sunday school registration */
export const SUNDAY_SCHOOL_FORM = {
  id: '1FAIpQLSceu8TSUCU780oIzE0wck9NuJ9O1Czg7ly601EX8gDZhvcA1g',
  questions: {
    name: { entry: 1079009543, page: 0, required: true },
    fatherName: { entry: 1122526878, page: 0, required: true },
    grandfatherName: { entry: 119263964, page: 0, required: true },
    christianName: { entry: 1340130136, page: 0, required: false },
    confessor: { entry: 21614109, page: 0, required: false },
    address: { entry: 1673087684, page: 0, required: true },
    phone: { entry: 786118845, page: 0, required: true },
    previousChurch: { entry: 1009358929, page: 0, required: false },
    servedYears: { entry: 807727483, page: 0, required: false },
    servedArea: { entry: 825111138, page: 0, required: false },
    interests: { entry: 1349103320, page: 0, required: false, options: ['መዝሙር', 'ስብከተ ወንጌል', 'ኪነጥበብ', 'ሥነ ጽሑፍ እና ድራማ', 'ልማት እና ምግባረ ሠናይ'] },
    talent: { entry: 1989853911, page: 0, required: false },
    promise: { entry: 1556648883, page: 0, required: true, options: ['እኔ በሐመረ ኖህ ቅድስት ኪዳነምህረት የኢ/ኦ/ተ/ቤ/ክ የሰንበት ትምህርት ቤት አባላት ሆኜ ስመዘገብ ሰንበት ትምህርት ቤቱ በሚያዘኝ በማንኛውም የሥራ መስክ ለማገልገልና በተሰጠኝ ፀጋ ለመሳተፍ ረዴኤት እግዚአብሔርን አጋዥ በማድረግ በአባልነት መመዝገቤን በፊርማዬ አረጋግጣለሁ።'] },
    signature: { entry: 394464819, page: 0, required: true },
    date: { entry: 330445698, page: 0, required: true },
  },
} satisfies ParishForm;

/** The verse printed at the top of the Sunday school form. */
export const SUNDAY_SCHOOL_VERSE = 'የተስፋን ቃል የተሰጠው የታመነ ነውና እንዳይነቃነቅ የተስፋችንን ምስክርነት እንጠብቅ ፤ ለፍቅርና ለመልካም ሥራ እንድንነቃቃ እርስ በርሳችን እንተያይ ፤ በአንዳንዶች ዘንድ ልማድ እንደሆነው ፥ መሰብሰባችንን አንተው እርስ በርሳችን እንመካከር እንጂ ፤ ይልቁንም ቀኑ ሲቀርብ እያያችሁ አብልጣችሁ ይህን አድርጉ። (ዕብራ 10 ፥ 23 - 25)';

/** የሰበካ ጉባኤ የአባላት ቤተሰብ መመዝገቢያ ካርድ · parish family membership card */
export const FAMILY_CARD_FORM = {
  id: '1FAIpQLSfpxc-MSACH_JBPQ22qC6YM4ZQkzcEmpMqq58uhbRbegQO9PQ',
  questions: {
    name: { entry: 136028743, page: 0, required: true },
    fatherName: { entry: 1216892049, page: 0, required: true },
    grandfatherName: { entry: 594190824, page: 0, required: true },
    christianName: { entry: 1106500385, page: 0, required: false },
    birthDate: { entry: 1937410643, page: 0, required: false },
    spouseName: { entry: 887750551, page: 0, required: false },
    spouseFatherName: { entry: 260335587, page: 0, required: false },
    spouseGrandfatherName: { entry: 1583339924, page: 0, required: false },
    spouseChristianName: { entry: 1175760103, page: 0, required: false },
    spouseBirthDate: { entry: 1516555888, page: 0, required: false },
    address: { entry: 1333166180, page: 0, required: true },
    confessor: { entry: 944239826, page: 0, required: false },
    addsFamily: { entry: 602205218, page: 0, required: true, options: ['አዎ', 'አይ'] },
    confirm: { entry: 1246866377, page: 11, required: true, options: ['ከዚህ በላይ የጻፍኩት ትክክል ነው።'] },
    signature: { entry: 1742894675, page: 11, required: true },
  },
} satisfies ParishForm;

/** One section of the family card for each family member: ten at most. */
export const FAMILY_MEMBERS: ReadonlyArray<{ name: Question; christianName: Question; relation: Question; another?: Question }> = [
  { name: { entry: 533867702, page: 1, required: true }, christianName: { entry: 161341129, page: 1, required: false }, relation: { entry: 187738839, page: 1, required: false }, another: { entry: 1137993789, page: 1, required: true, options: ['አዎ', 'አይ'] } },
  { name: { entry: 263319176, page: 2, required: true }, christianName: { entry: 1653401890, page: 2, required: false }, relation: { entry: 1993536120, page: 2, required: false }, another: { entry: 986896814, page: 2, required: true, options: ['አዎ', 'አይ'] } },
  { name: { entry: 504293055, page: 3, required: true }, christianName: { entry: 1335121260, page: 3, required: false }, relation: { entry: 1709238151, page: 3, required: false }, another: { entry: 1093499392, page: 3, required: true, options: ['አዎ', 'አይ'] } },
  { name: { entry: 1641167753, page: 4, required: true }, christianName: { entry: 1315280081, page: 4, required: false }, relation: { entry: 1519028818, page: 4, required: false }, another: { entry: 704775922, page: 4, required: true, options: ['አዎ', 'አይ'] } },
  { name: { entry: 77767105, page: 5, required: true }, christianName: { entry: 962646325, page: 5, required: false }, relation: { entry: 1442683171, page: 5, required: false }, another: { entry: 691672933, page: 5, required: true, options: ['አዎ', 'አይ'] } },
  { name: { entry: 25623797, page: 6, required: true }, christianName: { entry: 985863451, page: 6, required: false }, relation: { entry: 1761216778, page: 6, required: false }, another: { entry: 2001406969, page: 6, required: true, options: ['አዎ', 'አይ'] } },
  { name: { entry: 1609493238, page: 7, required: true }, christianName: { entry: 1150611314, page: 7, required: false }, relation: { entry: 732351254, page: 7, required: false }, another: { entry: 1112329273, page: 7, required: true, options: ['አዎ', 'አይ'] } },
  { name: { entry: 1603376010, page: 8, required: true }, christianName: { entry: 2118467016, page: 8, required: false }, relation: { entry: 91861430, page: 8, required: false }, another: { entry: 1128291366, page: 8, required: true, options: ['አዎ', 'አይ'] } },
  { name: { entry: 1280133647, page: 9, required: true }, christianName: { entry: 402393343, page: 9, required: false }, relation: { entry: 1107622267, page: 9, required: false }, another: { entry: 2000863775, page: 9, required: true, options: ['አዎ', 'አይ'] } },
  { name: { entry: 137306963, page: 10, required: true }, christianName: { entry: 645569366, page: 10, required: false }, relation: { entry: 1022631576, page: 10, required: false } },
];

/** The family card's last section, where the member confirms and signs. */
export const FAMILY_CARD_LAST_PAGE = 11;
