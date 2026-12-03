// ============================================
// Dino Ladder
// ============================================

import { SPECIES } from '../game/species';
import { Game } from '../game/state';
import { createBoard, type BoardView } from './board';
import { soundToggle } from './chrome';
import { createDice } from './dice';
import { dinoArt, tokenArt } from './dinoArt';
import { back, logo, rocket } from './icons';
import { el, mount, prefersReducedMotion } from './layout';
import { animateMove, planFor } from './motion';
import { showPicker } from './picker';
import { showRollOff } from './rolloff';
import { play } from './sound';
import { SKY_DESKTOP, SKY_MOBILE, SKY_TABLET } from './sky';
import { showStart } from './start';

let live: { board: BoardView; game: Game } | null = null;
let frame = 0;

/** One reflow per frame: a drag of the window fires far more resizes than that. */
export function remeasure(): void {
  if (frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    if (!live || !live.board.el.isConnected) return;
    live.board.reflow(live.game);
  });
}

// ============================================
// Chrome
// ============================================

function iconButton(markup: string, label: string, onClick: () => void): HTMLButtonElement {
  const button = el('button', 'icon-round');
  button.type = 'button';
  button.innerHTML = markup;
  button.setAttribute('aria-label', label);
  button.title = label;
  button.addEventListener('click', onClick);
  return button;
}

// ============================================
// Board
// ============================================

