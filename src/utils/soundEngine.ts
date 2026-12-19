import {
  BuddyFunctionalReaction,
  BuiltInSoundProfile,
  CustomSoundAsset,
  SoundSettings,
  TransitionSoundType,
} from '../types/keyboard';
import {
  buildSpacebarWordMelody,
  mergeSpacebarMelodyConfig,
  SpacebarMelodyConfig,
} from './spacebarMelody';

let audioCtx: AudioContext | null = null;
const audioBufferCache = new Map<string, HTMLAudioElement>();

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (Ctx) {
      audioCtx = new Ctx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export const BUILTIN_SOUND_PROFILES: Array<{ id: BuiltInSoundProfile; label: string }> = [
  { id: 'mechanical', label: 'Mechanical Click' },
  { id: 'membrane', label: 'Soft Membrane' },
  { id: 'typewriter', label: 'Classic Typewriter' },
  { id: 'water', label: 'Water Drop' },
  { id: 'pop', label: 'Soft Pop' },
  { id: 'thock', label: 'Deep Thock' },
  { id: 'blue_switch', label: 'Blue Switch Crisp' },
  { id: 'bubble', label: 'Bubble Bloop' },
  { id: 'crystal', label: 'Crystal Chime' },
  { id: 'wood', label: 'Bamboo Woodblock' },
  { id: 'marimba', label: 'Warm Marimba' },
  { id: 'retro_8bit', label: 'Retro Arcade' },
  { id: 'cyber_blip', label: 'Cyber Synth Blip' },
  { id: 'silent', label: 'Silent' },
];

export function playBuiltInSound(profile: BuiltInSoundProfile, volume01: number): void {
  if (profile === 'silent' || volume01 <= 0) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const gain = ctx.createGain();
  gain.connect(ctx.destination);

  if (profile === 'mechanical') {
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(120, now + 0.042);
    gain.gain.setValueAtTime(0.35 * volume01, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
    osc.connect(gain);
    osc.start(now);
    osc.stop(now + 0.05);
  } else if (profile === 'membrane') {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(95, now + 0.035);
    gain.gain.setValueAtTime(0.24 * volume01, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.038);
    osc.connect(gain);
    osc.start(now);
    osc.stop(now + 0.04);
  } else if (profile === 'typewriter') {
    const osc = ctx.createOscillator();
    osc.type = 'square';
    osc.frequency.setValueAtTime(860, now);
    osc.frequency.exponentialRampToValueAtTime(180, now + 0.032);
    gain.gain.setValueAtTime(0.22 * volume01, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.036);
    osc.connect(gain);
    osc.start(now);
    osc.stop(now + 0.04);
  } else if (profile === 'water') {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(920, now + 0.06);
    gain.gain.setValueAtTime(0.26 * volume01, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
    osc.connect(gain);
    osc.start(now);
    osc.stop(now + 0.07);
  } else if (profile === 'pop') {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(640, now + 0.028);
    gain.gain.setValueAtTime(0.25 * volume01, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.032);
    osc.connect(gain);
    osc.start(now);
    osc.stop(now + 0.035);
  } else if (profile === 'thock') {
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(195, now);
    osc.frequency.exponentialRampToValueAtTime(72, now + 0.055);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(520, now);
    gain.gain.setValueAtTime(0.42 * volume01, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.connect(filter);
    filter.connect(gain);
    osc.start(now);
    osc.stop(now + 0.065);
  } else if (profile === 'blue_switch') {
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    osc1.type = 'square';
    osc1.frequency.setValueAtTime(1450, now);
    osc1.frequency.exponentialRampToValueAtTime(620, now + 0.022);
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(420, now);
    osc2.frequency.exponentialRampToValueAtTime(140, now + 0.035);
    gain.gain.setValueAtTime(0.24 * volume01, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.038);
    osc1.connect(gain);
    osc2.connect(gain);
    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.04);
    osc2.stop(now + 0.04);
  } else if (profile === 'bubble') {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(290, now);
    osc.frequency.exponentialRampToValueAtTime(860, now + 0.048);
    gain.gain.setValueAtTime(0.28 * volume01, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.054);
    osc.connect(gain);
    osc.start(now);
    osc.stop(now + 0.058);
  } else if (profile === 'crystal') {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1320, now);
    osc.frequency.exponentialRampToValueAtTime(1760, now + 0.075);
    gain.gain.setValueAtTime(0.18 * volume01, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
    osc.connect(gain);
    osc.start(now);
    osc.stop(now + 0.09);
  } else if (profile === 'wood') {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(440, now + 0.03);
    gain.gain.setValueAtTime(0.32 * volume01, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.036);
    osc.connect(gain);
    osc.start(now);
    osc.stop(now + 0.04);
  } else if (profile === 'marimba') {
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(784, now);
    osc.frequency.exponentialRampToValueAtTime(740, now + 0.07);
    gain.gain.setValueAtTime(0.26 * volume01, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    osc.connect(gain);
    osc.start(now);
    osc.stop(now + 0.085);
  } else if (profile === 'retro_8bit') {
    const osc = ctx.createOscillator();
    osc.type = 'square';
    osc.frequency.setValueAtTime(720, now);
    osc.frequency.setValueAtTime(480, now + 0.015);
    gain.gain.setValueAtTime(0.16 * volume01, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.038);
    osc.connect(gain);
    osc.start(now);
    osc.stop(now + 0.042);
  } else if (profile === 'cyber_blip') {
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2200, now);
    filter.frequency.exponentialRampToValueAtTime(500, now + 0.045);
    osc.frequency.setValueAtTime(980, now);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.042);
    gain.gain.setValueAtTime(0.16 * volume01, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.048);
    osc.connect(filter);
    filter.connect(gain);
    osc.start(now);
    osc.stop(now + 0.052);
  }
}

export function playCustomAudioAsset(asset: CustomSoundAsset, volume01: number): void {
  if (volume01 <= 0) return;
  try {
    let audio = audioBufferCache.get(asset.id);
    if (!audio || audio.src !== asset.dataUrl) {
      audio = new Audio(asset.dataUrl);
      audioBufferCache.set(asset.id, audio);
    }
    const clone = audio.cloneNode(true) as HTMLAudioElement;
    clone.volume = Math.max(0, Math.min(1, volume01));
    clone.play().catch(() => {});
  } catch {
    // Fallback
  }
}

export function playKeySound(
  soundSettings: SoundSettings,
  customSounds: CustomSoundAsset[],
  keyId?: string,
  themeSoundId?: string
): void {
  if (!soundSettings.enabled) return;
  const vol = Math.max(0, Math.min(1, soundSettings.volume / 100));
  if (vol <= 0) return;

  const assignedId = (keyId && soundSettings.perKeySoundIds[keyId]) || themeSoundId;
  if (assignedId) {
    const custom = customSounds.find((s) => s.id === assignedId);
    if (custom) {
      playCustomAudioAsset(custom, vol);
      return;
    }
    if (BUILTIN_SOUND_PROFILES.some((p) => p.id === assignedId)) {
      playBuiltInSound(assignedId as BuiltInSoundProfile, vol);
      return;
    }
  }

  playBuiltInSound(soundSettings.defaultProfile, vol);
}

export function playVoiceCueSound(soundSettings: SoundSettings, type: 'start' | 'erase'): void {
  if (!soundSettings.enabled || !soundSettings.voiceSoundEnabled) return;
  const vol = Math.max(0, Math.min(1, soundSettings.volume / 100));
  const ctx = getAudioContext();
  if (!ctx || vol <= 0) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  if (type === 'start') {
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(780, now + 0.09);
  } else {
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(310, now + 0.09);
  }
  gain.gain.setValueAtTime(0.2 * vol, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.11);
}

export function playTransitionSound(
  transitionSound: TransitionSoundType | undefined,
  soundSettings: SoundSettings,
  kind: 'show' | 'layout' = 'layout',
  customSounds?: CustomSoundAsset[],
  customTransitionSoundId?: string
): void {
  if (!soundSettings.enabled || !transitionSound || transitionSound === 'none') return;
  const vol = Math.max(0, Math.min(1, soundSettings.volume / 100));
  if (vol <= 0) return;

  if (transitionSound === 'custom') {
    const asset = customSounds?.find((s) => s.id === customTransitionSoundId) ?? customSounds?.[0];
    if (asset) {
      playCustomAudioAsset(asset, vol);
      return;
    }
  }

  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const baseAmp = 0.16 * vol;
  const pitchBoost = kind === 'show' ? 1.14 : 1.0;

  if (transitionSound === 'soft_whoosh') {
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(210 * pitchBoost, now);
    osc.frequency.exponentialRampToValueAtTime(420 * pitchBoost, now + 0.095);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(950, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(baseAmp, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.12);
    return;
  }

  if (transitionSound === 'crystal_chime') {
    [784 * pitchBoost, 1174 * pitchBoost].forEach((freq, idx) => {
      const t0 = now + idx * 0.028;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t0);
      gain.gain.setValueAtTime(baseAmp * 0.8, t0);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.13);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.14);
    });
    return;
  }

  if (transitionSound === 'bubble_pop') {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(280 * pitchBoost, now);
    osc.frequency.exponentialRampToValueAtTime(610 * pitchBoost, now + 0.045);
    osc.frequency.exponentialRampToValueAtTime(450 * pitchBoost, now + 0.075);
    gain.gain.setValueAtTime(baseAmp * 1.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
    return;
  }

  if (transitionSound === 'silk_swipe') {
    const bufferSize = Math.floor(ctx.sampleRate * 0.1);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(kind === 'show' ? 1200 : 880, now);
    filter.frequency.exponentialRampToValueAtTime(kind === 'show' ? 2100 : 1450, now + 0.09);
    filter.Q.value = 1.8;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(baseAmp * 0.9, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
    return;
  }

  if (transitionSound === 'zen_bell') {
    [528 * pitchBoost, 792 * pitchBoost].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(baseAmp * (idx === 0 ? 0.9 : 0.35), now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.2);
    });
    return;
  }

  if (transitionSound === 'flutter') {
    [420 * pitchBoost, 560 * pitchBoost, 700 * pitchBoost].forEach((freq, idx) => {
      const t0 = now + idx * 0.026;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t0);
      gain.gain.setValueAtTime(baseAmp * 0.65, t0);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.045);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.05);
    });
    return;
  }

  if (transitionSound === 'digital_spark') {
    [660 * pitchBoost, 990 * pitchBoost, 1480 * pitchBoost].forEach((freq, idx) => {
      const t0 = now + idx * 0.022;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, t0);
      gain.gain.setValueAtTime(baseAmp * 0.45, t0);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.045);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.05);
    });
    return;
  }

  if (transitionSound === 'magic_sparkle') {
    [784, 988, 1318, 1568].forEach((freq, idx) => {
      const t0 = now + idx * 0.024;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * pitchBoost, t0);
      gain.gain.setValueAtTime(baseAmp * 0.6, t0);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.09);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.095);
    });
    return;
  }

  if (transitionSound === 'paper_flip') {
    const bufferSize = Math.floor(ctx.sampleRate * 0.075);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 1.5);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(1350, now);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(baseAmp * 0.95, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
    return;
  }

  if (transitionSound === 'neon_zap') {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(920 * pitchBoost, now);
    osc.frequency.exponentialRampToValueAtTime(210 * pitchBoost, now + 0.085);
    gain.gain.setValueAtTime(baseAmp * 0.55, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.095);
    return;
  }

  if (transitionSound === 'water_ripple') {
    [440, 660].forEach((freq, idx) => {
      const t0 = now + idx * 0.038;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * pitchBoost, t0);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.45 * pitchBoost, t0 + 0.06);
      gain.gain.setValueAtTime(baseAmp * 0.72, t0);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.08);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.085);
    });
    return;
  }

  if (transitionSound === 'cosmic_glide') {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(240 * pitchBoost, now);
    osc.frequency.exponentialRampToValueAtTime(680 * pitchBoost, now + 0.14);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(baseAmp * 0.8, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.16);
    return;
  }

  if (transitionSound === 'wooden_knock') {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520 * pitchBoost, now);
    osc.frequency.exponentialRampToValueAtTime(210 * pitchBoost, now + 0.04);
    gain.gain.setValueAtTime(baseAmp * 1.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  }
}

