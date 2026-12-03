import { expect, test } from 'vitest';
import { LAND_MS, PIPS, ROLL_MS, TUMBLE_MS } from './dice';

const FACES = [1, 2, 3, 4, 5, 6];

test('every face 1-6 has its pips, and 0 is empty', () => {
  expect(PIPS[0]).toEqual([]);
  for (const face of FACES) expect(PIPS[face]).toHaveLength(face);
});

test('pips sit on the design coordinates inside the 64-unit die', () => {
  expect(PIPS[5]).toEqual([
    [20, 17],
    [44, 17],
    [32, 27],
    [20, 37],
    [44, 37],
  ]);
  for (const face of FACES) {
    const seen = new Set<string>();
    for (const [x, y] of PIPS[face]) {
      expect(x).toBeGreaterThan(6);
      expect(x).toBeLessThan(58);
      expect(y).toBeGreaterThan(4);
      expect(y).toBeLessThan(50);
      seen.add(`${x},${y}`);
    }
    expect(seen.size).toBe(face);
  }
});

test('the roll is 520ms and the landing 280ms', () => {
  expect(ROLL_MS).toBe(520);
  expect(LAND_MS).toBe(280);
  expect(TUMBLE_MS).toBe(800);
});
