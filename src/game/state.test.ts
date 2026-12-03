import { describe, expect, test } from 'vitest';
import { SPECIES } from './species';
import { Game } from './state';

function plainNearStart(game: Game): number {
  for (let square = 2; square < 8; square++) {
    if (game.board.resolve(square) === undefined) return square;
  }
  throw new Error('seed leaves no plain square near the start');
}

describe('Game', () => {
  test('rejects out-of-range player counts', () => {
    expect(() => new Game(1, 1)).toThrow(RangeError);
    expect(() => new Game(7, 1)).toThrow(RangeError);
    expect(() => new Game(2, 1)).not.toThrow();
    expect(() => new Game(6, 1)).not.toThrow();
  });

  test('names players after the species in order', () => {
    const g = new Game(6, 1);
    expect(g.players.map((p) => p.name)).toEqual(SPECIES.map((s) => s.name));
  });

  test('everyone waits in the bay and a first roll moves them onto the board', () => {
    const g = new Game(3, 1);
    expect(g.players.map((p) => p.position)).toEqual([0, 0, 0]);
    expect(g.roll(() => 1).at).toBe(1);
  });

  test('a first roll of 6 lands on square 6, which the board keeps clear', () => {
    const g = new Game(2, 2);
    expect(g.roll(() => 6).at).toBe(6);
  });

  test('turns advance in order and wrap', () => {
    const g = new Game(3, 1);
    g.roll(() => 1);
    expect(g.turn).toBe(1);
    g.roll(() => 1);
    g.roll(() => 1);
    expect(g.turn).toBe(0);
  });

  test('counts every roll per player', () => {
    const g = new Game(2, 1);
    g.roll(() => 1);
    g.roll(() => 1);
    g.roll(() => 1);
    expect(g.players.map((p) => p.rolls)).toEqual([2, 1]);
  });

  test('a win stops the game', () => {
    const g = new Game(2, 1);
    g.players[0].position = 97;
    const r = g.roll(() => 3);
    expect(r.kind).toBe('won');
    expect(g.winner).toBe(0);
    expect(g.log).toBe('Rex wins!');
    const turnBefore = g.turn;
    g.roll(() => 1);
    expect(g.turn).toBe(turnBefore);
  });

  test('a different seed lays out a different board', () => {
    expect(new Game(2, 1).board.rockets).not.toEqual(new Game(2, 2).board.rockets);
  });

  test('a pick sets the seat name, colour and species', () => {
    const g = new Game(3, 1, [4, 0, 2]);
    expect(g.players.map((p) => p.species)).toEqual([4, 0, 2]);
    expect(g.players.map((p) => p.name)).toEqual(['Ptero', 'Rex', 'Trike']);
    expect(g.players.map((p) => p.colorIndex)).toEqual([4, 0, 2]);
  });

  test('the order decides who starts and who comes next', () => {
    const g = new Game(3, 1, [0, 1, 2], [2, 0, 1]);
    expect(g.turn).toBe(2);
    g.roll(() => 1);
    expect(g.turn).toBe(0);
    g.roll(() => 1);
    expect(g.turn).toBe(1);
    g.roll(() => 1);
    expect(g.turn).toBe(2);
  });

  test('without picks or order the game is unchanged', () => {
    const g = new Game(2, 1);
    expect(g.turn).toBe(0);
    expect(g.players.map((p) => p.name)).toEqual(['Rex', 'Stego']);
  });

  test('a picks list of the wrong length is rejected', () => {
    expect(() => new Game(3, 1, [0, 1])).toThrow(RangeError);
  });

  test('the log names the roll and what it did', () => {
    const g = new Game(2, 1);
    const [from, to] = g.board.rockets[0];
    g.players[0].position = from - 1;
    g.roll(() => 1);
    expect(g.log).toBe(`Rex rolled 1 — rocket! Up to ${to}.`);
  });

  test('the log names a black hole', () => {
    const g = new Game(2, 1);
    const [from, to] = g.board.holes[0];
    g.players[0].position = from - 1;
    g.roll(() => 1);
    expect(g.log).toBe(`Rex rolled 1 — black hole. Down to ${to}.`);
  });

  test('the log names a bounce', () => {
    const g = new Game(2, 1);
    g.players[0].position = 98;
    g.roll(() => 5);
    expect(g.log).toBe('Rex rolled 5, bounced back to 97.');
  });

  test('the log names a plain landing', () => {
    const g = new Game(2, 1);
    const square = plainNearStart(g);
    g.players[0].position = square - 1;
    g.roll(() => 1);
    expect(g.log).toBe(`Rex rolled 1. Now on ${square}.`);
  });
});

test('200 seeded games all finish', () => {
  let seed = 1;
  const next = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return (seed % 6) + 1;
  };
  for (let g = 0; g < 200; g++) {
    const game = new Game((g % 5) + 2, g + 1);
    let turns = 0;
    while (game.winner === null) {
      game.roll(next);
      if (++turns > 20000) throw new Error(`game ${g} never finished`);
    }
  }
});