export function playEffectCueSound(
  effectSoundEnabled: boolean | undefined,
  soundSettings: SoundSettings
): void {
  if (!effectSoundEnabled || !soundSettings.enabled) return;
  const vol = Math.max(0, Math.min(1, soundSettings.volume / 100));
  const ctx = getAudioContext();
  if (!ctx || vol <= 0) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(760, now);
  osc.frequency.exponentialRampToValueAtTime(1140, now + 0.045);
  gain.gain.setValueAtTime(0.11 * vol, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.06);
}

export function playBuddyCueSound(
  buddySoundEnabled: boolean | undefined,
  soundSettings: SoundSettings,
  kind: 'activity' | 'functional' | 'idle' | BuddyFunctionalReaction = 'activity'
): void {
  if (!buddySoundEnabled || !soundSettings.enabled || kind === 'none') return;
  const vol = Math.max(0, Math.min(1, soundSettings.volume / 100));
  const ctx = getAudioContext();
  if (!ctx || vol <= 0) return;

  const now = ctx.currentTime;
  let notes: number[];
  if (kind === 'enter') {
    notes = [523, 784, 1046];
  } else if (kind === 'backspace') {
    notes = [659, 440];
  } else if (kind === 'space') {
    notes = [330, 440];
  } else if (kind === 'shift') {
    notes = [880, 1175];
  } else if (kind === 'numpad') {
    notes = [587, 880];
  } else if (kind === 'edit') {
    notes = [700, 950];
  } else if (kind === 'symbol') {
    notes = [784, 1318];
  } else if (kind === 'functional') {
    notes = [587, 880];
  } else if (kind === 'idle') {
    notes = [440, 554];
  } else {
    notes = [659, 880, 1046];
  }

  notes.forEach((freq, idx) => {
    const t0 = now + idx * 0.04;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0.08 * vol, t0);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.1);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + 0.11);
  });
}

