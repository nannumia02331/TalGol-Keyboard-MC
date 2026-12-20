import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildHopPathTimeline,
  buildSamplePreviewPoints,
  computeAdaptiveHopTiming,
  KEY_HOP_VARIANTS,
  mergeKeyHopTrailConfig,
  mergeSpacebarAquariumConfig,
  sampleHopPosition,
  SPACEBAR_AQUARIUM_VARIANTS,
} from './spacebarHopEffects';

describe('spacebarHopEffects', () => {
  it('provides 10 key-hop variants and 16 living spacebar habitat variants', () => {
    assert.equal(KEY_HOP_VARIANTS.length, 10);
    assert.equal(SPACEBAR_AQUARIUM_VARIANTS.length, 16);
    assert.ok(KEY_HOP_VARIANTS.some((v) => v.id === 'football'));
    assert.ok(KEY_HOP_VARIANTS.some((v) => v.id === 'cricket'));
    assert.ok(KEY_HOP_VARIANTS.some((v) => v.id === 'water'));
    assert.ok(KEY_HOP_VARIANTS.some((v) => v.id === 'fire'));
    assert.ok(KEY_HOP_VARIANTS.some((v) => v.id === 'fish'));
    assert.ok(KEY_HOP_VARIANTS.some((v) => v.id === 'bird'));
    assert.ok(KEY_HOP_VARIANTS.some((v) => v.id === 'firework'));
    assert.ok(SPACEBAR_AQUARIUM_VARIANTS.some((v) => v.id === 'waterfall_birds'));
    assert.ok(SPACEBAR_AQUARIUM_VARIANTS.some((v) => v.id === 'electric_arc'));
    assert.ok(SPACEBAR_AQUARIUM_VARIANTS.some((v) => v.id === 'neon_pulse'));
    assert.ok(SPACEBAR_AQUARIUM_VARIANTS.some((v) => v.id === 'laser_grid'));
    assert.ok(SPACEBAR_AQUARIUM_VARIANTS.some((v) => v.id === 'aurora_sky'));
    assert.ok(SPACEBAR_AQUARIUM_VARIANTS.some((v) => v.id === 'sakura_stream'));
    assert.ok(SPACEBAR_AQUARIUM_VARIANTS.some((v) => v.id === 'lava_ember'));
    assert.ok(SPACEBAR_AQUARIUM_VARIANTS.some((v) => v.id === 'galaxy_nebula'));
  });

  it('caps total hop duration so long words like convention finish before next word typing', () => {
    const convPts = buildSamplePreviewPoints('convention');
    assert.equal(convPts.length, 10);

    const fast = computeAdaptiveHopTiming(convPts.length - 1, 'fast');
    const ultra = computeAdaptiveHopTiming(convPts.length - 1, 'ultra_fast');
    const smooth = computeAdaptiveHopTiming(convPts.length - 1, 'smooth');

    assert.ok(ultra.totalMs <= 420);
    assert.ok(fast.totalMs <= 560);
    assert.ok(smooth.totalMs <= 760);
    assert.ok(ultra.totalMs < fast.totalMs);
    assert.ok(fast.totalMs < smooth.totalMs);
  });

  it('builds sequential parabolic segments matching pressed key order and spacebar launch', () => {
    const keys = [
      { xPct: 20, yPct: 50, label: 'c' },
      { xPct: 80, yPct: 20, label: 'o' },
      { xPct: 65, yPct: 70, label: 'n' },
    ];
    const space = { xPct: 50, yPct: 90, label: 'space' };

    const tlNoSpace = buildHopPathTimeline(keys, 'fast');
    assert.equal(tlNoSpace.segments.length, 2);
    assert.equal(tlNoSpace.segments[0].from.label, 'c');
    assert.equal(tlNoSpace.segments[0].to.label, 'o');
    assert.equal(tlNoSpace.segments[1].to.label, 'n');

    const tlFromSpace = buildHopPathTimeline(keys, 'fast', space);
    assert.equal(tlFromSpace.segments.length, 3);
    assert.equal(tlFromSpace.segments[0].from.label, 'space');
    assert.equal(tlFromSpace.segments[0].to.label, 'c');

    const start = sampleHopPosition(tlNoSpace, 0);
    const mid = sampleHopPosition(tlNoSpace, tlNoSpace.segments[0].durationMs / 2);
    const end = sampleHopPosition(tlNoSpace, tlNoSpace.totalDurationMs + 20);

    assert.equal(start.xPct, 20);
    assert.equal(start.yPct, 50);
    // Midpoint arcs upward (smaller yPct than linear midpoint 35)
    assert.ok(mid.yPct < 35);
    assert.equal(end.isDone, true);
    assert.equal(end.xPct, 65);
    assert.equal(end.yPct, 70);
  });

  it('safely clamps key hop and aquarium configuration values', () => {
    const hop = mergeKeyHopTrailConfig({ enabled: true, variant: 'cricket', size: 9 });
    assert.equal(hop.enabled, true);
    assert.equal(hop.variant, 'cricket');
    assert.equal(hop.size, 1.5);

    const pond = mergeSpacebarAquariumConfig({ enabled: true, fishCount: 99, size: 0.1 });
    assert.equal(pond.enabled, true);
    assert.equal(pond.fishCount, 5);
    assert.equal(pond.size, 0.8);
    assert.equal(pond.jumpOnSpace, true);
  });
});
