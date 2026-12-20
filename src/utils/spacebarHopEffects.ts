export type KeyHopVariantId =
  | 'football'
  | 'cricket'
  | 'water'
  | 'fire'
  | 'fish'
  | 'bird'
  | 'firework'
  | 'star'
  | 'lightning'
  | 'butterfly';

export type KeyHopSpeed = 'ultra_fast' | 'fast' | 'smooth';

export interface KeyHopTrailConfig {
  enabled: boolean;
  variant: KeyHopVariantId;
  speed: KeyHopSpeed;
  size: number;
}

export type SpacebarAquariumVariantId =
  | 'tropical_pond'
  | 'koi_garden'
  | 'crystal_river'
  | 'golden_aquarium'
  | 'neon_jelly'
  | 'lotus_rain'
  | 'dolphin_bay'
  | 'coral_bubbles'
  | 'waterfall_birds'
  | 'electric_arc'
  | 'neon_pulse'
  | 'laser_grid'
  | 'aurora_sky'
  | 'sakura_stream'
  | 'lava_ember'
  | 'galaxy_nebula';

export type SpacebarHabitatKind =
  | 'aquarium'
  | 'waterfall_birds'
  | 'electric'
  | 'neon'
  | 'laser'
  | 'aurora'
  | 'sakura'
  | 'lava'
  | 'galaxy';

export interface SpacebarAquariumConfig {
  enabled: boolean;
  variant: SpacebarAquariumVariantId;
  fishCount: number;
  jumpOnSpace: boolean;
  together?: boolean;
  typeKeyPond?: boolean;
  size: number;
}

export interface KeyHopPoint {
  xPct: number;
  yPct: number;
  label?: string;
  keyId?: string;
}

export interface HopSegment {
  from: KeyHopPoint;
  to: KeyHopPoint;
  startMs: number;
  durationMs: number;
  arcHeightPct: number;
}

export interface HopTimeline {
  segments: HopSegment[];
  totalDurationMs: number;
  points: KeyHopPoint[];
}

export interface SampledHopState {
  xPct: number;
  yPct: number;
  angleDeg: number;
  scaleX: number;
  scaleY: number;
  progress: number;
  activeSegmentIdx: number;
  visitedCount: number;
  isDone: boolean;
}

export interface KeyHopVariantPreset {
  id: KeyHopVariantId;
  name: string;
  bnName: string;
  primaryColor: string;
  secondaryColor: string;
  glowColor: string;
  trailColor: string;
  splashKind: 'turf' | 'seam' | 'water' | 'fire' | 'bubble' | 'feather' | 'spark' | 'star' | 'bolt' | 'petal';
  spinDegPerHop: number;
  icon: string;
}

export interface FishPalette {
  body: string;
  stripe: string;
  fin: string;
  kind: 'clown' | 'tang' | 'koi' | 'gold' | 'minnow' | 'dolphin' | 'jelly';
}

export interface SpacebarAquariumPreset {
  id: SpacebarAquariumVariantId;
  name: string;
  bnName: string;
  waterTop: string;
  waterMid: string;
  waterBottom: string;
  waveColor: string;
  bubbleColor: string;
  textColor: string;
  jumperVariant: KeyHopVariantId;
  jumperColor: string;
  jumperAccent: string;
  habitatKind?: SpacebarHabitatKind;
  fishPalettes: FishPalette[];
}

export const DEFAULT_KEY_HOP_TRAIL_CONFIG: KeyHopTrailConfig = {
  enabled: false,
  variant: 'football',
  speed: 'fast',
  size: 1.0,
};

export const DEFAULT_SPACEBAR_AQUARIUM_CONFIG: SpacebarAquariumConfig = {
  enabled: false,
  variant: 'tropical_pond',
  fishCount: 3,
  jumpOnSpace: true,
  together: false,
  typeKeyPond: false,
  size: 1.0,
};

