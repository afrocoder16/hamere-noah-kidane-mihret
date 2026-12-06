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
| `public/images/heritage/` | Third-party photographs from Wikimedia Commons. |
| `public/icons/` | The browser tab icon. |
| `public/documents/` | Approved parish council PDFs. |

## Adding images

- Use a lowercase, hyphenated name that describes the picture, such as `parish-run-2027.jpg`.
- Aim for at least 1600 pixels on the longer side and under about 500 KB. WebP gives the smallest files.
- In source code, pass the path through `u()` from `src/lib/url.ts`.
- Publish photographs of parishioners only with permission, and take particular care with children.
- For any third-party picture, add its source and licence to `src/data/image-credits.json` before publishing it.

`npm test` fails if the source names an image that is not in `public/`.

## Special files

| File | Role |
| --- | --- |
| `parish/church/hero-church.webp` | Home hero, and the default picture for news posts. Keep this name. |
| `parish/church/share-card.jpg` | Shown when a page is shared on social media. 1200 × 630 pixels. |
| `parish/brand/church-emblem.webp` | The header emblem, 228 × 256 pixels with a transparent background, made from the full-size file in [`archive/images/originals/`](../archive/images/README.md). The wording beside it is `PARISH.brandName` in `src/data/parish.ts`. |

## AI-enhanced images

These pictures were enhanced with AI tools:

| Published file | Picture |
| --- | --- |
| `parish/church/hero-church.webp` | Home view of the sanctuary |
| `parish/church/nave.webp` | Church interior |
| `parish/decorative/kidane-mihret-icon.webp` | Kidane Mihret icon |
| `parish/decorative/gondar-ceiling.webp` | Gondar church ceiling |

The Credits page says so. Keep it up to date when adding another. A changed third-party image also needs a `changes` note in `image-credits.json`, and a share-alike licence applies to the changed copy as well.

The untouched files, with any content credentials embedded in them, are in [`archive/images/originals/`](../archive/images/README.md). The published WebP copies do not carry that information.

## Retiring images

1. Remove every reference in `src/`.
2. Move the file to `archive/images/`.
3. Record it in the [archive inventory](../archive/README.md).

## News post images

These come from the journal sheet, not from this folder. See the [journal guide](parish-journal-google-sheets.md#images).
