import {
  EffectSettings,
  KeyboardKey,
  PerLayoutPressEffectConfig,
  PressAnimationType,
  PressEffectType,
  SizeSettings,
  SoundSettings,
  TalGolState,
} from '../types/keyboard';

export type CustomizationLayoutScope = 'all' | 'single';
export type CustomizationKeyScope = 'all' | 'key';

export function resolveLayoutSizeSettings(
  state: TalGolState,
  layoutId: string
): SizeSettings {
  const override = state.perLayoutSizes?.[layoutId];
  if (!override) return state.size;
  return {
    ...state.size,
    ...override,
  };
}

export function hasLayoutSizeFontOverride(
  state: TalGolState,
  layoutId: string
): boolean {
  return typeof state.perLayoutSizes?.[layoutId]?.fontSizePx === 'number';
}

export function updateScopedSizeSettings(
  prev: TalGolState,
  scope: CustomizationLayoutScope,
  layoutId: string,
  patch: Partial<SizeSettings>
): TalGolState {
  if (scope === 'all') {
    const patchKeys = Object.keys(patch) as Array<keyof SizeSettings>;
    let nextPerLayoutSizes = prev.perLayoutSizes;
    if (nextPerLayoutSizes) {
      const cleaned: Record<string, Partial<SizeSettings>> = {};
      for (const [lid, entry] of Object.entries(nextPerLayoutSizes)) {
        const copy = { ...entry };
        for (const k of patchKeys) {
          delete copy[k];
        }
        if (Object.keys(copy).length > 0) {
          cleaned[lid] = copy;
        }
      }
      nextPerLayoutSizes = cleaned;
    }
    return {
      ...prev,
      size: { ...prev.size, ...patch },
      perLayoutSizes: nextPerLayoutSizes,
    };
  }

  return {
    ...prev,
    perLayoutSizes: {
      ...(prev.perLayoutSizes ?? {}),
      [layoutId]: {
        ...(prev.perLayoutSizes?.[layoutId] ?? {}),
        ...patch,
      },
    },
  };
}

export function resolveLayoutSoundSettings(
  state: TalGolState,
  layoutId: string
): SoundSettings {
  const override = state.perLayoutSounds?.[layoutId];
  if (!override) return state.sound;
  return {
    ...state.sound,
    ...override,
    perKeySoundIds: {
      ...state.sound.perKeySoundIds,
      ...(override.perKeySoundIds ?? {}),
    },
  };
}

export function updateScopedSoundSettings(
  prev: TalGolState,
  scope: CustomizationLayoutScope,
  layoutId: string,
  patch: Partial<SoundSettings>
): TalGolState {
  if (scope === 'all') {
    const patchKeys = Object.keys(patch) as Array<keyof SoundSettings>;
    let nextPerLayoutSounds = prev.perLayoutSounds;
    if (nextPerLayoutSounds) {
      const cleaned: Record<string, Partial<SoundSettings>> = {};
      for (const [lid, entry] of Object.entries(nextPerLayoutSounds)) {
        const copy = { ...entry };
        for (const k of patchKeys) {
          delete copy[k];
        }
        if (Object.keys(copy).length > 0) {
          cleaned[lid] = copy;
        }
      }
      nextPerLayoutSounds = cleaned;
    }
    return {
      ...prev,
      sound: { ...prev.sound, ...patch },
      perLayoutSounds: nextPerLayoutSounds,
    };
  }

  const prevOverride = prev.perLayoutSounds?.[layoutId] ?? {};
  const mergedPerKey =
    patch.perKeySoundIds !== undefined
      ? patch.perKeySoundIds
      : prevOverride.perKeySoundIds;

  return {
    ...prev,
    perLayoutSounds: {
      ...(prev.perLayoutSounds ?? {}),
      [layoutId]: {
        ...prevOverride,
        ...patch,
        ...(mergedPerKey !== undefined ? { perKeySoundIds: mergedPerKey } : {}),
      },
    },
  };
}

