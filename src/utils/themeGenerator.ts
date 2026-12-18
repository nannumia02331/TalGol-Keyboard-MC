import {
  BuiltInSoundProfile,
  KeyboardKey,
  KeyboardTheme,
  KeyboardTopShape,
  KeyShapeType,
  KeyVisualStyle,
  LayoutBackgroundConfig,
  PressAnimationType,
  PressEffectType,
  SuggestionIconStyle,
  TalGolState,
  ToolbarOutlineStyle,
} from '../types/keyboard';
import { applyThemeToScope, saveAsThemeWithScope } from './themeLayoutTargeting';

export type GeneratorShapeMode = 'rounded' | 'square' | 'arch';
export type GeneratorKeySelectionMode = 'all' | 'special' | 'single' | 'multi';

export interface GeneratorAnimationOption {
  id: string;
  label: string;
  pressAnimation: PressAnimationType;
  pressEffect: PressEffectType;
  cssAnimClass: string;
}

export interface GeneratorBackgroundPreset {
  id: string;
  label: string;
  config: LayoutBackgroundConfig;
}

export interface GeneratorLottiePreset {
  id: string;
  label: string;
  json: string;
}

export interface ThemeGeneratorDraft {
  theme: KeyboardTheme;
  shapeMode: GeneratorShapeMode;
  keyWidthScale: number; // 60 - 140
  heightPercent: number; // 75 - 140 (100 = 48px)
  horizontalGapPx: number; // 0 - 16
  verticalGapPx: number; // 0 - 16
  fontSizePx: number; // 12 - 24
  keyMarginLeftPx: number; // 0 - 16
  keyMarginRightPx: number; // 0 - 16
  layoutMarginTopPx: number; // 0 - 36
  layoutMarginBottomPx: number; // 0 - 36
  animationId: string;
  pressAnimation: PressAnimationType;
  pressEffect: PressEffectType;
  topShape: KeyboardTopShape;
  toolbarOutlineEnabled: boolean;
  toolbarOutlineStyle: ToolbarOutlineStyle;
  soundProfile: BuiltInSoundProfile;
}

export const GENERATOR_KEY_COLORS: Array<{ hex: string; label: string }> = [
  { hex: '#1D63FF', label: 'Royal Blue' },
  { hex: '#7C3AED', label: 'Cosmic Violet' },
  { hex: '#EC4899', label: 'Neon Pink' },
  { hex: '#F59E0B', label: 'Amber Gold' },
  { hex: '#22C55E', label: 'Emerald Green' },
  { hex: '#06B6D4', label: 'Electric Cyan' },
];

export const GENERATOR_TEXT_COLORS: Array<{ hex: string; label: string }> = [
  { hex: '#FFFFFF', label: 'Crisp White' },
  { hex: '#0F172A', label: 'Deep Obsidian' },
  { hex: '#FACC15', label: 'Sunny Yellow' },
  { hex: '#22D3EE', label: 'Aqua Cyan' },
  { hex: '#F472B6', label: 'Blossom Pink' },
  { hex: '#A3E635', label: 'Neon Lime' },
];

export const GENERATOR_KS_COLORS: Array<{ hex: string; label: string }> = [
  { hex: '#1D63FF', label: 'Cobalt Glow' },
  { hex: '#020617', label: 'Obsidian Depth' },
  { hex: '#A855F7', label: 'Violet Neon' },
  { hex: '#EC4899', label: 'Magenta Glow' },
  { hex: '#10B981', label: 'Emerald Glow' },
  { hex: '#06B6D4', label: 'Cyan Glow' },
];

export const GENERATOR_TS_COLORS: Array<{ hex: string; label: string }> = [
  { hex: '#0F172A', label: 'Deep Slate' },
  { hex: '#000000', label: 'Pure Black' },
  { hex: '#38BDF8', label: 'Sky Halo' },
  { hex: '#A855F7', label: 'Purple Halo' },
  { hex: '#F43F5E', label: 'Rose Halo' },
  { hex: '#FACC15', label: 'Gold Halo' },
];

