import { expect, test } from 'vitest';
import { linkPath, squareCentre } from './links';

const CELL = 48;
const GAP = 6;
const SIDE = 10 * CELL + 9 * GAP;

function numbers(d: string): number[] {
  return (d.match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number);
}

function centre(square: number): { x: number; y: number } {
  const leg = Math.floor((square - 1) / 10);
  const offset = (square - 1) % 10;
  const column = leg % 2 === 0 ? offset : 9 - offset;
  return { x: column * (CELL + GAP) + CELL / 2, y: (9 - leg) * (CELL + GAP) + CELL / 2 };
}

test('a link starts at one square centre and ends at the other', () => {
  for (const [from, to] of [
    [1, 100],
    [100, 1],
    [7, 63],
    [44, 45],
  ]) {
    const { d, end } = linkPath(from, to, CELL, GAP);
    const n = numbers(d);
    const start = centre(from);
    const finish = centre(to);

    expect(n[0]).toBeCloseTo(start.x, 6);
    expect(n[1]).toBeCloseTo(start.y, 6);
    expect(n[n.length - 2]).toBeCloseTo(finish.x, 6);
    expect(n[n.length - 1]).toBeCloseTo(finish.y, 6);
    expect(end).toEqual({ x: n[n.length - 2], y: n[n.length - 1] });
  }
});

test('a link reports the very points it is drawn from', () => {
  for (const from of [1, 12, 44, 100]) {
    for (const to of [1, 37, 63, 100]) {
      if (from === to) continue;
      const geometry = linkPath(from, to, CELL, GAP);
      const n = numbers(geometry.d);
      expect(geometry.start).toEqual(squareCentre(from, CELL, GAP));
      expect(geometry.end).toEqual(squareCentre(to, CELL, GAP));
      expect([n[0], n[1]]).toEqual([geometry.start.x, geometry.start.y]);
      expect(n.slice(-2)).toEqual([geometry.end.x, geometry.end.y]);
    }
  }
});

test('squareCentre walks the serpentine from the bottom left', () => {
  expect(squareCentre(1, CELL, GAP)).toEqual({ x: CELL / 2, y: SIDE - CELL / 2 });
  expect(squareCentre(10, CELL, GAP)).toEqual({ x: SIDE - CELL / 2, y: SIDE - CELL / 2 });
  expect(squareCentre(11, CELL, GAP)).toEqual({ x: SIDE - CELL / 2, y: SIDE - CELL - GAP - CELL / 2 });
  expect(squareCentre(100, CELL, GAP)).toEqual({ x: CELL / 2, y: CELL / 2 });
});