export const KEY_HOP_VARIANTS: KeyHopVariantPreset[] = [
  {
    id: 'football',
    name: 'Football',
    bnName: 'ফুটবল বাউন্স',
    primaryColor: '#FFFFFF',
    secondaryColor: '#111827',
    glowColor: 'rgba(16, 185, 129, 0.55)',
    trailColor: 'rgba(34, 197, 94, 0.65)',
    splashKind: 'turf',
    spinDegPerHop: 360,
    icon: '⚽',
  },
  {
    id: 'cricket',
    name: 'Cricket Ball',
    bnName: 'ক্রিকেট বল',
    primaryColor: '#DC2626',
    secondaryColor: '#FEF2F2',
    glowColor: 'rgba(220, 38, 38, 0.55)',
    trailColor: 'rgba(239, 68, 68, 0.65)',
    splashKind: 'seam',
    spinDegPerHop: 420,
    icon: '🏏',
  },
  {
    id: 'water',
    name: 'Water Splash',
    bnName: 'জলের ফোঁটা',
    primaryColor: '#38BDF8',
    secondaryColor: '#E0F2FE',
    glowColor: 'rgba(14, 165, 233, 0.6)',
    trailColor: 'rgba(56, 189, 248, 0.72)',
    splashKind: 'water',
    spinDegPerHop: 0,
    icon: '💧',
  },
  {
    id: 'fire',
    name: 'Fireball',
    bnName: 'আগুনের গোলা',
    primaryColor: '#F97316',
    secondaryColor: '#FDE047',
    glowColor: 'rgba(249, 115, 22, 0.68)',
    trailColor: 'rgba(251, 146, 60, 0.78)',
    splashKind: 'fire',
    spinDegPerHop: 220,
    icon: '🔥',
  },
  {
    id: 'fish',
    name: 'Jumping Fish',
    bnName: 'লাফানো মাছ',
    primaryColor: '#FB923C',
    secondaryColor: '#FFFFFF',
    glowColor: 'rgba(14, 165, 233, 0.58)',
    trailColor: 'rgba(56, 189, 248, 0.72)',
    splashKind: 'bubble',
    spinDegPerHop: 0,
    icon: '🐟',
  },
  {
    id: 'bird',
    name: 'Flying Bird',
    bnName: 'উড়ন্ত পাখি',
    primaryColor: '#0EA5E9',
    secondaryColor: '#BAE6FD',
    glowColor: 'rgba(56, 189, 248, 0.52)',
    trailColor: 'rgba(186, 230, 253, 0.78)',
    splashKind: 'feather',
    spinDegPerHop: 0,
    icon: '🐦',
  },
  {
    id: 'firework',
    name: 'Firework',
    bnName: 'আতশবাজি',
    primaryColor: '#E879F9',
    secondaryColor: '#FDE047',
    glowColor: 'rgba(232, 121, 249, 0.7)',
    trailColor: 'rgba(250, 204, 21, 0.82)',
    splashKind: 'spark',
    spinDegPerHop: 180,
    icon: '🎆',
  },
  {
    id: 'star',
    name: 'Comet Star',
    bnName: 'ধূমকেতু তারা',
    primaryColor: '#FACC15',
    secondaryColor: '#FEF9C3',
    glowColor: 'rgba(250, 204, 21, 0.72)',
    trailColor: 'rgba(253, 224, 71, 0.78)',
    splashKind: 'star',
    spinDegPerHop: 300,
    icon: '⭐',
  },
  {
    id: 'lightning',
    name: 'Lightning',
    bnName: 'বিদ্যুৎ চমক',
    primaryColor: '#22D3EE',
    secondaryColor: '#FEF08A',
    glowColor: 'rgba(34, 211, 238, 0.75)',
    trailColor: 'rgba(103, 232, 249, 0.85)',
    splashKind: 'bolt',
    spinDegPerHop: 0,
    icon: '⚡',
  },
  {
    id: 'butterfly',
    name: 'Butterfly',
    bnName: 'প্রজাপতি',
    primaryColor: '#A855F7',
    secondaryColor: '#F472B6',
    glowColor: 'rgba(192, 132, 252, 0.65)',
    trailColor: 'rgba(244, 114, 182, 0.72)',
    splashKind: 'petal',
    spinDegPerHop: 0,
    icon: '🦋',
  },
];

