import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_TALGOL_STATE, READY_THEMES } from '../data/defaultData';
import { SUGGESTION_BAR_THEMES, resolveSuggestionBarVisuals } from '../data/suggestionThemes';
import { mergeWithDefaults } from './storage';
import {
  applyThemeWithRecommendedBundle,
  enforcePandoraClassicLimit,
  filterThemesForTalGolCategory,
  getEffectiveThemeCategory,
  getNaturePrismaticRimPalette,
  moveThemeToCategory,
  PANDORA_CLASSIC_MAX_THEMES,
} from './themePresetBundles';

describe('Nature Dewdrop Crystal Theme & Dual Top Bar Bundle', () => {
  it('registers theme-nature-dewdrop-crystal in READY_THEMES with dual toolbar metadata', () => {
    const natureTheme = READY_THEMES.find((t) => t.id === 'theme-nature-dewdrop-crystal');
    assert.ok(natureTheme, 'Expected theme-nature-dewdrop-crystal in READY_THEMES');
    assert.equal(natureTheme.category, 'nature');
    assert.equal(natureTheme.themeVariant, 'nature_dewdrop_crystal');
    assert.equal(natureTheme.recommendedTopShape, 'dual_toolbar_bar');
    assert.equal(natureTheme.recommendedSuggestionThemeId, 'dewdrop_nature_glass');
    assert.equal(natureTheme.recommendedIconStyle, 'dewdrop_glass');
    assert.equal(natureTheme.defaultBackground.backdropPattern, 'nature_crystal_dew');
  });

  it('registers dewdrop_nature_glass in SUGGESTION_BAR_THEMES and resolves visuals cleanly', () => {
    const def = SUGGESTION_BAR_THEMES.find((t) => t.id === 'dewdrop_nature_glass');
    assert.ok(def, 'Expected dewdrop_nature_glass in SUGGESTION_BAR_THEMES');
    assert.equal(def.category, 'nature');

    const natureTheme = READY_THEMES.find((t) => t.id === 'theme-nature-dewdrop-crystal')!;
    const visualsDark = resolveSuggestionBarVisuals(
      {
        ...INITIAL_TALGOL_STATE.effect.suggestionBarConfig!,
        themeId: 'dewdrop_nature_glass',
        bgMode: 'theme',
        glassEnabled: true,
        glassOpacity: 88,
      },
      natureTheme,
      true
    );
    assert.equal(visualsDark.textColor, '#0B192C');
    assert.ok(String(visualsDark.barStyle.background).includes('linear-gradient'));

    const visualsLight = resolveSuggestionBarVisuals(
      {
        ...INITIAL_TALGOL_STATE.effect.suggestionBarConfig!,
        themeId: 'dewdrop_nature_glass',
        bgMode: 'theme',
      },
      natureTheme,
      false
    );
    assert.equal(visualsLight.textColor, '#0B192C');
  });

  it('filters Nature category themes with Nature Dewdrop Crystal first', () => {
    const natureThemes = filterThemesForTalGolCategory(READY_THEMES, 'nature');
    assert.ok(natureThemes.length >= 4, 'Expected Nature Dewdrop Crystal + existing nature themes');
    assert.equal(natureThemes[0].id, 'theme-nature-dewdrop-crystal');
  });

  it('applies dual_toolbar_bar and dewdrop_nature_glass when applying Nature Dewdrop Crystal', () => {
    const natureTheme = READY_THEMES.find((t) => t.id === 'theme-nature-dewdrop-crystal')!;
    const next = applyThemeWithRecommendedBundle(INITIAL_TALGOL_STATE, natureTheme);

    assert.equal(next.activeThemeId, 'theme-nature-dewdrop-crystal');
    assert.equal(next.effect.keyboardTopShape, 'dual_toolbar_bar');
    assert.equal(next.effect.suggestionBarConfig?.themeId, 'dewdrop_nature_glass');
    assert.equal(next.effect.suggestionBarConfig?.bgMode, 'theme');
    assert.equal(next.effect.suggestionBarConfig?.glassEnabled, true);
    assert.equal(next.effect.suggestionBarConfig?.colorfulIcons, true);
    assert.equal(next.settings.showSuggestionBar, true);
  });

  it('does not overwrite keyboardTopShape when applying a theme without recommendedTopShape', () => {
    const customStart = {
      ...INITIAL_TALGOL_STATE,
      effect: {
        ...INITIAL_TALGOL_STATE.effect,
        keyboardTopShape: 'dual_toolbar_bar' as const,
      },
    };
    const regularTheme = READY_THEMES[0];
    const next = applyThemeWithRecommendedBundle(customStart, regularTheme);
    assert.equal(next.activeThemeId, regularTheme.id);
    assert.equal(next.effect.keyboardTopShape, 'dual_toolbar_bar');
  });

  it('preserves dual_toolbar_bar, single_dewdrop_bar, and backfills theme-nature-dewdrop-crystal in mergeWithDefaults', () => {
    const mergedDual = mergeWithDefaults({
      themes: READY_THEMES.filter((t) => t.id !== 'theme-nature-dewdrop-crystal'),
      effect: {
        ...INITIAL_TALGOL_STATE.effect,
        keyboardTopShape: 'dual_toolbar_bar',
      },
    });
    assert.equal(mergedDual.effect.keyboardTopShape, 'dual_toolbar_bar');
    assert.ok(mergedDual.themes.some((t) => t.id === 'theme-nature-dewdrop-crystal'));

    const mergedSingle = mergeWithDefaults({
      effect: {
        ...INITIAL_TALGOL_STATE.effect,
        keyboardTopShape: 'single_dewdrop_bar',
      },
    });
    assert.equal(mergedSingle.effect.keyboardTopShape, 'single_dewdrop_bar');
  });

  it('returns distinct prismatic rim palettes across key positions and spacebar', () => {
    const k0 = getNaturePrismaticRimPalette(0, 0, 'char');
    const k1 = getNaturePrismaticRimPalette(0, 1, 'char');
    const sp = getNaturePrismaticRimPalette(4, 3, 'space');
    assert.notEqual(k0.edgeStart, k1.edgeStart);
    assert.equal(sp.edgeEnd, '#4ADE80');
  });

  it('moves any theme cleanly across categories and updates filterThemesForTalGolCategory', () => {
    const firstId = READY_THEMES[0].id;
    assert.equal(getEffectiveThemeCategory(READY_THEMES[0]), 'pandora_classic');

    const movedToTrending = moveThemeToCategory(READY_THEMES, firstId, 'trending');
    assert.ok(filterThemesForTalGolCategory(movedToTrending, 'trending').some((t) => t.id === firstId));
    assert.ok(!filterThemesForTalGolCategory(movedToTrending, 'pandora_classic').some((t) => t.id === firstId));

    const movedNatureOut = moveThemeToCategory(movedToTrending, 'theme-nature-dewdrop-crystal', '3d_glassy');
    assert.ok(filterThemesForTalGolCategory(movedNatureOut, '3d_glassy').some((t) => t.id === 'theme-nature-dewdrop-crystal'));
    assert.ok(!filterThemesForTalGolCategory(movedNatureOut, 'nature').some((t) => t.id === 'theme-nature-dewdrop-crystal'));
  });

  it('keeps only the first 47 themes in Pandora classic and removes excess themes in that category', () => {
    assert.equal(PANDORA_CLASSIC_MAX_THEMES, 47);
    const extras = Array.from({ length: 15 }, (_, i) => ({
      ...READY_THEMES[0],
      id: `extra-classic-${i + 1}`,
      name: `Extra Classic ${i + 1}`,
      category: 'pandora_classic',
    }));
    const oversized = [...READY_THEMES, ...extras];
    const trimmed = enforcePandoraClassicLimit(oversized);
    const classicAfter = filterThemesForTalGolCategory(trimmed, 'pandora_classic');
    assert.equal(classicAfter.length, 47);
    assert.ok(!trimmed.some((t) => t.id === 'extra-classic-15'));
    assert.ok(trimmed.some((t) => t.id === 'theme-nature-dewdrop-crystal'));

    const merged = mergeWithDefaults({ themes: oversized, activeThemeId: 'extra-classic-15' });
    assert.equal(filterThemesForTalGolCategory(merged.themes, 'pandora_classic').length, 47);
    assert.ok(merged.themes.some((t) => t.id === merged.activeThemeId));
  });
});
