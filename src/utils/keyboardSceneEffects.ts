import type { KeyboardKey } from '../types/keyboard';

export type KeyboardSceneEffectId =
  | 'pond_fish'
  | 'fireworks'
  | 'fire_blaze'
  | 'birds_butterflies'
  | 'planes_rockets'
  | 'rain_drops'
  | 'meteors'
  | 'lightning_storm'
  | 'sakura_breeze'
  | 'ocean_wave'
  | 'confetti_party'
  | 'aurora_sky'
  | 'snowfall'
  | 'bubble_storm'
  | 'heart_shower'
  | 'galaxy_vortex'
  | 'laser_show'
  | 'golden_coins'
  | 'autumn_leaves'
  | 'neon_matrix';

export type KeyboardSceneTriggerType = 'enter' | 'space' | 'backspace' | 'shift' | 'custom';

export interface KeyboardSceneRule {
  id: string;
  enabled: boolean;
  layoutScope: 'all' | 'single';
  layoutId?: string;
  triggerType: KeyboardSceneTriggerType;
  keyId?: string;
  keyLabel?: string;
  sceneId: KeyboardSceneEffectId;
  durationMs: number;
}

export interface KeyboardSceneEffectsConfig {
  enabled: boolean;
  rules: KeyboardSceneRule[];
}

export interface KeyboardScenePreset {
  id: KeyboardSceneEffectId;
  name: string;
  bnName: string;
  icon: string;
  defaultDurationMs: number;
  accentGradient: string;
  previewBg: string;
}

