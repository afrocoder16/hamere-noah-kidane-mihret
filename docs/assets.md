# Images and documents

Everything in `public/` is copied into the website unchanged, and anyone can download it. Keep private, draft, and retired files out of it.

## Locations

| Folder | Use |
| --- | --- |
| `public/images/parish/brand/` | The church emblem shown in the header. |
| `public/images/parish/church/` | The building, services, and congregation. Includes the home hero and the social sharing card. |
| `public/images/parish/clergy/` | Clergy portraits and group photographs. |
| `public/images/parish/community/` | Parish gatherings and events. |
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
| `parish/church/hero-church.webp` | Home hero, and the default picture for news posts. Keep this name. |
| `parish/church/share-card.jpg` | Shown when a page is shared on social media. 1200 × 630 pixels. |
| `parish/faith/*.webp` | Web copies (about 200 KB each) of the six full-size pictures in [`archive/images/art/mysteries/`](../archive/images/README.md), which are kept untouched. `nicene-creed.webp` is cropped square to remove a Greek caption; `baptism.webp` is upright (900 × 1200). To replace one, upload a new file with the same name. |
| `parish/brand/church-emblem.webp` | The header emblem, 228 × 256 pixels with a transparent background, made from the full-size file in [`archive/images/originals/`](../archive/images/README.md). The wording beside it is `PARISH.brandName` in `src/data/parish.ts`. |

## AI-enhanced images

These pictures were enhanced with AI tools:

| Published file | Picture |
| --- | --- |
| `parish/church/hero-church.webp` | Home view of the sanctuary |
| `parish/church/nave.webp` | Church interior |
| `parish/decorative/kidane-mihret-icon.webp` | Kidane Mihret icon |
| `parish/decorative/gondar-ceiling.webp` | Gondar church ceiling |

No page on the site says so. Keep this list up to date when another picture is enhanced.

The untouched files, with any content credentials embedded in them, are in [`archive/images/originals/`](../archive/images/README.md). The published WebP copies do not carry that information.

## Retiring images

1. Remove every reference in `src/`.
2. Move the file to `archive/images/`.
3. Record it in the [archive inventory](../archive/README.md).

## News post images

These come from the journal sheet, not from this folder. See the [journal guide](parish-journal-google-sheets.md#images).