export function assignScopedPerKeySound(
  prev: TalGolState,
  scope: CustomizationLayoutScope,
  layoutId: string,
  keyId: string,
  soundId: string
): TalGolState {
  if (scope === 'all') {
    const nextMap = { ...prev.sound.perKeySoundIds };
    if (!soundId) {
      delete nextMap[keyId];
    } else {
      nextMap[keyId] = soundId;
    }
    return updateScopedSoundSettings(prev, 'all', layoutId, { perKeySoundIds: nextMap });
  }

  const currentLayoutSound = prev.perLayoutSounds?.[layoutId] ?? {};
  const nextLayoutMap = { ...(currentLayoutSound.perKeySoundIds ?? {}) };
  if (!soundId) {
    delete nextLayoutMap[keyId];
  } else {
    nextLayoutMap[keyId] = soundId;
  }
  return {
    ...prev,
    perLayoutSounds: {
      ...(prev.perLayoutSounds ?? {}),
      [layoutId]: {
        ...currentLayoutSound,
        perKeySoundIds: nextLayoutMap,
      },
    },
  };
}

export function resolveKeyPressAnimation(
  effect: EffectSettings,
  layoutId: string,
  keyId?: string
): PressAnimationType {
  if (keyId && effect.perLayoutPerKeyPressAnimations?.[layoutId]?.[keyId]) {
    return effect.perLayoutPerKeyPressAnimations[layoutId][keyId];
  }
  if (keyId && effect.perKeyPressAnimations?.[keyId]) {
    return effect.perKeyPressAnimations[keyId];
  }
  if (effect.perLayoutPressAnimations?.[layoutId]) {
    return effect.perLayoutPressAnimations[layoutId];
  }
  return effect.pressAnimation ?? 'bounce';
}

export function updateScopedPressAnimation(
  prev: TalGolState,
  layoutScope: CustomizationLayoutScope,
  layoutId: string,
  keyScope: CustomizationKeyScope,
  keyId: string | null,
  anim: PressAnimationType
): TalGolState {
  const eff = prev.effect;

  if (keyScope === 'key' && keyId) {
    if (layoutScope === 'single') {
      return {
        ...prev,
        effect: {
          ...eff,
          perLayoutPerKeyPressAnimations: {
            ...(eff.perLayoutPerKeyPressAnimations ?? {}),
            [layoutId]: {
              ...(eff.perLayoutPerKeyPressAnimations?.[layoutId] ?? {}),
              [keyId]: anim,
            },
          },
        },
      };
    }

    return {
      ...prev,
      effect: {
        ...eff,
        perKeyPressAnimations: {
          ...(eff.perKeyPressAnimations ?? {}),
          [keyId]: anim,
        },
      },
    };
  }

  if (layoutScope === 'single') {
    return {
      ...prev,
      effect: {
        ...eff,
        perLayoutPressAnimations: {
          ...(eff.perLayoutPressAnimations ?? {}),
          [layoutId]: anim,
        },
      },
    };
  }

  return {
    ...prev,
    effect: {
      ...eff,
      pressAnimation: anim,
      perLayoutPressAnimations: {},
    },
  };
}

export function clearKeyPressAnimationOverride(
  prev: TalGolState,
  layoutScope: CustomizationLayoutScope,
  layoutId: string,
  keyId: string
): TalGolState {
  const eff = prev.effect;
  if (layoutScope === 'single') {
    const nextLayoutMap = { ...(eff.perLayoutPerKeyPressAnimations?.[layoutId] ?? {}) };
    delete nextLayoutMap[keyId];
    const nextAllLayouts = { ...(eff.perLayoutPerKeyPressAnimations ?? {}) };
    if (Object.keys(nextLayoutMap).length > 0) {
      nextAllLayouts[layoutId] = nextLayoutMap;
    } else {
      delete nextAllLayouts[layoutId];
    }
    return {
      ...prev,
      effect: {
        ...eff,
        perLayoutPerKeyPressAnimations: nextAllLayouts,
      },
    };
  }

  const nextKeys = { ...(eff.perKeyPressAnimations ?? {}) };
  delete nextKeys[keyId];
  return {
    ...prev,
    effect: {
      ...eff,
      perKeyPressAnimations: nextKeys,
    },
  };
}

