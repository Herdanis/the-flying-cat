import { expect, test } from 'vitest';
import { badgesToDrop, cellGridPos, seatCentre, SEAT, squarePlan, tokenPlan } from './board';
import { squareCentre } from './links';

test('the css grid and the link layer put every square in the same place', () => {
  const CELL = 48;
  const GAP = 6;
  for (let n = 1; n <= 100; n++) {
    const grid = cellGridPos(n);
    expect(squareCentre(n, CELL, GAP)).toEqual({
      x: (grid.column - 2) * (CELL + GAP) + CELL / 2,
      y: (grid.row - 1) * (CELL + GAP) + CELL / 2,
    });
  }
});

test('crowd dots and their ring stay on the tile', () => {
  for (const tile of [44, 72, 101.8]) {
    const box = { x: 100, y: 50, size: tile };
    for (const slot of [0, 1]) {
      const { x, y } = seatCentre(box, SEAT.dot, slot);
      const half = (tile * SEAT.dot.size) / 2 + 2;
      expect(x - half).toBeGreaterThanOrEqual(box.x - 1e-9);
      expect(x + half).toBeLessThanOrEqual(box.x + tile + 1e-9);
      expect(y - half).toBeGreaterThanOrEqual(box.y - 1e-9);
      expect(y + half).toBeLessThanOrEqual(box.y + tile + 1e-9);
    }
  }
});

test('the two dots of a crowd do not share a centre', () => {
  const box = { x: 0, y: 0, size: 72 };
  expect(seatCentre(box, SEAT.dot, 1).y).toBeGreaterThan(seatCentre(box, SEAT.dot, 0).y);
});

test('the current player sits low in the tile', () => {
  const box = { x: 0, y: 0, size: 72 };
  const { x, y } = seatCentre(box, SEAT.current);
  expect(x).toBeCloseTo(72 * SEAT.current.x, 6);
  expect(y).toBeLessThan(72);
});

test('crowd layout depends on how big a tile is', () => {
  expect(tokenPlan(0, 72)).toEqual({ dots: 0, chip: 0 });
  expect(tokenPlan(1, 72)).toEqual({ dots: 1, chip: 0 });
  expect(tokenPlan(2, 72)).toEqual({ dots: 2, chip: 0 });
  expect(tokenPlan(3, 72)).toEqual({ dots: 2, chip: 1 });
  expect(tokenPlan(5, 30)).toEqual({ dots: 0, chip: 5 });
});

test('a lone player on a small tile gets no chip', () => {
  // One non-current player alone at 36px: still drawn full-size, nothing to count.
  expect(squarePlan([1], 0, 36)).toEqual({ dots: 0, chip: 0 });
});

test('a vacated square holds no chip', () => {
  expect(squarePlan([], 0, 36)).toEqual({ dots: 0, chip: 0 });
  expect(squarePlan([], 0, 72)).toEqual({ dots: 0, chip: 0 });
});

test('the dot threshold sits between 43 and 44px', () => {
  expect(squarePlan([1, 2, 3], 0, 43)).toEqual({ dots: 0, chip: 3 });
  expect(squarePlan([1, 2, 3], 0, 44)).toEqual({ dots: 2, chip: 1 });
});

test('the current player is never counted as crowd', () => {
  expect(squarePlan([0, 1], 0, 72)).toEqual({ dots: 1, chip: 0 });
  expect(squarePlan([0, 1, 2, 3], 0, 30)).toEqual({ dots: 0, chip: 3 });
});

test('a badge on a square the plan dropped is pruned', () => {
  expect(badgesToDrop([1, 5], [5])).toEqual([1]);
  expect(badgesToDrop([5], [5])).toEqual([]);
  expect(badgesToDrop([], [5])).toEqual([]);
});
