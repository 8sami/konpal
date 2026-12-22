// The dashboard's sample charts are written against January 2025. These move
// them to the present, so the demo always reads as this month's numbers:
// 18 January 2025, the last sample day, becomes today, and every other day
// keeps its distance from it.

const ANCHOR = Date.UTC(2025, 0, 18);

function offset(): number {
  const now = new Date();
  return Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) - ANCHOR;
}

/** A sample ISO day ("2025-01-14") moved to the present, as an ISO day. */
export function sampleDay(iso: string): string {
  return new Date(Date.parse(`${iso}T00:00:00Z`) + offset()).toISOString().slice(0, 10);
}

/** A sample ISO day moved to the present, as a Date for a chart's range. */
export function sampleDate(iso: string): Date {
  return new Date(sampleDay(iso));
}

/** "December 2026": the month the sample data now ends in. */
export function sampleMonth(): string {
  return new Date(ANCHOR + offset()).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** "Dec 2026", for a one-bar category chart. */
export function sampleMonthShort(): string {
  return new Date(ANCHOR + offset()).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
