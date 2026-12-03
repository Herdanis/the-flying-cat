// ============================================
// Entry
// ============================================

import './styles.css';
import { dinoLadder, remeasure } from './ui/dinoLadder';
import { TUMBLE_MS } from './ui/dice';
import { onViewportChange, prefersReducedMotion } from './ui/layout';

// ============================================
// Boot
// ============================================

function boot(): void {
  document.documentElement.style.setProperty('--tumble', `${TUMBLE_MS}ms`);
  dinoLadder();

  onViewportChange(remeasure);
  if (document.fonts) void document.fonts.ready.then(remeasure);

  addEventListener('keydown', (event) => {
    if (event.key !== ' ') return;
    // A focused button already handles Space; keep the global roll for the bare board.
    if (event.target instanceof HTMLElement && event.target.closest('button')) return;
    const dice = document.querySelector<HTMLButtonElement>('.dice');
    if (!dice) return;
    event.preventDefault();
    dice.click();
  });
}

document.body.classList.toggle('reduced', prefersReducedMotion());
boot();
