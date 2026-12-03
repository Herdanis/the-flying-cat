// ============================================
// Start Screen
// ============================================

import { topBar } from './chrome';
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
const POD_COLORS = ['#7ee7a4', '#ffd75e', '#c9a6ff', '#ff8fb1', '#6ec8ff', '#ffb870'];
const POD_LAYOUT: Record<number, [number, number, number][]> = {
  2: [[40, 48, 0.96], [84, 48, 0.96]],
  3: [[62, 32, 0.84], [38, 64, 0.84], [86, 64, 0.84]],
  4: [[41, 33, 0.8], [83, 33, 0.8], [41, 64, 0.8], [83, 64, 0.8]],
  5: [[38, 31, 0.72], [86, 31, 0.72], [62, 48, 0.74], [38, 66, 0.72], [86, 66, 0.72]],
  6: [[37, 32, 0.72], [62, 32, 0.72], [87, 32, 0.72], [37, 63, 0.72], [62, 63, 0.72], [87, 63, 0.72]],
};

function podDino(colour: string, x: number, y: number, scale: number): string {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <circle r="15" fill="#0b1030" stroke="${colour}" stroke-width="2.2"/>
    <path d="M-7 11 C-7 3 -5 -5 1 -5 C6 -5 9 -2.5 9 1 C9 3.2 5.5 4.2 2.2 4.2 L2.2 11 Z" fill="${colour}"/>
    <path d="M-5 -5.5 L-3.2 -8 L-1.4 -5.5" fill="#ffd75e"/>
    <circle cx="3.5" cy="-1.2" r="1.8" fill="#0b1030"/>
    <circle cx="4.1" cy="-1.7" r="0.6" fill="#fff6e5"/>
    <path d="M-8 -6 A10 10 0 0 1 2 -10" stroke="#fff6e5" stroke-width="1.6" stroke-linecap="round" opacity="0.7"/>
  </g>`;
}

function podScene(count: number, active: boolean): string {
  const ring = active ? '#7ee7a4' : '#3c4b8e';
  const fill = active ? '#121b46' : '#0e153b';
  const glow = active ? 'rgba(126,231,164,0.28)' : 'rgba(110,200,255,0.14)';
  const dinos = (POD_LAYOUT[count] ?? [])
    .map(([x, y, scale], i) => podDino(POD_COLORS[i % POD_COLORS.length], x, y, scale))
    .join('');
  return `<svg width="124" height="96" viewBox="0 0 124 96" fill="none" aria-hidden="true">
    <ellipse cx="62" cy="48" rx="56" ry="40" fill="${glow}"/>
    <rect x="10" y="10" width="104" height="76" rx="24" fill="${fill}" stroke="${ring}" stroke-width="2.2"/>
    ${dinos}
  </svg>`;
}

export function showStart(onPick: (count: number) => void, onBack?: () => void): HTMLElement {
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

  screen.append(
    topBar({ onBack: onBack ?? (() => { location.hash = '#/'; }) }),
    main,
    foot,
  );
  return screen;
}
