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

    const kind = preset.habitatKind ?? 'aquarium';
    const baseBg = `linear-gradient(180deg, ${preset.waterTop} 0%, ${preset.waterMid} 48%, ${preset.waterBottom} 100%)`;

    if (kind === 'waterfall_birds') {
      const streakCount = compact ? 9 : 16;
      const birdCount = compact ? 2 : 4;
      return (
        <div
          data-testid={compact ? undefined : 'spacebar-aquarium-layer'}
          data-habitat-kind="waterfall_birds"
          className="absolute inset-0 rounded-[inherit] overflow-hidden pointer-events-none z-[2] select-none"
          aria-hidden="true"
          style={{ background: baseBg }}
        >
          {/* Cascading Waterfall Streaks */}
          {Array.from({ length: streakCount }).map((_, idx) => {
            const leftPct = (idx * (100 / streakCount) + (idx % 2) * 1.8) % 98;
            const widthPx = idx % 3 === 0 ? 3 : 1.5;
            const dur = 0.85 + (idx % 4) * 0.28;
            const delay = -idx * 0.22;
            return (
              <span
                key={idx}
                className="talgol-waterfall-fall absolute top-0 rounded-full"
                style={{
                  left: `${leftPct}%`,
                  width: `${widthPx}px`,
                  height: '62%',
                  background:
                    idx % 2 === 0
                      ? 'linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(224,242,254,0.92) 55%, rgba(255,255,255,0.25) 100%)'
                      : 'linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(125,211,252,0.8) 60%, rgba(255,255,255,0) 100%)',
                  animationDuration: `${dur}s`,
                  animationDelay: `${delay}s`,
                }}
              />
            );
          })}
          {/* Foamy Waterfall Mist at Bottom */}
          <div
            className="talgol-mist-pulse absolute inset-x-0 bottom-0 h-[38%]"
            style={{
              background:
                'radial-gradient(ellipse at 20% 100%, rgba(255,255,255,0.75) 0%, transparent 55%), radial-gradient(ellipse at 55% 100%, rgba(224,242,254,0.7) 0%, transparent 55%), radial-gradient(ellipse at 85% 100%, rgba(255,255,255,0.72) 0%, transparent 55%)',
            }}
          />
          {/* Gliding Tiny Birds */}
          {Array.from({ length: birdCount }).map((_, idx) => {
            const topPct = 14 + (idx % 3) * 18;
            const dur = compact ? 3.2 + idx * 0.7 : 4.8 + idx * 1.1;
            const delay = -idx * 1.3;
            return (
              <svg
                key={idx}
                viewBox="0 0 24 12"
                className={`${compact ? 'talgol-bird-glide-compact' : 'talgol-bird-glide'} absolute left-0 drop-shadow-[0_1px_1px_rgba(12,74,110,0.45)]`}
                style={{
                  top: `${topPct}%`,
                  width: compact ? '14px' : '18px',
                  height: compact ? '8px' : '10px',
                  animationDuration: `${dur}s`,
                  animationDelay: `${delay}s`,
                }}
              >
                <path
                  d="M1 8 Q6 1 12 7 Q18 1 23 8"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  className="talgol-wing-flap"
                />
              </svg>
            );
          })}
          {/* Gentle Water Shimmer Top */}
          <div
            className="absolute inset-x-0 top-0 h-[20%] opacity-40"
            style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.55) 0%, transparent 100%)' }}
          />
        </div>
      );
    }

    if (kind === 'electric') {
      const sparkCount = compact ? 5 : 9;
      return (
        <div
          data-testid={compact ? undefined : 'spacebar-aquarium-layer'}
          data-habitat-kind="electric"
          className="absolute inset-0 rounded-[inherit] overflow-hidden pointer-events-none z-[2] select-none"
          aria-hidden="true"
          style={{ background: baseBg }}
        >
          {/* Ambient Electric Plasma Glow */}
          <div
            className="absolute inset-0 opacity-60"
            style={{
              background:
                'radial-gradient(ellipse at 30% 50%, rgba(34,211,238,0.42) 0%, transparent 55%), radial-gradient(ellipse at 72% 45%, rgba(129,140,248,0.38) 0%, transparent 55%)',
            }}
          />
          {/* Crackling SVG Lightning Arcs */}
          <svg viewBox="0 0 240 44" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
            <path
              d="M0 24 L28 14 L46 28 L76 10 L102 26 L132 12 L162 29 L190 11 L214 25 L240 16"
              fill="none"
              stroke="#22D3EE"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="talgol-electric-flicker"
            />
            <path
              d="M0 16 L36 30 L64 15 L94 31 L126 14 L158 28 L188 14 L220 30 L240 20"
              fill="none"
              stroke="#FEF08A"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="talgol-electric-flicker"
              style={{ animationDelay: '-0.55s', animationDuration: '0.92s' }}
            />
            {!compact && (
              <path
                d="M18 36 L58 8 L96 34 L144 6 L186 35 L224 10"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="0.9"
                strokeLinejoin="round"
                className="talgol-electric-flicker"
                style={{ animationDelay: '-0.28s', animationDuration: '1.35s' }}
              />
            )}
          </svg>
          {/* Plasma Sparks */}
          {Array.from({ length: sparkCount }).map((_, idx) => (
            <span
              key={idx}
              className="talgol-spark-pop absolute rounded-full"
              style={{
                left: `${8 + ((idx * 19) % 86)}%`,
                top: `${16 + ((idx * 23) % 68)}%`,
                width: idx % 2 === 0 ? '4px' : '3px',
                height: idx % 2 === 0 ? '4px' : '3px',
                backgroundColor: idx % 2 === 0 ? '#FEF08A' : '#67E8F9',
                boxShadow: idx % 2 === 0 ? '0 0 8px #FEF08A' : '0 0 8px #22D3EE',
                animationDelay: `${-idx * 0.19}s`,
                animationDuration: `${0.7 + (idx % 3) * 0.25}s`,
              }}
            />
          ))}
        </div>
      );
    }

    if (kind === 'neon') {
      return (
        <div
          data-testid={compact ? undefined : 'spacebar-aquarium-layer'}
          data-habitat-kind="neon"
          className="absolute inset-0 rounded-[inherit] overflow-hidden pointer-events-none z-[2] select-none"
          aria-hidden="true"
          style={{ background: baseBg }}
        >
          {/* Pulsing Synthwave Orbs */}
          <div
            className="talgol-neon-pulse-orb absolute -left-4 top-[-20%] w-20 h-20 rounded-full blur-md"
            style={{ background: 'radial-gradient(circle, rgba(232,121,249,0.78) 0%, transparent 70%)' }}
          />
          <div
            className="talgol-neon-pulse-orb absolute -right-4 bottom-[-25%] w-24 h-24 rounded-full blur-md"
            style={{
              background: 'radial-gradient(circle, rgba(34,211,238,0.72) 0%, transparent 70%)',
              animationDelay: '-1.05s',
            }}
          />
          {/* Retro Horizon Grid */}
          <svg viewBox="0 0 240 44" preserveAspectRatio="none" className="absolute inset-0 w-full h-full opacity-55">
            <line x1="0" y1="22" x2="240" y2="22" stroke="#E879F9" strokeWidth="1" />
            <line x1="0" y1="31" x2="240" y2="31" stroke="#22D3EE" strokeWidth="0.9" />
            <line x1="0" y1="38" x2="240" y2="38" stroke="#E879F9" strokeWidth="0.8" />
            {[20, 60, 100, 140, 180, 220].map((x) => (
              <line
                key={x}
                x1={120 + (x - 120) * 0.45}
                y1="16"
                x2={x}
                y2="44"
                stroke="#22D3EE"
                strokeWidth="0.7"
              />
            ))}
          </svg>
          {/* Sweeping Neon Wave Bar */}
          <div
            className="talgol-neon-scan absolute inset-y-0 left-0 w-[34%]"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(232,121,249,0.35) 40%, rgba(34,211,238,0.5) 60%, transparent 100%)',
            }}
          />
          {/* Top & Bottom Neon Rim */}
          <div className="absolute inset-x-0 top-0 h-[1.5px]" style={{ background: 'linear-gradient(90deg, #E879F9, #22D3EE, #E879F9)' }} />
          <div className="absolute inset-x-0 bottom-0 h-[1.5px]" style={{ background: 'linear-gradient(90deg, #22D3EE, #E879F9, #22D3EE)' }} />
        </div>
      );
    }

    if (kind === 'laser') {
      return (
        <div
          data-testid={compact ? undefined : 'spacebar-aquarium-layer'}
          data-habitat-kind="laser"
          className="absolute inset-0 rounded-[inherit] overflow-hidden pointer-events-none z-[2] select-none"
          aria-hidden="true"
          style={{ background: baseBg }}
        >
          {/* Diagonal Crossing Lasers */}
          <div
            className="talgol-laser-cross absolute inset-y-[-30%] left-[25%] w-[2px]"
            style={{
              background: '#F43F5E',
              boxShadow: '0 0 8px #F43F5E, 0 0 14px rgba(244,63,94,0.7)',
            }}
          />
          <div
            className="talgol-laser-cross absolute inset-y-[-30%] left-[65%] w-[2px]"
            style={{
              background: '#4ADE80',
              boxShadow: '0 0 8px #4ADE80, 0 0 14px rgba(74,222,128,0.7)',
              animationDelay: '-1.3s',
              animationDuration: '2.4s',
            }}
          />
          {!compact && (
            <div
              className="talgol-laser-cross absolute inset-y-[-30%] left-[48%] w-[1.5px]"
              style={{
                background: '#38BDF8',
                boxShadow: '0 0 7px #38BDF8',
                animationDelay: '-0.7s',
                animationDuration: '3.1s',
              }}
            />
          )}
          {/* Horizontal Sweeping Scanner Laser */}
          <div
            className="talgol-laser-beam absolute inset-x-0 top-[20%] h-[2px]"
            style={{
              background: 'linear-gradient(90deg, rgba(244,63,94,0.2) 0%, #FB7185 25%, #FFFFFF 50%, #4ADE80 75%, rgba(74,222,128,0.2) 100%)',
              boxShadow: '0 0 10px rgba(244,63,94,0.85), 0 0 6px rgba(255,255,255,0.8)',
            }}
          />
          {/* Corner Emitter Glow Dots */}
          <span className="absolute top-1 left-2 w-1.5 h-1.5 rounded-full bg-rose-400 shadow-[0_0_6px_#F43F5E]" />
          <span className="absolute bottom-1 right-2 w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#4ADE80]" />
        </div>
      );
    }

    if (kind === 'aurora') {
      const starCount = compact ? 5 : 10;
      return (
        <div
          data-testid={compact ? undefined : 'spacebar-aquarium-layer'}
          data-habitat-kind="aurora"
          className="absolute inset-0 rounded-[inherit] overflow-hidden pointer-events-none z-[2] select-none"
          aria-hidden="true"
          style={{ background: baseBg }}
        >
          <div
            className="talgol-aurora-drift absolute inset-x-[-15%] top-[-20%] h-[95%] blur-md"
            style={{
              background:
                'radial-gradient(ellipse at 30% 45%, rgba(52,211,153,0.75) 0%, transparent 55%), radial-gradient(ellipse at 70% 55%, rgba(167,139,250,0.68) 0%, transparent 52%)',
            }}
          />
          <div
            className="talgol-aurora-drift absolute inset-x-[-10%] bottom-[-25%] h-[85%] blur-sm"
            style={{
              background:
                'radial-gradient(ellipse at 52% 40%, rgba(56,189,248,0.58) 0%, transparent 58%)',
              animationDelay: '-2.1s',
            }}
          />
          {Array.from({ length: starCount }).map((_, idx) => (
            <span
              key={idx}
              className="talgol-star-twinkle absolute rounded-full bg-white"
              style={{
                left: `${6 + ((idx * 19) % 88)}%`,
                top: `${12 + ((idx * 29) % 68)}%`,
                width: idx % 3 === 0 ? '2.5px' : '1.6px',
                height: idx % 3 === 0 ? '2.5px' : '1.6px',
                animationDelay: `${-idx * 0.35}s`,
              }}
            />
          ))}
        </div>
      );
    }

    if (kind === 'sakura') {
      const petalCount = compact ? 5 : 9;
      return (
        <div
          data-testid={compact ? undefined : 'spacebar-aquarium-layer'}
          data-habitat-kind="sakura"
          className="absolute inset-0 rounded-[inherit] overflow-hidden pointer-events-none z-[2] select-none"
          aria-hidden="true"
          style={{ background: baseBg }}
        >
          {/* Soft Blush Stream Wave */}
          <svg
            viewBox="0 0 240 24"
            preserveAspectRatio="none"
            className="talgol-water-wave-a absolute top-0 left-0 w-[200%] h-[42%] opacity-65"
          >
            <path
              d="M0 10 Q25 3, 50 10 T100 10 T150 10 T200 10 T240 10 L240 0 L0 0 Z"
              fill="rgba(255,241,242,0.38)"
            />
            <path d="M0 11 Q25 4, 50 11 T100 11 T150 11 T200 11 T240 11" fill="none" stroke={preset.waveColor} strokeWidth="1.4" />
          </svg>
          {/* Drifting Sakura Petals */}
          {Array.from({ length: petalCount }).map((_, idx) => (
            <span
              key={idx}
              className="talgol-sakura-float absolute rounded-[50%_10%_50%_50%]"
              style={{
                left: `${(idx * 14) % 72}%`,
                top: `${8 + ((idx * 19) % 45)}%`,
                width: compact ? '5px' : '6.5px',
                height: compact ? '3.5px' : '4.5px',
                backgroundColor: idx % 2 === 0 ? '#FFF1F2' : '#FBCFE8',
                boxShadow: '0 0 3px rgba(244,114,182,0.55)',
                animationDelay: `${-idx * 0.55}s`,
                animationDuration: `${3.1 + (idx % 3) * 0.75}s`,
              }}
            />
          ))}
          {/* Graceful Koi/Goldfish under petals */}
          {fishSpecs.slice(0, compact ? 1 : 2).map((fish) => (
            <span
              key={fish.id}
              className={fish.direction === 'lr' ? 'talgol-swim-lr absolute' : 'talgol-swim-rl absolute'}
              style={{
                top: `${fish.topPct}%`,
                width: `${Math.round(fish.sizePx * (compact ? 0.75 : 0.92))}px`,
                height: `${Math.round(fish.sizePx * 0.58 * (compact ? 0.75 : 0.92))}px`,
                animationDuration: `${fish.durationSec + 1.2}s`,
                animationDelay: `${fish.delaySec}s`,
              }}
            >
              <MiniFishSvg palette={fish.palette} className="w-full h-full opacity-90" />
            </span>
          ))}
        </div>
      );
    }

    if (kind === 'lava') {
      const emberCount = compact ? 6 : 12;
      return (
        <div
          data-testid={compact ? undefined : 'spacebar-aquarium-layer'}
          data-habitat-kind="lava"
          className="absolute inset-0 rounded-[inherit] overflow-hidden pointer-events-none z-[2] select-none"
          aria-hidden="true"
          style={{ background: baseBg }}
        >
          {/* Molten Bottom Glow */}
          <div
            className="talgol-mist-pulse absolute inset-x-0 bottom-0 h-[48%]"
            style={{
              background:
                'radial-gradient(ellipse at 25% 100%, rgba(253,224,71,0.72) 0%, transparent 55%), radial-gradient(ellipse at 70% 100%, rgba(249,115,22,0.8) 0%, transparent 55%)',
            }}
          />
          {/* Rising Ember Sparks */}
          {Array.from({ length: emberCount }).map((_, idx) => (
            <span
              key={idx}
              className="talgol-ember-rise absolute bottom-0 rounded-full"
              style={{
                left: `${6 + ((idx * 17) % 88)}%`,
                width: idx % 3 === 0 ? '4px' : '2.6px',
                height: idx % 3 === 0 ? '4px' : '2.6px',
                backgroundColor: idx % 2 === 0 ? '#FEF08A' : '#FB923C',
                boxShadow: '0 0 6px rgba(251,146,60,0.9)',
                animationDelay: `${-idx * 0.24}s`,
                animationDuration: `${1.2 + (idx % 4) * 0.35}s`,
              }}
            />
          ))}
        </div>
      );
    }

    if (kind === 'galaxy') {
      const starCount = compact ? 7 : 15;
      return (
        <div
          data-testid={compact ? undefined : 'spacebar-aquarium-layer'}
          data-habitat-kind="galaxy"
          className="absolute inset-0 rounded-[inherit] overflow-hidden pointer-events-none z-[2] select-none"
          aria-hidden="true"
          style={{ background: baseBg }}
        >
          {/* Nebula Cloud */}
          <div
            className="talgol-aurora-drift absolute inset-0 opacity-65 blur-md"
            style={{
              background:
                'radial-gradient(ellipse at 28% 40%, rgba(192,132,252,0.68) 0%, transparent 52%), radial-gradient(ellipse at 74% 62%, rgba(56,189,248,0.52) 0%, transparent 52%)',
            }}
          />
          {/* Twinkling Stars */}
          {Array.from({ length: starCount }).map((_, idx) => (
            <span
              key={idx}
              className="talgol-star-twinkle absolute rounded-full"
              style={{
                left: `${5 + ((idx * 23) % 90)}%`,
                top: `${10 + ((idx * 31) % 78)}%`,
                width: idx % 4 === 0 ? '3px' : '1.6px',
                height: idx % 4 === 0 ? '3px' : '1.6px',
                backgroundColor: idx % 3 === 0 ? '#FEF9C3' : '#FFFFFF',
                boxShadow: idx % 4 === 0 ? '0 0 5px #FEF08A' : 'none',
                animationDelay: `${-idx * 0.29}s`,
                animationDuration: `${1.4 + (idx % 3) * 0.45}s`,
              }}
            />
          ))}
          {/* Shooting Comet */}
          <div
            className="talgol-comet-zip absolute top-[20%] left-0 h-[1.8px] w-10 rounded-full"
            style={{
              background: 'linear-gradient(90deg, rgba(255,255,255,0) 0%, #C084FC 45%, #FEF9C3 100%)',
              boxShadow: '0 0 6px #FEF08A',
            }}
          />
        </div>
      );
    }

    return (
      <div
        data-testid={compact ? undefined : 'spacebar-aquarium-layer'}
        data-habitat-kind="aquarium"
        className="absolute inset-0 rounded-[inherit] overflow-hidden pointer-events-none z-[2] select-none"
        aria-hidden="true"
        style={{ background: baseBg }}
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

