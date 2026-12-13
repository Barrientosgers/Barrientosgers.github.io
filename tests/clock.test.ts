import { describe, expect, it } from 'vitest';
import { formatDuration } from '../src/scripts/clock';

describe('formatDuration', () => {
  it.each([
    [0, '00:00'],
    [999, '00:00'],
    [1000, '00:01'],
    [61_000, '01:01'],
    [6_000_000, '100:00'],
    [-5, '00:00'],
  ])('%i ms reads %s', (ms, expected) => {
    expect(formatDuration(ms)).toBe(expected);
  });
});
