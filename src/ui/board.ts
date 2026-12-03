// ============================================
// Board View
// ============================================

import { LAST_SQUARE, LEGS } from '../game/board';
import type { Board } from '../game/randomBoard';
import { SPECIES } from '../game/species';
import type { Game } from '../game/state';
import { tokenArt } from './dinoArt';
import { el } from './layout';
import { linkPath, pointOn, ribbonPath, type LinkGeometry } from './links';
import { terrainSvg, LEG_STYLE, legIcon } from './terrain';
import { DUST, HOLE_EXIT, HOLE_SOURCE, LANDING_PAD, LAUNCH_PAD } from './boardArt';

const SVG_NS = 'http://www.w3.org/2000/svg';
const DOT_MIN_TILE = 44;
const DOT_MAX = 2;
const DARK_INK = '#2a1f08';
const LIGHT_INK = '#e8eeff';
// Mars, Jupiter, Saturn and Star are bright enough for dark numbers.
const BRIGHT_LEGS = new Set([4, 5, 6, 9]);
// The mock's tile size; every mark is measured against it.
const MOCK_CELL = 54;
// Room the token's ring takes outside its disc.
const RING = 2;
const TOKEN_MIN = 30;
const TOKEN_MAX = 36;

export interface MarkSize {
  frac: number;
  floor: number;
}

// Trap marks: a share of the cell, never under the floor a phone can show.
// The art carries its own transparent margin, so the pads fill the tile.
export const MARK = {
  hole: { frac: 0.8, floor: 22 },
  holeExit: { frac: 0.42, floor: 12 },
  pad: { frac: 1.0, floor: 22 },
  ship: { frac: 0.92, floor: 20 },
  landed: { frac: 0.8, floor: 17 },
  dust: { frac: 0.62, floor: 12 },
} satisfies Record<string, MarkSize>;

/** Mark size in pixels: live marks full, the rest a touch smaller, floors held. */
export function markSize(cell: number, spec: MarkSize, live: boolean): number {
  return Math.max(cell * spec.frac * (live ? 1 : 0.85), spec.floor);
}

export type TrapKind = 'rocket' | 'hole';

export interface TrapMark {
  key: string;
  x: number;
  y: number;
  size: number;
}

export interface TrapPair {
  kind: TrapKind;
  from: number;
  to: number;
  live: boolean;
  geometry: LinkGeometry;
  trails: string[];
  marks: TrapMark[];
}

// Ribbon widths off the mock, widest strand first (the faint one underneath).
const TRAILS: Record<TrapKind, readonly (readonly [number, number])[]> = {
  rocket: [[5, 13], [3.4, 7.5]],
  hole: [[22, 5], [13, 3]],
};

// [mark key, size spec, sits at the start?] — later marks paint on top.
const PAIR_MARKS: Record<TrapKind, readonly (readonly [string, MarkSize, boolean])[]> = {
  rocket: [
    ['launchPad', MARK.pad, true],
    ['rocketShip', MARK.ship, true],
    ['landingPad', MARK.pad, false],
    ['rocketLanded', MARK.landed, false],
    ['dust', MARK.dust, false],
  ],
  hole: [
    ['hole', MARK.hole, true],
    ['holeExit', MARK.holeExit, false],
  ],
};

/** Every trap's trails and marks, in the link layer's own pixels. */
export function trapPairs(
  traps: Board,
  cell: number,
  live: LinkPair | null,
  gap = 0,
): TrapPair[] {
  const build = (kind: TrapKind, from: number, to: number): TrapPair => {
    const on = live?.from === from && live?.to === to;
    const geometry = linkPath(from, to, cell, gap);
    const k = (cell / MOCK_CELL) * (on ? 1 : 0.85);
    return {
      kind,
      from,
      to,
      live: on,
      geometry,
      trails: TRAILS[kind].map(([start, end]) => ribbonPath(geometry, start * k, end * k)),
      marks: PAIR_MARKS[kind].map(([key, spec, atStart]) => {
        const at = atStart ? geometry.start : geometry.end;
        return { key, x: at.x, y: at.y, size: markSize(cell, spec, on) };
      }),
    };
  };

  return [
    ...traps.holes.map(([from, to]) => build('hole', from, to)),
    ...traps.rockets.map(([from, to]) => build('rocket', from, to)),
  ];
}