export const KEYBOARD_SCENE_PRESETS: KeyboardScenePreset[] = [
  {
    id: 'pond_fish',
    name: 'Pond & Fish',
    bnName: 'পুকুর ও রঙিন মাছ',
    icon: '🐟',
    defaultDurationMs: 1800,
    accentGradient: 'from-cyan-500 to-blue-600',
    previewBg: 'linear-gradient(135deg, #06b6d4 0%, #0284c7 55%, #0c4a6e 100%)',
  },
  {
    id: 'fireworks',
    name: 'Fireworks',
    bnName: 'আতশবাজি উৎসব',
    icon: '🎆',
    defaultDurationMs: 1650,
    accentGradient: 'from-fuchsia-500 to-amber-500',
    previewBg: 'linear-gradient(135deg, #1e1b4b 0%, #581c87 55%, #831843 100%)',
  },
  {
    id: 'fire_blaze',
    name: 'Wildfire',
    bnName: 'আগুনের শিখা',
    icon: '🔥',
    defaultDurationMs: 1550,
    accentGradient: 'from-orange-500 to-red-600',
    previewBg: 'linear-gradient(135deg, #431407 0%, #c2410c 55%, #f59e0b 100%)',
  },
  {
    id: 'birds_butterflies',
    name: 'Birds & Butterflies',
    bnName: 'পাখি ও প্রজাপতি',
    icon: '🦋',
    defaultDurationMs: 1900,
    accentGradient: 'from-emerald-500 to-purple-500',
    previewBg: 'linear-gradient(135deg, #0284c7 0%, #38bdf8 55%, #a7f3d0 100%)',
  },
  {
    id: 'planes_rockets',
    name: 'Planes & Rockets',
    bnName: 'বিমান ও রকেট',
    icon: '🚀',
    defaultDurationMs: 1650,
    accentGradient: 'from-sky-500 to-indigo-600',
    previewBg: 'linear-gradient(135deg, #0f172a 0%, #1d4ed8 55%, #38bdf8 100%)',
  },
  {
    id: 'rain_drops',
    name: 'Heavy Rain',
    bnName: 'বৃষ্টির বড় ফোঁটা',
    icon: '🌧️',
    defaultDurationMs: 1700,
    accentGradient: 'from-slate-600 to-sky-600',
    previewBg: 'linear-gradient(135deg, #1e293b 0%, #334155 55%, #0284c7 100%)',
  },
  {
    id: 'meteors',
    name: 'Shooting Stars',
    bnName: 'উল্কা ও তারা',
    icon: '☄️',
    defaultDurationMs: 1600,
    accentGradient: 'from-indigo-600 to-amber-400',
    previewBg: 'linear-gradient(135deg, #020617 0%, #312e81 55%, #4f46e5 100%)',
  },
  {
    id: 'lightning_storm',
    name: 'Lightning Storm',
    bnName: 'বিদ্যুৎ চমক',
    icon: '⚡',
    defaultDurationMs: 1250,
    accentGradient: 'from-cyan-400 to-indigo-700',
    previewBg: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 55%, #0891b2 100%)',
  },
  {
    id: 'sakura_breeze',
    name: 'Sakura Petals',
    bnName: 'ফুলের পাপড়ি ঝরা',
    icon: '🌸',
    defaultDurationMs: 1950,
    accentGradient: 'from-pink-400 to-rose-500',
    previewBg: 'linear-gradient(135deg, #831843 0%, #ec4899 55%, #fbcfe8 100%)',
  },
  {
    id: 'ocean_wave',
    name: 'Ocean Wave',
    bnName: 'সমুদ্রের ঢেউ',
    icon: '🌊',
    defaultDurationMs: 1600,
    accentGradient: 'from-teal-500 to-blue-700',
    previewBg: 'linear-gradient(135deg, #0f766e 0%, #0ea5e9 55%, #1d4ed8 100%)',
  },
  {
    id: 'confetti_party',
    name: 'Confetti Blast',
    bnName: 'রঙিন কনফেটি',
    icon: '🎉',
    defaultDurationMs: 1700,
    accentGradient: 'from-amber-400 to-pink-500',
    previewBg: 'linear-gradient(135deg, #7c3aed 0%, #ec4899 50%, #f59e0b 100%)',
  },
  {
    id: 'aurora_sky',
    name: 'Aurora Borealis',
    bnName: 'অরোরা আলো',
    icon: '🌌',
    defaultDurationMs: 2100,
    accentGradient: 'from-emerald-400 to-violet-600',
    previewBg: 'linear-gradient(135deg, #022c22 0%, #10b981 45%, #7c3aed 100%)',
  },
  {
    id: 'snowfall',
    name: 'Winter Snowfall',
    bnName: 'তুষারপাত',
    icon: '❄️',
    defaultDurationMs: 1950,
    accentGradient: 'from-sky-300 to-blue-500',
    previewBg: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 52%, #bae6fd 100%)',
  },
  {
    id: 'bubble_storm',
    name: 'Bubble Storm',
    bnName: 'রঙিন বাবল ঝড়',
    icon: '🫧',
    defaultDurationMs: 1750,
    accentGradient: 'from-cyan-400 to-fuchsia-400',
    previewBg: 'linear-gradient(135deg, #0891b2 0%, #38bdf8 52%, #e879f9 100%)',
  },
  {
    id: 'heart_shower',
    name: 'Heart Shower',
    bnName: 'হৃদয়ের বৃষ্টি',
    icon: '💖',
    defaultDurationMs: 1750,
    accentGradient: 'from-rose-500 to-pink-400',
    previewBg: 'linear-gradient(135deg, #881337 0%, #e11d48 52%, #fbcfe8 100%)',
  },
  {
    id: 'galaxy_vortex',
    name: 'Galaxy Vortex',
    bnName: 'গ্যালাক্সি ঘূর্ণি',
    icon: '🌀',
    defaultDurationMs: 1900,
    accentGradient: 'from-indigo-500 to-fuchsia-600',
    previewBg: 'linear-gradient(135deg, #020617 0%, #312e81 48%, #a855f7 100%)',
  },
  {
    id: 'laser_show',
    name: 'Laser Show',
    bnName: 'লেজার লাইট শো',
    icon: '🔦',
    defaultDurationMs: 1450,
    accentGradient: 'from-rose-500 to-emerald-400',
    previewBg: 'linear-gradient(135deg, #020617 0%, #881337 50%, #059669 100%)',
  },
  {
    id: 'golden_coins',
    name: 'Golden Coins',
    bnName: 'সোনালি মুদ্রা',
    icon: '🪙',
    defaultDurationMs: 1700,
    accentGradient: 'from-amber-400 to-yellow-600',
    previewBg: 'linear-gradient(135deg, #451a03 0%, #d97706 52%, #fde047 100%)',
  },
  {
    id: 'autumn_leaves',
    name: 'Autumn Leaves',
    bnName: 'শরতের পাতা ঝরা',
    icon: '🍂',
    defaultDurationMs: 1950,
    accentGradient: 'from-orange-500 to-amber-600',
    previewBg: 'linear-gradient(135deg, #7c2d12 0%, #ea580c 52%, #fcd34d 100%)',
  },
  {
    id: 'neon_matrix',
    name: 'Neon Matrix',
    bnName: 'নিয়ন ম্যাট্রিক্স',
    icon: '🟢',
    defaultDurationMs: 1650,
    accentGradient: 'from-emerald-400 to-green-700',
    previewBg: 'linear-gradient(135deg, #020617 0%, #064e3b 52%, #22c55e 100%)',
  },
];

export const DEFAULT_KEYBOARD_SCENE_EFFECTS_CONFIG: KeyboardSceneEffectsConfig = {
  enabled: true,
  rules: [],
};

