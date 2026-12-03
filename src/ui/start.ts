// ============================================
// Start Screen
// ============================================

import { SPECIES } from '../game/species';
import { topBar } from './chrome';
import { dinoArtBody } from './dinoArt';
import { bolt, celebration, rocket, sparkle, star } from './icons';
import { el } from './layout';

interface Crew {
  count: number;
  badge: string;
  note: string;
  icon: string;
}

const CREWS: Crew[] = [
  { count: 2, badge: 'Twin Rockets', note: 'Quick 1v1 race', icon: rocket() },
  { count: 3, badge: 'Star Squad', note: 'Triple dino dash', icon: star() },
  { count: 4, badge: 'Space Crew', note: 'Classic full crew', icon: sparkle() },
  { count: 5, badge: 'Meteor Pack', note: 'Big cosmic race', icon: bolt() },
  { count: 6, badge: 'Mega Party', note: 'Max galaxy party', icon: celebration() },
];

const DEFAULT_COUNT = 4;
const POD_LAYOUT: Record<number, [number, number][]> = {
  2: [[40, 48], [84, 48]],
  3: [[62, 32], [38, 64], [86, 64]],
  4: [[41, 33], [83, 33], [41, 64], [83, 64]],
  5: [[38, 31], [86, 31], [62, 48], [38, 66], [86, 66]],
  6: [[37, 32], [62, 32], [87, 32], [37, 63], [62, 63], [87, 63]],
};
const POD_SIZE: Record<number, number> = { 2: 36, 3: 32, 4: 30, 5: 28, 6: 26 };

function podScene(count: number, active: boolean): string {
  const ring = active ? '#7ee7a4' : '#3c4b8e';
  const fill = active ? '#121b46' : '#0e153b';
  const glow = active ? 'rgba(126,231,164,0.28)' : 'rgba(110,200,255,0.14)';
  const size = POD_SIZE[count] ?? 28;
  const scale = size / 72;
  const dinos = (POD_LAYOUT[count] ?? [])
    .map(([x, y], i) => {
      const species = SPECIES[i % SPECIES.length];
      return `<g transform="translate(${x} ${y}) scale(${scale}) translate(-36 -36)">${dinoArtBody(species.key)}</g>`;
    })
    .join('');
  return `<svg width="124" height="96" viewBox="0 0 124 96" fill="none" aria-hidden="true">
    <ellipse cx="62" cy="48" rx="56" ry="40" fill="${glow}"/>
    <rect x="10" y="10" width="104" height="76" rx="24" fill="${fill}" stroke="${ring}" stroke-width="2.2"/>
    ${dinos}
  </svg>`;
}

export function showStart(onPick: (count: number) => void): HTMLElement {
  const screen = el('div', 'screen setup-screen count-screen');
  let selected = DEFAULT_COUNT;

  const list = el('div', 'count-list');
  const cards = CREWS.map((crew) => {
    const card = el('button', 'count-card');
    card.type = 'button';
    card.dataset.count = String(crew.count);
    card.setAttribute('aria-label', `${crew.count} players, ${crew.badge}: ${crew.note}`);

    const top = el('span', 'count-top');
    const icon = el('span', 'count-icon');
    icon.innerHTML = crew.icon;
    top.append(el('span', 'count-badge', crew.badge), icon);

    const pods = el('span', 'count-pods');
    pods.setAttribute('aria-hidden', 'true');

    const main = el('span', 'count-main');
    const line = el('span', 'count-line');
    line.append(
      el('span', 'count-num', String(crew.count)),
      el('span', 'count-label', 'Players'),
      el('span', 'count-badge count-badge-inline', crew.badge),
    );
    main.append(line, el('span', 'count-note', crew.note));

    card.append(top, pods, main);
    card.addEventListener('click', () => {
      selected = crew.count;
      paint();
    });
    list.append(card);
    return { card, pods, count: crew.count };
  });

  const sub = el('p', 'setup-sub');
  sub.append(
    el('span', 'copy-phone', 'Pass the phone around the table'),
    el('span', 'copy-tablet', 'Pass the tablet around the table'),
    el('span', 'copy-screen', 'Gather around the screen for launch'),
  );

  const head = el('div', 'setup-head');
  head.append(el('h1', 'setup-title', 'How many space dinos?'), sub);

  const cta = el('button', 'btn-primary', 'Pick dinos');
  cta.type = 'button';
  cta.addEventListener('click', () => onPick(selected));

  const main = el('main', 'setup-main');
  main.append(head, list);

  const foot = el('footer', 'setup-foot');
  foot.append(cta);

  function paint(): void {
    for (const entry of cards) {
      const on = entry.count === selected;
      entry.card.classList.toggle('is-selected', on);
      entry.card.setAttribute('aria-pressed', String(on));
      entry.pods.innerHTML = podScene(entry.count, on);
    }
  }
  paint();

  screen.append(topBar(), main, foot);
  return screen;
}