export function resolveEffectiveKeyPressEffect(
  effect: EffectSettings,
  layoutId: string,
  keyId?: string,
  role?: KeyboardKey['role']
): PressEffectType {
  const layoutCfg = effect.perLayoutPressEffects?.[layoutId];
  const isEnabled = layoutCfg?.pressEffectEnabled ?? effect.pressEffectEnabled;
  if (isEnabled === false) return 'none';

  if (keyId && effect.perLayoutPerKeyPressEffects?.[layoutId]?.[keyId]) {
    return effect.perLayoutPerKeyPressEffects[layoutId][keyId];
  }
  if (keyId && effect.perKeyPressEffects?.[keyId]) {
    return effect.perKeyPressEffects[keyId];
  }

  if (layoutCfg) {
    if (role === 'space' && layoutCfg.spacePressEffect) return layoutCfg.spacePressEffect;
    if (role === 'enter' && layoutCfg.enterPressEffect) return layoutCfg.enterPressEffect;
    if (role === 'backspace' && layoutCfg.backspacePressEffect) {
      return layoutCfg.backspacePressEffect;
    }
    if (layoutCfg.letterPressEffect) return layoutCfg.letterPressEffect;
    if (layoutCfg.pressEffect) return layoutCfg.pressEffect;
  }

  if (role === 'space') return effect.spacePressEffect ?? effect.pressEffect;
  if (role === 'enter') return effect.enterPressEffect ?? effect.pressEffect;
  if (role === 'backspace') return effect.backspacePressEffect ?? effect.pressEffect;
  return effect.letterPressEffect ?? effect.pressEffect;
}

export function resolveLayoutEffectTiming(
  effect: EffectSettings,
  layoutId: string
): {
  pressEffectEnabled: boolean;
  effectSpeed: number;
  effectSize: number;
  effectGlowIntensity: number;
  animationDurationMs: number;
} {
  const layoutCfg = effect.perLayoutPressEffects?.[layoutId];
  return {
    pressEffectEnabled: (layoutCfg?.pressEffectEnabled ?? effect.pressEffectEnabled) !== false,
    effectSpeed: layoutCfg?.effectSpeed ?? effect.effectSpeed ?? 1,
    effectSize: layoutCfg?.effectSize ?? effect.effectSize ?? 1,
    effectGlowIntensity: layoutCfg?.effectGlowIntensity ?? effect.effectGlowIntensity ?? 75,
    animationDurationMs: layoutCfg?.animationDurationMs ?? effect.animationDurationMs ?? 190,
  };
}