export const GENERATOR_LOTTIE_PRESETS: GeneratorLottiePreset[] = [
  {
    id: 'cosmic_orbs',
    label: 'Cosmic Orbs',
    json: JSON.stringify({
      v: '5.7.4',
      fr: 30,
      ip: 0,
      op: 120,
      w: 400,
      h: 240,
      layers: [
        {
          ty: 4,
          ip: 0,
          op: 120,
          ks: {
            p: { a: 1, k: [{ t: 0, s: [90, 90], e: [310, 150] }, { t: 60, s: [310, 150], e: [90, 90] }, { t: 120, s: [90, 90] }] },
            s: { a: 1, k: [{ t: 0, s: [90, 90], e: [125, 125] }, { t: 60, s: [125, 125], e: [90, 90] }, { t: 120, s: [90, 90] }] },
            o: { a: 0, k: 75 },
          },
          shapes: [
            { ty: 'el', p: { a: 0, k: [0, 0] }, s: { a: 0, k: [110, 110] } },
            { ty: 'fl', c: { a: 0, k: [0.08, 0.72, 0.96, 1] }, o: { a: 0, k: 45 } },
          ],
        },
        {
          ty: 4,
          ip: 0,
          op: 120,
          ks: {
            p: { a: 1, k: [{ t: 0, s: [320, 70], e: [100, 175] }, { t: 60, s: [100, 175], e: [320, 70] }, { t: 120, s: [320, 70] }] },
            s: { a: 0, k: [100, 100] },
            o: { a: 0, k: 70 },
          },
          shapes: [
            { ty: 'el', p: { a: 0, k: [0, 0] }, s: { a: 0, k: [92, 92] } },
            { ty: 'fl', c: { a: 0, k: [0.66, 0.33, 0.97, 1] }, o: { a: 0, k: 45 } },
          ],
        },
      ],
    }),
  },
  {
    id: 'neon_pulse_rings',
    label: 'Neon Rings',
    json: JSON.stringify({
      v: '5.7.4',
      fr: 30,
      ip: 0,
      op: 90,
      w: 400,
      h: 240,
      layers: [
        {
          ty: 4,
          ip: 0,
          op: 90,
          ks: {
            p: { a: 0, k: [200, 120] },
            s: { a: 1, k: [{ t: 0, s: [45, 45], e: [155, 155] }, { t: 90, s: [155, 155] }] },
            o: { a: 1, k: [{ t: 0, s: [90], e: [15] }, { t: 90, s: [15] }] },
          },
          shapes: [
            { ty: 'el', p: { a: 0, k: [0, 0] }, s: { a: 0, k: [140, 140] } },
            { ty: 'st', c: { a: 0, k: [0.22, 0.74, 0.97, 1] }, w: { a: 0, k: 4 }, o: { a: 0, k: 85 } },
          ],
        },
        {
          ty: 4,
          ip: 0,
          op: 90,
          ks: {
            p: { a: 0, k: [200, 120] },
            s: { a: 1, k: [{ t: 0, s: [100, 100], e: [45, 45] }, { t: 90, s: [45, 45] }] },
            r: { a: 1, k: [{ t: 0, s: [0], e: [180] }, { t: 90, s: [180] }] },
            o: { a: 0, k: 75 },
          },
          shapes: [
            { ty: 'rc', p: { a: 0, k: [0, 0] }, s: { a: 0, k: [120, 120] }, r: { a: 0, k: 24 } },
            { ty: 'st', c: { a: 0, k: [0.93, 0.28, 0.6, 1] }, w: { a: 0, k: 3 }, o: { a: 0, k: 85 } },
          ],
        },
      ],
    }),
  },
  {
    id: 'starlight_burst',
    label: 'Starlight Burst',
    json: JSON.stringify({
      v: '5.7.4',
      fr: 30,
      ip: 0,
      op: 120,
      w: 400,
      h: 240,
      layers: [
        {
          ty: 4,
          ip: 0,
          op: 120,
          ks: {
            p: { a: 0, k: [110, 90] },
            r: { a: 1, k: [{ t: 0, s: [0], e: [360] }, { t: 120, s: [360] }] },
            o: { a: 0, k: 80 },
          },
          shapes: [
            { ty: 'sr', p: { a: 0, k: [0, 0] }, pt: { a: 0, k: 5 }, or: { a: 0, k: 34 }, ir: { a: 0, k: 14 }, r: { a: 0, k: 0 } },
            { ty: 'fl', c: { a: 0, k: [0.98, 0.8, 0.08, 1] }, o: { a: 0, k: 50 } },
          ],
        },
        {
          ty: 4,
          ip: 0,
          op: 120,
          ks: {
            p: { a: 0, k: [295, 145] },
            r: { a: 1, k: [{ t: 0, s: [360], e: [0] }, { t: 120, s: [0] }] },
            o: { a: 0, k: 80 },
          },
          shapes: [
            { ty: 'sr', p: { a: 0, k: [0, 0] }, pt: { a: 0, k: 6 }, or: { a: 0, k: 40 }, ir: { a: 0, k: 18 }, r: { a: 0, k: 0 } },
            { ty: 'fl', c: { a: 0, k: [0.13, 0.83, 0.93, 1] }, o: { a: 0, k: 45 } },
          ],
        },
      ],
    }),
  },
];

