import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_TALGOL_STATE } from '../data/defaultData';
import {
  applyAlphaToColor,
  applyFontSizeToTheme,
  applyGeneratorTargetKeyStylePatch,
  applyKeyColorToTheme,
  applyShapePresetToTheme,
  applyTextColorToTheme,
  clearAllGeneratorPerKeyOverrides,
  commitGeneratorDraftApply,
  commitGeneratorDraftSaveAs,
  createDefaultGeneratorDraft,
  extractColorAndAlpha,
  GENERATOR_LOTTIE_PRESETS,
  heightPercentToRowHeightPx,
  mixHexColors,
  replaceColorRgbPreservingAlpha,
  resetSelectedGeneratorKeys,
  resolveGeneratorTargetKeyStyle,
  rowHeightPxToPercent,
} from './themeGenerator';

test('default generator draft matches initial studio defaults including geometry & margins', () => {
  const draft = createDefaultGeneratorDraft();
  assert.equal(draft.shapeMode, 'rounded');
  assert.equal(draft.keyWidthScale, 100);
  assert.equal(draft.heightPercent, 100);
  assert.equal(draft.horizontalGapPx, 8);
  assert.equal(draft.verticalGapPx, 8);
  assert.equal(draft.fontSizePx, 16);
  assert.equal(draft.keyMarginLeftPx, 0);
  assert.equal(draft.keyMarginRightPx, 0);
  assert.equal(draft.layoutMarginTopPx, 4);
  assert.equal(draft.layoutMarginBottomPx, 4);
  assert.equal(draft.animationId, 'bounce');
  assert.equal(draft.theme.keyStyle.backgroundColor, '#1D63FF');
  assert.equal(draft.theme.keyStyle.textColor, '#FFFFFF');
});

test('shape presets map Rounded, Square, and Arch to corresponding KeyShapeType and radius', () => {
  const draft = createDefaultGeneratorDraft();
  const squareTheme = applyShapePresetToTheme(draft.theme, 'square');
  assert.equal(squareTheme.keyShape, 'rectangle');
  assert.equal(squareTheme.keyStyle.cornerRadius, 3);

  const archTheme = applyShapePresetToTheme(draft.theme, 'arch');
  assert.equal(archTheme.keyShape, 'wave_arch');
  assert.equal(archTheme.keyStyle.cornerRadius, 12);

  const roundedTheme = applyShapePresetToTheme(squareTheme, 'rounded');
  assert.equal(roundedTheme.keyShape, 'standard');
  assert.equal(roundedTheme.keyStyle.cornerRadius, 9);
});

test('color harmonization updates keyStyle gradient, border, special keys, and text color', () => {
  const draft = createDefaultGeneratorDraft();
  const colored = applyKeyColorToTheme(draft.theme, '#EC4899');
  assert.equal(colored.keyStyle.backgroundColor, '#EC4899');
  assert.equal(colored.keyStyle.useGradient, true);
  assert.notEqual(colored.keyStyle.gradientFrom, colored.keyStyle.gradientTo);
  assert.notEqual(colored.specialKeyBgColor, draft.theme.specialKeyBgColor);

  const textUpdated = applyTextColorToTheme(colored, '#FACC15');
  assert.equal(textUpdated.keyStyle.textColor, '#FACC15');
  assert.equal(textUpdated.specialKeyTextColor, '#FACC15');

  assert.equal(mixHexColors('#000000', '#FFFFFF', 0), '#000000');
  assert.equal(mixHexColors('#000000', '#FFFFFF', 1), '#FFFFFF');
});

test('extractColorAndAlpha, applyAlphaToColor, and replaceColorRgbPreservingAlpha work cleanly', () => {
  const parsed = extractColorAndAlpha('rgba(29, 99, 255, 0.45)');
  assert.equal(parsed.hex, '#1D63FF');
  assert.equal(parsed.alpha01, 0.45);

  const halfPink = applyAlphaToColor('#EC4899', 50);
  assert.equal(halfPink, 'rgba(236, 72, 153, 0.5)');

  const fullPink = applyAlphaToColor(halfPink, 100);
  assert.equal(fullPink, '#EC4899');

  const swappedHue = replaceColorRgbPreservingAlpha('rgba(29, 99, 255, 0.4)', '#22C55E');
  assert.equal(swappedHue, 'rgba(34, 197, 94, 0.4)');
});

