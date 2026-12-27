/**
 * link-types.ts: a Google Drive address does not say what the file is, so the
 * build asks Drive. A PDF can then be labelled a PDF.
 */
import { describeLink, type LinkKind, type SheetLink } from './links.ts';

const BY_TYPE: Array<[RegExp, LinkKind]> = [
  [/^application\/pdf/, 'pdf'],
  [/^image\//, 'image'],
  [/^audio\//, 'audio'],
  [/^video\//, 'video'],
  [/wordprocessingml|msword|opendocument\.text/, 'doc'],
  [/spreadsheetml|ms-excel|opendocument\.spreadsheet|^text\/csv/, 'sheet'],
  [/presentationml|ms-powerpoint|opendocument\.presentation/, 'slides'],
];

export const kindFromType = (type: string): LinkKind | undefined =>
  BY_TYPE.find(([pattern]) => pattern.test(type.toLowerCase()))?.[1];

/**
 * Describes each link, asking Drive about its files. A file Drive will not name
 * stays "a file on Google Drive", and `onClosed` is told when it looks private.
 */
export async function describeLinks(
  urls: readonly string[],
  onClosed: (url: string) => void = () => {},
  ask: typeof fetch = fetch,
): Promise<SheetLink[]> {
  return Promise.all(urls.map(describeLink).map(async (link) => {
    if (!link.driveId) return link;
    try {
      const response = await ask(`https://drive.usercontent.google.com/download?id=${link.driveId}&export=download`, {
        method: 'HEAD', signal: AbortSignal.timeout(10_000),
      });
      if ([401, 403, 404].includes(response.status)) onClosed(link.url);
      const kind = response.ok ? kindFromType(response.headers.get('content-type') ?? '') : undefined;
      return kind ? { ...link, kind } : link;
    } catch {
      return link;
    }
  }));
}
