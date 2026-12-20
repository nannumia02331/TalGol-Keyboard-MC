import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  KEYBOARD_SCENE_PRESETS,
  matchSceneRuleForKeyPress,
  mergeKeyboardSceneEffectsConfig,
  upsertKeyboardSceneRule,
} from './keyboardSceneEffects';

describe('keyboardSceneEffects', () => {
  it('provides 20 distinct full-keyboard scene presets including all requested and newly added scenes', () => {
    const ids = KEYBOARD_SCENE_PRESETS.map((p) => p.id);
    assert.equal(ids.length, 20);
    for (const required of [
      'pond_fish',
      'fireworks',
      'fire_blaze',
      'birds_butterflies',
      'planes_rockets',
      'rain_drops',
      'snowfall',
      'bubble_storm',
      'heart_shower',
      'galaxy_vortex',
      'laser_show',
      'golden_coins',
      'autumn_leaves',
      'neon_matrix',
    ]) {
      assert.equal(ids.includes(required as never), true, `missing ${required}`);
    }
  });

  it('matches scene rules by priority: single+custom > all+custom > single+role > all+role', () => {
    let cfg = mergeKeyboardSceneEffectsConfig({ enabled: true, rules: [] });
    cfg = upsertKeyboardSceneRule(cfg, {
      id: 'r1',
      enabled: true,
      layoutScope: 'all',
      triggerType: 'enter',
      sceneId: 'fireworks',
      durationMs: 1600,
    });
    cfg = upsertKeyboardSceneRule(cfg, {
      id: 'r2',
      enabled: true,
      layoutScope: 'single',
      layoutId: 'layout-en-qwerty',
      triggerType: 'enter',
      sceneId: 'pond_fish',
      durationMs: 1800,
    });
    cfg = upsertKeyboardSceneRule(cfg, {
      id: 'r3',
      enabled: true,
      layoutScope: 'all',
      triggerType: 'custom',
      keyId: 'en-enter',
      keyLabel: '↵',
      sceneId: 'rain_drops',
      durationMs: 1700,
    });
    cfg = upsertKeyboardSceneRule(cfg, {
      id: 'r4',
      enabled: true,
      layoutScope: 'single',
      layoutId: 'layout-en-qwerty',
      triggerType: 'custom',
      keyId: 'en-enter',
      keyLabel: '↵',
      sceneId: 'planes_rockets',
      durationMs: 1500,
    });

    assert.equal(
      matchSceneRuleForKeyPress(cfg, 'layout-bn-talgol', { id: 'bn-enter', role: 'enter' })?.sceneId,
      'fireworks'
    );
    assert.equal(
      matchSceneRuleForKeyPress(cfg, 'layout-en-qwerty', { id: 'other-enter', role: 'enter' })?.sceneId,
      'pond_fish'
    );
    assert.equal(
      matchSceneRuleForKeyPress(cfg, 'layout-bn-talgol', { id: 'en-enter', role: 'enter' })?.sceneId,
      'rain_drops'
    );
    assert.equal(
      matchSceneRuleForKeyPress(cfg, 'layout-en-qwerty', { id: 'en-enter', role: 'enter' })?.sceneId,
      'planes_rockets'
    );
  });

  it('replaces duplicate scope+trigger rules cleanly and respects disabled state', () => {
    let cfg = mergeKeyboardSceneEffectsConfig({ enabled: true, rules: [] });
    cfg = upsertKeyboardSceneRule(cfg, {
      id: 'r1',
      enabled: true,
      layoutScope: 'all',
      triggerType: 'space',
      sceneId: 'pond_fish',
      durationMs: 1800,
    });
    cfg = upsertKeyboardSceneRule(cfg, {
      id: 'r2',
      enabled: true,
      layoutScope: 'all',
      triggerType: 'space',
      sceneId: 'fire_blaze',
      durationMs: 1500,
    });
    assert.equal(cfg.rules.length, 1);
    assert.equal(cfg.rules[0].sceneId, 'fire_blaze');

    assert.equal(
      matchSceneRuleForKeyPress({ ...cfg, enabled: false }, 'layout-en-qwerty', {
        id: 'en-space',
        role: 'space',
      }),
      null
    );
  });

  it('clamps scene durationMs down to 200ms (0.2s) minimum and 4000ms maximum', () => {
    const cfg = mergeKeyboardSceneEffectsConfig({
      enabled: true,
      rules: [
        {
          id: 'fast',
          enabled: true,
          layoutScope: 'all',
          triggerType: 'enter',
          sceneId: 'fireworks',
          durationMs: 50,
        },
        {
          id: 'exact-min',
          enabled: true,
          layoutScope: 'all',
          triggerType: 'space',
          sceneId: 'pond_fish',
          durationMs: 200,
        },
        {
          id: 'slow',
          enabled: true,
          layoutScope: 'all',
          triggerType: 'backspace',
          sceneId: 'rain_drops',
          durationMs: 9000,
        },
      ],
    });
    assert.equal(cfg.rules[0].durationMs, 200);
    assert.equal(cfg.rules[1].durationMs, 200);
    assert.equal(cfg.rules[2].durationMs, 4000);
  });
});
