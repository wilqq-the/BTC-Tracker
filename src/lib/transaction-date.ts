/**
 * Transaction date formatting.
 *
 * Manually entered transactions are date-only values: "2026-12-04" is stored
 * as UTC midnight (2026-12-04T00:00:00Z). Formatting that instant in the
 * browser time zone shows the previous day west of UTC (e.g. Dec 3, 21:00 in
 * UTC-3), so date-only values are formatted in UTC instead.
 *
 * Values with a real time of day (exchange sync, Auto DCA) keep the local
 * time zone, so their day matches what the user saw when they happened.
 */
export function isDateOnly(date: Date): boolean {
  return (
    date.getUTCHours() === 0 &&
    date.getUTCMinutes() === 0 &&
    date.getUTCSeconds() === 0 &&
    date.getUTCMilliseconds() === 0
  );
}

export function formatTransactionDate(
  value: string | number | Date,
  options: Intl.DateTimeFormatOptions = {},
  locale: string | undefined = 'en-US',
): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString(
    locale,
    isDateOnly(date) ? { ...options, timeZone: 'UTC' } : options,
  );
}
