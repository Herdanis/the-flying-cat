// ============================================
// Board Marks
// ============================================
// Inline art on the 30-unit tile grid, so the board paints in one pass.

/** Launch pad, gantry and waiting ship at a rocket's source. */
export const LAUNCH_PAD = `
<rect x="-8" y="6" width="14" height="3" rx="1.2" fill="#9DA5B8"/>
<rect x="-6" y="9" width="2" height="2.5" rx="0.6" fill="#7D869B"/>
<rect x="2" y="9" width="2" height="2.5" rx="0.6" fill="#7D869B"/>
<rect x="4.5" y="-6" width="2.2" height="14" rx="0.8" fill="#8C95AD"/>
<line x1="2" y1="-3" x2="6.7" y2="-3" stroke="#8C95AD" stroke-width="1.3"/>
<line x1="2" y1="1.5" x2="6.7" y2="1.5" stroke="#8C95AD" stroke-width="1.3"/>
<circle cx="5.6" cy="-7" r="1.4" fill="#FF7B6B"/>
<path d="M-2.5 6 L-1 10 L0.5 6 Z" fill="#FFB347"/>
<path d="M-1 -7.5 C2 -4.5 2.8 -0.5 2.5 4.5 L-4.5 4.5 C-4.8 -0.5 -4 -4.5 -1 -7.5 Z" fill="#FFF6E5" stroke="#1E2749" stroke-width="0.7"/>
<path d="M-4.5 1.5 L-7 4.8 L-4.2 4.5 Z" fill="#7EE7A4"/>
<path d="M2.5 1.5 L4.8 4.8 L2.2 4.5 Z" fill="#7EE7A4"/>
<circle cx="-1" cy="-2" r="1.8" fill="#1E2749"/>`;

/** Landing ring and the ship that made it, at a rocket's destination. */
export const LANDING_PAD = `
<circle cx="0" cy="1" r="7.5" fill="#B9C1EC" fill-opacity="0.22" stroke="#D5DCF8" stroke-width="1.6"/>
<circle cx="0" cy="1" r="4.2" fill="none" stroke="#7EE7A4" stroke-width="1.1" opacity="0.8"/>
<line x1="0" y1="-9" x2="0" y2="-5.5" stroke="#D5DCF8" stroke-width="1.4" stroke-linecap="round"/>
<line x1="0" y1="7.5" x2="0" y2="11" stroke="#D5DCF8" stroke-width="1.4" stroke-linecap="round"/>
<line x1="-10" y1="1" x2="-6.5" y2="1" stroke="#D5DCF8" stroke-width="1.4" stroke-linecap="round"/>
<line x1="6.5" y1="1" x2="10" y2="1" stroke="#D5DCF8" stroke-width="1.4" stroke-linecap="round"/>
<path d="M0 -6 C2.4 -3.2 3 0 2.6 4 L-2.6 4 C-3 0 -2.4 -3.2 0 -6 Z" fill="#FFF6E5" stroke="#1E2749" stroke-width="0.7"/>
<path d="M-2.6 1.5 L-4.6 4.4 L-2.2 4 Z" fill="#7EE7A4"/>
<path d="M2.6 1.5 L4.6 4.4 L2.2 4 Z" fill="#7EE7A4"/>
<circle cx="0" cy="-1" r="1.5" fill="#1E2749"/>`;

/** The black-hole mouth a hole square falls into. */
export const HOLE_SOURCE = `
<g transform="rotate(-18)">
  <ellipse cx="0" cy="0" rx="13" ry="6.5" fill="#C9A6FF" fill-opacity="0.18"/>
  <path d="M-12.5 0 A12.5 4.2 0 0 1 12.5 0" stroke="#C9A6FF" stroke-width="2.6" stroke-linecap="round" fill="none" opacity="0.85"/>
  <path d="M-6.8 0 A6.8 6.8 0 0 1 6.8 0" stroke="#ECDCFF" stroke-width="2" fill="none" opacity="0.9"/>
  <circle cx="0" cy="0" r="5.6" fill="#05030F" stroke="#C9A6FF" stroke-width="0.9"/>
  <path d="M-5.8 0.8 A5.8 5.8 0 0 0 5.8 0.8" stroke="#9E76E8" stroke-width="1.3" fill="none" opacity="0.85"/>
  <path d="M-13 0 A13 4 0 0 0 13 0" stroke="#C9A6FF" stroke-width="2.8" stroke-linecap="round" fill="none" opacity="0.9"/>
  <path d="M-11 0.3 A11 3.2 0 0 0 11 0.3" stroke="#FFF6E5" stroke-width="1.2" stroke-linecap="round" fill="none" opacity="0.92"/>
  <circle cx="-9.5" cy="-1.6" r="0.8" fill="#FFD75E"/>
  <circle cx="10.2" cy="1.2" r="0.7" fill="#FFF6E5"/>
</g>`;

/** The dashed ring a hole spits you out at. */
export const HOLE_EXIT = `
<circle cx="0" cy="0" r="8.2" fill="#FFD75E" fill-opacity="0.16"/>
<circle cx="0" cy="0" r="6.2" fill="none" stroke="#FFD75E" stroke-width="1.8" stroke-dasharray="2.4 2"/>
<circle cx="0" cy="0" r="3.4" fill="#141028" stroke="#8C7430" stroke-width="0.8"/>`;

/** Four pale puffs at a rocket's landing. */
export const DUST = `
<circle cx="-8" cy="7" r="2.6" fill="#FFF6E5" opacity="0.8"/>
<circle cx="-5" cy="9" r="2.1" fill="#DFE0FF" opacity="0.85"/>
<circle cx="8" cy="7.5" r="2.4" fill="#FFF6E5" opacity="0.8"/>
<circle cx="5.5" cy="9.5" r="1.9" fill="#DFE0FF" opacity="0.8"/>`;
