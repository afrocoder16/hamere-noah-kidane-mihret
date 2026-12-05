# Images, icons, and documents

Astro copies `public/` into the built site. Files here are public URLs, so source code passes their paths through `u()` from `src/lib/url.ts` to account for the GitHub Pages base path.

| Location | Use |
| --- | --- |
| `public/images/parish/church/` | Church building and interior photos, including the home hero. |
| `public/images/parish/clergy/` | Clergy portraits and group photos. |
| `public/images/parish/community/` | Parish gatherings and run photos. |
| `public/images/parish/ministries/` | Deacons, Mahlet, and Sunday School photos. |
| `public/images/parish/decorative/` | Artwork and decorative backgrounds used on parish pages. |
| `public/images/heritage/` | Retained third-party art used on the website. |
| `public/icons/` | The parish favicon. |
| `public/documents/` | Approved parish council PDFs exposed for download. |
| `src/data/image-credits.json` | Source and licence records for heritage art and the altered Gondar ceiling. |
| `archive/images/` | Retired images and unused starter icons, outside the published website. |

For new images, use a descriptive lowercase filename with hyphens, such as `parish-run-2026.jpg`, and place it in the matching folder. Existing image filenames were preserved during the move to avoid changing their identity. Publish large images as WebP and keep the original in `archive/images/originals/`. Add a source and licence record for any new third-party art. Keep private, draft, and retired files outside `public/`.

The journal's `Image URL` cell can use a current site path such as `/images/parish/community/running.jpg`, a public image URL, or a Google Drive sharing link. A blank or failed image uses `/images/parish/church/hero-church.webp`. The loader maps old `/pics/filename`, `/pics/folder/filename`, and `/art/filename` values in Sheet rows to their current folders. New rows should use current paths. Direct links to the old URLs are not served by the site. See [parish-journal-google-sheets.md](parish-journal-google-sheets.md) for editor instructions.

## AI-enhanced images

These were enhanced with AI tools: the home hero (`church/hero-church.webp`), the church interior (`church/church1.webp`), the Kidane Mihret icon (`decorative/kidane_meheret-new.webp`), and the Gondar ceiling (`decorative/hero-angels.webp`). The Credits page says so; keep it current when adding another. A changed third-party image also needs a `changes` note in `image-credits.json`, and a share-alike licence applies to the changed copy too. The untouched files, including any content credentials embedded in them, are in `archive/images/originals/`; the WebP copies do not carry that metadata.

## Publishing and retiring

Before publishing photos of parishioners, especially children, confirm that sharing is permitted. For retired assets, move the file to `archive/images/` and record its former path and credits there. Update site references before moving it. The [archive inventory](../archive/images/README.md) records the earlier third-party art cleanup.