function startGame(picks: number[], order: number[], onChange: () => void): void {
  const game = new Game(picks.length, undefined, picks, order);
  const board = createBoard(game.board);
  const dice = createDice(() => void roll());
  const reduced = prefersReducedMotion();
  const speciesOf = (seat: number) => SPECIES[game.players[seat].species % SPECIES.length];

  // ============================================
  // Chrome
  // ============================================

  const header = el('header', 'topbar game-topbar');
  const brand = el('div', 'topbar-brand');
  brand.innerHTML = logo();
  brand.append(el('span', 'topbar-title', 'Dino Ladder'));

  const actions = el('div', 'topbar-actions');
  actions.append(
    iconButton(back(), 'Back to setup', () => {
      live = null;
      dinoLadder();
    }),
    soundToggle(),
  );
  header.append(brand, actions);

  // ============================================
  // Turns
  // ============================================

  const turnTitle = el('span', 'turn-title');
  turnTitle.setAttribute('aria-live', 'polite');
  const turnCount = el('span', 'turn-count', `${game.players.length} astronauts`);
  const turnHead = el('div', 'turn-head');
  turnHead.append(turnTitle, turnCount);

  const chipsEl = el('div', 'turn-chips');
  const chips = game.players.map((player, i) => {
    const chip = el('div', 'turn-chip');
    const art = el('span', 'chip-art');
    art.setAttribute('aria-hidden', 'true');
    art.innerHTML = tokenArt(speciesOf(i).key, speciesOf(i).colour);
    const name = el('span', 'chip-name', player.name);
    const score = el('span', 'chip-score');
    chip.append(art, name, score);
    chipsEl.append(chip);
    return { chip, score };
  });

  const turnStrip = el('section', 'turn-strip');
  turnStrip.setAttribute('aria-label', 'Player turns');
  turnStrip.append(turnHead, chipsEl);

  // ============================================
  // Bay
  // ============================================

  const bayTitle = el('span', 'bay-title');
  const bayIcon = el('span', 'bay-icon');
  bayIcon.setAttribute('aria-hidden', 'true');
  bayIcon.innerHTML = rocket();
  bayTitle.append(bayIcon, el('span', 'bay-label', 'Launch bay'));

  const bayList = el('div', 'bay-list');
  const bay = el('section', 'launch-bay');
  bay.setAttribute('aria-label', 'Launch bay');
  bay.append(bayTitle, bayList);

  // ============================================
  // Roll panel
  // ============================================

  const diceBox = el('div', 'roll-dice');
  diceBox.append(dice.el);
  const rollButton = el('button', 'btn-primary roll-btn', 'Roll');
  rollButton.type = 'button';
  rollButton.addEventListener('click', () => void roll());
  const diceRow = el('div', 'dice-row');
  diceRow.append(diceBox, rollButton);

  const log = el('p', 'roll-log');
  log.setAttribute('aria-live', 'polite');
  const panel = el('footer', 'roll-panel');
  panel.setAttribute('aria-label', 'Dice controls');
  panel.append(diceRow, log);

  // ============================================
  // Screen
  // ============================================

  const stage = el('main', 'board-stage');
  stage.append(board.el);

  const side = el('div', 'game-side');
  side.append(turnStrip, bay, panel);
  const body = el('div', 'game-body');
  body.append(stage, side);

  const sky = el('div', 'game-sky');
  sky.setAttribute('aria-hidden', 'true');
  const skies = [
    ['sky-phone', SKY_MOBILE],
    ['sky-tablet', SKY_TABLET],
    ['sky-desktop', SKY_DESKTOP],
  ] as const;
  for (const [cls, art] of skies) {
    const layer = el('span', `sky-piece ${cls}`);
    layer.innerHTML = art;
    sky.append(layer);
  }

  const screen = el('div', 'screen game-screen');
  screen.append(sky, header, body);
  mount(screen);
  live = { board, game };

  // ============================================
  // Paint
  // ============================================

  function paint(): void {
    board.render(game);
    const current = game.current();
    turnTitle.textContent = `${current.name}'s turn`;
    turnCount.textContent = `${game.players.length} astronauts`;

    game.players.forEach((player, i) => {
      const active = i === game.turn;
      const { chip, score } = chips[i];
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-current', active ? 'true' : 'false');
      chip.setAttribute(
        'aria-label',
        `${player.name}, ${player.position === 0 ? 'in the launch bay' : `square ${player.position}`}`,
      );
      score.textContent = String(player.position);
      score.classList.toggle('at-bay', player.position === 0);
    });

    const waiting = game.players.flatMap((player, i) => (player.position === 0 ? [i] : []));
    bayList.replaceChildren(
      ...waiting.map((seat) => {
        const player = game.players[seat];
        const chip = el('span', 'bay-chip');
        chip.classList.toggle('is-turn', seat === game.turn);
        const art = el('span', 'bay-art');
        art.setAttribute('aria-hidden', 'true');
        art.innerHTML = tokenArt(speciesOf(seat).key, speciesOf(seat).colour);
        chip.append(art, el('span', 'bay-name', `${player.name} ready`));
        chip.title = `${player.name}, waiting to launch`;
        return chip;
      }),
      ...(waiting.length === 0 ? [el('span', 'bay-empty', 'All dinos launched')] : []),
    );

    log.textContent =
      game.log || (game.players[game.turn].position === 0
        ? `${current.name} is ready. Tap Roll to launch.`
        : `${current.name}'s turn.`);
  }

  // ============================================
  // Victory
  // ============================================

  function showVictory(): void {
    const winner = game.players[game.winner ?? 0];
    const species = SPECIES[winner.species % SPECIES.length];
    const overlay = el('div', 'victory');
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'victory-title');

    const confetti = el('div', 'victory-confetti');
    confetti.setAttribute('aria-hidden', 'true');
    // The Stitch overlay's fixed confetti pieces, drifting at three speeds.
    const pieces: [string, number, number, number, number, string][] = [
      ['cf-rect', 10.94, 12.89, 18, 9, '#7EE7A4'],
      ['cf-rect', 84.38, 15.43, 20, 9, '#FFD75E'],
      ['cf-circle', 18.75, 27.34, 14, 14, '#C9A6FF'],
      ['cf-rect', 76.56, 28.32, 14, 14, '#7EE7A4'],
      ['cf-circle', 13.28, 72.27, 16, 16, '#FFD75E'],
      ['cf-rect', 82.03, 74.22, 18, 9, '#C9A6FF'],
      ['cf-rect', 22.66, 83.98, 16, 8, '#7EE7A4'],
      ['cf-circle', 73.44, 84.96, 14, 14, '#FFD75E'],
      ['cf-star', 50, 9.38, 26, 26, '#FFD75E'],
    ];
    for (const [shape, x, y, w, h, colour] of pieces) {
      const piece = el('i', shape);
      piece.style.setProperty('--x', `${x}%`);
      piece.style.setProperty('--y', `${y}%`);
      piece.style.setProperty('--w', `${w}px`);
      piece.style.setProperty('--h', `${h}px`);
      piece.style.setProperty('--col', colour);
      confetti.append(piece);
    }

    const card = el('div', 'victory-card');
    const avatar = el('div', 'victory-avatar');
    avatar.style.setProperty('--c', species.colour);
    avatar.innerHTML = dinoArt(species.key);

    const title = el('h2', 'victory-title', `${winner.name} wins!`);
    title.id = 'victory-title';
    const stat = el('p', 'victory-stat', `Earth to Star in ${winner.rolls} rolls`);

    const again = el('button', 'btn-primary victory-again', 'Play again');
    again.type = 'button';
    again.addEventListener('click', () => {
      overlay.remove();
      mount(showRollOff(picks, (next) => startGame(picks, next, onChange), onChange));
    });

    const change = el('button', 'btn-ghost victory-change', 'Change dinos');
    change.type = 'button';
    change.addEventListener('click', () => {
      overlay.remove();
      onChange();
    });

    overlay.addEventListener('keydown', (event) => {
      if (event.key !== 'Tab') return;
      const focusable = [again, change];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    card.append(avatar, title, stat, again, change);
    overlay.append(confetti, card);
    screen.append(overlay);
    again.focus();
  }

  // ============================================
  // Turn
  // ============================================

  async function roll(): Promise<void> {
    if (game.winner !== null) return;

    // A die that is out of action cannot be pressed twice.
    dice.el.disabled = true;
    rollButton.disabled = true;
    play('roll');
    const mover = game.turn;
    const from = game.players[mover].position;
    const face = 1 + Math.floor(Math.random() * 6);

    try {
      await dice.tumble(face);
      if (!live || live.game !== game) return;

      const result = game.roll(() => face);
      const plan = planFor(from, face, result);

      // The others re-centre while this one flies out of its seat.
      board.reseat(game, mover, from);
      board.markLink(plan.trap);
      if (result.kind === 'boosted') play('rocket');
      if (result.kind === 'dragged') play('hole');
      const trapKind = result.kind === 'dragged' ? 'hole' : 'rocket';
      await animateMove(board, mover, plan, reduced, trapKind);
      if (!live || live.game !== game) return;
    } finally {
      dice.el.disabled = false;
      rollButton.disabled = game.winner !== null;
    }

    paint();
    if (game.winner !== null) {
      play('win');
      showVictory();
    }
  }

  paint();
  // The first paint can land before the stage has its final size; settle it once
  // more after layout (and after fonts) so the tiles fill the space they can.
  const settle = (): void => {
    if (!live || live.game !== game) return;
    board.reflow(game);
  };
  requestAnimationFrame(() => requestAnimationFrame(settle));
  setTimeout(settle, 400);
}

// ============================================
// Flow
// ============================================

export function dinoLadder(): void {
  live = null;

  function toCount(): void {
    mount(showStart(choose));
  }

  function choose(count: number): void {
    mount(showPicker(count, (picks) => roll(picks, count), toCount));
  }

  function roll(picks: number[], count: number): void {
    mount(
      showRollOff(
        picks,
        (order) => startGame(picks, order, () => choose(count)),
        () => choose(count),
      ),
    );
  }

  toCount();
}