export const GENERATOR_BG_PRESETS: GeneratorBackgroundPreset[] = [
  {
    id: 'cosmic_aurora',
    label: 'Cosmic Aurora',
    config: {
      type: 'gradient',
      solidColor: '#0F172A',
      gradientFrom: '#06B6D4',
      gradientTo: '#7C3AED',
      gradientAngle: 120,
      overlayOpacity: 0.25,
    },
  },
  {
    id: 'deep_indigo',
    label: 'Deep Indigo',
    config: {
      type: 'gradient',
      solidColor: '#0B1120',
      gradientFrom: '#1E1B4B',
      gradientTo: '#312E81',
      gradientAngle: 145,
      overlayOpacity: 0.2,
    },
  },
  {
    id: 'cyber_sunset',
    label: 'Cyber Sunset',
    config: {
      type: 'gradient',
      solidColor: '#1E1B4B',
      gradientFrom: '#EC4899',
      gradientTo: '#4F46E5',
      gradientAngle: 135,
      overlayOpacity: 0.25,
    },
  },
  {
    id: 'emerald_lagoon',
    label: 'Emerald Lagoon',
    config: {
      type: 'gradient',
      solidColor: '#064E3B',
      gradientFrom: '#0EA5E9',
      gradientTo: '#10B981',
      gradientAngle: 135,
      overlayOpacity: 0.22,
    },
  },
  {
    id: 'obsidian_glass',
    label: 'Obsidian Glass',
    config: {
      type: 'solid',
      solidColor: '#0F172A',
      gradientFrom: '#0F172A',
      gradientTo: '#1E293B',
      gradientAngle: 160,
      overlayOpacity: 0.2,
    },
  },
  {
    id: 'nebula_flow',
    label: 'Nebula Glow',
    config: {
      type: 'animation',
      solidColor: '#1E1B4B',
      gradientFrom: '#0EA5E9',
      gradientTo: '#A855F7',
      gradientAngle: 125,
      animationStyle: 'aurora',
      overlayOpacity: 0.2,
    },
  },
];

export const GENERATOR_ANIMATION_OPTIONS: GeneratorAnimationOption[] = [
  {
    id: 'bounce',
    label: 'Bounce',
    pressAnimation: 'bounce',
    pressEffect: 'glass_press',
    cssAnimClass: 'animate-talgol-bounce',
  },
  {
    id: 'spring_pop',
    label: 'Spring Pop',
    pressAnimation: 'spring_pop',
    pressEffect: 'magic_sparkle',
    cssAnimClass: 'animate-talgol-spring',
  },
  {
    id: 'jelly',
    label: 'Jelly',
    pressAnimation: 'jelly',
    pressEffect: 'jelly_bounce',
    cssAnimClass: 'animate-talgol-jelly',
  },
  {
    id: 'neon_glow',
    label: 'Neon Glow',
    pressAnimation: 'pulse_zoom',
    pressEffect: 'neon_glow',
    cssAnimClass: 'animate-talgol-spring',
  },
  {
    id: 'rainbow_ripple',
    label: 'Rainbow Ripple',
    pressAnimation: 'ripple_press',
    pressEffect: 'rainbow_ripple',
    cssAnimClass: 'animate-talgol-ripple_press',
  },
  {
    id: 'elastic_snap',
    label: 'Elastic Snap',
    pressAnimation: 'elastic_snap',
    pressEffect: 'rubber_pop',
    cssAnimClass: 'animate-talgol-elastic_snap',
  },
  {
    id: 'flip_x',
    label: '3D Flip',
    pressAnimation: 'flip_x',
    pressEffect: 'flip_3d_fx',
    cssAnimClass: 'animate-talgol-flip-x',
  },
  {
    id: 'none',
    label: 'None',
    pressAnimation: 'none',
    pressEffect: 'none',
    cssAnimClass: '',
  },
];

