import React, { memo, useMemo } from 'react';
import {
  FishPalette,
  getSpacebarAquariumPreset,
  mergeSpacebarAquariumConfig,
  SpacebarAquariumConfig,
  SpacebarAquariumVariantId,
} from '../utils/spacebarHopEffects';

interface MiniFishSvgProps {
  palette: FishPalette;
  className?: string;
}

export const MiniFishSvg: React.FC<MiniFishSvgProps> = memo(({ palette, className = 'w-5 h-3.5' }) => {
  if (palette.kind === 'jelly') {
    return (
      <svg viewBox="0 0 28 24" className={className} aria-hidden="true">
        <path
          d="M6 12C6 6.8 9.6 3.5 14 3.5C18.4 3.5 22 6.8 22 12C22 13.3 20.8 14 19.5 14H8.5C7.2 14 6 13.3 6 12Z"
          fill={palette.body}
          opacity="0.92"
        />
        <ellipse cx="12" cy="8.5" rx="3" ry="1.8" fill={palette.fin} opacity="0.55" />
        <path
          d="M9.5 14C8.8 17 10.2 18.8 9.2 21.5M14 14C13.4 17.5 14.8 19.2 14 22.2M18.5 14C19.2 17 17.6 18.8 18.8 21.5"
          stroke={palette.stripe}
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.88"
        />
      </svg>
    );
  }

  if (palette.kind === 'dolphin') {
    return (
      <svg viewBox="0 0 38 22" className={className} aria-hidden="true">
        <path
          d="M2 12C6 11.5 9.5 10.2 13 8.8C16 4.8 18.2 3.8 19.2 4C18.8 5.8 18.5 7 18.6 7.8C23.8 7.5 28.8 9.2 33 12C34.4 12.9 35.8 13.1 36.6 13.4C35.2 14.2 33.4 14.5 31.6 14.2C27.5 16.2 21.2 16.2 15.8 14.2C11.8 14.8 8 15.2 4.5 14.6C3.1 17.2 1.2 17.8 0.8 17.2C1.2 15.6 1.8 14.2 2.2 13.1C1.3 12.2 0.8 10.5 0.6 8.8C1.2 8.4 2.5 9.2 3.5 11.2"
          fill={palette.body}
          stroke={palette.fin}
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        <path d="M13 13.5C19 14.5 25.5 14.2 30.2 12.8" stroke={palette.stripe} strokeWidth="1.6" strokeLinecap="round" opacity="0.8" fill="none" />
        <circle cx="29.5" cy="11.3" r="1.2" fill="#0F172A" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 32 20" className={className} aria-hidden="true">
      {/* Tail fin */}
      <path
        d="M9 10L2 4.2C1.4 7.5 1.4 12.5 2 15.8L9 10Z"
        fill={palette.fin}
        className="talgol-fish-tail"
      />
      {/* Dorsal & ventral fins */}
      <path d="M13 6C15.5 2.4 20 2.5 22 6.2Z" fill={palette.fin} opacity="0.9" />
      <path d="M14 13.8C16 16.5 18.8 16.4 20 13.8Z" fill={palette.fin} opacity="0.85" />
      {/* Body */}
      <ellipse cx="18.2" cy="10" rx="10.2" ry="5.8" fill={palette.body} />
      {/* Stripes / Koi patches */}
      {palette.kind === 'clown' && (
        <>
          <path d="M14.5 4.8C16 7.5 16 12.5 14.5 15.2L17 15.5C18.3 12.5 18.3 7.5 17 4.5Z" fill={palette.stripe} opacity="0.95" />
          <path d="M21 5.1C22.2 7.8 22.2 12.2 21 14.9L22.8 14.2C23.8 11.8 23.8 8.2 22.8 5.8Z" fill={palette.stripe} opacity="0.95" />
        </>
      )}
      {palette.kind === 'koi' && (
        <>
          <ellipse cx="16.5" cy="9.2" rx="3.8" ry="2.6" fill={palette.stripe} opacity="0.92" />
          <circle cx="22.8" cy="10.4" r="2" fill={palette.stripe} opacity="0.9" />
        </>
      )}
      {palette.kind === 'tang' && (
        <path d="M12.5 8.5C16.5 6.8 22 6.8 25.8 9.2" stroke={palette.stripe} strokeWidth="2.1" strokeLinecap="round" fill="none" opacity="0.85" />
      )}
      {(palette.kind === 'gold' || palette.kind === 'minnow') && (
        <ellipse cx="17.5" cy="8.5" rx="5.2" ry="2" fill={palette.stripe} opacity="0.38" />
      )}
      {/* Eye */}
      <circle cx="24.2" cy="8.8" r="1.45" fill="#FFFFFF" />
      <circle cx="24.5" cy="8.8" r="0.82" fill="#0F172A" />
    </svg>
  );
});

interface FishSpec {
  id: number;
  palette: FishPalette;
  topPct: number;
  sizePx: number;
  durationSec: number;
  delaySec: number;
  direction: 'lr' | 'rl';
}

function buildFishSpecs(
  variant: SpacebarAquariumVariantId,
  count: number
): FishSpec[] {
  const preset = getSpacebarAquariumPreset(variant);
  const specs: FishSpec[] = [];
  const lanePcts = [28, 52, 68, 40, 62];
  const durations = [5.8, 7.2, 6.4, 8.1, 5.2];
  const delays = [0, -2.4, -1.1, -4.2, -3.1];
  const sizes = [20, 17, 22, 16, 18];

  for (let i = 0; i < count; i++) {
    specs.push({
      id: i,
      palette: preset.fishPalettes[i % preset.fishPalettes.length],
      topPct: lanePcts[i % lanePcts.length],
      sizePx: sizes[i % sizes.length],
      durationSec: durations[i % durations.length],
      delaySec: delays[i % delays.length],
      direction: i % 2 === 0 ? 'lr' : 'rl',
    });
  }
  return specs;
}

interface SpacebarAquariumLayerProps {
  config?: Partial<SpacebarAquariumConfig>;
  compact?: boolean;
}

export const SpacebarAquariumLayer: React.FC<SpacebarAquariumLayerProps> = memo(
  ({ config, compact = false }) => {
    const cfg = useMemo(() => mergeSpacebarAquariumConfig(config), [config]);
    const preset = useMemo(() => getSpacebarAquariumPreset(cfg.variant), [cfg.variant]);
    const fishSpecs = useMemo(
      () => buildFishSpecs(cfg.variant, compact ? Math.min(3, cfg.fishCount) : cfg.fishCount),
      [cfg.variant, cfg.fishCount, compact]
    );
    const bubbleCount = cfg.variant === 'coral_bubbles' ? 9 : compact ? 4 : 6;

    return (
      <div
        data-testid={compact ? undefined : 'spacebar-aquarium-layer'}
        className="absolute inset-0 rounded-[inherit] overflow-hidden pointer-events-none z-[2] select-none"
        aria-hidden="true"
        style={{
          background: `linear-gradient(180deg, ${preset.waterTop} 0%, ${preset.waterMid} 48%, ${preset.waterBottom} 100%)`,
        }}
      >
        {/* Soft Sunbeam / Underwater Caustic Shimmer */}
        <div
          className="absolute inset-0 opacity-45"
          style={{
            background:
              'radial-gradient(ellipse at 25% 15%, rgba(255,255,255,0.45) 0%, transparent 55%), radial-gradient(ellipse at 75% 20%, rgba(255,255,255,0.32) 0%, transparent 50%)',
          }}
        />

        {/* Animated Water Surface Wave A */}
        <svg
          viewBox="0 0 240 24"
          preserveAspectRatio="none"
          className="talgol-water-wave-a absolute top-0 left-0 w-[200%] h-[36%] opacity-85"
        >
          <path
            d="M0 10 Q20 2, 40 10 T80 10 T120 10 T160 10 T200 10 T240 10 L240 0 L0 0 Z"
            fill="rgba(255,255,255,0.32)"
          />
          <path
            d="M0 11 Q20 4, 40 11 T80 11 T120 11 T160 11 T200 11 T240 11"
            fill="none"
            stroke={preset.waveColor}
            strokeWidth="1.6"
          />
        </svg>

        {/* Animated Water Surface Wave B (Counter-drift) */}
        <svg
          viewBox="0 0 240 24"
          preserveAspectRatio="none"
          className="talgol-water-wave-b absolute top-[6%] left-0 w-[200%] h-[30%] opacity-55"
        >
          <path
            d="M0 12 Q30 6, 60 12 T120 12 T180 12 T240 12"
            fill="none"
            stroke={preset.waveColor}
            strokeWidth="1.2"
          />
        </svg>

        {/* Tiny Rising Bubbles */}
        {Array.from({ length: bubbleCount }).map((_, idx) => {
          const leftPct = 10 + ((idx * 17) % 82);
          const size = 2.5 + (idx % 3) * 1.4;
          const dur = 2.6 + (idx % 4) * 0.65;
          const delay = -idx * 0.55;
          return (
            <span
              key={idx}
              className="talgol-bubble-rise absolute bottom-0 rounded-full"
              style={{
                left: `${leftPct}%`,
                width: `${size}px`,
                height: `${size}px`,
                backgroundColor: preset.bubbleColor,
                boxShadow: 'inset 0 -1px 1px rgba(14,165,233,0.35)',
                animationDuration: `${dur}s`,
                animationDelay: `${delay}s`,
              }}
            />
          );
        })}

        {/* Swimming Colorful Fish */}
        {fishSpecs.map((fish) => {
          const scaledW = Math.round(
            fish.sizePx * (compact ? 0.85 : 1) * (cfg.size || 1)
          );
          const scaledH = Math.round(scaledW * 0.64);
          return (
            <span
              key={fish.id}
              className={
                fish.direction === 'lr'
                  ? 'talgol-swim-lr absolute'
                  : 'talgol-swim-rl absolute'
              }
              style={{
                top: `${fish.topPct}%`,
                width: `${scaledW}px`,
                height: `${scaledH}px`,
                animationDuration: `${fish.durationSec}s`,
                animationDelay: `${fish.delaySec}s`,
              }}
            >
              <MiniFishSvg
                palette={fish.palette}
                className="w-full h-full drop-shadow-[0_1px_2px_rgba(0,0,0,0.28)]"
              />
            </span>
          );
        })}

        {/* Subtle Bottom Glass Rim Reflection */}
        <div
          className="absolute inset-x-0 bottom-0 h-[18%] opacity-40"
          style={{
            background:
              'linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.28) 100%)',
          }}
        />
      </div>
    );
  }
);
