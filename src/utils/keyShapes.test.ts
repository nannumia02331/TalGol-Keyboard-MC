import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getKeyShapeStylePatch,
  KEY_SHAPE_OPTIONS,
  resolveEffectivePopupShape,
} from './keyShapes';
import { KeyboardKey, KeyShapeType, KeyVisualStyle } from '../types/keyboard';

const baseKeyStyle: KeyVisualStyle = {
  backgroundColor: '#1E293B',
  textColor: '#F8FAFC',
  cornerRadius: 8,
  shadowColor: 'rgba(15, 23, 42, 0.35)',
  shadowRadius: 6,
  textShadowColor: 'rgba(15, 23, 42, 0.45)',
  textShadowRadius: 0,
  glossy: false,
  fontSize: 16,
  customCss: '',
};

const charKey: KeyboardKey = {
  id: 'k-ka',
  label: 'ক',
  singlePress: 'ক',
  doublePress: '',
  triplePress: '',
  shiftOutput: 'খ',
  longPressAction: 'None',
  role: 'char',
};
const spaceKey: KeyboardKey = {
  id: 'k-space',
  label: 'Space',
  singlePress: ' ',
  doublePress: '',
  triplePress: '',
  shiftOutput: ' ',
  longPressAction: 'None',
  role: 'space',
};

test('KEY_SHAPE_OPTIONS includes comprehensive 2D and 3D shape sets with valid metadata', () => {
  const count2d = KEY_SHAPE_OPTIONS.filter((s) => s.dimension === '2d').length;
  const count3d = KEY_SHAPE_OPTIONS.filter((s) => s.dimension === '3d').length;
  assert.ok(count2d >= 35, `Expected >= 35 2D shapes, got ${count2d}`);
  assert.ok(count3d >= 25, `Expected >= 25 3D shapes, got ${count3d}`);

  const ids = new Set(KEY_SHAPE_OPTIONS.map((s) => s.id));
  assert.equal(ids.size, KEY_SHAPE_OPTIONS.length, 'Shape IDs must be unique');

  const requiredNewIds: KeyShapeType[] = [
    'outline_2d',
    'dashed_2d',
    'dotted_2d',
    'stripe_2d',
    'double_border_2d',
    'corner_cut_2d',
    'diamond_2d',
    'trapezoid_2d',
    'parallelogram_2d',
    'angled_2d',
    'wavy_2d',
    'flower_2d',
    'cloud_2d',
    'heart_2d',
    'star_2d',
    'ticket_2d',
    'scalloped_2d',
    'badge_2d',
    'ribbon_2d',
    'stitch_2d',
    'shield_2d',
    'chevron_2d',
    'side_stripe_2d',
    'capsule_2d',
    'glossy_3d',
    'bevel_3d',
    'crystal_3d',
    'layered_3d',
    'metallic_3d',
    'glass_3d',
    'neon_3d',
    'textured_3d',
    'cartoon_3d',
    'pillow_3d',
    'diamond_3d',
    'octagon_3d',
    'hex_3d',
    'cloud_3d',
    'flower_3d',
    'heart_3d',
    'star_3d',
    'shield_3d',
    'ticket_3d',
    'ribbon_3d',
    'crown_3d',
    'droplet_3d',
    'circle_2d',
    'octagon_2d',
    'leaf_2d',
    'panel_2d',
    'arrow_2d',
    'rounded_diamond_2d',
    'petal_2d',
    'pentagon_2d',
    'parallelogram_left_2d',
    'ribbon_notch_2d',
    'chevron_left_2d',
    'swept_petal_2d',
    'leaf_3d',
    'arrow_3d',
    'clover_3d',
    'panel_3d',
  ];
  for (const id of requiredNewIds) {
    assert.ok(ids.has(id), `Missing shape ${id} in KEY_SHAPE_OPTIONS`);
  }
});