test('per-key target resolution, single/multi updates, reset, and clear overrides', () => {
  const draft = createDefaultGeneratorDraft();
  const layoutKeys = INITIAL_TALGOL_STATE.layouts[0].rows.flatMap((r) => r.keys);
  const firstCharKey = layoutKeys.find((k) => k.role === 'char')!;
  const secondCharKey = layoutKeys.find((k) => k.role === 'char' && k.id !== firstCharKey.id)!;

  let nextTheme = applyGeneratorTargetKeyStylePatch(
    draft.theme,
    'single',
    [firstCharKey.id],
    layoutKeys,
    { backgroundColor: '#EC4899', shadowColor: 'rgba(236, 72, 153, 0.75)', shadowRadius: 14 }
  );
  assert.equal(nextTheme.keyStyle.backgroundColor, '#1D63FF');
  assert.equal(nextTheme.perKeyStyles?.[firstCharKey.id]?.backgroundColor, '#EC4899');

  const resolvedSingle = resolveGeneratorTargetKeyStyle(nextTheme, 'single', [firstCharKey.id]);
  assert.equal(resolvedSingle.backgroundColor, '#EC4899');
  assert.equal(resolvedSingle.shadowRadius, 14);

  nextTheme = applyGeneratorTargetKeyStylePatch(
    nextTheme,
    'multi',
    [firstCharKey.id, secondCharKey.id],
    layoutKeys,
    { glossy: false, customCss: 'letter-spacing: 0.06em;' }
  );
  assert.equal(nextTheme.perKeyStyles?.[secondCharKey.id]?.glossy, false);
  assert.equal(nextTheme.perKeyStyles?.[secondCharKey.id]?.customCss, 'letter-spacing: 0.06em;');

  nextTheme = resetSelectedGeneratorKeys(nextTheme, 'single', [firstCharKey.id]);
  assert.equal(nextTheme.perKeyStyles?.[firstCharKey.id], undefined);
  assert.ok(nextTheme.perKeyStyles?.[secondCharKey.id]);

  nextTheme = clearAllGeneratorPerKeyOverrides(nextTheme);
  assert.deepEqual(nextTheme.perKeyStyles, {});
});

test('built-in Lottie presets parse as valid JSON documents', () => {
  assert.ok(GENERATOR_LOTTIE_PRESETS.length >= 3);
  for (const preset of GENERATOR_LOTTIE_PRESETS) {
    const parsed = JSON.parse(preset.json) as { layers?: unknown[]; w?: number; h?: number };
    assert.ok(Array.isArray(parsed.layers) && parsed.layers.length > 0);
    assert.ok((parsed.w ?? 0) > 0 && (parsed.h ?? 0) > 0);
  }
});

test('height percentage and font size conversions clamp safely', () => {
  assert.equal(heightPercentToRowHeightPx(100), 48);
  assert.equal(heightPercentToRowHeightPx(50), 36);
  assert.equal(heightPercentToRowHeightPx(200), 67);
  assert.equal(rowHeightPxToPercent(48), 100);

  const draft = createDefaultGeneratorDraft();
  const sized = applyFontSizeToTheme(draft.theme, 28);
  assert.equal(sized.keyStyle.fontSize, 24);
});

test('commitGeneratorDraftSaveAs and commitGeneratorDraftApply update themes, layout map, size, margins, and effect', () => {
  let draft = createDefaultGeneratorDraft();
  draft = {
    ...draft,
    theme: applyKeyColorToTheme(applyShapePresetToTheme(draft.theme, 'arch'), '#22C55E'),
    keyWidthScale: 92,
    heightPercent: 120,
    horizontalGapPx: 10,
    verticalGapPx: 12,
    fontSizePx: 19,
    keyMarginLeftPx: 3,
    keyMarginRightPx: 4,
    layoutMarginTopPx: 10,
    layoutMarginBottomPx: 14,
    animationId: 'jelly',
    pressAnimation: 'jelly',
    pressEffect: 'jelly_bounce',
  };

  const saved = commitGeneratorDraftSaveAs(
    INITIAL_TALGOL_STATE,
    draft,
    'Neon Emerald Gen',
    'single',
    ['layout-bn-talgol'],
    'theme-gen-saved-1'
  );
  assert.equal(saved.createdTheme.id, 'theme-gen-saved-1');
  assert.equal(saved.createdTheme.name, 'Neon Emerald Gen');
  assert.equal(saved.nextState.settings.layoutThemeMap?.['layout-bn-talgol'], 'theme-gen-saved-1');
  assert.ok(saved.nextState.themes.some((t) => t.id === 'theme-gen-saved-1'));

  const applied = commitGeneratorDraftApply(
    saved.nextState,
    draft,
    'all',
    [],
    'theme-gen-applied-1'
  );
  assert.equal(applied.nextState.activeThemeId, 'theme-gen-applied-1');
  assert.equal(applied.nextState.size.keyWidthScale, 92);
  assert.equal(applied.nextState.size.rowHeightPx, heightPercentToRowHeightPx(120));
  assert.equal(applied.nextState.size.horizontalGapPx, 10);
  assert.equal(applied.nextState.size.verticalGapPx, 12);
  assert.equal(applied.nextState.size.fontSizePx, 19);
  assert.equal(applied.nextState.size.paddingTopPx, 10);
  assert.equal(applied.nextState.size.marginBottomPx, 14);
  assert.equal(applied.appliedTheme.keyStyle.marginLeftPx, 3);
  assert.equal(applied.appliedTheme.keyStyle.marginRightPx, 4);
  assert.equal(applied.nextState.effect.pressAnimation, 'jelly');
  assert.equal(applied.nextState.effect.pressEffect, 'jelly_bounce');
});
