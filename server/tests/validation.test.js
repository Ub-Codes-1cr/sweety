import test from 'node:test';
import assert from 'node:assert/strict';
import { validateReading, isValidDateString } from '../src/validation/reading.js';
import { getReportRange } from '../src/routes/reports.js';

test('validateReading accepts valid reading', () => {
  const err = validateReading({
    date: '2026-12-16',
    slot: 'morning',
    value: 110,
  });
  assert.equal(err, null);
});

test('validateReading rejects a 5th reading on the same date', () => {
  const err = validateReading(
    { date: '2026-12-16', slot: 'morning', value: 110 },
    { existingForDate: [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }] }
  );
  assert.ok(err);
});

test('validateReading rejects out-of-range glucose values', () => {
  const low = validateReading({ date: '2026-12-16', slot: 'morning', value: 39 });
  const high = validateReading({ date: '2026-12-16', slot: 'morning', value: 601 });
  assert.equal(low?.field, 'value');
  assert.equal(high?.field, 'value');
});

test('isValidDateString rejects invalid calendar dates', () => {
  assert.equal(isValidDateString('2026-02-30'), false);
  assert.equal(isValidDateString('2026-12-16'), true);
});

test('getReportRange computes daily, mtd, and monthly ranges', () => {
  assert.deepEqual(getReportRange('daily', '2026-12-16'), {
    from: '2026-12-16',
    to: '2026-12-16',
  });
  assert.deepEqual(getReportRange('mtd', '2026-12-16'), {
    from: '2026-12-01',
    to: '2026-12-16',
  });
  assert.deepEqual(getReportRange('monthly', '2026-12-16'), {
    from: '2026-11-01',
    to: '2026-11-30',
  });
  assert.deepEqual(getReportRange('monthly', '2026-01-10'), {
    from: '2025-12-01',
    to: '2025-12-31',
  });
});
