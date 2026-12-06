import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';

const walk = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? walk(`${dir}/${entry.name}`) : [`${dir}/${entry.name}`]);

test('every image and icon the source names exists in public/', () => {
  const missing: string[] = [];
  let checked = 0;
  for (const file of walk('src').filter((name) => /\.(astro|ts|css)$/.test(name))) {
    // block comments may show made-up example paths
    const text = readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    // quoted site paths such as '/images/parish/church/nave.webp'
    for (const [, path] of text.matchAll(/['"`](\/(?:images|icons)\/[^'"`$]+\.[a-z0-9]+)['"`]/gi)) {
      checked += 1;
      if (!existsSync(`public${path}`)) missing.push(`${file}: ${path}`);
    }
  }
  assert.deepEqual(missing, []);
  assert.ok(checked > 30, `only ${checked} paths were found, so the pattern has stopped matching`);
});

test('every heritage picture in the gallery and credits has its file', () => {
  const gallery = readFileSync('src/data/gallery.ts', 'utf8');
  const files = [...gallery.matchAll(/file: '([^']+)'/g)].map((match) => match[1]);
  assert.ok(files.length > 0);
  for (const file of files) assert.ok(existsSync(`public/images/heritage/${file}`), file);

  const credits = JSON.parse(readFileSync('src/data/image-credits.json', 'utf8')) as Array<{ file: string }>;
  for (const file of files) assert.ok(credits.some((entry) => entry.file === file), `no credit for ${file}`);
});
