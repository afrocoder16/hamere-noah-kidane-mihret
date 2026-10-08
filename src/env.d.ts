/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PARISH_JOURNAL_SHEET_CSV_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
