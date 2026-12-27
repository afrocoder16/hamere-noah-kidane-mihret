/** What each kind of link is called: in full, on a card, and on its page icon. */
import type { LinkKind } from './links';

export const LINK_LABELS: Record<LinkKind, { en: string; am: string; short: string; shortAm: string; icon: string }> = {
  pdf:      { en: 'PDF document',          am: 'ፒዲኤፍ ሰነድ',          short: 'PDF',      shortAm: 'ፒዲኤፍ',  icon: 'PDF' },
  doc:      { en: 'Document',              am: 'ሰነድ',                short: 'Document', shortAm: 'ሰነድ',    icon: 'DOC' },
  sheet:    { en: 'Spreadsheet',           am: 'የተመን ሉህ',           short: 'Sheet',    shortAm: 'ሉህ',     icon: 'XLS' },
  slides:   { en: 'Slides',                am: 'ስላይዶች',             short: 'Slides',   shortAm: 'ስላይድ',   icon: 'PPT' },
  form:     { en: 'Form to fill in',       am: 'የሚሞላ ቅጽ',           short: 'Form',     shortAm: 'ቅጽ',     icon: 'FORM' },
  folder:   { en: 'Folder of files',       am: 'የፋይሎች አቃፊ',          short: 'Folder',   shortAm: 'አቃፊ',    icon: 'DIR' },
  drive:    { en: 'File on Google Drive',  am: 'በጉግል ድራይቭ ያለ ፋይል',   short: 'File',     shortAm: 'ፋይል',    icon: 'FILE' },
  image:    { en: 'Picture',               am: 'ፎቶ',                 short: 'Picture',  shortAm: 'ፎቶ',     icon: 'IMG' },
  audio:    { en: 'Recording',             am: 'የድምፅ ቅጂ',           short: 'Audio',    shortAm: 'ድምፅ',    icon: '♪' },
  video:    { en: 'Video',                 am: 'ቪዲዮ',                short: 'Video',    shortAm: 'ቪዲዮ',    icon: '▶' },
  facebook: { en: 'Facebook post',         am: 'የፌስቡክ ልጥፍ',          short: 'Facebook', shortAm: 'ፌስቡክ',   icon: 'f' },
  file:     { en: 'File to download',      am: 'የሚወርድ ፋይል',          short: 'File',     shortAm: 'ፋይል',    icon: 'ZIP' },
  web:      { en: 'Web page',              am: 'ድረ ገጽ',              short: 'Link',     shortAm: 'ማስፈንጠሪያ', icon: 'WWW' },
};
