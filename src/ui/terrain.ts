// ============================================
// Tile Terrain
// ============================================
// Ported from the Stitch board: five variants per leg, keyed by square number.
// The board view paints the square number over these.

export function terrainSvg(legName: string, base: string, num: number): string {
  const m = num % 5;
  const v = (num * 7 + 3) % 10;
  const x1 = 5 + ((num * 5) % 12);
  const y1 = 5 + ((num * 9) % 12);
  const tones: Record<string, string[]> = {
    Earth: ['#184A7C', '#1D5891', '#133D68', '#20609B', '#164675'],
    Orbit: ['#152052', '#1B2966', '#101942', '#203075', '#142156'],
    Moon: ['#9DA5B8', '#8D96AC', '#ACB4C6', '#838CA2', '#A4ACC0'],
    'Asteroid Belt': ['#49352B', '#584034', '#3C2B22', '#614739', '#443128'],
    Mars: ['#7E3529', '#913E30', '#6C2B20', '#994435', '#753025'],
    Jupiter: ['#C89B74', '#D4A882', '#BB8D65', '#DAB08B', '#C2936C'],
    Saturn: ['#C7A24E', '#D3AF5B', '#B99442', '#DAB866', '#C09B48'],
    Neptune: ['#2C377A', '#34418E', '#242D66', '#3A499B', '#283370'],
    'Deep Space': ['#11152E', '#181E40', '#0C0F24', '#1E254E', '#131836'],
    Star: ['#D8B242', '#E2BE4E', '#CE9F35', '#E8C658', '#D4AD3E']
  };
  const bg = (tones[legName] && tones[legName][m]) || base;
  if (legName === 'Earth') {
    if (m === 0) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><path d="M4 26 Q14 14 26 25 L26 30 L4 30 Z" fill="#36875B"/><circle cx="15" cy="14" r="3.5" fill="#47B574"/></svg>`;
    if (m === 1) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><polygon points="0,30 11,13 21,30" fill="#36875B"/><polygon points="8,18 11,13 14,18" fill="#FFF6E5" opacity="0.8"/></svg>`;
    if (m === 2) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><ellipse cx="10" cy="9" rx="6" ry="3" fill="#FFF6E5" opacity="0.45"/><ellipse cx="21" cy="21" rx="5.5" ry="2.5" fill="#FFF6E5" opacity="0.35"/></svg>`;
    if (m === 3) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><path d="M0 19 Q7 16 15 19 T30 19" stroke="#7EE7A4" stroke-width="1.8" fill="none" opacity="0.55"/><circle cx="21" cy="24" r="3" fill="#FF897D" opacity="0.55"/></svg>`;
    return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><circle cx="7" cy="9" r="4.5" fill="#36875B" opacity="0.8"/><circle cx="22" cy="22" r="5" fill="#47B574" opacity="0.7"/></svg>`;
  }
  if (legName === 'Orbit') {
    if (m === 0) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><path d="M-2 24 Q14 8 32 14" stroke="#4888B8" stroke-width="1.8" fill="none" opacity="0.8"/><rect x="18" y="8" width="4" height="2.5" fill="#7EE7A4"/></svg>`;
    if (m === 1) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><path d="M20 5 A5 5 0 1 0 24 13 A3.8 3.8 0 1 1 20 5 Z" fill="#FFF6E5" opacity="0.6"/><circle cx="8" cy="22" r="1.2" fill="#7EE7A4"/></svg>`;
    if (m === 2) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><path d="M4 22 L22 10" stroke="#7EE7A4" stroke-width="1.4" stroke-dasharray="2 2" opacity="0.7"/><polygon points="22,8 26,10 22,12" fill="#FFF6E5" opacity="0.8"/></svg>`;
    if (m === 3) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><ellipse cx="15" cy="15" rx="13" ry="6" transform="rotate(-25 15 15)" stroke="#4888B8" stroke-width="1.4" fill="none" opacity="0.7"/></svg>`;
    return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><circle cx="7" cy="8" r="1.4" fill="#FFF6E5" opacity="0.7"/><circle cx="23" cy="23" r="1.6" fill="#7EE7A4" opacity="0.7"/><circle cx="21" cy="7" r="1" fill="#FFD75E" opacity="0.7"/></svg>`;
  }
  if (legName === 'Moon') {
    if (m === 0) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><circle cx="15" cy="16" r="7" fill="#7D869B" opacity="0.65"/><circle cx="15" cy="16" r="5" fill="#6B748A" opacity="0.45"/></svg>`;
    if (m === 1) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><line x1="2" y1="22" x2="28" y2="18" stroke="#7D869B" stroke-width="1.5" stroke-dasharray="2 2"/><line x1="2" y1="25" x2="28" y2="21" stroke="#7D869B" stroke-width="1.5" stroke-dasharray="2 2"/></svg>`;
    if (m === 2) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><polygon points="0,30 9,17 18,24 25,15 30,30" fill="#7D869B" opacity="0.7"/></svg>`;
    if (m === 3) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><circle cx="7" cy="8" r="2.8" fill="#7D869B" opacity="0.65"/><circle cx="22" cy="22" r="3.4" fill="#7D869B" opacity="0.65"/><circle cx="23" cy="8" r="1.8" fill="#FFF6E5" opacity="0.45"/></svg>`;
    return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><line x1="22" y1="25" x2="22" y2="10" stroke="#FFF6E5" stroke-width="1.4"/><polygon points="22,10 28,12.5 22,15" fill="#FF897D"/></svg>`;
  }
  if (legName === 'Asteroid Belt') {
    if (m === 0) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><polygon points="6,18 12,10 22,12 24,22 13,25" fill="#6B5142" opacity="0.8"/></svg>`;
    if (m === 1) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><polygon points="4,8 9,6 11,11 5,12" fill="#7D6050"/><polygon points="18,20 24,18 26,24 19,25" fill="#6B5142"/></svg>`;
    if (m === 2) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><polygon points="10,22 15,10 21,20" fill="#C9A6FF" opacity="0.55"/><polygon points="14,22 19,14 23,22" fill="#7EE7A4" opacity="0.55"/></svg>`;
    if (m === 3) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><circle cx="6" cy="22" r="2.2" fill="#7D6050"/><circle cx="15" cy="14" r="1.8" fill="#B9C1EC" opacity="0.6"/><circle cx="24" cy="7" r="2.5" fill="#6B5142"/></svg>`;
    return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><path d="M2 25 L26 5" stroke="#B9C1EC" stroke-width="1" stroke-dasharray="2 3" opacity="0.45"/><polygon points="19,8 25,6 24,13 18,12" fill="#8A6C5A"/></svg>`;
  }
  if (legName === 'Mars') {
    if (m === 0) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><path d="M0 21 Q10 14 20 20 T30 18 L30 30 L0 30 Z" fill="#A65241"/></svg>`;
    if (m === 1) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><polygon points="0,30 10,12 20,30" fill="#9E4B3B"/><polygon points="13,30 22,16 30,30" fill="#B55A48" opacity="0.75"/></svg>`;
    if (m === 2) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><path d="M15 24 Q10 19 16 15 Q21 11 14 7" stroke="#FF897D" stroke-width="1.8" fill="none" opacity="0.65"/></svg>`;
    if (m === 3) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><path d="M4 6 L13 14 L10 20 L22 27" stroke="#4D1B13" stroke-width="2" fill="none" opacity="0.7"/></svg>`;
    return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><circle cx="8" cy="22" r="3" fill="#5E2218" opacity="0.6"/><circle cx="22" cy="9" r="2.2" fill="#B55A48" opacity="0.7"/></svg>`;
  }
  if (legName === 'Jupiter') {
    if (m === 0) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><rect x="0" y="6" width="30" height="4" fill="#DFB58F" opacity="0.6"/><ellipse cx="18" cy="18" rx="6" ry="3.5" fill="#FF897D" opacity="0.7"/></svg>`;
    if (m === 1) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><rect x="0" y="4" width="30" height="5" fill="#DFB58F" opacity="0.65"/><rect x="0" y="14" width="30" height="3" fill="#A6754E" opacity="0.55"/><rect x="0" y="22" width="30" height="5" fill="#DFB58F" opacity="0.65"/></svg>`;
    if (m === 2) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><path d="M0 10 Q15 4 30 10" stroke="#DFB58F" stroke-width="3" fill="none"/><path d="M0 22 Q15 27 30 22" stroke="#A6754E" stroke-width="2.5" fill="none" opacity="0.6"/></svg>`;
    if (m === 3) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><path d="M16 5 L12 14 L18 14 L13 24" stroke="#FFD75E" stroke-width="1.8" fill="none" opacity="0.8"/></svg>`;
    return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><circle cx="9" cy="11" r="4" fill="#DFB58F" opacity="0.65"/><circle cx="21" cy="21" r="3.5" fill="#A6754E" opacity="0.55"/></svg>`;
  }
  if (legName === 'Saturn') {
    if (m === 0) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><path d="M-2 23 Q15 10 32 20" stroke="#DFBE74" stroke-width="3.5" fill="none"/></svg>`;
    if (m === 1) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><circle cx="21" cy="9" r="4" fill="#FFF6E5" opacity="0.55"/><circle cx="8" cy="22" r="2.5" fill="#DFBE74"/></svg>`;
    if (m === 2) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><path d="M-2 10 L32 22" stroke="#DFBE74" stroke-width="2.5" opacity="0.75"/><path d="M-2 16 L32 28" stroke="#9C7B32" stroke-width="2" opacity="0.55"/></svg>`;
    if (m === 3) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><circle cx="7" cy="8" r="1.5" fill="#FFF6E5" opacity="0.7"/><circle cx="22" cy="14" r="1.8" fill="#FFF6E5" opacity="0.65"/><circle cx="11" cy="23" r="1.4" fill="#FFF6E5" opacity="0.7"/></svg>`;
    return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><ellipse cx="15" cy="15" rx="11" ry="4" transform="rotate(-20 15 15)" stroke="#FFF6E5" stroke-width="1.6" fill="none" opacity="0.5"/></svg>`;
  }
  if (legName === 'Neptune') {
    if (m === 0) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><path d="M0 19 Q7 15 15 19 T30 19" stroke="#7EE7A4" stroke-width="1.8" fill="none" opacity="0.65"/></svg>`;
    if (m === 1) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><ellipse cx="16" cy="16" rx="6.5" ry="4" fill="#182052" opacity="0.75"/></svg>`;
    if (m === 2) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><polygon points="9,6 12,11 9,16 6,11" fill="#7EE7A4" opacity="0.5"/><polygon points="22,15 24,19 22,23 20,19" fill="#FFF6E5" opacity="0.5"/></svg>`;
    if (m === 3) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><line x1="2" y1="9" x2="22" y2="9" stroke="#4453A3" stroke-width="2" stroke-linecap="round"/><line x1="8" y1="21" x2="28" y2="21" stroke="#7EE7A4" stroke-width="1.6" stroke-linecap="round" opacity="0.5"/></svg>`;
    return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><path d="M18 5 A4.5 4.5 0 1 0 22 12 A3.5 3.5 0 1 1 18 5 Z" fill="#7EE7A4" opacity="0.7"/></svg>`;
  }
  if (legName === 'Deep Space') {
    if (m === 0) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><ellipse cx="15" cy="15" rx="9" ry="3.5" transform="rotate(-25 15 15)" fill="#C9A6FF" opacity="0.35"/><circle cx="15" cy="15" r="1.8" fill="#FFF6E5"/></svg>`;
    if (m === 1) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><polyline points="5,22 12,10 21,16 25,6" stroke="#C9A6FF" stroke-width="1" fill="none" opacity="0.65"/><circle cx="5" cy="22" r="1.2" fill="#FFF6E5"/><circle cx="12" cy="10" r="1.2" fill="#FFF6E5"/><circle cx="25" cy="6" r="1.2" fill="#7EE7A4"/></svg>`;
    if (m === 2) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><circle cx="11" cy="12" r="7" fill="#9E76E8" opacity="0.25"/><circle cx="20" cy="19" r="6" fill="#7EE7A4" opacity="0.2"/></svg>`;
    if (m === 3) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><line x1="6" y1="22" x2="22" y2="7" stroke="#7EE7A4" stroke-width="1.5" opacity="0.7"/><circle cx="22" cy="7" r="1.8" fill="#FFF6E5"/></svg>`;
    return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><path d="M15 6 L16.5 12.5 L23 14 L16.5 15.5 L15 22 L13.5 15.5 L7 14 L13.5 12.5 Z" fill="#FFD75E" opacity="0.65"/></svg>`;
  }
  if (m === 0) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><circle cx="15" cy="15" r="10" fill="#FFE68A" opacity="0.55"/></svg>`;
  if (m === 1) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><path d="M4 24 Q15 4 26 24" stroke="#FFF6E5" stroke-width="2" fill="none" opacity="0.5"/></svg>`;
  if (m === 2) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><line x1="4" y1="4" x2="26" y2="26" stroke="#FFF6E5" stroke-width="1.5" opacity="0.45"/><line x1="26" y1="4" x2="4" y2="26" stroke="#FFF6E5" stroke-width="1.5" opacity="0.45"/></svg>`;
  if (m === 3) return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><circle cx="8" cy="8" r="2" fill="#FFF6E5" opacity="0.6"/><circle cx="22" cy="21" r="2.2" fill="#FFF6E5" opacity="0.6"/></svg>`;
  return `<svg class="cell-terrain" viewBox="0 0 30 30" preserveAspectRatio="none"><rect width="30" height="30" fill="${bg}"/><circle cx="${x1}" cy="${y1}" r="${7 + (v % 3)}" fill="#FFE68A" opacity="0.5"/></svg>`;
}

export interface LegStyle {
  name: string;
  short: string;
  icon: 'star' | 'saturn' | 'crescent' | 'earth' | 'dot';
  colour: string;
  bright: boolean;
  base: string;
  numBg: string;
}

export const LEG_STYLE: LegStyle[] = [
  { name: 'Earth', short: 'Earth', icon: 'earth', colour: '#7EE7A4', bright: false, base: '#184A7C', numBg: 'rgba(24,74,124,0.85)' },
  { name: 'Orbit', short: 'Orbit', icon: 'dot', colour: '#7EE7A4', bright: false, base: '#152052', numBg: 'rgba(21,32,82,0.85)' },
  { name: 'Moon', short: 'Moon', icon: 'crescent', colour: '#FFF6E5', bright: true, base: '#9DA5B8', numBg: 'rgba(157,165,184,0.88)' },
  { name: 'Asteroid Belt', short: 'Belt', icon: 'dot', colour: '#B9C1EC', bright: false, base: '#49352B', numBg: 'rgba(73,53,43,0.85)' },
  { name: 'Mars', short: 'Mars', icon: 'dot', colour: '#FF897D', bright: false, base: '#7E3529', numBg: 'rgba(126,53,41,0.85)' },
  { name: 'Jupiter', short: 'Jup', icon: 'dot', colour: '#FF897D', bright: true, base: '#C89B74', numBg: 'rgba(218,179,142,0.9)' },
  { name: 'Saturn', short: 'Sat', icon: 'saturn', colour: '#FFD75E', bright: true, base: '#C7A24E', numBg: 'rgba(199,162,78,0.88)' },
  { name: 'Neptune', short: 'Nep', icon: 'dot', colour: '#7EE7A4', bright: false, base: '#2C377A', numBg: 'rgba(44,55,122,0.85)' },
  { name: 'Deep Space', short: 'Deep', icon: 'dot', colour: '#C9A6FF', bright: false, base: '#11152E', numBg: 'rgba(17,21,46,0.85)' },
  { name: 'Star', short: 'Star', icon: 'star', colour: '#FFD75E', bright: true, base: '#D8B242', numBg: 'rgba(216,178,66,0.88)' },
];

export function legIcon(kind: LegStyle['icon'], colour: string): string {
  if (kind === 'star') return `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 1 L10 5.5 L15 6 L11.2 9.2 L12.3 14 L8 11.4 L3.7 14 L4.8 9.2 L1 6 L6 5.5 Z" fill="${colour}"/></svg>`;
  if (kind === 'saturn') return `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="4" fill="${colour}"/><ellipse cx="8" cy="8" rx="7" ry="2.2" transform="rotate(-20 8 8)" stroke="#FFF6E5" stroke-width="1.2"/></svg>`;
  if (kind === 'crescent') return `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M10.5 2.5 A5.5 5.5 0 1 0 13.5 11.5 A4.2 4.2 0 1 1 10.5 2.5 Z" fill="${colour}"/></svg>`;
  if (kind === 'earth') return `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="5.5" fill="#38A367" stroke="#7EE7A4" stroke-width="1"/><path d="M5 6 C7 5 9 7 11 6 C10 9 8 10 6 9 Z" fill="#7EE7A4"/></svg>`;
  return `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="4.5" fill="${colour}"/></svg>`;
}
