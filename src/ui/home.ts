// ============================================
// Game Shelf
// ============================================

import { GAMES } from '../games';
import { topBar } from './chrome';
import { el } from './layout';

// Mirrors public/assets/marks/star.svg; inlined so the shelf paints in one pass.
const MARKS: Record<string, string> = {
  star: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
<g transform="translate(50 50) scale(2.263) translate(-27 -27.54)">
<path d="M27 9.72 L32.4 23.76 L46.44 27 L32.4 31.32 L27 45.36 L21.6 31.32 L7.56 27 L21.6 23.76 Z" fill="#ffe9a3"/>
<circle cx="23.4" cy="25.4" r="1.9" fill="#20180a"/>
<circle cx="30.6" cy="25.4" r="1.9" fill="#20180a"/>
<path d="M22.6 31.4 q4.4 3.4 8.8 0" stroke="#20180a" stroke-width="1.8" fill="none" stroke-linecap="round"/>
</g>
</svg>
  `,
};

export function showHome(): HTMLElement {
  const screen = el('div', 'screen shelf-screen');

  const head = el('div', 'shelf-head');
  head.append(
    el('h1', 'shelf-title', 'My board games'),
    el('p', 'shelf-sub', 'Pick a game for the table'),
  );

  const shelf = el('div', 'shelf-list');
  for (const game of GAMES) {
    const tile = el('button', 'game-card');
    tile.type = 'button';
    tile.setAttribute('aria-label', `${game.title}: ${game.blurb}`);

    const art = el('span', 'game-card-art');
    art.innerHTML = MARKS[game.mark] ?? '';

    const info = el('span', 'game-card-info');
    info.append(
      el('span', 'game-card-title', game.title),
      el('span', 'game-card-blurb', game.blurb),
    );

    tile.append(art, info, el('span', 'game-card-go btn-secondary', 'Play'));
    tile.addEventListener('click', () => {
      location.hash = `#/${game.key}`;
    });
    shelf.append(tile);
  }

  shelf.append(el('div', 'game-card game-card-empty', '+ more games soon'));

  const main = el('main', 'shelf-main');
  main.append(head, shelf);
  screen.append(topBar(), main);
  return screen;
}
