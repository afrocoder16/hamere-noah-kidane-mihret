# Archive

Material the website no longer uses. Nothing here is published, built, type checked, or tested. It is kept so that it can be reviewed and deleted before launch.

## Inventory

| Path | Contents | Why it is here | Delete? |
| --- | --- | --- | --- |
| `images/originals/` | Full-size originals of six pictures now published as WebP, and of the header emblem (about 18 MB). Since 25 December 2026 also the originals of 29 pictures that were re-compressed so pages load faster (about 9.6 MB), in the same folders as under `public/images/`. | Replaced by lighter copies | **Copy elsewhere first.** These are the master files, and they carry the content credentials. |
| `images/unused/` | 16 parish photographs (about 1 MB), and since 25 December 2026 five more pictures (about 2.2 MB): `heritage/icon-2.jpg`, the earlier Home hero `parish/church/church-interior-enhanced-*.webp` in three sizes, and `parish/church/nave-vault.webp` | Not shown on any page | Yes, once the parish confirms it has its own copies or does not want them. |
| `images/art/` | 26 third-party pictures, about 29 MB | Removed from the site in October 2026 | Yes, except `images/art/mysteries/`: the full-size originals of the six pictures on Our Faith, which returned on 11 December 2026 as lighter copies in `public/images/parish/faith/`. **Copy those six elsewhere first.** |
| `images/*-before-archive.*` | Credits and gallery text as they were before that removal | Record of the above | Together with `images/art/`. |
| `images/credits-at-removal.json` | Source, artist, and licence of the seven Wikimedia pictures still on the site | The site no longer credits its images | Keep. It is the only record of where those pictures came from. |
| `images/starter-icons/` | The icons that came with the Astro starter | Replaced by the parish icon | Yes. |
| [`code/admin/`](code/admin/README.md) | The `/admin` dashboard, sign-in page, and server specification | It could only save drafts in one browser | Yes, if the parish will keep publishing from the Google Sheet. |
| `code/pages/sacred-art.astro`, `code/data/gallery.ts`, `code/components/AngelBand.astro` | The Sacred Art gallery: page, picture descriptions, and the row of winged faces at its foot | Archived on 11 December 2026 as not needed for now | Only if the parish will not want the gallery. The pictures it used are still in `public/images/heritage/`, because other pages show them. |
| `code/previews/` | The five design-preview pages (`name-preview`, `hero-preview`, `faith-preview`, `news-board-preview`, `news-events-preview`), their components, and the sample words for two of them | Tools for choosing designs. Left in `src/pages/` they would have been public pages | Yes, once the parish has chosen its designs. To look at one again, move its page to `src/pages/`, and the matching `components/` and `data/` files back to `src/components/previews/` and `src/data/`. |
| `code/components/ChurchNotices.astro` | A list of church notices | Nothing used it: the News & Events board and the Home notice replaced it | Yes. |
| `code/components/ThreeChambers.astro` | A section explaining the three chambers of a church | Never placed on a page | Yes, unless the parish wants the section. |
| `code/data/unused-parish-content.ts` | Text on the three chambers, the three chant modes, and six ministries | No page shows it | Yes, unless the text is wanted. |
| `code/lib/legacy-image-paths.ts` | Translated old `/pics/` and `/art/` addresses typed in the journal sheet | On 5 December 2026 the sheet used none | Yes. |
| `code/pages/membership.astro` | The Membership page: what membership means, in steps, with the records members keep | Archived on 25 December 2026: the membership section on the Give page (`/give#membership`) is used instead, and `/membership` forwards there | Yes, unless the parish wants its wording back. |
| `code/scripts/` | Two screenshot helpers tied to one computer | Not part of the website | Yes. |
| `code/styles/unused.css` | Style rules nothing referred to | Unused | Yes. |
| `docs/` | Two superseded guides | Replaced by the guides in `docs/` | Yes. |

## Bringing the Sacred Art page back

1. Move `code/pages/sacred-art.astro` to `src/pages/sacred-art.astro`, replacing the small forwarding page there.
2. Move `code/data/gallery.ts` to `src/data/gallery.ts`, and `code/components/AngelBand.astro` to `src/components/ornament/AngelBand.astro`.
3. Add `['/sacred-art', 'Sacred art']` to `COLS` in `src/components/layout/Footer.astro`, and a link to `/sacred-art` in the Sacred art section of `src/pages/faith.astro`.
4. Make `src/pages/gallery.astro` forward to `/sacred-art` again.

The page no longer shows a credit under each picture. The records of where the pictures came from are in `images/credits-at-removal.json`.

## Bringing the Membership page back

1. Move `code/pages/membership.astro` to `src/pages/membership.astro`, replacing the small forwarding page there.
2. Point **Become a member** in `src/components/layout/Nav.astro` (two places), the footer (`COLS` in `Footer.astro`) and the invitation on Home (`src/pages/index.astro`) at `/membership` again.

## Deleting

```bash
git rm -r archive/images/art        # one part at a time
git commit -m "Delete retired artwork"
```

- Deleting files removes them from the current version only. They remain in the repository's history, and the repository is public. Removing them from history is a separate, deliberate operation.
- If you delete the whole folder, also remove the links to it in `docs/README.md`, `docs/architecture.md`, `docs/assets.md`, and `docs/launch-checklist.md`.

## Restoring

Move the file back with `git mv` and restore the references to it. Archived code expects the folder layout of the time it was removed, so its import paths need updating.

More detail: [images](images/README.md) · [documents](docs/README.md).