function clampByte(v: number): number {
  return Math.max(0, Math.min(255, Math.round(v)));
}

export function normalizeHex(hex: string | undefined, fallback = '#1D63FF'): string {
  if (!hex) return fallback;
  const trimmed = hex.trim();
  if (/^#[0-9a-fA-F]{6}$/.test(trimmed)) return trimmed.toUpperCase();
  if (/^#[0-9a-fA-F]{8}$/.test(trimmed)) return trimmed.slice(0, 7).toUpperCase();
  if (/^#[0-9a-fA-F]{3}$/.test(trimmed)) {
    return `#${trimmed[1]}${trimmed[1]}${trimmed[2]}${trimmed[2]}${trimmed[3]}${trimmed[3]}`.toUpperCase();
  }
  const rgbaMatch = trimmed.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
  if (rgbaMatch) {
    return toHexRgb(Number(rgbaMatch[1]), Number(rgbaMatch[2]), Number(rgbaMatch[3]));
  }
  return fallback;
}

export function extractColorAndAlpha(
  colorStr: string | undefined,
  fallbackHex = '#1D63FF'
): { hex: string; alpha01: number } {
  if (!colorStr) {
    return { hex: normalizeHex(fallbackHex), alpha01: 1 };
  }
  const trimmed = colorStr.trim();
  if (/^#[0-9a-fA-F]{8}$/.test(trimmed)) {
    const a = parseInt(trimmed.slice(7, 9), 16) / 255;
    return {
      hex: trimmed.slice(0, 7).toUpperCase(),
      alpha01: Math.max(0, Math.min(1, Number(a.toFixed(2)))),
    };
  }
  const rgbaMatch = trimmed.match(
    /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([0-9]*\.?[0-9]+))?\s*\)$/i
  );
  if (rgbaMatch) {
    const hex = toHexRgb(Number(rgbaMatch[1]), Number(rgbaMatch[2]), Number(rgbaMatch[3]));
    const rawAlpha = rgbaMatch[4] !== undefined ? Number(rgbaMatch[4]) : 1;
    return {
      hex,
      alpha01: Number.isFinite(rawAlpha) ? Math.max(0, Math.min(1, Number(rawAlpha.toFixed(2)))) : 1,
    };
  }
  return { hex: normalizeHex(trimmed, fallbackHex), alpha01: 1 };
}