// Token seats as a fraction of the cell; the number owns the top-left.
export interface Seat {
  x: number;
  y: number;
  size: number;
  step?: number;
}

export const SEAT = {
  current: { x: 0.4, y: 0.7, size: 0.62 } satisfies Seat,
  other: { x: 0.42, y: 0.66, size: 0.52 } satisfies Seat,
  dot: { x: 0.82, y: 0.52, size: 0.34, step: 0.3 } satisfies Seat,
  chip: { x: 0.97, y: 0.03 },
};

export interface TokenPlan {
  dots: number;
  chip: number;
}

export function tokenPlan(count: number, tilePx: number): TokenPlan {
  const dots = tilePx >= DOT_MIN_TILE ? Math.min(count, DOT_MAX) : 0;
  return { dots, chip: count - dots };
}

export type SquarePlan = TokenPlan;

/** What one square draws: crowd dots and the chip count. */
export function squarePlan(group: number[], current: number, tilePx: number): SquarePlan {
  // A lone player keeps a full-size token, so only a shared tile has crowd.
  const others = group.length > 1 ? group.filter((i) => i !== current).length : 0;
  const { dots, chip } = tokenPlan(others, tilePx);
  return { dots, chip };
}

/** Badged squares the current plan no longer wants. */
export function badgesToDrop(have: Iterable<number>, want: Iterable<number>): number[] {
  const keep = new Set(want);
  return [...have].filter((square) => !keep.has(square));
}

export interface BayBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** Player indexes still waiting off the board, in player order. */
export function bayOrder(positions: readonly number[]): number[] {
  return positions.flatMap((position, i) => (position === 0 ? [i] : []));
}

/** Centre of a waiting dino's spot: spread evenly, centred, in player order. */
export function baySeat(index: number, count: number, box: BayBox): { x: number; y: number } {
  const pitch = Math.min(box.width / Math.max(count, 1), box.height * 1.6);
  const left = box.x + (box.width - pitch * count) / 2;
  return { x: left + pitch * (index + 0.5), y: box.y + box.height / 2 };
}

export interface SeatBox {
  x: number;
  y: number;
  size: number;
}

/** Where a token sits: its seat, kept on the tile with room for the ring. */
export function seatCentre(box: SeatBox, seat: Seat, slot = 0): { x: number; y: number } {
  const half = (box.size * seat.size) / 2 + RING;
  const low = half;
  const high = box.size - half;
  const keep = (value: number): number =>
    high < low ? box.size / 2 : Math.min(Math.max(value, low), high);
  return {
    x: box.x + keep(box.size * seat.x),
    y: box.y + keep(box.size * (seat.y + (seat.step ?? 0) * slot)),
  };
}

export function cellGridPos(square: number): { column: number; row: number } {
  const leg = Math.floor((square - 1) / 10);
  const offset = (square - 1) % 10;
  const column = leg % 2 === 0 ? offset + 1 : 10 - offset;
  return { column: column + 1, row: 10 - leg };
}

/** Number colour for a leg: dark on the bright grounds, light on the rest. */
export function numberInk(leg: number): string {
  return BRIGHT_LEGS.has(leg) ? DARK_INK : LIGHT_INK;
}

export interface LinkPair {
  from: number;
  to: number;
}

