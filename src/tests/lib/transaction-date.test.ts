import { formatTransactionDate, isDateOnly } from '@/lib/transaction-date';

describe('formatTransactionDate', () => {
  const originalTz = process.env.TZ;

  afterEach(() => {
    process.env.TZ = originalTz;
  });

  it('keeps the stored day for date-only values west of UTC', () => {
    process.env.TZ = 'America/Sao_Paulo';
    expect(
      formatTransactionDate('2026-12-04T00:00:00.000Z', { month: 'short', day: 'numeric', year: 'numeric' }),
    ).toBe('Dec 4, 2026');
  });

  it('keeps the stored day for date-only values east of UTC', () => {
    process.env.TZ = 'Asia/Tokyo';
    expect(formatTransactionDate(Date.UTC(2026, 11, 4))).toBe('12/4/2026');
  });

  it('uses the local time zone for values with a time of day', () => {
    process.env.TZ = 'America/Sao_Paulo';
    // 01:30 UTC on Dec 5 is 22:30 on Dec 4 in Sao Paulo
    expect(formatTransactionDate('2026-12-05T01:30:00.000Z')).toBe('12/4/2026');
  });

  it('returns an empty string for invalid input', () => {
    expect(formatTransactionDate('not a date')).toBe('');
  });
});

describe('isDateOnly', () => {
  it('detects UTC midnight', () => {
    expect(isDateOnly(new Date('2026-12-04T00:00:00Z'))).toBe(true);
    expect(isDateOnly(new Date('2026-12-04T00:00:01Z'))).toBe(false);
  });
});
