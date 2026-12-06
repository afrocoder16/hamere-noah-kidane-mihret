# Archive

Material the website no longer uses. Nothing here is published, built, type checked, or tested. It is kept so that it can be reviewed and deleted before launch.

## Inventory

| Path | Contents | Why it is here | Delete? |
| --- | --- | --- | --- |
| `images/originals/` | Full-size originals of six pictures now published as WebP, and of the header emblem (about 18 MB) | Replaced by lighter copies | **Copy elsewhere first.** These are the master files, and they carry the content credentials. |
| `images/unused/` | 18 parish photographs (about 1.6 MB) | Not shown on any page | Yes, once the parish confirms it has its own copies or does not want them. |
| `images/art/` | 26 third-party pictures, about 29 MB | Removed from the site in October 2026 | Yes. |
| `images/*-before-archive.*` | Credits and gallery text as they were before that removal | Record of the above | Together with `images/art/`. |
| `images/starter-icons/` | The icons that came with the Astro starter | Replaced by the parish icon | Yes. |
| [`code/admin/`](code/admin/README.md) | The `/admin` dashboard, sign-in page, and server specification | It could only save drafts in one browser | Yes, if the parish will keep publishing from the Google Sheet. |
| `code/components/ThreeChambers.astro` | A section explaining the three chambers of a church | Never placed on a page | Yes, unless the parish wants the section. |
| `code/data/unused-parish-content.ts` | Text on the three chambers, the three chant modes, and six ministries | No page shows it | Yes, unless the text is wanted. |
| `code/lib/legacy-image-paths.ts` | Translated old `/pics/` and `/art/` addresses typed in the journal sheet | On 5 December 2026 the sheet used none | Yes. |
| `code/scripts/` | Two screenshot helpers tied to one computer | Not part of the website | Yes. |
| `code/styles/unused.css` | Style rules nothing referred to | Unused | Yes. |
| `docs/` | Two superseded guides | Replaced by the guides in `docs/` | Yes. |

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
