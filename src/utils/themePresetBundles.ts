import { DEFAULT_SUGGESTION_BAR_CONFIG } from '../data/defaultData';
import { KeyboardKey, KeyboardTheme, TalGolState } from '../types/keyboard';

export const NATURE_THEME_VARIANTS = new Set<string>([
  'nature_dewdrop_crystal',
  'daisy_meadow',
  'tropical_beach',
  'emerald_forest',
]);

export interface PrismaticRimPalette {
  edgeStart: string;
  edgeMid: string;
  edgeEnd: string;
  glowColor: string;
}

const PRISMATIC_RIM_STOPS: PrismaticRimPalette[] = [
  {
    edgeStart: '#A855F7',
    edgeMid: '#60A5FA',
    edgeEnd: '#EC4899',
    glowColor: 'rgba(168, 85, 247, 0.35)',
  },
  {
    edgeStart: '#F59E0B',
    edgeMid: '#FEF08A',
    edgeEnd: '#38BDF8',
    glowColor: 'rgba(56, 189, 248, 0.35)',
  },
  {
    edgeStart: '#EC4899',
    edgeMid: '#A855F7',
    edgeEnd: '#22D3EE',
    glowColor: 'rgba(236, 72, 153, 0.32)',
  },
  {
    edgeStart: '#22D3EE',
    edgeMid: '#60A5FA',
    edgeEnd: '#34D399',
    glowColor: 'rgba(34, 211, 238, 0.35)',
  },
  {
    edgeStart: '#FBBF24',
    edgeMid: '#F472B6',
    edgeEnd: '#38BDF8',
    glowColor: 'rgba(251, 191, 36, 0.32)',
  },
  {
    edgeStart: '#34D399',
    edgeMid: '#22D3EE',
    edgeEnd: '#FACC15',
    glowColor: 'rgba(52, 211, 153, 0.35)',
  },
];

export function getNaturePrismaticRimPalette(
  rowIdx: number,
  keyIdx: number,
  role?: KeyboardKey['role']
): PrismaticRimPalette {
  if (role === 'space') {
    return {
      edgeStart: '#38BDF8',
      edgeMid: '#E879F9',
      edgeEnd: '#4ADE80',
      glowColor: 'rgba(56, 189, 248, 0.42)',
    };
  }
  const index = Math.abs(rowIdx * 3 + keyIdx) % PRISMATIC_RIM_STOPS.length;
  return PRISMATIC_RIM_STOPS[index];
}

export function getEffectiveThemeCategory(theme: KeyboardTheme): string {
  if (theme.category) return theme.category;
  if (theme.themeVariant && NATURE_THEME_VARIANTS.has(theme.themeVariant)) {
    return 'nature';
  }
  return 'pandora_classic';
}

export function moveThemeToCategory(
  themes: KeyboardTheme[],
  themeId: string,
  targetCategory: string
): KeyboardTheme[] {
  return themes.map((t) => (t.id === themeId ? { ...t, category: targetCategory } : t));
}

export const PANDORA_CLASSIC_MAX_THEMES = 47;

export function enforcePandoraClassicLimit(
  themes: KeyboardTheme[],
  limit = PANDORA_CLASSIC_MAX_THEMES
): KeyboardTheme[] {
  let classicCount = 0;
  return themes.filter((theme) => {
    if (getEffectiveThemeCategory(theme) === 'pandora_classic') {
      classicCount += 1;
      return classicCount <= limit;
    }
    return true;
  });
}

export function filterThemesForTalGolCategory(
  themes: KeyboardTheme[],
  category: string
): KeyboardTheme[] {
  if (category === 'nature') {
    const natureThemes = themes.filter((t) => getEffectiveThemeCategory(t) === 'nature');
    return [...natureThemes].sort((a, b) => {
      if (a.id === 'theme-nature-dewdrop-crystal') return -1;
      if (b.id === 'theme-nature-dewdrop-crystal') return 1;
      return 0;
    });
  }
  const matched = themes.filter((t) => getEffectiveThemeCategory(t) === category);
  return category === 'pandora_classic' ? matched.slice(0, PANDORA_CLASSIC_MAX_THEMES) : matched;
}

export function applyThemeWithRecommendedBundle(
  prev: TalGolState,
  theme: KeyboardTheme
): TalGolState {
  const exists = prev.themes.some((t) => t.id === theme.id);
  const nextThemes = exists ? prev.themes : [theme, ...prev.themes];

  const hasBundleSuggestion = Boolean(theme.recommendedSuggestionThemeId);
  const hasBundleTopShape = Boolean(theme.recommendedTopShape);

  return {
    ...prev,
    themes: nextThemes,
    activeThemeId: theme.id,
    settings:
      hasBundleSuggestion || hasBundleTopShape
        ? {
            ...prev.settings,
            showSuggestionBar: true,
          }
        : prev.settings,
    effect:
      hasBundleSuggestion || hasBundleTopShape
        ? {
            ...prev.effect,
            keyboardTopShape: theme.recommendedTopShape ?? prev.effect.keyboardTopShape,
            topShapeGlassTint: hasBundleTopShape ? true : prev.effect.topShapeGlassTint,
            topShapeAccentRim: hasBundleTopShape ? true : prev.effect.topShapeAccentRim,
            suggestionBarConfig: theme.recommendedSuggestionThemeId
              ? {
                  ...DEFAULT_SUGGESTION_BAR_CONFIG,
                  ...(prev.effect.suggestionBarConfig ?? {}),
                  themeId: theme.recommendedSuggestionThemeId,
                  bgMode: 'theme',
                  visualStyle: 'glassmorphism',
                  glassEnabled: true,
                  glassOpacity: 88,
                  colorfulIcons: true,
                  customBorderEnabled: false,
                  customTextColor: '',
                }
              : prev.effect.suggestionBarConfig,
          }
        : prev.effect,
  };
}
