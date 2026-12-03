// ============================================
// Species
// ============================================

export interface Species {
  key: string;
  name: string;
  colour: string;
}

export const SPECIES: Species[] = [
  { key: 'rex', name: 'Rex', colour: '#7ee7a4' },
  { key: 'stego', name: 'Stego', colour: '#ffd75e' },
  { key: 'trike', name: 'Trike', colour: '#c9a6ff' },
  { key: 'long', name: 'Long', colour: '#67e8f9' },
  { key: 'ptero', name: 'Ptero', colour: '#ff897d' },
  { key: 'anky', name: 'Anky', colour: '#ffb870' },
];
