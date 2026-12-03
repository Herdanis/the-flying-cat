// ============================================
// Dice Button
// ============================================

import { el, prefersReducedMotion } from './layout';

export const ROLL_MS = 520;
export const LAND_MS = 280;
export const TUMBLE_MS = ROLL_MS + LAND_MS;

type Pip = readonly [number, number];

/** Pip centres on the design's 64-unit die, by face. */
export const PIPS: Record<number, readonly Pip[]> = {
  0: [],
  1: [[32, 27]],
  2: [[20, 17], [44, 37]],
  3: [[20, 17], [32, 27], [44, 37]],
  4: [[20, 17], [44, 17], [20, 37], [44, 37]],
  5: [[20, 17], [44, 17], [32, 27], [20, 37], [44, 37]],
  6: [[20, 16], [44, 16], [20, 27], [44, 27], [20, 38], [44, 38]],
};

export interface DiceView {
  el: HTMLButtonElement;
  showFace(value: number): void;
  tumble(face: number): Promise<void>;
}

const PIP_R = 4.2;

function pipMarkup(face: number): string {
  return (PIPS[face] ?? PIPS[1])
    .map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="${PIP_R}" fill="#141C3D"/>`)
    .join('');
}

const DIE_ART =
  '<svg class="dice-art" viewBox="0 0 64 64" width="72" height="72" fill="none" aria-hidden="true">' +
  '<rect x="6" y="10" width="52" height="50" rx="14" fill="#06091E"/>' +
  '<rect x="6" y="6" width="52" height="50" rx="14" fill="#D0C5B0" stroke="#3A467A" stroke-width="2"/>' +
  '<rect x="6" y="4" width="52" height="46" rx="14" fill="#FFF6E5"/>' +
  `<g class="dice-pips">${pipMarkup(1)}</g>` +
  '</svg>';

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function createDice(onRoll: () => void): DiceView {
  const button = el('button', 'dice');
  button.type = 'button';
  button.title = 'Roll';
  button.innerHTML = DIE_ART;
  button.addEventListener('click', onRoll);

  const art = button.querySelector('.dice-art');
  const pips = button.querySelector('.dice-pips');

  function showFace(value: number): void {
    const face = PIPS[value] ? value : 1;
    if (pips) pips.innerHTML = pipMarkup(face);
    button.setAttribute('aria-label', `Roll, showing ${face}`);
  }

  async function tumble(face: number): Promise<void> {
    const next = PIPS[face] ? face : 1;
    if (prefersReducedMotion() || !art) {
      showFace(next);
      return;
    }

    art.classList.remove('dice-landed');
    art.classList.add('dice-rolling');
    await wait(ROLL_MS);
    showFace(next);
    art.classList.remove('dice-rolling');
    art.classList.add('dice-landed');
    await wait(LAND_MS);
    art.classList.remove('dice-landed');
  }

  showFace(1);
  return { el: button, showFace, tumble };
}