export const SPACEBAR_AQUARIUM_VARIANTS: SpacebarAquariumPreset[] = [
  {
    id: 'tropical_pond',
    name: 'Tropical Reef',
    bnName: 'ট্রপিক্যাল পুকুর',
    waterTop: 'rgba(56, 189, 248, 0.72)',
    waterMid: 'rgba(14, 165, 233, 0.82)',
    waterBottom: 'rgba(3, 105, 161, 0.90)',
    waveColor: 'rgba(224, 242, 254, 0.78)',
    bubbleColor: 'rgba(255, 255, 255, 0.72)',
    textColor: '#FFFFFF',
    jumperVariant: 'fish',
    jumperColor: '#FB923C',
    jumperAccent: '#FFFFFF',
    fishPalettes: [
      { body: '#FB923C', stripe: '#FFFFFF', fin: '#EA580C', kind: 'clown' },
      { body: '#FACC15', stripe: '#0284C7', fin: '#FEF08A', kind: 'tang' },
      { body: '#F43F5E', stripe: '#FDA4AF', fin: '#FFE4E6', kind: 'gold' },
      { body: '#34D399', stripe: '#A7F3D0', fin: '#059669', kind: 'minnow' },
      { body: '#C084FC', stripe: '#FFFFFF', fin: '#9333EA', kind: 'tang' },
    ],
  },
  {
    id: 'koi_garden',
    name: 'Koi Garden',
    bnName: 'কোই মাছের দিঘি',
    waterTop: 'rgba(45, 212, 191, 0.70)',
    waterMid: 'rgba(13, 148, 136, 0.82)',
    waterBottom: 'rgba(17, 94, 89, 0.92)',
    waveColor: 'rgba(204, 251, 241, 0.75)',
    bubbleColor: 'rgba(240, 253, 250, 0.68)',
    textColor: '#FFFFFF',
    jumperVariant: 'fish',
    jumperColor: '#EF4444',
    jumperAccent: '#FEF3C7',
    fishPalettes: [
      { body: '#FFFFFF', stripe: '#EF4444', fin: '#FCA5A5', kind: 'koi' },
      { body: '#FB923C', stripe: '#FFFFFF', fin: '#FDBA74', kind: 'koi' },
      { body: '#FEF08A', stripe: '#EA580C', fin: '#FFFFFF', kind: 'koi' },
      { body: '#F472B6', stripe: '#FFFFFF', fin: '#FBCFE8', kind: 'koi' },
      { body: '#FFFFFF', stripe: '#F97316', fin: '#E5E7EB', kind: 'koi' },
    ],
  },
  {
    id: 'crystal_river',
    name: 'Crystal River',
    bnName: 'স্বচ্ছ নদী',
    waterTop: 'rgba(125, 211, 252, 0.72)',
    waterMid: 'rgba(56, 189, 248, 0.78)',
    waterBottom: 'rgba(2, 132, 199, 0.86)',
    waveColor: 'rgba(255, 255, 255, 0.85)',
    bubbleColor: 'rgba(224, 242, 254, 0.8)',
    textColor: '#0C4A6E',
    jumperVariant: 'water',
    jumperColor: '#0EA5E9',
    jumperAccent: '#E0F2FE',
    fishPalettes: [
      { body: '#0EA5E9', stripe: '#E0F2FE', fin: '#38BDF8', kind: 'minnow' },
      { body: '#F97316', stripe: '#FFEDD5', fin: '#FDBA74', kind: 'minnow' },
      { body: '#2DD4BF', stripe: '#FFFFFF', fin: '#99F6E4', kind: 'minnow' },
      { body: '#6366F1', stripe: '#E0E7FF', fin: '#A5B4FC', kind: 'minnow' },
      { body: '#EC4899', stripe: '#FCE7F3', fin: '#F9A8D4', kind: 'minnow' },
    ],
  },
  {
    id: 'golden_aquarium',
    name: 'Golden Sunset',
    bnName: 'সোনালি অ্যাকুয়ারিয়াম',
    waterTop: 'rgba(251, 191, 36, 0.56)',
    waterMid: 'rgba(14, 165, 233, 0.76)',
    waterBottom: 'rgba(15, 118, 110, 0.90)',
    waveColor: 'rgba(254, 243, 199, 0.78)',
    bubbleColor: 'rgba(254, 249, 195, 0.72)',
    textColor: '#FFFFFF',
    jumperVariant: 'fish',
    jumperColor: '#F59E0B',
    jumperAccent: '#FEF08A',
    fishPalettes: [
      { body: '#F59E0B', stripe: '#FEF08A', fin: '#FDE68A', kind: 'gold' },
      { body: '#F97316', stripe: '#FFFFFF', fin: '#FFEDD5', kind: 'gold' },
      { body: '#FB7185', stripe: '#FFE4E6', fin: '#FECDD3', kind: 'gold' },
      { body: '#FACC15', stripe: '#EA580C', fin: '#FEF9C3', kind: 'gold' },
      { body: '#38BDF8', stripe: '#FFFFFF', fin: '#BAE6FD', kind: 'gold' },
    ],
  },
  {
    id: 'neon_jelly',
    name: 'Bioluminescent',
    bnName: 'নিয়ন সমুদ্র',
    waterTop: 'rgba(67, 56, 202, 0.80)',
    waterMid: 'rgba(15, 23, 42, 0.88)',
    waterBottom: 'rgba(8, 47, 73, 0.94)',
    waveColor: 'rgba(34, 211, 238, 0.65)',
    bubbleColor: 'rgba(103, 232, 249, 0.68)',
    textColor: '#E0F2FE',
    jumperVariant: 'fish',
    jumperColor: '#22D3EE',
    jumperAccent: '#E879F9',
    fishPalettes: [
      { body: '#E879F9', stripe: '#22D3EE', fin: '#F5D0FE', kind: 'jelly' },
      { body: '#22D3EE', stripe: '#A5F3FC', fin: '#06B6D4', kind: 'tang' },
      { body: '#34D399', stripe: '#D1FAE5', fin: '#10B981', kind: 'jelly' },
      { body: '#F472B6', stripe: '#FEF08A', fin: '#FBCFE8', kind: 'minnow' },
      { body: '#818CF8', stripe: '#FFFFFF', fin: '#C7D2FE', kind: 'jelly' },
    ],
  },
  {
    id: 'lotus_rain',
    name: 'Lotus Rain',
    bnName: 'পদ্ম পুকুর',
    waterTop: 'rgba(103, 232, 249, 0.65)',
    waterMid: 'rgba(6, 182, 212, 0.78)',
    waterBottom: 'rgba(21, 94, 117, 0.90)',
    waveColor: 'rgba(255, 255, 255, 0.72)',
    bubbleColor: 'rgba(249, 168, 212, 0.65)',
    textColor: '#FFFFFF',
    jumperVariant: 'butterfly',
    jumperColor: '#F472B6',
    jumperAccent: '#FEF08A',
    fishPalettes: [
      { body: '#F472B6', stripe: '#FFFFFF', fin: '#FBCFE8', kind: 'gold' },
      { body: '#FB7185', stripe: '#FEF08A', fin: '#FFE4E6', kind: 'koi' },
      { body: '#34D399', stripe: '#FFFFFF', fin: '#A7F3D0', kind: 'minnow' },
      { body: '#FBBF24', stripe: '#FFFFFF', fin: '#FEF3C7', kind: 'gold' },
      { body: '#C084FC', stripe: '#FDF2F8', fin: '#E9D5FF', kind: 'minnow' },
    ],
  },
  {
    id: 'dolphin_bay',
    name: 'Dolphin Bay',
    bnName: 'ডলফিন সাগর',
    waterTop: 'rgba(59, 130, 246, 0.74)',
    waterMid: 'rgba(29, 78, 216, 0.84)',
    waterBottom: 'rgba(30, 58, 138, 0.92)',
    waveColor: 'rgba(219, 234, 254, 0.82)',
    bubbleColor: 'rgba(239, 246, 255, 0.78)',
    textColor: '#FFFFFF',
    jumperVariant: 'fish',
    jumperColor: '#60A5FA',
    jumperAccent: '#EFF6FF',
    fishPalettes: [
      { body: '#93C5FD', stripe: '#EFF6FF', fin: '#3B82F6', kind: 'dolphin' },
      { body: '#FACC15', stripe: '#FFFFFF', fin: '#FEF08A', kind: 'tang' },
      { body: '#FB923C', stripe: '#FFFFFF', fin: '#FDBA74', kind: 'clown' },
      { body: '#38BDF8', stripe: '#FFFFFF', fin: '#0284C7', kind: 'dolphin' },
      { body: '#F472B6', stripe: '#FFFFFF', fin: '#FBCFE8', kind: 'minnow' },
    ],
  },
  {
    id: 'coral_bubbles',
    name: 'Coral Bubbles',
    bnName: 'প্রবাল ও বাবল',
    waterTop: 'rgba(45, 212, 191, 0.66)',
    waterMid: 'rgba(56, 189, 248, 0.76)',
    waterBottom: 'rgba(139, 92, 246, 0.82)',
    waveColor: 'rgba(255, 255, 255, 0.82)',
    bubbleColor: 'rgba(255, 255, 255, 0.85)',
    textColor: '#FFFFFF',
    jumperVariant: 'fish',
    jumperColor: '#F43F5E',
    jumperAccent: '#FDE047',
    fishPalettes: [
      { body: '#F43F5E', stripe: '#FEF08A', fin: '#FDA4AF', kind: 'clown' },
      { body: '#2DD4BF', stripe: '#FFFFFF', fin: '#99F6E4', kind: 'tang' },
      { body: '#A78BFA', stripe: '#FFFFFF', fin: '#DDD6FE', kind: 'gold' },
      { body: '#FBBF24', stripe: '#FFFFFF', fin: '#FEF3C7', kind: 'clown' },
      { body: '#38BDF8', stripe: '#FBCFE8', fin: '#BAE6FD', kind: 'minnow' },
    ],
  },
  {
    id: 'waterfall_birds',
    name: 'Waterfall & Birds',
    bnName: 'ঝরনা ও পাখি',
    waterTop: 'rgba(14, 165, 233, 0.80)',
    waterMid: 'rgba(2, 132, 199, 0.86)',
    waterBottom: 'rgba(12, 74, 110, 0.94)',
    waveColor: 'rgba(224, 242, 254, 0.92)',
    bubbleColor: 'rgba(255, 255, 255, 0.88)',
    textColor: '#FFFFFF',
    jumperVariant: 'bird',
    jumperColor: '#38BDF8',
    jumperAccent: '#FFFFFF',
    habitatKind: 'waterfall_birds',
    fishPalettes: [
      { body: '#FFFFFF', stripe: '#BAE6FD', fin: '#38BDF8', kind: 'minnow' },
      { body: '#7DD3FC', stripe: '#E0F2FE', fin: '#0284C7', kind: 'minnow' },
    ],
  },
  {
    id: 'electric_arc',
    name: 'Electric Arc',
    bnName: 'ইলেকট্রিক বিদ্যুৎ',
    waterTop: 'rgba(30, 27, 75, 0.92)',
    waterMid: 'rgba(15, 23, 42, 0.95)',
    waterBottom: 'rgba(8, 51, 68, 0.98)',
    waveColor: 'rgba(34, 211, 238, 0.95)',
    bubbleColor: 'rgba(254, 240, 138, 0.92)',
    textColor: '#E0F2FE',
    jumperVariant: 'lightning',
    jumperColor: '#22D3EE',
    jumperAccent: '#FEF08A',
    habitatKind: 'electric',
    fishPalettes: [
      { body: '#22D3EE', stripe: '#FEF08A', fin: '#06B6D4', kind: 'minnow' },
      { body: '#818CF8', stripe: '#FFFFFF', fin: '#4F46E5', kind: 'minnow' },
    ],
  },
  {
    id: 'neon_pulse',
    name: 'Neon Pulse',
    bnName: 'নিয়ন পালস',
    waterTop: 'rgba(134, 25, 143, 0.88)',
    waterMid: 'rgba(46, 16, 101, 0.92)',
    waterBottom: 'rgba(15, 23, 42, 0.98)',
    waveColor: 'rgba(232, 121, 249, 0.95)',
    bubbleColor: 'rgba(34, 211, 238, 0.88)',
    textColor: '#FDF4FF',
    jumperVariant: 'firework',
    jumperColor: '#E879F9',
    jumperAccent: '#22D3EE',
    habitatKind: 'neon',
    fishPalettes: [
      { body: '#F472B6', stripe: '#22D3EE', fin: '#E879F9', kind: 'jelly' },
      { body: '#22D3EE', stripe: '#FDE047', fin: '#06B6D4', kind: 'tang' },
    ],
  },
  {
    id: 'laser_grid',
    name: 'Laser Beams',
    bnName: 'লেজার বিম',
    waterTop: 'rgba(15, 23, 42, 0.96)',
    waterMid: 'rgba(30, 10, 26, 0.96)',
    waterBottom: 'rgba(2, 6, 23, 0.98)',
    waveColor: 'rgba(244, 63, 94, 0.95)',
    bubbleColor: 'rgba(74, 222, 128, 0.9)',
    textColor: '#FFE4E6',
    jumperVariant: 'lightning',
    jumperColor: '#F43F5E',
    jumperAccent: '#4ADE80',
    habitatKind: 'laser',
    fishPalettes: [
      { body: '#F43F5E', stripe: '#FFFFFF', fin: '#FB7185', kind: 'minnow' },
      { body: '#4ADE80', stripe: '#DCFCE7', fin: '#16A34A', kind: 'minnow' },
    ],
  },
  {
    id: 'aurora_sky',
    name: 'Aurora Borealis',
    bnName: 'অরোরা আকাশ',
    waterTop: 'rgba(2, 44, 34, 0.90)',
    waterMid: 'rgba(6, 78, 59, 0.86)',
    waterBottom: 'rgba(76, 29, 149, 0.92)',
    waveColor: 'rgba(52, 211, 153, 0.88)',
    bubbleColor: 'rgba(196, 181, 253, 0.88)',
    textColor: '#ECFDF5',
    jumperVariant: 'star',
    jumperColor: '#34D399',
    jumperAccent: '#C084FC',
    habitatKind: 'aurora',
    fishPalettes: [
      { body: '#34D399', stripe: '#A78BFA', fin: '#10B981', kind: 'jelly' },
      { body: '#38BDF8', stripe: '#ECFDF5', fin: '#0284C7', kind: 'minnow' },
    ],
  },
  {
    id: 'sakura_stream',
    name: 'Sakura Stream',
    bnName: 'সাকুরা ঝরনা',
    waterTop: 'rgba(244, 114, 182, 0.72)',
    waterMid: 'rgba(236, 72, 153, 0.76)',
    waterBottom: 'rgba(131, 24, 67, 0.88)',
    waveColor: 'rgba(255, 241, 242, 0.88)',
    bubbleColor: 'rgba(251, 207, 232, 0.92)',
    textColor: '#FFFFFF',
    jumperVariant: 'butterfly',
    jumperColor: '#FBCFE8',
    jumperAccent: '#F43F5E',
    habitatKind: 'sakura',
    fishPalettes: [
      { body: '#FBCFE8', stripe: '#FFFFFF', fin: '#F472B6', kind: 'gold' },
      { body: '#FFFFFF', stripe: '#F472B6', fin: '#FDA4AF', kind: 'koi' },
    ],
  },
  {
    id: 'lava_ember',
    name: 'Lava Ember',
    bnName: 'লাভা ও আগুন',
    waterTop: 'rgba(124, 45, 18, 0.92)',
    waterMid: 'rgba(194, 65, 12, 0.92)',
    waterBottom: 'rgba(69, 10, 10, 0.96)',
    waveColor: 'rgba(253, 224, 71, 0.90)',
    bubbleColor: 'rgba(251, 146, 60, 0.92)',
    textColor: '#FEF9C3',
    jumperVariant: 'fire',
    jumperColor: '#F97316',
    jumperAccent: '#FDE047',
    habitatKind: 'lava',
    fishPalettes: [
      { body: '#FB923C', stripe: '#FEF08A', fin: '#DC2626', kind: 'gold' },
      { body: '#FACC15', stripe: '#FFFFFF', fin: '#EA580C', kind: 'minnow' },
    ],
  },
  {
    id: 'galaxy_nebula',
    name: 'Galaxy Nebula',
    bnName: 'গ্যালাক্সি তারা',
    waterTop: 'rgba(15, 23, 42, 0.96)',
    waterMid: 'rgba(49, 46, 129, 0.94)',
    waterBottom: 'rgba(88, 28, 135, 0.95)',
    waveColor: 'rgba(192, 132, 252, 0.85)',
    bubbleColor: 'rgba(254, 249, 195, 0.90)',
    textColor: '#F5F3FF',
    jumperVariant: 'star',
    jumperColor: '#FACC15',
    jumperAccent: '#C084FC',
    habitatKind: 'galaxy',
    fishPalettes: [
      { body: '#C084FC', stripe: '#FDE047', fin: '#6366F1', kind: 'jelly' },
      { body: '#38BDF8', stripe: '#FFFFFF', fin: '#818CF8', kind: 'minnow' },
    ],
  },
];