export function updateScopedPressEffect(
  prev: TalGolState,
  layoutScope: CustomizationLayoutScope,
  layoutId: string,
  keyScope: CustomizationKeyScope,
  keyId: string | null,
  fx: PressEffectType
): TalGolState {
  const eff = prev.effect;

  if (keyScope === 'key' && keyId) {
    if (layoutScope === 'single') {
      const existingLayoutCfg = eff.perLayoutPressEffects?.[layoutId] ?? {};
      return {
        ...prev,
        effect: {
          ...eff,
          perLayoutPressEffects: {
            ...(eff.perLayoutPressEffects ?? {}),
            [layoutId]: {
              ...existingLayoutCfg,
              pressEffectEnabled: true,
            },
          },
          perLayoutPerKeyPressEffects: {
            ...(eff.perLayoutPerKeyPressEffects ?? {}),
            [layoutId]: {
              ...(eff.perLayoutPerKeyPressEffects?.[layoutId] ?? {}),
              [keyId]: fx,
            },
          },
        },
      };
    }

    return {
      ...prev,
      effect: {
        ...eff,
        pressEffectEnabled: true,
        perKeyPressEffects: {
          ...(eff.perKeyPressEffects ?? {}),
          [keyId]: fx,
        },
      },
    };
  }

  if (layoutScope === 'single') {
    const existingLayoutCfg = eff.perLayoutPressEffects?.[layoutId] ?? {};
    return {
      ...prev,
      effect: {
        ...eff,
        perLayoutPressEffects: {
          ...(eff.perLayoutPressEffects ?? {}),
          [layoutId]: {
            ...existingLayoutCfg,
            pressEffectEnabled: true,
            pressEffect: fx,
            letterPressEffect: fx,
            spacePressEffect: fx,
            enterPressEffect: fx,
            backspacePressEffect: fx,
          },
        },
      },
    };
  }

  const nextPerLayoutEffects: Record<string, PerLayoutPressEffectConfig> = {};
  if (eff.perLayoutPressEffects) {
    for (const [lid, cfg] of Object.entries(eff.perLayoutPressEffects)) {
      const {
        pressEffect: _p,
        letterPressEffect: _l,
        spacePressEffect: _s,
        enterPressEffect: _e,
        backspacePressEffect: _b,
        pressEffectEnabled: _en,
        ...rest
      } = cfg;
      if (Object.keys(rest).length > 0) {
        nextPerLayoutEffects[lid] = rest;
      }
    }
  }

  return {
    ...prev,
    effect: {
      ...eff,
      pressEffectEnabled: true,
      pressEffect: fx,
      letterPressEffect: fx,
      spacePressEffect: fx,
      enterPressEffect: fx,
      backspacePressEffect: fx,
      perLayoutPressEffects: nextPerLayoutEffects,
    },
  };
}

export function updateScopedPressEffectConfig(
  prev: TalGolState,
  layoutScope: CustomizationLayoutScope,
  layoutId: string,
  patch: Partial<
    Pick<
      PerLayoutPressEffectConfig,
      | 'pressEffectEnabled'
      | 'effectSpeed'
      | 'effectSize'
      | 'effectGlowIntensity'
      | 'animationDurationMs'
    >
  >
): TalGolState {
  const eff = prev.effect;
  if (layoutScope === 'single') {
    return {
      ...prev,
      effect: {
        ...eff,
        perLayoutPressEffects: {
          ...(eff.perLayoutPressEffects ?? {}),
          [layoutId]: {
            ...(eff.perLayoutPressEffects?.[layoutId] ?? {}),
            ...patch,
          },
        },
      },
    };
  }

  const patchKeys = Object.keys(patch) as Array<keyof typeof patch>;
  const cleanedPerLayout: Record<string, PerLayoutPressEffectConfig> = {};
  if (eff.perLayoutPressEffects) {
    for (const [lid, cfg] of Object.entries(eff.perLayoutPressEffects)) {
      const copy = { ...cfg };
      for (const k of patchKeys) {
        delete copy[k];
      }
      if (Object.keys(copy).length > 0) {
        cleanedPerLayout[lid] = copy;
      }
    }
  }

  return {
    ...prev,
    effect: {
      ...eff,
      ...patch,
      perLayoutPressEffects: cleanedPerLayout,
    },
  };
}

export function clearKeyPressEffectOverride(
  prev: TalGolState,
  layoutScope: CustomizationLayoutScope,
  layoutId: string,
  keyId: string
): TalGolState {
  const eff = prev.effect;
  if (layoutScope === 'single') {
    const nextLayoutMap = { ...(eff.perLayoutPerKeyPressEffects?.[layoutId] ?? {}) };
    delete nextLayoutMap[keyId];
    const nextAllLayouts = { ...(eff.perLayoutPerKeyPressEffects ?? {}) };
    if (Object.keys(nextLayoutMap).length > 0) {
      nextAllLayouts[layoutId] = nextLayoutMap;
    } else {
      delete nextAllLayouts[layoutId];
    }
    return {
      ...prev,
      effect: {
        ...eff,
        perLayoutPerKeyPressEffects: nextAllLayouts,
      },
    };
  }

  const nextKeys = { ...(eff.perKeyPressEffects ?? {}) };
  delete nextKeys[keyId];
  return {
    ...prev,
    effect: {
      ...eff,
      perKeyPressEffects: nextKeys,
    },
  };
}
