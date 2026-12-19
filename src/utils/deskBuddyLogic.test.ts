import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  DESK_BUDDY_CATALOG,
  DESK_BUDDY_EXTRA_ACTIVITIES,
  isWideGamerBuddy,
  normalizeBuddyId,
  REALISTIC_BUDDY_IMAGE_MAP,
  resolveBuddyHandKinematics,
} from '../components/DeskBuddyRenderer';
import { INITIAL_TALGOL_STATE } from '../data/defaultData';
import { mergeWithDefaults } from './storage';
import {
  clearSuggestionQueryCache,
  normalizeBengaliQuery,
  queryWordSuggestionsSync,
} from './wordSuggestionEngine';

describe('RGB Gamer Desk Buddies, Kinematics & Word Suggestion Cache', () => {
  it('registers handsome gamer boy, cute gamer girl, and cute gamer cat in DESK_BUDDY_CATALOG with realistic portraits', () => {
    const ids = DESK_BUDDY_CATALOG.map((c) => c.id);
    assert.ok(ids.includes('talgol_3d_boy'));
    assert.ok(ids.includes('gamer_boy_rgb'));
    assert.ok(ids.includes('gamer_girl_rgb'));
    assert.ok(ids.includes('gamer_cat_rgb'));
    assert.equal(REALISTIC_BUDDY_IMAGE_MAP.talgol_3d_boy, '/assets/images/buddy_new_boy_2.png');
    assert.equal(REALISTIC_BUDDY_IMAGE_MAP.gamer_boy_rgb, '/assets/images/buddy_gamer_boy.png');
    assert.equal(REALISTIC_BUDDY_IMAGE_MAP.gamer_girl_rgb, '/assets/images/buddy_gamer_girl.png');
    assert.equal(REALISTIC_BUDDY_IMAGE_MAP.gamer_cat_rgb, '/assets/images/buddy_gamer_cat.png');
    assert.ok(DESK_BUDDY_EXTRA_ACTIVITIES.length >= 37);
  });

  it('normalizes legacy desk buddy IDs to the new RGB gamer buddies', () => {
    assert.equal(normalizeBuddyId('rgb_gamer_boy'), 'gamer_boy_rgb');
    assert.equal(normalizeBuddyId('cute_girl_typer'), 'gamer_girl_rgb');
    assert.equal(normalizeBuddyId('cute_cat_typer'), 'gamer_cat_rgb');
    assert.equal(isWideGamerBuddy('gamer_boy_rgb'), true);
    assert.equal(isWideGamerBuddy('gamer_girl_rgb'), true);
    assert.equal(isWideGamerBuddy('gamer_cat_rgb'), true);
    assert.equal(isWideGamerBuddy('talgol_3d_boy'), false);
  });

  it('tracks left-hand and right-hand reach based on horizontal key position', () => {
    const leftTap = resolveBuddyHandKinematics('left', 14, true, true);
    assert.equal(leftTap.leftHandTyping, true);
    assert.equal(leftTap.rightHandTyping, false);
    assert.ok(leftTap.leftHandShiftX < 0, 'Left hand should reach left toward low xPct keys');
    assert.ok(leftTap.gazeShiftX < 0, 'Character gaze should look toward left keys');

    const rightTap = resolveBuddyHandKinematics('right', 88, true, true);
    assert.equal(rightTap.leftHandTyping, false);
    assert.equal(rightTap.rightHandTyping, true);
    assert.ok(rightTap.rightHandShiftX > 0, 'Right hand should reach right toward high xPct keys');
    assert.ok(rightTap.gazeShiftX > 0, 'Character gaze should look toward right keys');

    const centerTap = resolveBuddyHandKinematics('center', 50, true, true);
    assert.equal(centerTap.leftHandTyping, true);
    assert.equal(centerTap.rightHandTyping, true);

    assert.ok(rightTap.activeKeyLocalX - leftTap.activeKeyLocalX > 100);
  });

  it('preserves gamer buddy slots across mergeWithDefaults', () => {
    const merged = mergeWithDefaults({
      effect: {
        ...INITIAL_TALGOL_STATE.effect,
        suggestionBarConfig: {
          ...INITIAL_TALGOL_STATE.effect.suggestionBarConfig!,
          buddy: 'gamer_girl_rgb',
          buddySlots: [
            {
              ...INITIAL_TALGOL_STATE.effect.suggestionBarConfig!.buddySlots![0],
              id: 'gamer_boy_rgb',
            },
            {
              ...INITIAL_TALGOL_STATE.effect.suggestionBarConfig!.buddySlots![0],
              id: 'cute_cat_typer',
            },
          ],
        },
      },
    });
    assert.equal(merged.effect.suggestionBarConfig?.buddy, 'gamer_girl_rgb');
    assert.equal(merged.effect.suggestionBarConfig?.buddySlots?.[0].id, 'gamer_boy_rgb');
    assert.equal(merged.effect.suggestionBarConfig?.buddySlots?.[1].id, 'gamer_cat_rgb');
  });

  it('returns consistent cached results for repeated word suggestion lookups', () => {
    clearSuggestionQueryCache();
    const first = queryWordSuggestionsSync('en', 'ba', true, 6);
    const second = queryWordSuggestionsSync('en', 'ba', true, 6);
    assert.deepEqual(second, first);
    assert.ok(first.length > 0);
  });

  it('keeps Guess Missing Letters active for English only', () => {
    clearSuggestionQueryCache();
    const enFuzzy = queryWordSuggestionsSync('en', 'ncssry', true, 6);
    assert.ok(enFuzzy.includes('necessary'));
    const enNoFuzzy = queryWordSuggestionsSync('en', 'ncssry', false, 6);
    assert.equal(enNoFuzzy.length, 0);
  });

  it('disables Guess Missing Letters for Bengali and returns prefix suggestions only', () => {
    clearSuggestionQueryCache();
    const bnMissing = queryWordSuggestionsSync('bn', 'বলদশ', true, 6);
    assert.equal(bnMissing.length, 0);
    const bnPrefix = queryWordSuggestionsSync('bn', 'বাংল', true, 6);
    assert.ok(bnPrefix.includes('বাংলা'));
    assert.ok(bnPrefix.includes('বাংলাদেশ'));
  });

  it('normalizes decomposed Bengali nukta forms to precomposed TalGol characters', () => {
    assert.equal(normalizeBengaliQuery('প\u09A1\u09BC'), 'পড়');
    assert.equal(normalizeBengaliQuery('ম\u09BE\u09AF\u09BC\u09BE'), 'মায়া');
    assert.equal(normalizeBengaliQuery('আষ\u09BE\u09A2\u09BC'), 'আষাঢ়');
  });
});