export function mergeKeyHopTrailConfig(partial?: Partial<KeyHopTrailConfig>): KeyHopTrailConfig {
  const validVariant = KEY_HOP_VARIANTS.some((v) => v.id === partial?.variant)
    ? (partial!.variant as KeyHopVariantId)
    : DEFAULT_KEY_HOP_TRAIL_CONFIG.variant;
  const validSpeed: KeyHopSpeed =
    partial?.speed === 'ultra_fast' || partial?.speed === 'fast' || partial?.speed === 'smooth'
      ? partial.speed
      : DEFAULT_KEY_HOP_TRAIL_CONFIG.speed;
  const size = Math.max(0.7, Math.min(1.5, Number(partial?.size ?? DEFAULT_KEY_HOP_TRAIL_CONFIG.size)));
  return {
    enabled: Boolean(partial?.enabled),
    variant: validVariant,
    speed: validSpeed,
    size: Number.isFinite(size) ? size : DEFAULT_KEY_HOP_TRAIL_CONFIG.size,
  };
}

export function mergeSpacebarAquariumConfig(
  partial?: Partial<SpacebarAquariumConfig>
): SpacebarAquariumConfig {
  const validVariant = SPACEBAR_AQUARIUM_VARIANTS.some((v) => v.id === partial?.variant)
    ? (partial!.variant as SpacebarAquariumVariantId)
    : DEFAULT_SPACEBAR_AQUARIUM_CONFIG.variant;
  const rawCount = Number(partial?.fishCount ?? DEFAULT_SPACEBAR_AQUARIUM_CONFIG.fishCount);
  const fishCount = Math.max(1, Math.min(5, Math.round(Number.isFinite(rawCount) ? rawCount : 3)));
  const size = Math.max(0.8, Math.min(1.4, Number(partial?.size ?? DEFAULT_SPACEBAR_AQUARIUM_CONFIG.size)));
  return {
    enabled: Boolean(partial?.enabled),
    variant: validVariant,
    fishCount,
    jumpOnSpace: partial?.jumpOnSpace !== false,
    together: Boolean(partial?.together),
    typeKeyPond: Boolean(partial?.typeKeyPond),
    size: Number.isFinite(size) ? size : DEFAULT_SPACEBAR_AQUARIUM_CONFIG.size,
  };
}

