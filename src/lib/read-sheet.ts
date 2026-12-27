/** Fetch a published Google Sheet, retrying transient failures during a build. */
export async function readSheet<T>(url: string, parse: (csv: string) => T | null, invalidColumns: string): Promise<T> {
  const delays = import.meta.env.DEV ? [0] : [0, 2_000, 5_000];
  let failure: unknown;

  for (const delay of delays) {
    if (delay) await new Promise((resolve) => setTimeout(resolve, delay));
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(10_000) });
      if (!response.ok) throw new Error(`Google Sheets returned ${response.status}`);
      const parsed = parse(await response.text());
      if (parsed === null) throw new Error(invalidColumns);
      return parsed;
    } catch (error) {
      failure = error;
    }
  }

  throw failure;
}
