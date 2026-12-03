// ============================================
// Top Bar
// ============================================

import { back, logo, speaker } from './icons';
import { el } from './layout';
import { isMuted, setMuted } from './sound';

export function soundToggle(): HTMLButtonElement {
  const button = el('button', 'icon-round');
  button.type = 'button';

  const paint = (): void => {
    const off = isMuted();
    button.innerHTML = speaker(off);
    button.setAttribute('aria-label', off ? 'Unmute sound' : 'Mute sound');
    button.setAttribute('aria-pressed', String(off));
  };

  button.addEventListener('click', () => {
    setMuted(!isMuted());
    paint();
  });

  paint();
  return button;
}

export interface TopBarOptions {
  /** Omitted on the entry screen: the player count has nowhere back to go. */
  onBack?: () => void;
}

export function topBar(options: TopBarOptions = {}): HTMLElement {
  const bar = el('header', 'topbar');
  const brand = el('div', 'topbar-brand');
  brand.innerHTML = logo();
  brand.append(el('span', 'topbar-title', 'Dino Ladder'));

  const actions = el('div', 'topbar-actions');
  if (options.onBack) {
    const button = el('button', 'icon-round');
    button.type = 'button';
    button.innerHTML = back();
    button.setAttribute('aria-label', 'Go back');
    button.addEventListener('click', options.onBack);
    actions.append(button);
  }
  actions.append(soundToggle());

  bar.append(brand, actions);
  return bar;
}
