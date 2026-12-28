export type PokeballPattern =
  | 'plain'
  | 'great'
  | 'ultra'
  | 'master'
  | 'safari'
  | 'level'
  | 'lure'
  | 'moon'
  | 'friend'
  | 'love'
  | 'heavy'
  | 'fast'
  | 'sport'
  | 'premier'
  | 'repeat'
  | 'timer'
  | 'nest'
  | 'net'
  | 'dive'
  | 'luxury'
  | 'heal'
  | 'quick'
  | 'dusk'
  | 'cherish'
  | 'park'
  | 'dream'
  | 'beast'
  | 'strange';

export interface PokeballSpec {
  id: PokeballPattern;
  name: string;
  topColor: string;
  bottomColor: string;
  bandColor: string;
  accentColor: string;
  secondaryAccent?: string;
  buttonCore: string;
  bgTop: string;
  bgBottom: string;
  bgBand: string;
}

/**
 * All 28 core-series Poké Balls (excluding Legends: Arceus Hisuian variants).
 */
export const POKEBALLS: PokeballSpec[] = [
  {
    id: 'poke',
    name: 'Poké Ball',
    topColor: '#DC2626',
    bottomColor: '#FFFFFF',
    bandColor: '#111111',
    accentColor: '#DC2626',
    buttonCore: '#F4F4F5',
    bgTop: '#DC2626',
    bgBottom: '#FFFFFF',
    bgBand: '#111111',
  },
  {
    id: 'great',
    name: 'Great Ball',
    topColor: '#1D4ED8',
    bottomColor: '#FFFFFF',
    bandColor: '#111111',
    accentColor: '#DC2626',
    buttonCore: '#F4F4F5',
    bgTop: '#1D4ED8',
    bgBottom: '#FFFFFF',
    bgBand: '#111111',
  },
  {
    id: 'ultra',
    name: 'Ultra Ball',
    topColor: '#18181B',
    bottomColor: '#FFFFFF',
    bandColor: '#111111',
    accentColor: '#FACC15',
    buttonCore: '#F4F4F5',
    bgTop: '#18181B',
    bgBottom: '#FACC15',
    bgBand: '#111111',
  },
  {
    id: 'master',
    name: 'Master Ball',
    topColor: '#6B21A8',
    bottomColor: '#FFFFFF',
    bandColor: '#111111',
    accentColor: '#DB2777',
    secondaryAccent: '#FFFFFF',
    buttonCore: '#F4F4F5',
    bgTop: '#6B21A8',
    bgBottom: '#FFFFFF',
    bgBand: '#111111',
  },
  {
    id: 'safari',
    name: 'Safari Ball',
    topColor: '#658354',
    bottomColor: '#FFFFFF',
    bandColor: '#111111',
    accentColor: '#C29B61',
    secondaryAccent: '#3F6212',
    buttonCore: '#F4F4F5',
    bgTop: '#4D7C0F',
    bgBottom: '#F7F3E8',
    bgBand: '#111111',
  },
  {
    id: 'level',
    name: 'Level Ball',
    topColor: '#18181B',
    bottomColor: '#FFFFFF',
    bandColor: '#111111',
    accentColor: '#EAB308',
    secondaryAccent: '#DC2626',
    buttonCore: '#F4F4F5',
    bgTop: '#18181B',
    bgBottom: '#EAB308',
    bgBand: '#111111',
  },
  {
    id: 'lure',
    name: 'Lure Ball',
    topColor: '#0E7490',
    bottomColor: '#FFFFFF',
    bandColor: '#111111',
    accentColor: '#DC2626',
    secondaryAccent: '#111111',
    buttonCore: '#F4F4F5',
    bgTop: '#0E7490',
    bgBottom: '#FFFFFF',
    bgBand: '#111111',
  },
  {
    id: 'moon',
    name: 'Moon Ball',
    topColor: '#27272A',
    bottomColor: '#FFFFFF',
    bandColor: '#111111',
    accentColor: '#FACC15',
    secondaryAccent: '#0EA5E9',
    buttonCore: '#F4F4F5',
    bgTop: '#18181B',
    bgBottom: '#0E7490',
    bgBand: '#FACC15',
  },
  {
    id: 'friend',
    name: 'Friend Ball',
    topColor: '#16A34A',
    bottomColor: '#FFFFFF',
    bandColor: '#111111',
    accentColor: '#DC2626',
    secondaryAccent: '#FACC15',
    buttonCore: '#F4F4F5',
    bgTop: '#15803D',
    bgBottom: '#FFFFFF',
    bgBand: '#111111',
  },
  {
    id: 'love',
    name: 'Love Ball',
    topColor: '#EC4899',
    bottomColor: '#FFFFFF',
    bandColor: '#111111',
    accentColor: '#FDF2F8',
    buttonCore: '#F4F4F5',
    bgTop: '#DB2777',
    bgBottom: '#FDF2F8',
    bgBand: '#111111',
  },
  {
    id: 'heavy',
    name: 'Heavy Ball',
    topColor: '#64748B',
    bottomColor: '#FFFFFF',
    bandColor: '#111111',
    accentColor: '#1D4ED8',
    buttonCore: '#F4F4F5',
    bgTop: '#475569',
    bgBottom: '#FFFFFF',
    bgBand: '#111111',
  },
  {
    id: 'fast',
    name: 'Fast Ball',
    topColor: '#DC2626',
    bottomColor: '#FFFFFF',
    bandColor: '#111111',
    accentColor: '#FACC15',
    buttonCore: '#F4F4F5',
    bgTop: '#DC2626',
    bgBottom: '#FEF08A',
    bgBand: '#111111',
  },
  {
    id: 'sport',
    name: 'Sport Ball',
    topColor: '#E11D48',
    bottomColor: '#FFFFFF',
    bandColor: '#111111',
    accentColor: '#FFFFFF',
    buttonCore: '#F4F4F5',
    bgTop: '#BE123C',
    bgBottom: '#FFFFFF',
    bgBand: '#111111',
  },
  {
    id: 'premier',
    name: 'Premier Ball',
    topColor: '#FFFFFF',
    bottomColor: '#F4F4F5',
    bandColor: '#DC2626',
    accentColor: '#DC2626',
    buttonCore: '#FFFFFF',
    bgTop: '#FFFFFF',
    bgBottom: '#E4E4E7',
    bgBand: '#DC2626',
  },
  {
    id: 'repeat',
    name: 'Repeat Ball',
    topColor: '#DC2626',
    bottomColor: '#FFFFFF',
    bandColor: '#111111',
    accentColor: '#FACC15',
    secondaryAccent: '#111111',
    buttonCore: '#F4F4F5',
    bgTop: '#DC2626',
    bgBottom: '#FFFFFF',
    bgBand: '#111111',
  },
  {
    id: 'timer',
    name: 'Timer Ball',
    topColor: '#F4F4F5',
    bottomColor: '#FFFFFF',
    bandColor: '#111111',
    accentColor: '#DC2626',
    secondaryAccent: '#111111',
    buttonCore: '#F4F4F5',
    bgTop: '#E4E4E7',
    bgBottom: '#FFFFFF',
    bgBand: '#DC2626',
  },
  {
    id: 'nest',
    name: 'Nest Ball',
    topColor: '#65A30D',
    bottomColor: '#FFFFFF',
    bandColor: '#111111',
    accentColor: '#C29B61',
    buttonCore: '#F4F4F5',
    bgTop: '#4D7C0F',
    bgBottom: '#FFFFFF',
    bgBand: '#111111',
  },
  {
    id: 'net',
    name: 'Net Ball',
    topColor: '#0F766E',
    bottomColor: '#FFFFFF',
    bandColor: '#111111',
    accentColor: '#111111',
    buttonCore: '#F4F4F5',
    bgTop: '#0F766E',
    bgBottom: '#FFFFFF',
    bgBand: '#111111',
  },
  {
    id: 'dive',
    name: 'Dive Ball',
    topColor: '#0284C7',
    bottomColor: '#E0F2FE',
    bandColor: '#111111',
    accentColor: '#FFFFFF',
    secondaryAccent: '#0369A1',
    buttonCore: '#F4F4F5',
    bgTop: '#0369A1',
    bgBottom: '#E0F2FE',
    bgBand: '#111111',
  },
  {
    id: 'luxury',
    name: 'Luxury Ball',
    topColor: '#18181B',
    bottomColor: '#27272A',
    bandColor: '#CA8A04',
    accentColor: '#DC2626',
    secondaryAccent: '#FACC15',
    buttonCore: '#FDE047',
    bgTop: '#18181B',
    bgBottom: '#27272A',
    bgBand: '#CA8A04',
  },
  {
    id: 'heal',
    name: 'Heal Ball',
    topColor: '#F472B6',
    bottomColor: '#FCE7F3',
    bandColor: '#0284C7',
    accentColor: '#FDE047',
    buttonCore: '#E0F2FE',
    bgTop: '#EC4899',
    bgBottom: '#FCE7F3',
    bgBand: '#0284C7',
  },
  {
    id: 'quick',
    name: 'Quick Ball',
    topColor: '#0284C7',
    bottomColor: '#FFFFFF',
    bandColor: '#111111',
    accentColor: '#FACC15',
    buttonCore: '#F4F4F5',
    bgTop: '#0284C7',
    bgBottom: '#FACC15',
    bgBand: '#111111',
  },
  {
    id: 'dusk',
    name: 'Dusk Ball',
    topColor: '#15803D',
    bottomColor: '#18181B',
    bandColor: '#EA580C',
    accentColor: '#111111',
    buttonCore: '#FDBA74',
    bgTop: '#14532D',
    bgBottom: '#18181B',
    bgBand: '#EA580C',
  },
  {
    id: 'cherish',
    name: 'Cherish Ball',
    topColor: '#DC2626',
    bottomColor: '#B91C1C',
    bandColor: '#111111',
    accentColor: '#111111',
    buttonCore: '#FEE2E2',
    bgTop: '#DC2626',
    bgBottom: '#991B1B',
    bgBand: '#111111',
  },
  {
    id: 'park',
    name: 'Park Ball',
    topColor: '#EAB308',
    bottomColor: '#FFFFFF',
    bandColor: '#0284C7',
    accentColor: '#FDE047',
    buttonCore: '#FFFFFF',
    bgTop: '#EAB308',
    bgBottom: '#FFFFFF',
    bgBand: '#0284C7',
  },
  {
    id: 'dream',
    name: 'Dream Ball',
    topColor: '#F472B6',
    bottomColor: '#FCE7F3',
    bandColor: '#111111',
    accentColor: '#7E22CE',
    secondaryAccent: '#F9A8D4',
    buttonCore: '#F4F4F5',
    bgTop: '#DB2777',
    bgBottom: '#F5D0FE',
    bgBand: '#111111',
  },
  {
    id: 'beast',
    name: 'Beast Ball',
    topColor: '#1D4ED8',
    bottomColor: '#1E3A8A',
    bandColor: '#111111',
    accentColor: '#FACC15',
    secondaryAccent: '#93C5FD',
    buttonCore: '#E0F2FE',
    bgTop: '#1D4ED8',
    bgBottom: '#172554',
    bgBand: '#FACC15',
  },
  {
    id: 'strange',
    name: 'Strange Ball',
    topColor: '#0D9488',
    bottomColor: '#CCFBF1',
    bandColor: '#111111',
    accentColor: '#5EEAD4',
    buttonCore: '#F0FDFA',
    bgTop: '#0F766E',
    bgBottom: '#CCFBF1',
    bgBand: '#111111',
  },
];

export function getPokeballById(id?: string): PokeballSpec {
  if (!id) {
    return POKEBALLS[0];
  }
  return POKEBALLS.find((ball) => ball.id === id) ?? POKEBALLS[0];
}