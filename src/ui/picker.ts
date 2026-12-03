// ============================================
// Dino Picker
// ============================================

import { SPECIES } from '../game/species';
import { topBar } from './chrome';
import { dinoArt } from './dinoArt';
import { el } from './layout';

export function showPicker(
  count: number,
  onDone: (picks: number[]) => void,
  onBack?: () => void,
): HTMLElement {
  const screen = el('div', 'screen setup-screen picker-screen');
  const picks: number[] = [];
  let chosen: number | null = null;

  const badge = el('span', 'pick-badge');
  const progress = el('span', 'pick-progress');
  const meta = el('div', 'pick-meta');
  meta.setAttribute('aria-live', 'polite');
  meta.append(badge, progress);

  const head = el('div', 'pick-head');
  head.append(meta, el('h1', 'pick-title', 'Choose your astronaut'));

  const grid = el('div', 'pick-grid');
  const tiles = SPECIES.map((species, i) => {
    const tile = el('button', 'pick-tile');
    tile.type = 'button';
    tile.dataset.dino = species.key;

    const art = el('span', 'pick-art');
    art.setAttribute('aria-hidden', 'true');
    art.innerHTML = dinoArt(species.key);

    tile.append(el('span', 'pick-taken', 'TAKEN'), art, el('span', 'pick-name', species.name));
    tile.addEventListener('click', () => choose(i));
    grid.append(tile);
    return tile;
  });

  const cta = el('button', 'btn-primary pick-cta', 'Lock in your dino');
  cta.type = 'button';
  cta.disabled = true;
  cta.addEventListener('click', lock);

  function choose(index: number): void {
    if (picks.includes(index)) return;
    chosen = index;
    paint();
  }

  function lock(): void {
    if (chosen === null) return;
    picks.push(chosen);
    chosen = null;
    paint();
    if (picks.length === count) onDone(picks);
  }

  function paint(): void {
    const seat = Math.min(picks.length + 1, count);
    badge.textContent = `Player ${seat}'s pick`;
    progress.textContent = `${seat} of ${count}`;

    tiles.forEach((tile, i) => {
      const taken = picks.includes(i);
      const isChosen = chosen === i;
      tile.classList.toggle('is-taken', taken);
      tile.classList.toggle('is-chosen', isChosen);
      tile.disabled = taken;
      tile.setAttribute('aria-pressed', String(isChosen));
      tile.setAttribute('aria-label', taken ? `${SPECIES[i].name}, taken` : SPECIES[i].name);
    });

    cta.disabled = chosen === null;
    cta.textContent = chosen === null ? 'Lock in your dino' : `Lock in ${SPECIES[chosen].name}`;
  }

  paint();

  const main = el('main', 'setup-main pick-main');
  main.append(head, grid);
  const foot = el('footer', 'setup-foot');
  foot.append(cta);

  screen.append(
    topBar({ onBack: onBack ?? (() => { location.hash = '#/'; }) }),
    main,
    foot,
  );
  return screen;
}
