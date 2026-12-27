/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PARISH_JOURNAL_SHEET_CSV_URL?: string;
  readonly PARISH_NOTICES_SHEET_CSV_URL?: string;
  readonly PARISH_CALENDAR_ICS_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

interface Window {
  /** set once the reveal-on-scroll observer is running */
  revealReady?: boolean;
}
