import assert from 'node:assert/strict';
import { test } from 'node:test';
import { describeLink, linksInCell, safeLink, splitText } from '../src/lib/links.ts';
import { describeLinks, kindFromType } from '../src/lib/link-types.ts';

test('only secure links are kept, and a missing https is filled in', () => {
  assert.equal(safeLink('www.example.org/a.pdf'), 'https://www.example.org/a.pdf');
  assert.equal(safeLink('drive.google.com/file/d/abc/view'), 'https://drive.google.com/file/d/abc/view');
  for (const value of ['javascript:alert(1)', 'http://example.org', 'https://name:secret@example.org', 'see the board', '']) {
    assert.equal(safeLink(value), null, value);
  }
});

test('a cell may hold several links', () => {
  assert.deepEqual(linksInCell('https://a.org/x.pdf, https://b.org/y\nwww.c.org'), {
    links: ['https://a.org/x.pdf', 'https://b.org/y', 'https://www.c.org/'],
    bad: [],
  });
  assert.deepEqual(linksInCell('notice.pdf'), { links: [], bad: ['notice.pdf'] });
  // A comma inside an address is part of it.
  assert.deepEqual(linksInCell('https://maps.example.org/@43.5,-96.7').links, ['https://maps.example.org/@43.5,-96.7']);
});

test('each link is named by what it leads to', () => {
  const kinds: Array<[string, string]> = [
    ['https://example.org/files/bulletin.PDF?v=2', 'pdf'],
    ['https://docs.google.com/document/d/abc/edit', 'doc'],
    ['https://docs.google.com/spreadsheets/d/abc/edit#gid=0', 'sheet'],
    ['https://docs.google.com/presentation/d/abc/edit', 'slides'],
    ['https://docs.google.com/forms/d/e/abc/viewform', 'form'],
    ['https://forms.gle/abc', 'form'],
    ['https://drive.google.com/drive/folders/abc', 'folder'],
    ['https://drive.google.com/file/d/abc/view?usp=sharing', 'drive'],
    ['https://www.facebook.com/share/p/1P9/', 'facebook'],
    ['https://youtu.be/abc', 'video'],
    ['https://example.org/hymn.mp3', 'audio'],
    ['https://example.org/about', 'web'],
  ];
  for (const [url, kind] of kinds) assert.equal(describeLink(url).kind, kind, url);
});

test('Google files can be shown inside the page', () => {
  assert.equal(describeLink('https://drive.google.com/open?id=abc').preview, 'https://drive.google.com/file/d/abc/preview');
  assert.equal(describeLink('https://docs.google.com/document/d/abc/edit').preview, 'https://docs.google.com/document/d/abc/preview');
  assert.equal(describeLink('https://docs.google.com/document/d/e/xyz/pub').preview, 'https://docs.google.com/document/d/e/xyz/pub?embedded=true');
  assert.equal(describeLink('https://docs.google.com/forms/d/e/xyz/viewform').preview, 'https://docs.google.com/forms/d/e/xyz/viewform?embedded=true');
  assert.equal(describeLink('https://example.org/a.pdf').preview, undefined);
});

test('an address typed in a notice becomes a link, without the punctuation after it', () => {
  assert.deepEqual(splitText('Read it at https://example.org/a.pdf. Then (www.example.org).'), [
    { text: 'Read it at ' },
    { text: 'example.org/…', url: 'https://example.org/a.pdf' },
    { text: '. Then (' },
    { text: 'example.org', url: 'https://www.example.org/' },
    { text: ').' },
  ]);
  assert.deepEqual(splitText('ቅዳሴ 6:00'), [{ text: 'ቅዳሴ 6:00' }]);
});

test('Drive says what a file is, and a private one is reported', async () => {
  assert.equal(kindFromType('application/pdf'), 'pdf');
  const answer = (status: number, type: string) => (async () => new Response(null, { status, headers: { 'content-type': type } })) as typeof fetch;
  const url = 'https://drive.google.com/file/d/abc/view';
  const closed: string[] = [];
  assert.equal((await describeLinks([url], (link) => closed.push(link), answer(200, 'application/pdf')))[0].kind, 'pdf');
  assert.equal(closed.length, 0);
  assert.equal((await describeLinks([url], (link) => closed.push(link), answer(403, 'text/html')))[0].kind, 'drive');
  assert.deepEqual(closed, [url]);
});
