import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_TALGOL_STATE } from '../data/defaultData';
import {
  assignScopedPerKeySound,
  clearKeyPressAnimationOverride,
  clearKeyPressEffectOverride,
  resolveEffectiveKeyPressEffect,
  resolveKeyPressAnimation,
  resolveLayoutEffectTiming,
  resolveLayoutSizeSettings,
  resolveLayoutSoundSettings,
  updateScopedPressAnimation,
  updateScopedPressEffect,
  updateScopedPressEffectConfig,
  updateScopedSizeSettings,
  updateScopedSoundSettings,
} from './customizationScopes';

test('single layout size edits apply only to selected layout while all layouts updates global size', () => {
  const l1 = 'layout-bn-talgol';
  const l2 = 'layout-en-qwerty';

  let state = updateScopedSizeSettings(INITIAL_TALGOL_STATE, 'single', l1, {
    rowHeightPx: 62,
    fontSizePx: 22,
  });

  assert.equal(resolveLayoutSizeSettings(state, l1).rowHeightPx, 62);
  assert.equal(resolveLayoutSizeSettings(state, l1).fontSizePx, 22);
  assert.equal(resolveLayoutSizeSettings(state, l2).rowHeightPx, INITIAL_TALGOL_STATE.size.rowHeightPx);
  assert.equal(resolveLayoutSizeSettings(state, l2).fontSizePx, INITIAL_TALGOL_STATE.size.fontSizePx);

  state = updateScopedSizeSettings(state, 'all', l1, { rowHeightPx: 54 });
  assert.equal(resolveLayoutSizeSettings(state, l1).rowHeightPx, 54);
  assert.equal(resolveLayoutSizeSettings(state, l2).rowHeightPx, 54);
  // Unpatched single-layout fontSizePx override remains intact
  assert.equal(resolveLayoutSizeSettings(state, l1).fontSizePx, 22);
});

test('single layout sound edits & per-key sound scope behave independently', () => {
  const l1 = 'layout-bn-talgol';
  const l2 = 'layout-en-qwerty';

  let state = updateScopedSoundSettings(INITIAL_TALGOL_STATE, 'single', l1, {
    volume: 35,
    defaultProfile: 'water',
  });
  state = assignScopedPerKeySound(state, 'single', l1, 'k-space', 'marimba');

  const s1 = resolveLayoutSoundSettings(state, l1);
  const s2 = resolveLayoutSoundSettings(state, l2);

  assert.equal(s1.volume, 35);
  assert.equal(s1.defaultProfile, 'water');
  assert.equal(s1.perKeySoundIds['k-space'], 'marimba');

  assert.equal(s2.volume, INITIAL_TALGOL_STATE.sound.volume);
  assert.equal(s2.defaultProfile, INITIAL_TALGOL_STATE.sound.defaultProfile);
  assert.equal(s2.perKeySoundIds['k-space'], undefined);
});

test('key press animation respects precedence: layout+key > all+key > layout+all > global', () => {
  const l1 = 'layout-bn-talgol';
  const l2 = 'layout-en-qwerty';
  const keyA = 'k-a';
  const keyB = 'k-b';

  let state = updateScopedPressAnimation(INITIAL_TALGOL_STATE, 'all', l1, 'all', null, 'bounce');
  state = updateScopedPressAnimation(state, 'single', l1, 'all', null, 'jelly');
  state = updateScopedPressAnimation(state, 'all', l1, 'key', keyA, 'wobble');
  state = updateScopedPressAnimation(state, 'single', l1, 'key', keyB, 'twist_snap');

  assert.equal(resolveKeyPressAnimation(state.effect, l1, keyB), 'twist_snap');
  assert.equal(resolveKeyPressAnimation(state.effect, l1, keyA), 'wobble');
  assert.equal(resolveKeyPressAnimation(state.effect, l1, 'k-other'), 'jelly');
  assert.equal(resolveKeyPressAnimation(state.effect, l2, keyA), 'wobble');
  assert.equal(resolveKeyPressAnimation(state.effect, l2, keyB), 'bounce');

  state = clearKeyPressAnimationOverride(state, 'single', l1, keyB);
  assert.equal(resolveKeyPressAnimation(state.effect, l1, keyB), 'jelly');
});

test('key press effects support all/single layout and all/selected key with per-layout timing', () => {
  const l1 = 'layout-bn-talgol';
  const l2 = 'layout-en-qwerty';
  const keyA = 'k-a';
  const keyB = 'k-b';

  let state = updateScopedPressEffect(INITIAL_TALGOL_STATE, 'all', l1, 'all', null, 'glass_press');
  state = updateScopedPressEffect(state, 'single', l1, 'all', null, 'fire_touch');
  state = updateScopedPressEffect(state, 'all', l1, 'key', keyA, 'star_explosion');
  state = updateScopedPressEffect(state, 'single', l1, 'key', keyB, 'ice_touch');
  state = updateScopedPressEffectConfig(state, 'single', l1, {
    effectSpeed: 1.9,
    effectSize: 1.4,
    effectGlowIntensity: 95,
    animationDurationMs: 280,
  });

  assert.equal(resolveEffectiveKeyPressEffect(state.effect, l1, keyB, 'char'), 'ice_touch');
  assert.equal(resolveEffectiveKeyPressEffect(state.effect, l1, keyA, 'char'), 'star_explosion');
  assert.equal(resolveEffectiveKeyPressEffect(state.effect, l1, 'k-other', 'char'), 'fire_touch');
  assert.equal(resolveEffectiveKeyPressEffect(state.effect, l2, keyA, 'char'), 'star_explosion');
  assert.equal(resolveEffectiveKeyPressEffect(state.effect, l2, keyB, 'char'), 'glass_press');

  const timingL1 = resolveLayoutEffectTiming(state.effect, l1);
  const timingL2 = resolveLayoutEffectTiming(state.effect, l2);
  assert.equal(timingL1.effectSpeed, 1.9);
  assert.equal(timingL1.animationDurationMs, 280);
  assert.equal(timingL2.effectSpeed, INITIAL_TALGOL_STATE.effect.effectSpeed ?? 1);

  state = clearKeyPressEffectOverride(state, 'single', l1, keyB);
  assert.equal(resolveEffectiveKeyPressEffect(state.effect, l1, keyB, 'char'), 'fire_touch');
});