test('getKeyShapeStylePatch produces valid styles for every shape across char and space keys', () => {
  for (const meta of KEY_SHAPE_OPTIONS) {
    const patchChar = getKeyShapeStylePatch(meta.id, baseKeyStyle, '#0EA5E9', charKey, false);
    const patchSpace = getKeyShapeStylePatch(meta.id, baseKeyStyle, '#0EA5E9', spaceKey, false);
    const patchPressed = getKeyShapeStylePatch(meta.id, baseKeyStyle, '#0EA5E9', charKey, true);

    assert.ok(patchChar.borderRadius.length > 0, `Empty borderRadius for ${meta.id}`);
    assert.ok(patchSpace.borderRadius.length > 0, `Empty space borderRadius for ${meta.id}`);

    if (patchChar.clipPath) {
      assert.ok(
        patchChar.polygonOutlinePoints && patchChar.polygonOutlinePoints.length > 0,
        `Clipped shape ${meta.id} should define polygonOutlinePoints`
      );
    }

    if (meta.dimension === '3d' && meta.id !== 'pixel_3d') {
      assert.ok(
        (patchChar.extraDepthPx ?? 0) >= 3,
        `3D shape ${meta.id} should define extraDepthPx >= 3`
      );
      assert.equal(
        patchPressed.extraDepthPx,
        1,
        `Pressed 3D shape ${meta.id} should depress extraDepthPx to 1`
      );
    }
  }
});

test('specific 2D and 3D shape properties match visual design specs', () => {
  const dashed = getKeyShapeStylePatch('dashed_2d', baseKeyStyle, '#2563EB', charKey, false);
  assert.ok(dashed.borderOverride?.includes('dashed'));

  const stripe = getKeyShapeStylePatch('stripe_2d', baseKeyStyle, '#2563EB', charKey, false);
  assert.ok(stripe.backgroundOverlay?.includes('repeating-linear-gradient'));

  const glass3d = getKeyShapeStylePatch('glass_3d', baseKeyStyle, '#2563EB', charKey, false);
  assert.ok(glass3d.backdropFilterExtra?.includes('blur('));

  const metallic = getKeyShapeStylePatch('metallic_3d', baseKeyStyle, '#2563EB', charKey, false);
  assert.ok(metallic.backgroundOverlay?.includes('linear-gradient'));

  const carbon = getKeyShapeStylePatch('textured_3d', baseKeyStyle, '#2563EB', charKey, false);
  assert.ok(carbon.backgroundOverlay?.includes('repeating-linear-gradient'));

  assert.equal(resolveEffectivePopupShape('auto', 'neon_3d', 'bubble'), 'neon_card');
  assert.equal(resolveEffectivePopupShape('auto', 'cartoon_3d', 'bubble'), 'comic_pop');
  assert.equal(resolveEffectivePopupShape('auto', 'crown_3d', 'bubble'), 'sparkle_crown');
  assert.equal(resolveEffectivePopupShape('auto', 'droplet_3d', 'bubble'), 'liquid_drop');
});

test('cornerRadius 0..24 visibly updates every key shape including pills and polygon shapes', () => {
  for (const meta of KEY_SHAPE_OPTIONS) {
    assert.ok(
      meta.recommendedRadius >= 0 && meta.recommendedRadius <= 24,
      `recommendedRadius for ${meta.id} should be within slider bounds 0..24 (got ${meta.recommendedRadius})`
    );
    const p0 = getKeyShapeStylePatch(meta.id, { ...baseKeyStyle, cornerRadius: 0 }, '#0EA5E9', charKey, false);
    const p12 = getKeyShapeStylePatch(meta.id, { ...baseKeyStyle, cornerRadius: 12 }, '#0EA5E9', charKey, false);
    const p24 = getKeyShapeStylePatch(meta.id, { ...baseKeyStyle, cornerRadius: 24 }, '#0EA5E9', charKey, false);

    assert.notEqual(
      p0.borderRadius,
      p12.borderRadius,
      `${meta.id} borderRadius should change between 0 and 12`
    );
    assert.notEqual(
      p12.borderRadius,
      p24.borderRadius,
      `${meta.id} borderRadius should change between 12 and 24`
    );

    if (p0.clipPath) {
      assert.notEqual(
        p0.clipPath,
        p12.clipPath,
        `${meta.id} clipPath should round vertices between 0 and 12`
      );
      assert.notEqual(
        p12.clipPath,
        p24.clipPath,
        `${meta.id} clipPath should round vertices further between 12 and 24`
      );
    }
  }
});

