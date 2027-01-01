# Images and documents

Everything in `public/` is copied into the website unchanged, and anyone can download it. Keep private, draft, and retired files out of it.

## Locations

| Folder | Use |
| --- | --- |
| `public/images/parish/brand/` | The church emblem shown in the header. |
| `public/images/parish/church/` | The building, services, and congregation. Includes the home hero and the social sharing card. |
| `public/images/parish/clergy/` | Clergy portraits and group photographs. |
| `public/images/parish/community/` | Parish gatherings and events. |
| `public/images/parish/history/` | Web copies of the pictures in the parish story on About Us, supplied by the parish contact on 2027-01-01. Whether any were enhanced with AI tools is unconfirmed, needs verification. |
| `public/images/parish/ministries/` | Mahlet and Sunday School. |
| `public/images/parish/decorative/` | Artwork used as decoration or background. |
| `public/images/parish/faith/` | The six pictures on Our Faith: the Nicene Creed and the five mysteries. |
| `public/images/heritage/` | Third-party photographs from Wikimedia Commons. |
| `public/icons/` | The browser tab icon. |
| `public/documents/` | Approved parish council PDFs. |

## Adding images

- Use a lowercase, hyphenated name that describes the picture, such as `parish-run-2027.jpg`.
- Aim for at least 1600 pixels on the longer side and under about 500 KB. WebP gives the smallest files.
- In source code, pass the path through `u()` from `src/lib/url.ts`.
- Publish photographs of parishioners only with permission, and take particular care with children.
- The site does not credit its images. For a picture taken from another website, keep a note of where it came from. The records of the pictures credited earlier are in [`archive/images/credits-at-removal.json`](../archive/images/README.md).

`npm test` fails if the source names an image that is not in `public/`.

## Special files

| File | Role |
| --- | --- |
| `parish/church/hero-iconostasis-760.webp`, `-1200.webp`, `-1800.webp`, `-2880.webp` | Home hero, shown full screen with no frame: the sanctuary wall with the closed curtain, 2880 × 3236 pixels at full size (the carpet below the curtain is cut off, so the picture ends at the foot of the curtain). One picture in four sizes (760, 1200, 1800 and 2880 pixels wide). The page picks the size by itself: a phone gets a lighter copy, a large or sharp screen gets the full one. The parish name is set on the curtain, so the curtain must stay in the middle of the picture and keep its place (about 1140 pixels down, ending about 3236 down, in the full-size picture). To replace it with another picture of the same shape, make all four with the same names; for a different shape, the numbers at the top of the style block in [`HomeHero.astro`](../src/components/home/HomeHero.astro) need to change too. The full-size original, with the carpet, is `church-background-2880px.png` in [`archive/images/originals/parish/church/`](../archive/images/README.md): to rebuild the four sizes, cut it to the top 3236 rows, then resize to each width. The earlier hero, `church-interior-enhanced-1200.webp`, `-1800.webp`, `-2880.webp`, is still in the folder, unused. |
| `parish/church/hero-church.webp` | The default picture for news posts (it was the Home hero until 2026-12-21). Keep this name. |
| `parish/church/share-card.jpg` | Shown when a page is shared on social media. 1200 × 630 pixels. |
| `parish/faith/*.webp` | Web copies (about 200 KB each) of the six full-size pictures in [`archive/images/art/mysteries/`](../archive/images/README.md), which are kept untouched. `nicene-creed.webp` is cropped square to remove a Greek caption; `baptism.webp` is upright (900 × 1200). To replace one, upload a new file with the same name. |
| `parish/brand/church-emblem.webp` | The header emblem, 228 × 256 pixels with a transparent background, made from the full-size file in [`archive/images/originals/`](../archive/images/README.md). The wording beside it is `PARISH.brandName` in `src/data/parish.ts`. |
| `parish/decorative/tsenatsil.webp`, `kebero.webp` | The gold sistrum (top right) and the drum (bottom left) of the Home journal. 260 × 665 and 520 × 465 pixels, transparent backgrounds. Supplied by Samson on 29 December 2026 with the backgrounds already removed. Where the artwork came from, and its licence, are not recorded yet. The originals are in `archive/images/originals/parish/decorative/`. |
| `parish/decorative/processional-cross.webp` | The gold Ethiopian cross on the About page: above the name in the header, and above the verse in the clergy section. 180 × 360 pixels, transparent background. Supplied by Samson on 26 December 2026 with the background already removed. Where the artwork came from, and its licence, are not recorded yet. The original is `archive/images/originals/parish/decorative/processional-cross.png`. |

## AI-enhanced images

These pictures were enhanced with AI tools:

| Published file | Picture |
| --- | --- |
| `parish/church/hero-iconostasis-760.webp`, `-1200.webp`, `-1800.webp`, `-2880.webp` | Home hero, the sanctuary wall with the closed curtain. Supplied already enhanced (2880 pixels wide); the tool used is unconfirmed, needs verification |
| `parish/church/church-interior-enhanced-1200.webp`, `-1800.webp`, `-2880.webp` | Earlier Home hero, the sanctuary wall. No longer used: moved to [`archive/images/unused/`](../archive/README.md) on 25 December 2026. |
| `parish/church/hero-church.webp` | Earlier view of the sanctuary |
| `parish/church/nave.webp` | Church interior |
| `parish/decorative/kidane-mihret-icon.webp` | Kidane Mihret icon |
| `parish/decorative/gondar-ceiling.webp` | Gondar church ceiling |

No page on the site says so. Keep this list up to date when another picture is enhanced.

The untouched files, with any content credentials embedded in them, are in [`archive/images/originals/`](../archive/images/README.md). The published WebP copies do not carry that information.

On 25 December 2026, 29 pictures were re-compressed in place (JPEG with mozjpeg, WebP at a lower quality) with the same file names and formats, because the journal sheet accepts these paths. Their untouched originals are in `archive/images/originals/` under the same folder names. Do not change a file name or format without checking the sheets first.

## Retiring images

1. Remove every reference in `src/`.
2. Move the file to `archive/images/`.
3. Record it in the [archive inventory](../archive/README.md).

## News post images

These come from the journal sheet, not from this folder. See the [journal guide](parish-journal-google-sheets.md#images).
