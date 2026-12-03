// ============================================
// Layout Helpers
// ============================================

export function root(): HTMLElement {
  return document.querySelector<HTMLElement>('#app')!;
}

export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

const LEAVE_MS = 360;
let leaving: HTMLElement | null = null;
let leaveTimer: number | undefined;

/** Drop a screen that is still warping out, so a fast second mount never stacks. */
function dropLeaving(): void {
  if (leaveTimer !== undefined) {
    clearTimeout(leaveTimer);
    leaveTimer = undefined;
  }
  leaving?.remove();
  leaving = null;
}

export function mount(node: HTMLElement): void {
  const host = root();
  dropLeaving();
  const current = host.firstElementChild;
  const animate = current instanceof HTMLElement
    && !prefersReducedMotion()
    && !document.body.classList.contains('reduced');

  if (!animate) {
    host.replaceChildren(node);
    return;
  }

  // The old screen leaves in place; the new one stays in normal flow above it.
  current.classList.add('page-leaving');
  current.setAttribute('aria-hidden', 'true');
  current.setAttribute('inert', '');
  host.append(node);
  leaving = current;
  leaveTimer = window.setTimeout(() => {
    leaveTimer = undefined;
    if (leaving === current) leaving = null;
    current.remove();
  }, LEAVE_MS);
}

export function onViewportChange(fn: () => void): void {
  addEventListener('resize', fn);
  addEventListener('orientationchange', fn);
}

export function prefersReducedMotion(): boolean {
  return matchMedia('(prefers-reduced-motion: reduce)').matches;
}
