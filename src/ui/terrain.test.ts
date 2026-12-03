import { describe, expect, test } from 'vitest';
import { LEG_STYLE, terrainSvg } from './terrain';

describe('terrain', () => {
  test('every leg draws its five variants without gaps', () => {
    for (const leg of LEG_STYLE) {
      for (let m = 0; m < 5; m++) {
        const svg = terrainSvg(leg.name, leg.base, m + 1);
        expect(svg, `${leg.name} ${m}`).toContain('viewBox="0 0 30 30"');
        expect(svg).toContain('class="cell-terrain"');
        expect(svg).not.toContain('undefined');
        expect(svg).not.toContain('NaN');
      }
    }
  });

  test('the ten legs use the ten names the game knows', () => {
    expect(LEG_STYLE.map((leg) => leg.name)).toEqual([
      'Earth',
      'Orbit',
      'Moon',
      'Asteroid Belt',
      'Mars',
      'Jupiter',
      'Saturn',
      'Neptune',
      'Deep Space',
      'Star',
    ]);
    expect(new Set(LEG_STYLE.map((leg) => leg.short)).size).toBe(10);
  });
});
