export type SpacebarMelodyStyle =
  | 'music_box'
  | 'kalimba'
  | 'crystal_harp'
  | 'warm_marimba'
  | 'soft_piano'
  | 'retro_chiptune';

export interface SpacebarMelodyConfig {
  enabled: boolean;
  style: SpacebarMelodyStyle;
  tempoMs: number; // ms between notes (45..150)
  volume: number;  // 0..100
}

export interface MelodyNote {
  char: string;
  freq: number;
  delayMs: number;
  durationMs: number;
  gainScale: number;
  isFinal: boolean;
}

export const DEFAULT_SPACEBAR_MELODY_CONFIG: SpacebarMelodyConfig = {
  enabled: false,
  style: 'music_box',
  tempoMs: 78,
  volume: 75,
};

export const SPACEBAR_MELODY_STYLES: Array<{
  id: SpacebarMelodyStyle;
  label: string;
  subtitle: string;
}> = [
  { id: 'music_box', label: 'Music Box', subtitle: 'মিষ্টি ক্রিস্টাল টিউন' },
  { id: 'kalimba', label: 'Kalimba', subtitle: 'উষ্ণ থাম্ব পিয়ানো' },
  { id: 'crystal_harp', label: 'Crystal Harp', subtitle: 'হালকা হার্পের ঝংকার' },
  { id: 'warm_marimba', label: 'Marimba', subtitle: 'কোমল কাঠের সুর' },
  { id: 'soft_piano', label: 'Soft Piano', subtitle: 'মসৃণ পিয়ানো নোট' },
  { id: 'retro_chiptune', label: 'Chiptune', subtitle: 'মজাদার আর্কেড মেলোডি' },
];

// Lush 2-octave C-major pentatonic scale — every combination sounds harmonious.
export const PENTATONIC_FREQS: readonly number[] = [
  261.63, // C4
  293.66, // D4
  329.63, // E4
  392.0,  // G4
  440.0,  // A4
  523.25, // C5
  587.33, // D5
  659.25, // E5
  783.99, // G5
  880.0,  // A5
  1046.5, // C6
  1174.66,// D6
  1318.51,// E6
  1567.98,// G6
];

export function mergeSpacebarMelodyConfig(
  cfg?: Partial<SpacebarMelodyConfig>
): SpacebarMelodyConfig {
  const styleValid = SPACEBAR_MELODY_STYLES.some((s) => s.id === cfg?.style);
  const rawTempo = typeof cfg?.tempoMs === 'number' ? cfg.tempoMs : DEFAULT_SPACEBAR_MELODY_CONFIG.tempoMs;
  const rawVolume = typeof cfg?.volume === 'number' ? cfg.volume : DEFAULT_SPACEBAR_MELODY_CONFIG.volume;
  return {
    enabled: Boolean(cfg?.enabled ?? DEFAULT_SPACEBAR_MELODY_CONFIG.enabled),
    style: styleValid ? (cfg!.style as SpacebarMelodyStyle) : DEFAULT_SPACEBAR_MELODY_CONFIG.style,
    tempoMs: Math.max(45, Math.min(150, Math.round(rawTempo))),
    volume: Math.max(0, Math.min(100, Math.round(rawVolume))),
  };
}

/** Extracts the trailing typed word before cursor (ignoring trailing punctuation/whitespace). */
export function extractTrailingTypedWordForMelody(beforeText: string): string {
  if (!beforeText) return '';
  const trimmedRight = beforeText.replace(/[ \t\r\n]+$/, '');
  const match = trimmedRight.match(/([^\s\n.,!?;:()"'[\]{}।]+)$/);
  return match ? match[1] : '';
}

/** Maps a typed word into one harmonious musical note per typed character/key. */
export function buildSpacebarWordMelody(
  word: string,
  tempoMs = DEFAULT_SPACEBAR_MELODY_CONFIG.tempoMs,
  maxNotes = 24
): MelodyNote[] {
  const chars = Array.from(word.trim()).filter((ch) => !/\s/.test(ch));
  if (chars.length === 0) return [];

  const clampedTempo = Math.max(45, Math.min(150, tempoMs));
  const selected = chars.slice(-maxNotes);
  const notes: MelodyNote[] = [];

  for (let i = 0; i < selected.length; i++) {
    const ch = selected[i];
    const cp = ch.codePointAt(0) ?? 0;
    // Map character deterministically across pentatonic scale, nudging consecutive duplicates up one step
    let scaleIdx = (cp * 7 + i * 3) % PENTATONIC_FREQS.length;
    if (i > 0 && selected[i] === selected[i - 1]) {
      scaleIdx = (scaleIdx + 2) % PENTATONIC_FREQS.length;
    }
    const isFinal = i === selected.length - 1;
    // Final note settles warmly near the middle-high tonic/fifth register
    if (isFinal && selected.length >= 2 && scaleIdx < 5) {
      scaleIdx += 5;
    }

    notes.push({
      char: ch,
      freq: PENTATONIC_FREQS[scaleIdx],
      delayMs: i * clampedTempo,
      durationMs: isFinal ? 340 : Math.max(150, clampedTempo * 2.2),
      gainScale: isFinal ? 1.0 : 0.72 + (i / Math.max(1, selected.length)) * 0.2,
      isFinal,
    });
  }

  return notes;
}
