// ============================================
// Motion
// ============================================

import { LAST_SQUARE } from '../game/board';
import type { MoveResult } from '../game/rules';
import type { BoardView, LinkPair } from './board';

export const HOP_MS = 300;
const ROCKET_RUMBLE_MS = 240;
const ROCKET_FLY_MS = 740;
const ROCKET_SPARK_MS = 45;
const HOLE_PULL_MS = 320;
const HOLE_FLY_MS = 540;
const HOLE_SPARK_MS = 50;
export type TrapFx = 'rocket' | 'hole';

export interface MovePlan {
  walk: number[];
  trap: LinkPair | null;
}

export function movePath(from: number, to: number): number[] {
  const step = Math.sign(to - from);
  const path: number[] = [];
  for (let square = from; square !== to; square += step) path.push(square);
  path.push(to);
  return path;
}

export function planFor(from: number, face: number, result: MoveResult): MovePlan {
  if (result.kind === 'bounced') {
    return {
      walk: movePath(from, LAST_SQUARE).concat(movePath(LAST_SQUARE, result.at).slice(1)),
      trap: null,
    };
  }
  if (result.kind === 'boosted' || result.kind === 'dragged') {
    return { walk: movePath(from, from + face), trap: { from: from + face, to: result.at } };
  }
  return { walk: movePath(from, result.at), trap: null };
}

export async function animateMove(
  board: BoardView,
  player: number,
  plan: MovePlan,
  reduced: boolean,
  trapKind: TrapFx = 'rocket',
): Promise<void> {
  const last = plan.walk.length - 1;
  const dest = plan.trap ? plan.trap.to : plan.walk[last];

  if (reduced) {
    board.place(player, dest, true);
    return;
  }

  for (const square of plan.walk) {
    board.place(player, square, false, true);
    if (square === plan.walk[last]) break;
    await wait(HOP_MS);
  }

  if (!plan.trap) return;

  const curve = board.curveFor(plan.trap.from, plan.trap.to);
  const source = curve(0);
  const target = curve(1);

  if (trapKind === 'rocket') {
    board.fxRing(source.x, source.y, '#FFD75E');
    board.rumble(player);
    await wait(ROCKET_RUMBLE_MS);

    board.glow(player, 'rocket');
    await flyCurve(board, player, curve, ROCKET_FLY_MS, {
      ease: (raw) => 1 - Math.pow(1 - raw, 3),
      scale: (raw) => 1 + Math.sin(raw * Math.PI) * 0.34,
      rotate: (raw) => Math.sin(raw * Math.PI) * -14,
      opacity: () => 1,
      sparkMs: ROCKET_SPARK_MS,
      sparkSize: 7,
      sparkColour: (raw) => (raw % 0.2 < 0.1 ? '#FFD75E' : '#7EE7A4'),
    });
    board.glow(player, null);

    board.fxRing(target.x, target.y, '#7EE7A4');
    board.place(player, dest, false, true);
    return;
  }

  board.fxRing(source.x, source.y, '#C9A6FF');
  board.glow(player, 'hole');
  await pullIn(board, player, source, HOLE_PULL_MS);
  await flyCurve(board, player, curve, HOLE_FLY_MS, {
    ease: (raw) => (raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2),
    scale: () => 0.28,
    rotate: (raw) => 480 + raw * 360,
    opacity: () => 0.45,
    sparkMs: HOLE_SPARK_MS,
    sparkSize: 6,
    sparkColour: () => '#C9A6FF',
  });
  board.glow(player, null);

  board.fxRing(target.x, target.y, '#FFD75E');
  board.place(player, dest);
  board.dizzy(player);
}

interface Flight {
  ease(raw: number): number;
  scale(raw: number): number;
  rotate(raw: number): number;
  opacity(raw: number): number;
  sparkMs: number;
  sparkSize: number;
  sparkColour(raw: number): string;
}

/** Draw the token into the hole at the source, shrinking and turning. */
async function pullIn(
  board: BoardView,
  player: number,
  at: { x: number; y: number },
  ms: number,
): Promise<void> {
  board.lift(player);
  try {
    await new Promise<void>((resolve) => {
      const start = performance.now();
      const step = (now: number): void => {
        const raw = Math.min((now - start) / ms, 1);
        board.placeAt(player, at.x, at.y, 1 - raw * 0.82, raw * 480, 1 - raw * 0.55);
        if (raw < 1) requestAnimationFrame(step);
        else resolve();
      };
      requestAnimationFrame(step);
    });
  } finally {
    board.lift(player, false);
  }
}

/** One curve flight: the drawn path, a per-frame scale/rotation and sparks. */
async function flyCurve(
  board: BoardView,
  player: number,
  curve: (t: number) => { x: number; y: number },
  ms: number,
  flight: Flight,
): Promise<void> {
  board.lift(player);
  let lastSpark = 0;
  try {
    await new Promise<void>((resolve) => {
      const start = performance.now();
      const step = (now: number): void => {
        const raw = Math.min((now - start) / ms, 1);
        const { x, y } = curve(flight.ease(raw));
        board.placeAt(
          player,
          x,
          y,
          flight.scale(raw),
          flight.rotate(raw),
          flight.opacity(raw),
        );
        if (now - lastSpark > flight.sparkMs) {
          lastSpark = now;
          board.fxSpark(
            x + (Math.random() - 0.5) * 6,
            y + (Math.random() - 0.5) * 6,
            flight.sparkColour(raw),
            flight.sparkSize,
          );
        }
        if (raw < 1) requestAnimationFrame(step);
        else resolve();
      };
      requestAnimationFrame(step);
    });
  } finally {
    board.lift(player, false);
  }
}

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