export function getKeyHopVariantPreset(variant: KeyHopVariantId): KeyHopVariantPreset {
  return KEY_HOP_VARIANTS.find((v) => v.id === variant) ?? KEY_HOP_VARIANTS[0];
}

export function getSpacebarAquariumPreset(
  variant: SpacebarAquariumVariantId
): SpacebarAquariumPreset {
  return (
    SPACEBAR_AQUARIUM_VARIANTS.find((v) => v.id === variant) ?? SPACEBAR_AQUARIUM_VARIANTS[0]
  );
}

/**
 * Computes snappy per-hop duration so even long words like "convention" (10 letters)
 * finish hopping rapidly before the user begins typing the next word.
 */
export function computeAdaptiveHopTiming(
  hopCount: number,
  speed: KeyHopSpeed = 'fast'
): { perHopMs: number; totalMs: number } {
  const safeCount = Math.max(1, hopCount);
  const spec =
    speed === 'ultra_fast'
      ? { base: 64, maxTotal: 380, minPerHop: 34 }
      : speed === 'smooth'
      ? { base: 118, maxTotal: 720, minPerHop: 58 }
      : { base: 86, maxTotal: 520, minPerHop: 44 };

  const uncapped = safeCount * spec.base;
  if (uncapped <= spec.maxTotal) {
    return { perHopMs: spec.base, totalMs: uncapped };
  }
  const perHopMs = Math.max(spec.minPerHop, Math.round(spec.maxTotal / safeCount));
  return { perHopMs, totalMs: perHopMs * safeCount };
}

