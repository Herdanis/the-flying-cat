// ============================================
// Roll-Off
// ============================================

import { SPECIES } from '../game/species';
import { rollOff, type RollRow } from '../game/startOrder';
import { topBar } from './chrome';
import { createDice } from './dice';
import { dinoArt } from './dinoArt';
import { el, prefersReducedMotion } from './layout';

const PLACES = ['1st', '2nd', '3rd', '4th', '5th', '6th'];

function joinNames(names: string[]): string {
  if (names.length < 3) return names.join(' and ');
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

export function showRollOff(
  picks: number[],
  onDone: (order: number[]) => void,
  onBack?: () => void,
): HTMLElement {
  const { order, rolls } = rollOff(picks.length, () => 1 + Math.floor(Math.random() * 6));
  const reduced = prefersReducedMotion();
  const nameOf = (seat: number): string => SPECIES[picks[seat]].name;
  const finals = new Map<number, number>();
  for (const row of rolls) finals.set(row.seat, row.value);

  const screen = el('div', 'screen setup-screen rolloff-screen');

  const head = el('div', 'setup-head');
  head.append(
    el('h1', 'setup-title', 'Roll-off for launch order'),
    el('p', 'setup-sub', 'Highest roll blasts off first'),
  );

  const cards = el('div', 'rolloff-cards');
  const tiles = picks.map((species, seat) => {
    const card = el('div', 'rollcard');
    card.dataset.seat = String(seat);

    const who = el('span', 'rollcard-who');
    const art = el('span', 'rollcard-art');
    art.setAttribute('aria-hidden', 'true');
    art.innerHTML = dinoArt(SPECIES[species].key);
    who.append(art, el('span', 'rollcard-name', SPECIES[species].name));

    const value = el('span', 'rollcard-value');
    card.append(who, value);
    cards.append(card);
    return { card, value };
  });

  const orderList = el('div', 'order-list');
  orderList.append(el('p', 'order-wait', 'Rolling…'));
  const orderPanel = el('section', 'order');
  orderPanel.setAttribute('aria-label', 'Turn order');
  orderPanel.append(el('span', 'order-title', 'Turn order'), orderList);

  const status = el('p', 'dock-status', 'Highest roll blasts off first');
  status.setAttribute('aria-live', 'polite');

  const dice = createDice(() => {});
  dice.el.disabled = true;
  const die = el('div', 'dock-die');
  die.append(dice.el);

  const start = el('button', 'btn-primary dock-start', 'Start');
  start.type = 'button';
  start.disabled = true;
  start.addEventListener('click', () => onDone(order));

  const dock = el('footer', 'rolloff-dock');
  const dockRow = el('div', 'dock-row');
  dockRow.append(die, start);
  dock.append(dockRow, status);

  const grid = el('div', 'rolloff-grid');
  grid.append(cards, orderPanel, dock);

  const main = el('main', 'setup-main rolloff-main');
  main.append(head, grid);

  screen.append(
    topBar({ onBack: onBack ?? (() => { location.hash = '#/'; }) }),
    main,
  );

  // Rows arrive wave by wave: the first round, then one tie group per wave.
  const waves: RollRow[][] = [];
  for (const row of rolls) {
    if (row.round !== waves[waves.length - 1]?.[0]?.round) waves.push([]);
    waves[waves.length - 1].push(row);
  }

  function showOrder(): void {
    orderList.replaceChildren(
      ...order.map((seat, place) => {
        const row = el('div', 'order-row');
        if (place === 0) row.classList.add('is-first');

        const who = el('span', 'order-who');
        const dot = el('span', 'order-dot');
        dot.style.setProperty('--c', SPECIES[picks[seat]].colour);
        who.append(
          el('span', 'order-place', PLACES[place] ?? `${place + 1}th`),
          dot,
          el('span', 'order-name', nameOf(seat)),
        );
        row.append(who, el('span', 'order-rolled', `Rolled ${finals.get(seat)}`));
        return row;
      }),
    );

    for (const { card } of tiles) card.classList.remove('is-live');
    status.textContent = `Order set! ${nameOf(order[0])} blasts off first.`;
    start.disabled = false;
    start.focus();
  }

  async function replay(): Promise<void> {
    if (reduced) {
      for (const row of rolls) tiles[row.seat].value.textContent = String(row.value);
      showOrder();
      return;
    }

    for (const wave of waves) {
      if (wave[0].round > 1) {
        status.textContent = `${joinNames(wave.map((row) => nameOf(row.seat)))} roll again`;
      } else {
        status.textContent = 'Rolling…';
      }
      for (const { card } of tiles) card.classList.remove('is-live');

      for (const row of wave) {
        const tile = tiles[row.seat];
        tile.card.classList.add('is-live');
        await dice.tumble(row.value);
        tile.value.textContent = String(row.value);
      }
    }

    showOrder();
  }

  queueMicrotask(() => void replay());
  return screen;
}