const VALID_SCENE_IDS = new Set<string>(KEYBOARD_SCENE_PRESETS.map((p) => p.id));
const VALID_TRIGGERS = new Set<string>(['enter', 'space', 'backspace', 'shift', 'custom']);

export function getKeyboardScenePreset(sceneId: KeyboardSceneEffectId): KeyboardScenePreset {
  return KEYBOARD_SCENE_PRESETS.find((p) => p.id === sceneId) ?? KEYBOARD_SCENE_PRESETS[0];
}

export function mergeKeyboardSceneEffectsConfig(
  partial?: Partial<KeyboardSceneEffectsConfig>
): KeyboardSceneEffectsConfig {
  const rawRules = Array.isArray(partial?.rules) ? partial!.rules : [];
  const rules: KeyboardSceneRule[] = rawRules
    .filter((r) => r && typeof r === 'object' && VALID_SCENE_IDS.has(r.sceneId) && VALID_TRIGGERS.has(r.triggerType))
    .map((r, idx) => ({
      id: typeof r.id === 'string' && r.id.trim() ? r.id : `scene-rule-${idx}`,
      enabled: r.enabled !== false,
      layoutScope: r.layoutScope === 'single' ? 'single' : 'all',
      layoutId: r.layoutScope === 'single' && typeof r.layoutId === 'string' ? r.layoutId : undefined,
      triggerType: r.triggerType as KeyboardSceneTriggerType,
      keyId: typeof r.keyId === 'string' && r.keyId.trim() ? r.keyId : undefined,
      keyLabel: typeof r.keyLabel === 'string' ? r.keyLabel : undefined,
      sceneId: r.sceneId as KeyboardSceneEffectId,
      durationMs: Math.max(200, Math.min(4000, Math.round(Number(r.durationMs) || getKeyboardScenePreset(r.sceneId as KeyboardSceneEffectId).defaultDurationMs))),
    }));

  return {
    enabled: partial?.enabled !== false,
    rules,
  };
}

export function upsertKeyboardSceneRule(
  config: KeyboardSceneEffectsConfig,
  nextRule: KeyboardSceneRule
): KeyboardSceneEffectsConfig {
  const filtered = config.rules.filter((existing) => {
    const sameLayout =
      existing.layoutScope === nextRule.layoutScope &&
      (existing.layoutScope === 'all' || existing.layoutId === nextRule.layoutId);
    const sameTrigger =
      existing.triggerType === nextRule.triggerType &&
      (nextRule.triggerType !== 'custom' || existing.keyId === nextRule.keyId);
    return !(sameLayout && sameTrigger);
  });
  return {
    ...config,
    rules: [nextRule, ...filtered],
  };
}

export function findSceneRuleForTrigger(
  config: KeyboardSceneEffectsConfig | undefined,
  layoutScope: 'all' | 'single',
  layoutId: string | undefined,
  triggerType: KeyboardSceneTriggerType,
  keyId?: string
): KeyboardSceneRule | null {
  if (!config?.rules?.length) return null;
  return (
    config.rules.find((r) => {
      if (r.layoutScope !== layoutScope) return false;
      if (layoutScope === 'single' && r.layoutId !== layoutId) return false;
      if (r.triggerType !== triggerType) return false;
      if (triggerType === 'custom' && r.keyId !== keyId) return false;
      return true;
    }) ?? null
  );
}

/**
 * Matches the highest-priority enabled full-keyboard scene rule for a pressed key.
 * Priority:
 *  1. single layout + exact custom keyId
 *  2. all layouts + exact custom keyId
 *  3. single layout + built-in role (enter/space/backspace/shift)
 *  4. all layouts + built-in role
 */
export function matchSceneRuleForKeyPress(
  config: KeyboardSceneEffectsConfig | undefined,
  layoutId: string,
  key: Pick<KeyboardKey, 'id' | 'role'>
): KeyboardSceneRule | null {
  if (!config || config.enabled === false || !config.rules?.length) return null;

  let bestRule: KeyboardSceneRule | null = null;
  let bestScore = -1;

  for (const rule of config.rules) {
    if (!rule.enabled) continue;
    if (rule.layoutScope === 'single' && rule.layoutId !== layoutId) continue;

    let score = -1;
    if (rule.triggerType === 'custom' && rule.keyId && rule.keyId === key.id) {
      score = rule.layoutScope === 'single' ? 40 : 30;
    } else if (
      rule.triggerType !== 'custom' &&
      key.role &&
      rule.triggerType === key.role
    ) {
      score = rule.layoutScope === 'single' ? 20 : 10;
    }

    if (score > bestScore) {
      bestScore = score;
      bestRule = rule;
    }
  }

  return bestRule;
}