/**
 * Builds the hop timeline across pressed keys in order.
 * If startPoint is provided (e.g. Spacebar water pond), the creature leaps out of Spacebar
 * into the first pressed key and then hops across every pressed key sequentially.
 */
export function buildHopPathTimeline(
  pressedKeys: KeyHopPoint[],
  speed: KeyHopSpeed = 'fast',
  startPoint?: KeyHopPoint | null
): HopTimeline {
  const cleanKeys = pressedKeys
    .filter(
      (p) =>
        Number.isFinite(p.xPct) &&
        Number.isFinite(p.yPct)
    )
    .slice(-20);

  if (cleanKeys.length === 0) {
    return { segments: [], totalDurationMs: 0, points: [] };
  }

  const points: KeyHopPoint[] = startPoint
    ? [startPoint, ...cleanKeys]
    : cleanKeys.length === 1
    ? [{ xPct: cleanKeys[0].xPct, yPct: Math.min(92, cleanKeys[0].yPct + 16) }, cleanKeys[0]]
    : cleanKeys;

  const hopCount = Math.max(1, points.length - 1);
  const { perHopMs } = computeAdaptiveHopTiming(hopCount, speed);
  const segments: HopSegment[] = [];

  for (let i = 0; i < hopCount; i++) {
    const from = points[i];
    const to = points[i + 1];
    const dx = to.xPct - from.xPct;
    const dy = to.yPct - from.yPct;
    const dist = Math.hypot(dx, dy);
    const arcHeightPct = dist < 2 ? 18 : Math.max(12, Math.min(34, 11 + dist * 0.34));
    segments.push({
      from,
      to,
      startMs: i * perHopMs,
      durationMs: perHopMs,
      arcHeightPct,
    });
  }

  return {
    segments,
    totalDurationMs: hopCount * perHopMs,
    points,
  };
}

