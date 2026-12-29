import test from 'node:test';
import assert from 'node:assert/strict';
import { dateKey, monthAtOffset, monthBounds, monthDays } from '../utils/calendar.js';

test('month navigation crosses years without overflowing at month end', () => {
  const today = new Date(2025, 0, 31);
  assert.equal(dateKey(monthAtOffset(today, -12)), '2024-01-01');
  assert.equal(dateKey(monthAtOffset(today, 1)), '2025-02-01');
  assert.equal(dateKey(monthAtOffset(today, 12)), '2026-01-01');
});

test('calendar starts on Monday and includes leap day', () => {
  const days = monthDays(new Date(2024, 1, 1));
  assert.equal(days.slice(0, 3).every((day) => day === null), true);
  assert.equal(dateKey(days[3]), '2024-02-01');
  assert.equal(dateKey(days.at(-1)), '2024-02-29');
  assert.deepEqual(monthBounds(new Date(2024, 1, 1)), ['2024-02-01', '2024-02-29']);
});
