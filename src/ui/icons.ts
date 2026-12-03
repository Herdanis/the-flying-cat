// ============================================
// Icons
// ============================================

function svg(inner: string): string {
  return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
}

export function speaker(muted: boolean): string {
  const slash = muted ? '<path d="M3 3l18 18"/>' : '';
  return svg(
    '<path d="M4 9h3l5-4v14l-5-4H4z"/>' +
      '<path d="M16 9.5a4 4 0 0 1 0 5"/>' +
      '<path d="M18.5 7a8 8 0 0 1 0 10"/>' +
      slash,
  );
}

export function restart(): string {
  return svg('<path d="M20.5 12a8.5 8.5 0 1 1-2.6-6.1"/><path d="M20.5 3v5h-5"/>');
}

export function back(): string {
  return svg('<path d="M15 5l-7 7 7 7"/><path d="M8 12h11"/>');
}

export function rocket(): string {
  return svg(
    '<path d="M12 3c2.6 2 4 5 4 8.5L12.5 15h-1L8 11.5C8 8 9.4 5 12 3z"/>' +
      '<circle cx="12" cy="9" r="1.5"/>' +
      '<path d="M9.5 14.5 7 19l3.6-1.2M14.5 14.5 17 19l-3.6-1.2"/>',
  );
}

export function star(): string {
  return svg('<path d="M12 3.5l2.7 5.5 6 .9-4.3 4.2 1 6-5.4-2.8-5.4 2.8 1-6-4.3-4.2 6-.9z"/>');
}

export function sparkle(): string {
  return svg(
    '<path d="M11 3l1.7 4.8 4.8 1.7-4.8 1.7L11 16l-1.7-4.8L4.5 9.5l4.8-1.7z"/>' +
      '<path d="M18 14l.9 2.1 2.1.9-2.1.9L18 20l-.9-2.1-2.1-.9 2.1-.9z"/>',
  );
}

export function bolt(): string {
  return svg('<path d="M13.5 2.5 5.5 13H11l-1 8.5L19 11h-5.5z"/>');
}

export function celebration(): string {
  return svg(
    '<path d="M3.5 20.5 8 8l8 8z"/>' +
      '<path d="M14 3.5l.7 2.2M18.5 6l-1.6 1.6M21 11l-2.2.7M15 9.5l4 4"/>',
  );
}

export function logo(): string {
  return (
    '<svg class="topbar-logo" viewBox="0 0 36 36" fill="none" aria-hidden="true">' +
    '<circle cx="18" cy="18" r="16" fill="#1C2652" stroke="#7EE7A4" stroke-width="2"/>' +
    '<circle cx="18" cy="18" r="11" fill="#0B1030" stroke="#FFF6E5" stroke-width="1.5"/>' +
    '<path d="M12 22 C12 16 14 12 19 12 C23 12 25 14 25 16.5 C25 18.5 22 19 19 19 L19 22 Z" fill="#7EE7A4"/>' +
    '<circle cx="20.5" cy="14.8" r="1.3" fill="#0B1030"/>' +
    '<path d="M14 11 L15.5 9.5 L17 11" fill="#FFD75E"/>' +
    '</svg>'
  );
}