/**
 * Builds simultaneous hop segments launching from a single start point (Spacebar)
 * to every typed key at the exact same moment (t = 0).
 */
export function buildSimultaneousHopTimeline(
  pressedKeys: KeyHopPoint[],
  speed: KeyHopSpeed = 'fast',
  startPoint?: KeyHopPoint | null
): HopTimeline {
  const cleanKeys = pressedKeys
    .filter((p) => Number.isFinite(p.xPct) && Number.isFinite(p.yPct))
    .slice(-16);

  if (cleanKeys.length === 0) {
    return { segments: [], totalDurationMs: 0, points: [] };
  }

  const origin: KeyHopPoint = startPoint ?? { xPct: 50, yPct: 88, label: 'space' };
  const durationMs = speed === 'ultra_fast' ? 300 : speed === 'smooth' ? 540 : 410;

  const segments: HopSegment[] = cleanKeys.map((to) => {
    const dx = to.xPct - origin.xPct;
    const dy = to.yPct - origin.yPct;
    const dist = Math.hypot(dx, dy);
    const arcHeightPct = dist < 2 ? 22 : Math.max(14, Math.min(34, 12 + dist * 0.28));
    return {
      from: origin,
      to,
      startMs: 0,
      durationMs,
      arcHeightPct,
    };
  });

  return {
    segments,
    totalDurationMs: durationMs,
    points: cleanKeys,
  };
}