export interface BoardView {
  el: HTMLElement;
  render(game: Game): void;
  place(playerIndex: number, square: number, instant?: boolean): void;
  reseat(game: Game): void;
  placeAt(playerIndex: number, x: number, y: number, scale?: number): void;
  lift(playerIndex: number, on?: boolean): void;
  curveFor(from: number, to: number): (t: number) => { x: number; y: number };
  reflow(game: Game): void;
  markLink(link: LinkPair | null): void;
}

function svg<K extends keyof SVGElementTagNameMap>(tag: K): SVGElementTagNameMap[K] {
  return document.createElementNS(SVG_NS, tag);
}

const EARTH_TILE = `<svg class="cell-terrain" viewBox="0 0 30 30" fill="none" aria-hidden="true"><rect width="30" height="30" fill="#184A7C"/><circle cx="15" cy="15" r="10.5" fill="#2B7AC9" stroke="#7EE7A4" stroke-width="1.2"/><path d="M10 12 Q14 9 18 13 Q16 19 11 17 Z" fill="#47B574"/></svg>`;

const STAR_TILE = `<svg class="cell-terrain" viewBox="0 0 30 30" fill="none" aria-hidden="true"><rect width="30" height="30" fill="#E8C252"/><circle cx="15" cy="16" r="12.5" fill="#FFE68A" opacity="0.35"/><path d="M15 2 L18.5 10 L27 11 L20.8 17 L22.2 25.5 L15 21.5 L7.8 25.5 L9.2 17 L3 11 L11.5 10 Z" fill="#FFE68A" stroke="#8A6A10" stroke-width="1"/><circle cx="12.5" cy="14" r="1.3" fill="#241A00"/><circle cx="17.5" cy="14" r="1.3" fill="#241A00"/><circle cx="10.4" cy="16.2" r="1" fill="#FF897D" opacity="0.55"/><circle cx="19.6" cy="16.2" r="1" fill="#FF897D" opacity="0.55"/><path d="M12.6 17.2 Q15 19.4 17.4 17.2" stroke="#241A00" stroke-width="1.1" stroke-linecap="round" fill="none"/></svg>`;