/**
 * Plays a harmonious pentatonic melody with one musical note per typed character/key
 * when Spacebar is pressed (or when previewed in the Effect tab).
 * Returns the number of scheduled notes.
 */
export function playSpacebarWordMelody(
  word: string,
  config?: Partial<SpacebarMelodyConfig>,
  soundSettings?: SoundSettings,
  forcePreview = false
): number {
  const cfg = mergeSpacebarMelodyConfig(config);
  if (!forcePreview && (!cfg.enabled || (soundSettings && !soundSettings.enabled))) {
    return 0;
  }
  const notes = buildSpacebarWordMelody(word, cfg.tempoMs, 24);
  if (notes.length === 0) return 0;

  const masterVol =
    Math.max(0, Math.min(1, cfg.volume / 100)) *
    (forcePreview ? 1 : soundSettings ? Math.max(0.25, Math.min(1, soundSettings.volume / 100)) : 1);
  if (masterVol <= 0.01) return 0;

  const ctx = getAudioContext();
  if (!ctx) return notes.length;

  const baseTime = ctx.currentTime + 0.01;

  for (const note of notes) {
    const start = baseTime + note.delayMs / 1000;
    const dur = note.durationMs / 1000;
    const amp = 0.2 * masterVol * note.gainScale;

    if (cfg.style === 'music_box') {
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const gain = ctx.createGain();
      const ovGain = ctx.createGain();
      osc.type = 'sine';
      overtone.type = 'sine';
      osc.frequency.setValueAtTime(note.freq, start);
      overtone.frequency.setValueAtTime(note.freq * 2, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(amp, start + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + dur + 0.08);
      ovGain.gain.setValueAtTime(amp * 0.28, start);
      ovGain.gain.exponentialRampToValueAtTime(0.0001, start + dur * 0.55);
      osc.connect(gain);
      overtone.connect(ovGain);
      gain.connect(ctx.destination);
      ovGain.connect(ctx.destination);
      osc.start(start);
      overtone.start(start);
      osc.stop(start + dur + 0.1);
      overtone.stop(start + dur * 0.6);
    } else if (cfg.style === 'kalimba') {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(note.freq * 1.015, start);
      osc.frequency.exponentialRampToValueAtTime(note.freq, start + 0.025);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(Math.min(3600, note.freq * 4), start);
      filter.frequency.exponentialRampToValueAtTime(Math.max(500, note.freq * 1.5), start + dur);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(amp * 1.25, start + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + dur + 0.06);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + dur + 0.08);
    } else if (cfg.style === 'crystal_harp') {
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      osc1.type = 'sine';
      osc2.type = 'sine';
      osc1.frequency.setValueAtTime(note.freq * 1.5, start);
      osc2.frequency.setValueAtTime(note.freq * 2, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(amp * 0.72, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + dur + 0.16);
      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);
      osc1.start(start);
      osc2.start(start);
      osc1.stop(start + dur + 0.18);
      osc2.stop(start + dur + 0.18);
    } else if (cfg.style === 'warm_marimba') {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(note.freq * 0.5 * 2, start);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1600, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(amp * 1.15, start + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + dur * 0.85);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + dur * 0.9);
    } else if (cfg.style === 'soft_piano') {
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc1.type = 'sine';
      osc2.type = 'triangle';
      osc1.frequency.setValueAtTime(note.freq, start);
      osc2.frequency.setValueAtTime(note.freq, start);
      osc2.detune.setValueAtTime(4, start);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2100, start);
      filter.frequency.exponentialRampToValueAtTime(680, start + dur + 0.1);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(amp * 0.95, start + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + dur + 0.14);
      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc1.start(start);
      osc2.start(start);
      osc1.stop(start + dur + 0.16);
      osc2.stop(start + dur + 0.16);
    } else {
      // retro_chiptune
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(note.freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(amp * 0.42, start + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + Math.min(0.14, dur * 0.7));
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + Math.min(0.16, dur * 0.75));
    }
  }

  return notes.length;
}
