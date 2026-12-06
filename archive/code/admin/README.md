# Archived admin workspace

The `/admin` dashboard and sign-in page, removed from the website on 5 December 2026 before launch.

It saved drafts in the visitor's own browser and could not publish anything, because the server it was designed for was never built. The website's news comes from the [Google Sheet](../../../docs/parish-journal-google-sheets.md) and is not affected by its removal.

## Contents

Folders mirror where each file used to live.

| Path here | What it is |
| --- | --- |
| `src/pages/admin/` | The dashboard and sign-in pages |
| `src/components/admin/AdminDashboard.astro` | The dashboard interface |
| `src/layouts/Admin.astro` | The shell around both pages |
| `src/lib/admin/` | Typed client for the proposed server |
| [`docs/admin-phase-two.md`](docs/admin-phase-two.md) | Specification of that server |

## Keep or delete

Delete it if the parish will go on publishing from the Google Sheet. Keep it if someone plans to build the server; it is a working interface waiting for one.

## Restoring

1. Move the code back:

   ```bash
   git mv archive/code/admin/src/pages/admin src/pages/admin
   git mv archive/code/admin/src/components/admin src/components/admin
   git mv archive/code/admin/src/lib/admin src/lib/admin
   git mv archive/code/admin/src/layouts/Admin.astro src/layouts/Admin.astro
   ```

2. Bring back the three photographs its media library shows:

   ```bash
   mkdir -p public/images/parish/community
   git mv archive/images/unused/parish/community/parish-run-finish.jpg public/images/parish/community/
   git mv archive/images/unused/parish/community/parish-run-gathering.jpg public/images/parish/community/
   git mv archive/images/unused/parish/clergy/clergy-together.jpg public/images/parish/clergy/
   ```

3. To connect a server, declare `PUBLIC_ADMIN_API_URL` in `src/env.d.ts` and `.env.example`, and pass it to the build step in `.github/workflows/deploy.yml`.
4. Run `npm run check`, `npm test`, and `npm run build`.