export function createBoard(traps: Board): BoardView {
  const frame = el('div', 'board-frame');
  const board = el('div', 'board');
  board.setAttribute('role', 'img');
  board.setAttribute('aria-label', `Dino Ladder board: ${LAST_SQUARE} squares from Earth to Star`);

  const legs = el('div', 'leg-gutter');
  legs.setAttribute('aria-hidden', 'true');
  LEG_STYLE.forEach((style, i) => {
    const label = el('div', 'leg');
    label.style.gridRow = String(10 - i);
    const icon = el('span', 'leg-icon');
    icon.innerHTML = legIcon(style.icon, style.colour);
    label.append(
      icon,
      el('span', 'leg-full', LEGS[i] ?? style.name),
      el('span', 'leg-short', style.short),
    );
    legs.append(label);
  });

  const area = el('div', 'board-area');
  const cells = new Map<number, HTMLElement>();
  const numbers = el('div', 'numbers');
  numbers.setAttribute('aria-hidden', 'true');
  const nums = new Map<number, HTMLElement>();

  for (let square = 1; square <= LAST_SQUARE; square++) {
    const { column, row } = cellGridPos(square);
    const leg = Math.floor((square - 1) / 10);
    const style = LEG_STYLE[leg];
    const cell = el('div', 'cell');
    cell.dataset.square = String(square);
    cell.style.gridColumn = String(column - 1);
    cell.style.gridRow = String(row);

    const terrain = el('span', 'cell-art');
    if (square === LAST_SQUARE) {
      terrain.innerHTML = STAR_TILE;
      cell.classList.add('is-star');
    } else if (square === 1) {
      terrain.innerHTML = EARTH_TILE;
      cell.classList.add('is-earth');
    } else {
      terrain.innerHTML = terrainSvg(style.name, style.base, square);
    }

    const num = el('span', `cell-num ${style.bright ? 'num-bright' : 'num-dark'}`, String(square));
    num.setAttribute('aria-hidden', 'true');
    if (square === LAST_SQUARE) num.classList.add('num-star');
    else num.style.background = style.numBg;
    const slot = el('span', 'num-slot');
    slot.append(num);
    nums.set(square, slot);
    numbers.append(slot);

    cell.append(terrain);
    cells.set(square, cell);
    area.append(cell);
  }

  const links = svg('svg');
  links.setAttribute('class', 'links');
  links.setAttribute('aria-hidden', 'true');
  area.append(links);

  const overlay = el('div', 'overlay');
  area.append(overlay, numbers);

  board.append(legs, area);
  frame.append(board);

  const pieces: HTMLElement[] = [];
  const badges = new Map<number, HTMLElement>();
  const colors = SPECIES.map((species) => species.colour);
  let live: LinkPair | null = null;
  let cellPx = 30;
  let gapPx = 3;
  let lastGame: Game | null = null;
  let observer: ResizeObserver | null = null;

  // ============================================
  // Fit
  // ============================================

  /** Size the tiles from the viewport and the shell's own chrome. */
  function fit(): void {
    const style = getComputedStyle(frame);
    const legW = parseFloat(style.getPropertyValue('--leg-w')) || 34;
    const gap = parseFloat(style.getPropertyValue('--cell-gap')) || 3;
    const borderX = parseFloat(style.borderLeftWidth) + parseFloat(style.borderRightWidth);
    const borderY = parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth);
    const frameX = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
    const frameY = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
    const width = window.innerWidth;
    const height = window.innerHeight;
    const desktop = width >= 1100;
    const tablet = width >= 700;

    let availW: number;
    let availH: number;
    if (desktop) {
      // Board column beside the 360px sidebar, inside the body's 24px gutters.
      availW = width - 360 - 24 - 48 - frameX - borderX - legW - 10 * gap;
      availH = height - 64 - 20 - 24 - frameY - borderY - 9 * gap;
    } else {
      // Reserve the header, turns, bay and roll panel generously; the tile is
      // usually width-limited anyway.
      const chrome = tablet ? 350 : 360;
      const pageX = tablet ? 32 : 16;
      availW = width - pageX - frameX - borderX - legW - 10 * gap;
      availH = height - chrome - frameY - borderY - 9 * gap;
    }

    if (availW <= 0 || availH <= 0) return;
    const cell = Math.max(20, Math.floor(Math.min(availW / 10, availH / 10)));
    cellPx = cell;
    gapPx = gap;
    frame.style.setProperty('--cell', `${cell}px`);
  }

  // ============================================
  // Links
  // ============================================

  function art(markup: string, x: number, y: number, k: number, extra = ''): SVGGElement {
    const group = svg('g');
    group.setAttribute('transform', `translate(${x} ${y}) scale(${k})`);
    if (extra) group.setAttribute('class', extra);
    group.innerHTML = markup;
    return group;
  }

  function stroke(d: string, colour: string, width: number, opacity: number, cls: string): SVGPathElement {
    const path = svg('path');
    path.setAttribute('d', d);
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', colour);
    path.setAttribute('stroke-width', String(width));
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('opacity', String(opacity));
    path.setAttribute('class', cls);
    return path;
  }

  function drawLinks(): void {
    // Geometry comes from the fitted tile size, not the DOM: the board is a grid
    // of known columns, so every centre is arithmetic.
    links.replaceChildren();
    if (cellPx <= 0) return;
    const width = cellPx * 10 + gapPx * 9;
    links.setAttribute('viewBox', `0 0 ${width} ${width}`);
    const cell = cellPx;
    const gap = gapPx;
    const k = cell / 30;

    const add = (kind: TrapKind, from: number, to: number): void => {
      const on = live?.from === from && live?.to === to;
      const g = linkPath(from, to, cell, gap);
      const group = svg('g');
      group.setAttribute('class', `link link-${kind}`);
      group.dataset.live = String(on);
      group.dataset.from = String(from);
      group.dataset.to = String(to);

      if (kind === 'rocket') {
        group.append(
          stroke(g.d, '#7ee7a4', cell * 0.17, on ? 0.7 : 0.42, 'trail-glow'),
          stroke(g.d, '#a8f5c4', cell * 0.07, on ? 1 : 0.85, 'trail-core trail-flow'),
          art(LAUNCH_PAD, g.start.x, g.start.y, k),
          art(LANDING_PAD, g.end.x, g.end.y + 1 * k, k),
          art(DUST, g.end.x, g.end.y, k, 'dust'),
        );
      } else {
        group.append(
          stroke(g.d, '#c9a6ff', cell * 0.17, on ? 0.75 : 0.44, 'trail-glow'),
          stroke(g.d, '#ecdfff', cell * 0.065, on ? 1 : 0.8, 'trail-core'),
          art(HOLE_SOURCE, g.start.x, g.start.y, k, 'vortex'),
          art(HOLE_EXIT, g.end.x, g.end.y, k),
        );
      }
      links.append(group);
    };

    for (const [from, to] of traps.holes) add('hole', from, to);
    for (const [from, to] of traps.rockets) add('rocket', from, to);
  }

  function markLink(link: LinkPair | null): void {
    live = link;
    drawLinks();
  }

  // ============================================
  // Pieces
  // ============================================

  function ensurePieces(game: Game): void {
    while (pieces.length < game.players.length) {
      const piece = el('div', 'token');
      const art = el('span', 'token-art');
      art.setAttribute('aria-hidden', 'true');
      piece.append(art);
      pieces.push(piece);
      overlay.append(piece);
    }

    game.players.forEach((player, i) => {
      const species = SPECIES[player.species % SPECIES.length];
      const art = pieces[i].querySelector('.token-art');
      if (art instanceof HTMLElement && art.dataset.dino === species.key) return;
      if (art instanceof HTMLElement) {
        art.innerHTML = tokenArt(species.key, species.colour);
        art.dataset.dino = species.key;
      }
    });
  }

  function cellBox(square: number): { x: number; y: number; size: number } {
    const { column, row } = cellGridPos(Math.min(Math.max(square, 1), LAST_SQUARE));
    const step = cellPx + gapPx;
    return { x: (column - 2) * step, y: (row - 1) * step, size: cellPx };
  }

  function place(playerIndex: number, square: number, instant = false): void {
    const piece = pieces[playerIndex];
    if (!piece) return;

    if (square === 0) {
      piece.classList.add('waiting');
      return;
    }
    piece.classList.remove('waiting');

    const slot = Number(piece.dataset.slot ?? '0');
    const dot = piece.classList.contains('dot');
    const seat = dot ? SEAT.dot : piece.classList.contains('current') ? SEAT.current : SEAT.other;
    const box = cellBox(square);
    const size = dot
      ? box.size * seat.size
      : Math.min(TOKEN_MAX, Math.max(TOKEN_MIN, box.size * 0.8));
    const at = seatCentre(
      box,
      dot ? seat : { ...seat, size: size / Math.max(box.size, 1) },
      slot,
    );

    piece.style.setProperty('--tk', `${size}px`);
    if (instant) piece.classList.add('no-anim');
    piece.style.transform = `translate(${at.x}px, ${at.y}px) translate(-50%, -50%)`;
    if (instant) {
      void piece.offsetWidth;
      piece.classList.remove('no-anim');
    } else {
      piece.classList.remove('hopping');
      void piece.offsetWidth;
      piece.classList.add('hopping');
    }
  }

  function reseat(game: Game): void {
    game.players.forEach((player, i) => place(i, player.position));
  }

  function placeAt(playerIndex: number, x: number, y: number, scale = 1): void {
    const piece = pieces[playerIndex];
    if (!piece) return;
    piece.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    piece.style.setProperty('--fly', String(scale));
  }

  function lift(playerIndex: number, on = true): void {
    pieces[playerIndex]?.classList.toggle('flying', on);
  }

  /** A sampler along the trap's own drawn curve: t 0→1, in the overlay's pixels. */
  function curveFor(from: number, to: number): (t: number) => { x: number; y: number } {
    const geometry = linkPath(from, to, cellPx, gapPx);
    return (t) => pointOn(geometry, t);
  }

  function placeNumbers(): void {
    nums.forEach((slot, square) => {
      const { x, y, size } = cellBox(square);
      slot.style.transform = `translate(${x}px, ${y}px)`;
      slot.style.width = `${size}px`;
      slot.style.height = `${size}px`;
    });
  }

  function seatChip(badge: HTMLElement, square: number): void {
    const { x, y, size } = cellBox(square);
    badge.style.transform =
      `translate(${x + size * SEAT.chip.x}px, ${y + size * SEAT.chip.y}px) translate(-100%, 0)`;
  }

  function planPieces(game: Game): Map<number, SquarePlan> {
    const groups = new Map<number, number[]>();
    game.players.forEach((player, i) => {
      if (player.position === 0) return;
      const square = player.position;
      const list = groups.get(square) ?? [];
      list.push(i);
      groups.set(square, list);
    });

    const plans = new Map<number, SquarePlan>();
    for (const [square, group] of groups) {
      plans.set(square, squarePlan(group, game.turn, cellBox(square).size));
    }

    game.players.forEach((player, i) => {
      const piece = pieces[i];
      piece.style.setProperty('--c', colors[player.colorIndex] ?? colors[0]);
      piece.classList.toggle('current', i === game.turn);
      if (player.position === 0) {
        piece.classList.add('waiting');
        piece.classList.remove('dot', 'gone');
        return;
      }

      const square = player.position;
      const group = groups.get(square) ?? [];
      const plan = plans.get(square) ?? squarePlan([], game.turn, 0);
      const dot = i !== game.turn && group.length > 1;
      const slot = group.filter((n) => n !== game.turn).indexOf(i);

      piece.classList.remove('waiting');
      piece.classList.toggle('dot', dot);
      piece.classList.toggle('gone', dot && slot >= plan.dots);
      if (dot) piece.dataset.slot = String(slot);
    });

    return plans;
  }

  function paintChips(plans: Map<number, SquarePlan>): void {
    for (const square of badgesToDrop(badges.keys(), plans.keys())) {
      badges.get(square)?.remove();
      badges.delete(square);
    }

    for (const [square, plan] of plans) {
      let badge = badges.get(square);
      if (plan.chip === 0) {
        badge?.remove();
        badges.delete(square);
        continue;
      }
      if (!badge) {
        badge = el('div', 'more');
        badges.set(square, badge);
        overlay.append(badge);
      }
      badge.textContent = `+${plan.chip}`;
      seatChip(badge, square);
    }
  }

  /** Full repaint: also the resize path, since a tile can cross the dot threshold. */
  function paint(game: Game): void {
    lastGame = game;
    watch();
    fit();
    placeNumbers();
    ensurePieces(game);
    drawLinks();
    paintChips(planPieces(game));
    game.players.forEach((player, i) => place(i, player.position, true));
  }

  function reflow(game: Game): void {
    drawLinks();
    paint(game);
  }

  /** Re-fit when the stage itself changes size (fonts, wrapping chips, rotation). */
  function watch(): void {
    if (observer || typeof ResizeObserver === 'undefined') return;
    const stage = frame.parentElement;
    if (!stage) return;
    observer = new ResizeObserver(() => {
      if (lastGame) reflow(lastGame);
    });
    observer.observe(stage);
  }

  return {
    el: frame,
    render: paint,
    place,
    reseat,
    placeAt,
    lift,
    curveFor,
    reflow,
    markLink,
  };
}
