/**
 * links.ts: the links editors put in the parish sheets. Reads them out of a
 * cell or out of running text, keeps only safe ones, and works out what each
 * one is, so a page can say "PDF document" instead of showing a long address.
 */

export type LinkKind =
  | 'pdf' | 'doc' | 'sheet' | 'slides' | 'form' | 'folder' | 'drive'
  | 'image' | 'audio' | 'video' | 'facebook' | 'file' | 'web';

export interface SheetLink {
  url: string;
  kind: LinkKind;
  /** "drive.google.com", so a reader knows where a tap will go */
  host: string;
  /** an address that can be shown inside the page, for Google files */
  preview?: string;
  /** set for a single file on Google Drive, whose kind only Drive knows */
  driveId?: string;
}

/**
 * A secure link as an editor might type it, with or without "https://". Null for
 * anything else: other schemes, plain http, and addresses carrying a password.
 */
export function safeLink(value: string): string | null {
  let text = value.trim().replace(/^[<"'“‘]+|[>"'”’]+$/g, '');
  if (/^(www\.|(drive|docs|sites)\.google\.com\/|forms\.gle\/|fb\.watch\/|youtu\.be\/)/i.test(text)) {
    text = `https://${text}`;
  }
  if (!URL.canParse(text)) return null;
  const url = new URL(text);
  return url.protocol === 'https:' && !url.username && !url.password && url.hostname.includes('.') ? url.href : null;
}

/** Every link in a cell. Several may be separated by spaces, new lines, ";" or ", ". */
export function linksInCell(cell: string): { links: string[]; bad: string[] } {
  const parts = cell.split(/[\s;]+|,(?=\s*(?:https?:|www\.))/i).map((part) => part.replace(/,$/, '')).filter(Boolean);
  const links: string[] = [];
  const bad: string[] = [];
  for (const part of parts) {
    const link = safeLink(part);
    if (link) links.push(link);
    else bad.push(part);
  }
  return { links: [...new Set(links)], bad };
}

const BY_EXTENSION: Array<[RegExp, LinkKind]> = [
  [/\.pdf$/i, 'pdf'],
  [/\.(docx?|odt|rtf|txt)$/i, 'doc'],
  [/\.(xlsx?|ods|csv)$/i, 'sheet'],
  [/\.(pptx?|odp|key)$/i, 'slides'],
  [/\.(jpe?g|png|gif|webp|heic|avif)$/i, 'image'],
  [/\.(mp3|m4a|wav|ogg|aac)$/i, 'audio'],
  [/\.(mp4|mov|webm)$/i, 'video'],
  [/\.(zip|rar|7z|epub)$/i, 'file'],
];

const GOOGLE_EDITORS: Record<string, LinkKind> = { document: 'doc', spreadsheets: 'sheet', presentation: 'slides', forms: 'form' };

/** What a safe link leads to, judged by its address alone. */
export function describeLink(href: string): SheetLink {
  const url = new URL(href);
  const host = url.hostname.replace(/^www\./, '').toLowerCase();
  const link = (kind: LinkKind, extra: Partial<SheetLink> = {}): SheetLink => ({ url: url.href, kind, host, ...extra });

  if (host === 'docs.google.com') {
    const [, type, rest] = /^\/(document|spreadsheets|presentation|forms)\/(.*)$/.exec(url.pathname) ?? [];
    if (type) {
      const id = /^(?:u\/\d+\/)?d\/(?!e\/)([\w-]+)/.exec(rest)?.[1];
      let preview: string | undefined;
      // A form shows itself; a file has a preview address; a published copy takes a flag.
      if (type === 'forms') preview = `${url.origin}${url.pathname.replace(/\/(edit|viewform)?$/, '')}/viewform?embedded=true`;
      else if (id) preview = `${url.origin}/${type}/d/${id}/preview`;
      else if (/\/pub(html|embed)?$/.test(url.pathname)) preview = `${url.origin}${url.pathname}?embedded=true`;
      return link(GOOGLE_EDITORS[type], { preview });
    }
  }
  if (host === 'forms.gle') return link('form');
  if (host === 'drive.google.com' || host === 'drive.usercontent.google.com') {
    if (/\/folders?\//.test(url.pathname)) return link('folder');
    const id = /\/file\/(?:u\/\d+\/)?d\/([\w-]+)/.exec(url.pathname)?.[1] ?? url.searchParams.get('id') ?? undefined;
    if (id && /^[\w-]+$/.test(id)) {
      return link('drive', { driveId: id, preview: `https://drive.google.com/file/d/${id}/preview` });
    }
  }
  if (/(^|\.)(facebook\.com|fb\.watch|fb\.com)$/.test(host)) return link('facebook');
  if (/(^|\.)(youtube\.com|youtu\.be|vimeo\.com)$/.test(host)) return link('video');
  return link(BY_EXTENSION.find(([pattern]) => pattern.test(url.pathname))?.[1] ?? 'web');
}

export type TextPart = { text: string; url?: string };

/** "drive.google.com/…": short enough to sit inside a sentence. */
export function shortLink(href: string): string {
  const url = new URL(href);
  const host = url.hostname.replace(/^www\./, '');
  return url.pathname.length > 1 || url.search ? `${host}/…` : host;
}

/**
 * Running text cut into plain pieces and links, so an address typed in a notice
 * can be tapped. Punctuation that ends the sentence stays outside the link.
 */
export function splitText(text: string): TextPart[] {
  const parts: TextPart[] = [];
  let from = 0;
  for (const match of text.matchAll(/(?:https:\/\/|www\.)[^\s<>"“”]+/gi)) {
    let address = match[0].replace(/[.,;:!?'’።፣፤፥]+$/u, '');
    // A closing bracket belongs to the sentence unless the address opened one.
    while (address.endsWith(')') && address.split(')').length > address.split('(').length) address = address.slice(0, -1);
    const url = safeLink(address);
    if (!url) continue;
    if (match.index > from) parts.push({ text: text.slice(from, match.index) });
    parts.push({ text: shortLink(url), url });
    from = match.index + address.length;
  }
  if (from < text.length) parts.push({ text: text.slice(from) });
  return parts;
}