export function applyAlphaToColor(
  colorStr: string | undefined,
  alphaPercent: number,
  fallbackHex = '#1D63FF'
): string {
  const { hex } = extractColorAndAlpha(colorStr, fallbackHex);
  const clampedPct = Math.max(0, Math.min(100, Math.round(alphaPercent)));
  const alpha01 = Number((clampedPct / 100).toFixed(2));
  if (alpha01 >= 1) return hex;
  const [r, g, b] = parseHexRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha01})`;
}

export function replaceColorRgbPreservingAlpha(
  existingColor: string | undefined,
  newHex: string,
  fallbackHex = '#1D63FF'
): string {
  const { alpha01 } = extractColorAndAlpha(existingColor, fallbackHex);
  const cleanHex = normalizeHex(newHex, fallbackHex);
  if (alpha01 >= 1) return cleanHex;
  const [r, g, b] = parseHexRgb(cleanHex);
  return `rgba(${r}, ${g}, ${b}, ${alpha01})`;
}

function parseHexRgb(hex: string): [number, number, number] {
  const clean = normalizeHex(hex).slice(1);
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function toHexRgb(r: number, g: number, b: number): string {
  return `#${[r, g, b]
    .map((n) => clampByte(n).toString(16).padStart(2, '0'))
    .join('')}`.toUpperCase();
}

export function mixHexColors(hexA: string, hexB: string, weightB: number): string {
  const w = Math.max(0, Math.min(1, weightB));
  const [r1, g1, b1] = parseHexRgb(hexA);
  const [r2, g2, b2] = parseHexRgb(hexB);
  return toHexRgb(
    r1 * (1 - w) + r2 * w,
    g1 * (1 - w) + g2 * w,
    b1 * (1 - w) + b2 * w
  );
}

export function heightPercentToRowHeightPx(percent: number): number {
  const clamped = Math.max(75, Math.min(140, Math.round(percent)));
  return Math.max(36, Math.min(68, Math.round((clamped / 100) * 48)));
}

export function rowHeightPxToPercent(rowHeightPx: number): number {
  const pct = Math.round((rowHeightPx / 48) * 100);
  return Math.max(75, Math.min(140, pct));
}

export function applyShapePresetToTheme(
  theme: KeyboardTheme,
  shapeMode: GeneratorShapeMode
): KeyboardTheme {
  let keyShape: KeyShapeType = 'standard';
  let cornerRadius = 9;

  if (shapeMode === 'square') {
    keyShape = 'rectangle';
    cornerRadius = 3;
  } else if (shapeMode === 'arch') {
    keyShape = 'wave_arch';
    cornerRadius = 12;
  }

  return {
    ...theme,
    keyShape,
    keyStyle: {
      ...theme.keyStyle,
      cornerRadius,
    },
  };
}

export function buildHarmonizedKeyPatch(
  rawHex: string,
  existingKeyColor?: string,
  existingShadowColor?: string
): Partial<KeyVisualStyle> & { specialKeyBgColor: string } {
  const cleanHex = normalizeHex(rawHex, '#1D63FF');
  const { alpha01: bgAlpha } = extractColorAndAlpha(existingKeyColor, cleanHex);
  const { alpha01: ksAlpha } = extractColorAndAlpha(existingShadowColor, cleanHex);
  const keyColor = applyAlphaToColor(cleanHex, Math.round(bgAlpha * 100), cleanHex);
  const gradTop = applyAlphaToColor(mixHexColors(cleanHex, '#FFFFFF', 0.16), Math.round(bgAlpha * 100), cleanHex);
  const gradBottom = applyAlphaToColor(mixHexColors(cleanHex, '#0B1120', 0.32), Math.round(bgAlpha * 100), cleanHex);
  const specialBg = mixHexColors(cleanHex, '#4338CA', 0.42);
  const depthColor = mixHexColors(cleanHex, '#020617', 0.55);
  const borderColor = mixHexColors(cleanHex, '#93C5FD', 0.45);
  const shadowColor = applyAlphaToColor(cleanHex, Math.round((ksAlpha < 1 ? ksAlpha : 0.45) * 100), cleanHex);

  return {
    specialKeyBgColor: specialBg,
    backgroundColor: keyColor,
    useGradient: true,
    gradientFrom: gradTop,
    gradientTo: gradBottom,
    gradientAngle: 165,
    keyDepthColor: depthColor,
    borderColor,
    shadowColor,
  };
}

export function applyKeyColorToTheme(theme: KeyboardTheme, rawHex: string): KeyboardTheme {
  const { specialKeyBgColor, ...keyPatch } = buildHarmonizedKeyPatch(
    rawHex,
    theme.keyStyle.backgroundColor,
    theme.keyStyle.shadowColor
  );

  return {
    ...theme,
    specialKeyBgColor,
    keyStyle: {
      ...theme.keyStyle,
      ...keyPatch,
    },
  };
}

export function applyTextColorToTheme(theme: KeyboardTheme, rawHex: string): KeyboardTheme {
  const textColor = replaceColorRgbPreservingAlpha(theme.keyStyle.textColor, rawHex, '#FFFFFF');
  return {
    ...theme,
    specialKeyTextColor: textColor,
    keyStyle: {
      ...theme.keyStyle,
      textColor,
    },
  };
}

export function applyFontSizeToTheme(theme: KeyboardTheme, fontSizePx: number): KeyboardTheme {
  const clamped = Math.max(12, Math.min(24, Math.round(fontSizePx)));
  return {
    ...theme,
    keyStyle: {
      ...theme.keyStyle,
      fontSize: clamped,
    },
  };
}

export function applyIconStyleToTheme(
  theme: KeyboardTheme,
  iconStyle: SuggestionIconStyle
): KeyboardTheme {
  return {
    ...theme,
    recommendedIconStyle: iconStyle,
    suggestionBar: {
      ...theme.suggestionBar,
      iconStyle,
    },
  };
}

export function resolveGeneratorTargetKeyStyle(
  theme: KeyboardTheme,
  selectionMode: GeneratorKeySelectionMode,
  selectedKeyIds: string[]
): KeyVisualStyle {
  if (selectionMode === 'special') {
    return {
      ...theme.keyStyle,
      backgroundColor: theme.specialKeyBgColor,
      textColor: theme.specialKeyTextColor,
    };
  }
  if (selectionMode === 'single' || selectionMode === 'multi') {
    const primaryId = selectedKeyIds[0];
    const override = primaryId ? theme.perKeyStyles?.[primaryId] : undefined;
    return {
      ...theme.keyStyle,
      ...(override || {}),
    };
  }
  return theme.keyStyle;
}

export function applyGeneratorTargetKeyStylePatch(
  theme: KeyboardTheme,
  selectionMode: GeneratorKeySelectionMode,
  selectedKeyIds: string[],
  allLayoutKeys: KeyboardKey[],
  patch: Partial<KeyVisualStyle>
): KeyboardTheme {
  if (selectionMode === 'all') {
    return {
      ...theme,
      keyStyle: {
        ...theme.keyStyle,
        ...patch,
      },
    };
  }

  if (selectionMode === 'special') {
    const nextSpecialBg = patch.backgroundColor ?? theme.specialKeyBgColor;
    const nextSpecialText = patch.textColor ?? theme.specialKeyTextColor;
    const nextPerKey = { ...(theme.perKeyStyles ?? {}) };
    for (const k of allLayoutKeys) {
      if (k.role && k.role !== 'char') {
        nextPerKey[k.id] = { ...(nextPerKey[k.id] ?? {}), ...patch };
      }
    }
    return {
      ...theme,
      specialKeyBgColor: nextSpecialBg,
      specialKeyTextColor: nextSpecialText,
      perKeyStyles: nextPerKey,
    };
  }

  if (selectedKeyIds.length === 0) return theme;
  const nextPerKey = { ...(theme.perKeyStyles ?? {}) };
  for (const keyId of selectedKeyIds) {
    nextPerKey[keyId] = {
      ...(nextPerKey[keyId] ?? {}),
      ...patch,
    };
  }
  return {
    ...theme,
    perKeyStyles: nextPerKey,
  };
}

export function resetSelectedGeneratorKeys(
  theme: KeyboardTheme,
  selectionMode: GeneratorKeySelectionMode,
  selectedKeyIds: string[],
  allLayoutKeys?: KeyboardKey[]
): KeyboardTheme {
  if (selectionMode === 'all') {
    return { ...theme, perKeyStyles: {} };
  }
  const copy = { ...(theme.perKeyStyles ?? {}) };
  if (selectionMode === 'special' && allLayoutKeys) {
    for (const k of allLayoutKeys) {
      if (k.role && k.role !== 'char') {
        delete copy[k.id];
      }
    }
    return { ...theme, perKeyStyles: copy };
  }
  for (const id of selectedKeyIds) {
    delete copy[id];
  }
  return { ...theme, perKeyStyles: copy };
}

export function clearAllGeneratorPerKeyOverrides(theme: KeyboardTheme): KeyboardTheme {
  return { ...theme, perKeyStyles: {} };
}

export function createDefaultGeneratorDraft(): ThemeGeneratorDraft {
  const baseKeyColor = '#1D63FF';
  const baseTheme: KeyboardTheme = {
    id: 'theme-generator-draft',
    name: 'Cosmic Studio Theme',
    source: 'custom',
    category: 'Custom',
    isFavorite: false,
    keyShape: 'standard',
    recommendedTopShape: 'rounded',
    recommendedIconStyle: 'duotone',
    defaultBackground: { ...GENERATOR_BG_PRESETS[0].config },
    perLayoutBackgrounds: {},
    keyStyle: {
      backgroundColor: baseKeyColor,
      textColor: '#FFFFFF',
      cornerRadius: 9,
      fontSize: 16,
      shadowColor: 'rgba(29, 99, 255, 0.45)',
      shadowRadius: 8,
      textShadowColor: 'rgba(15, 23, 42, 0.45)',
      textShadowRadius: 2,
      glossy: true,
      customCss: '',
      useGradient: true,
      gradientFrom: mixHexColors(baseKeyColor, '#FFFFFF', 0.18),
      gradientTo: mixHexColors(baseKeyColor, '#1E1B4B', 0.35),
      gradientAngle: 165,
      borderWidth: 1,
      borderColor: 'rgba(147, 197, 253, 0.6)',
      backdropBlurPx: 4,
      keyDepth3dPx: 2,
      keyDepthColor: '#0F1E5A',
      opacity: 1,
      fontWeight: 700,
      marginLeftPx: 0,
      marginRightPx: 0,
    },
    perKeyStyles: {},
    specialKeyBgColor: '#5B21B6',
    specialKeyTextColor: '#FFFFFF',
    accentColor: '#16A34A',
    suggestionBar: {
      backgroundColor: 'rgba(30, 27, 75, 0.92)',
      textColor: '#FFFFFF',
      animation: 'shimmer',
      iconStyle: 'duotone',
      mediaType: 'none',
    },
    applicableLayouts: [],
  };

  return {
    theme: baseTheme,
    shapeMode: 'rounded',
    keyWidthScale: 100,
    heightPercent: 100,
    horizontalGapPx: 8,
    verticalGapPx: 8,
    fontSizePx: 16,
    keyMarginLeftPx: 0,
    keyMarginRightPx: 0,
    layoutMarginTopPx: 4,
    layoutMarginBottomPx: 4,
    animationId: 'bounce',
    pressAnimation: 'bounce',
    pressEffect: 'glass_press',
    topShape: 'rounded',
    toolbarOutlineEnabled: true,
    toolbarOutlineStyle: 'aurora_silk',
    soundProfile: 'mechanical',
  };
}

export function commitGeneratorDraftApply(
  prev: TalGolState,
  draft: ThemeGeneratorDraft,
  scope: 'all' | 'single',
  selectedLayoutIds: string[],
  customThemeId?: string
): { nextState: TalGolState; appliedTheme: KeyboardTheme } {
  const existingCustomMatch = prev.themes.find(
    (t) => t.id === draft.theme.id && t.id !== 'theme-generator-draft'
  );
  const finalId =
    existingCustomMatch?.id ||
    customThemeId ||
    `theme-generated-${Date.now()}`;

  const preparedTheme: KeyboardTheme = {
    ...draft.theme,
    id: finalId,
    source: 'custom',
    recommendedTopShape: draft.topShape,
    keyStyle: {
      ...draft.theme.keyStyle,
      fontSize: draft.fontSizePx,
      marginLeftPx: draft.keyMarginLeftPx,
      marginRightPx: draft.keyMarginRightPx,
    },
  };

  const scopedState = applyThemeToScope(prev, preparedTheme, scope, selectedLayoutIds);

  const nextState: TalGolState = {
    ...scopedState,
    size: {
      ...scopedState.size,
      keyWidthScale: draft.keyWidthScale,
      rowHeightPx: heightPercentToRowHeightPx(draft.heightPercent),
      horizontalGapPx: draft.horizontalGapPx,
      verticalGapPx: draft.verticalGapPx,
      fontSizePx: draft.fontSizePx,
      paddingTopPx: draft.layoutMarginTopPx,
      marginBottomPx: draft.layoutMarginBottomPx,
    },
    effect: {
      ...scopedState.effect,
      pressEffectEnabled: draft.pressEffect !== 'none',
      pressEffect: draft.pressEffect,
      letterPressEffect: draft.pressEffect,
      pressAnimation: draft.pressAnimation,
      keyboardTopShape: draft.topShape,
      toolbarOutline: scopedState.effect.toolbarOutline
        ? {
            ...scopedState.effect.toolbarOutline,
            enabled: draft.toolbarOutlineEnabled,
            style: draft.toolbarOutlineStyle,
          }
        : undefined,
    },
    sound: {
      ...scopedState.sound,
      defaultProfile: draft.soundProfile,
    },
  };

  return { nextState, appliedTheme: preparedTheme };
}

export function commitGeneratorDraftSaveAs(
  prev: TalGolState,
  draft: ThemeGeneratorDraft,
  newName: string,
  scope: 'all' | 'single',
  selectedLayoutIds: string[],
  customId?: string
): { nextState: TalGolState; createdTheme: KeyboardTheme } {
  const baseTheme: KeyboardTheme = {
    ...draft.theme,
    recommendedTopShape: draft.topShape,
    keyStyle: {
      ...draft.theme.keyStyle,
      fontSize: draft.fontSizePx,
      marginLeftPx: draft.keyMarginLeftPx,
      marginRightPx: draft.keyMarginRightPx,
    },
  };
  return saveAsThemeWithScope(prev, baseTheme, newName, scope, selectedLayoutIds, customId);
}