export function sampleHopPosition(timeline: HopTimeline, elapsedMs: number): SampledHopState {
  if (timeline.segments.length === 0) {
    return {
      xPct: 50,
      yPct: 50,
      angleDeg: 0,
      scaleX: 1,
      scaleY: 1,
      progress: 1,
      activeSegmentIdx: -1,
      visitedCount: 0,
      isDone: true,
    };
  }

  const clamped = Math.max(0, Math.min(timeline.totalDurationMs, elapsedMs));
  const isDone = elapsedMs >= timeline.totalDurationMs;

  let activeIdx = timeline.segments.length - 1;
  for (let i = 0; i < timeline.segments.length; i++) {
    const s = timeline.segments[i];
    if (clamped >= s.startMs && clamped <= s.startMs + s.durationMs) {
      activeIdx = i;
      break;
    }
  }

  const seg = timeline.segments[activeIdx];
  const t = seg.durationMs > 0 ? Math.max(0, Math.min(1, (clamped - seg.startMs) / seg.durationMs)) : 1;

  // Parabolic arc height (peaks cleanly at t = 0.5)
  const arc = Math.sin(t * Math.PI) * seg.arcHeightPct;
  const xPct = seg.from.xPct + (seg.to.xPct - seg.from.xPct) * t;
  const yPct = seg.from.yPct + (seg.to.yPct - seg.from.yPct) * t - arc;

  // Squash on landing/takeoff, slight stretch at peak
  const edgeProximity = Math.abs(t - 0.5) * 2; // 1 at edges, 0 at apex
  const squash = edgeProximity > 0.8 ? (edgeProximity - 0.8) * 1.1 : 0;
  const scaleX = 1 + squash * 0.22;
  const scaleY = 1 - squash * 0.18;

  // Facing tangent angle for directional creatures (fish, bird, rocket)
  const dx = seg.to.xPct - seg.from.xPct;
  const dy = seg.to.yPct - seg.from.yPct - Math.cos(t * Math.PI) * Math.PI * seg.arcHeightPct * 0.45;
  const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;

  return {
    xPct,
    yPct,
    angleDeg,
    scaleX,
    scaleY,
    progress: timeline.totalDurationMs > 0 ? clamped / timeline.totalDurationMs : 1,
    activeSegmentIdx: activeIdx,
    visitedCount: isDone ? timeline.points.length : activeIdx + 1,
    isDone,
  };
}

const QWERTY_COORDS: Record<string, { xPct: number; yPct: number }> = {
  q: { xPct: 8, yPct: 18 }, w: { xPct: 17, yPct: 18 }, e: { xPct: 26, yPct: 18 }, r: { xPct: 36, yPct: 18 },
  t: { xPct: 45, yPct: 18 }, y: { xPct: 54, yPct: 18 }, u: { xPct: 64, yPct: 18 }, i: { xPct: 73, yPct: 18 },
  o: { xPct: 82, yPct: 18 }, p: { xPct: 91, yPct: 18 },
  a: { xPct: 12, yPct: 48 }, s: { xPct: 21, yPct: 48 }, d: { xPct: 31, yPct: 48 }, f: { xPct: 40, yPct: 48 },
  g: { xPct: 50, yPct: 48 }, h: { xPct: 59, yPct: 48 }, j: { xPct: 68, yPct: 48 }, k: { xPct: 78, yPct: 48 },
  l: { xPct: 87, yPct: 48 },
  z: { xPct: 21, yPct: 76 }, x: { xPct: 31, yPct: 76 }, c: { xPct: 40, yPct: 76 }, v: { xPct: 50, yPct: 76 },
  b: { xPct: 59, yPct: 76 }, n: { xPct: 68, yPct: 76 }, m: { xPct: 78, yPct: 76 },
};

export function buildSamplePreviewPoints(word: string): KeyHopPoint[] {
  const chars = Array.from((word || 'convention').trim());
  const out: KeyHopPoint[] = [];
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    const lower = ch.toLowerCase();
    if (QWERTY_COORDS[lower]) {
      out.push({ ...QWERTY_COORDS[lower], label: ch });
    } else if (!/\s/.test(ch)) {
      // Deterministic spread across mini preview keyboard for Bengali or symbols
      const cp = ch.codePointAt(0) ?? i;
      const xPct = 12 + ((cp * 17 + i * 29) % 76);
      const row = (cp + i) % 3;
      const yPct = row === 0 ? 18 : row === 1 ? 48 : 76;
      out.push({ xPct, yPct, label: ch });
    }
  }
  return out.length > 0 ? out.slice(0, 14) : buildSamplePreviewPoints('convention');
}
