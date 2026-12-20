import React, { memo, useEffect, useMemo, useRef, useState } from 'react';
import {
  buildHopPathTimeline,
  buildSimultaneousHopTimeline,
  FishPalette,
  getKeyHopVariantPreset,
  KeyHopPoint,
  KeyHopSpeed,
  KeyHopVariantId,
  sampleHopPosition,
} from '../utils/spacebarHopEffects';
import { MiniFishSvg } from './SpacebarAquariumLayer';

export interface ActiveHopRun {
  id: number;
  points: KeyHopPoint[];
  startPoint?: KeyHopPoint | null;
  variant: KeyHopVariantId;
  speed: KeyHopSpeed;
  size: number;
  fishPalette?: FishPalette;
  fishPalettes?: FishPalette[];
  together?: boolean;
}

const HopSpriteSvg: React.FC<{
  variant: KeyHopVariantId;
  fishPalette?: FishPalette;
}> = memo(({ variant, fishPalette }) => {
  if (variant === 'football') {
    return (
      <svg viewBox="0 0 36 36" className="w-full h-full drop-shadow-[0_3px_5px_rgba(0,0,0,0.42)]">
        <defs>
          <radialGradient id="fb-grad" cx="35%" cy="30%" r="68%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="70%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#94A3B8" />
          </radialGradient>
        </defs>
        <circle cx="18" cy="18" r="15.5" fill="url(#fb-grad)" stroke="#0F172A" strokeWidth="1.4" />
        <polygon points="18,11 23.5,15 21.5,21.5 14.5,21.5 12.5,15" fill="#111827" />
        <path d="M18 11V3.5M23.5 15L30.5 12.5M21.5 21.5L26 28M14.5 21.5L10 28M12.5 15L5.5 12.5" stroke="#111827" strokeWidth="1.6" />
        <polygon points="18,2.5 22,5.5 14,5.5" fill="#111827" />
        <polygon points="32.5,14 29,11 31,18" fill="#111827" />
        <polygon points="3.5,14 7,11 5,18" fill="#111827" />
      </svg>
    );
  }

  if (variant === 'cricket') {
    return (
      <svg viewBox="0 0 36 36" className="w-full h-full drop-shadow-[0_3px_5px_rgba(0,0,0,0.45)]">
        <defs>
          <radialGradient id="ck-grad" cx="35%" cy="30%" r="68%">
            <stop offset="0%" stopColor="#F87171" />
            <stop offset="48%" stopColor="#DC2626" />
            <stop offset="100%" stopColor="#7F1D1D" />
          </radialGradient>
        </defs>
        <circle cx="18" cy="18" r="15.5" fill="url(#ck-grad)" stroke="#450A0A" strokeWidth="1.2" />
        <path d="M5 10C13 15 23 21 31 26" stroke="#FEF2F2" strokeWidth="2.4" strokeDasharray="3.2 2.2" fill="none" />
        <path d="M6.8 7.6C14.8 12.6 24.8 18.6 32.2 23.6" stroke="#FFFFFF" strokeWidth="1.1" strokeDasharray="2.2 2.6" opacity="0.88" fill="none" />
        <path d="M3.8 12.4C11.8 17.4 21.8 23.4 29.5 28.4" stroke="#FFFFFF" strokeWidth="1.1" strokeDasharray="2.2 2.6" opacity="0.88" fill="none" />
      </svg>
    );
  }

  if (variant === 'water') {
    return (
      <svg viewBox="0 0 36 36" className="w-full h-full drop-shadow-[0_3px_6px_rgba(14,165,233,0.65)]">
        <defs>
          <linearGradient id="wt-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="45%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
        </defs>
        <path
          d="M18 3C18 3 6.5 16 6.5 22.8C6.5 29 11.7 33.5 18 33.5C24.3 33.5 29.5 29 29.5 22.8C29.5 16 18 3 18 3Z"
          fill="url(#wt-grad)"
          stroke="#FFFFFF"
          strokeWidth="1.3"
        />
        <ellipse cx="13.5" cy="21.5" rx="2.6" ry="5" transform="rotate(-18 13.5 21.5)" fill="#FFFFFF" opacity="0.58" />
      </svg>
    );
  }

  if (variant === 'fire') {
    return (
      <svg viewBox="0 0 36 36" className="w-full h-full drop-shadow-[0_2px_9px_rgba(249,115,22,0.85)]">
        <path
          d="M18 2C20 8.5 29 12.2 29 21.5C29 28.4 24 33.5 18 33.5C12 33.5 7 28.4 7 21.5C7 17.5 8.8 14 11.5 11.5C11.2 14.5 13 16 14 16C13.5 11.5 16.5 7 18 2Z"
          fill="#F97316"
        />
        <path
          d="M18 11.5C19.5 15.5 24 17.8 24 23C24 26.8 21.3 29.8 18 29.8C14.7 29.8 12 26.8 12 23C12 19.8 14.8 16.2 18 11.5Z"
          fill="#FDE047"
        />
      </svg>
    );
  }

  if (variant === 'fish') {
    return (
      <MiniFishSvg
        palette={
          fishPalette ?? {
            body: '#FB923C',
            stripe: '#FFFFFF',
            fin: '#EA580C',
            kind: 'clown',
          }
        }
        className="w-full h-full drop-shadow-[0_3px_5px_rgba(2,132,199,0.55)]"
      />
    );
  }

  if (variant === 'bird') {
    return (
      <svg viewBox="0 0 38 30" className="w-full h-full drop-shadow-[0_3px_5px_rgba(14,165,233,0.45)]">
        <path d="M18 14C13 6 7 4 3 8C7 10 10 13 12 17Z" fill="#38BDF8" />
        <ellipse cx="19" cy="17.5" rx="9" ry="6.2" fill="#0EA5E9" />
        <path d="M26 15.5L35 16.5L26.5 19.5Z" fill="#FACC15" />
        <path d="M11 19L4 23L9 16Z" fill="#0284C7" />
        <path d="M16 14C20 6 24 4.5 28 7C24 9.5 21 12.5 19 16Z" fill="#7DD3FC" />
        <circle cx="24" cy="15.8" r="1.4" fill="#FFFFFF" />
        <circle cx="24.4" cy="15.8" r="0.8" fill="#0F172A" />
      </svg>
    );
  }

  if (variant === 'firework') {
    return (
      <svg viewBox="0 0 36 36" className="w-full h-full drop-shadow-[0_0_8px_rgba(232,121,249,0.9)]">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => (
          <line
            key={deg}
            x1="18"
            y1="18"
            x2={18 + Math.cos((deg * Math.PI) / 180) * 14}
            y2={18 + Math.sin((deg * Math.PI) / 180) * 14}
            stroke={idx % 2 === 0 ? '#FDE047' : '#E879F9'}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        ))}
        <circle cx="18" cy="18" r="5" fill="#FFFFFF" />
      </svg>
    );
  }

  if (variant === 'star') {
    return (
      <svg viewBox="0 0 36 36" className="w-full h-full drop-shadow-[0_0_8px_rgba(250,204,21,0.9)]">
        <polygon
          points="18,2.5 22.8,12.2 33.5,13.8 25.8,21.3 27.6,32 18,26.9 8.4,32 10.2,21.3 2.5,13.8 13.2,12.2"
          fill="#FACC15"
          stroke="#FEF9C3"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (variant === 'lightning') {
    return (
      <svg viewBox="0 0 32 36" className="w-full h-full drop-shadow-[0_0_9px_rgba(34,211,238,0.95)]">
        <polygon
          points="18.5,2 6,20.5 15.5,20.5 13,34 26,15 16.5,15"
          fill="#FEF08A"
          stroke="#22D3EE"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // butterfly
  return (
    <svg viewBox="0 0 38 32" className="w-full h-full drop-shadow-[0_2px_6px_rgba(168,85,247,0.65)]">
      <ellipse cx="11" cy="11" rx="8.2" ry="6.2" transform="rotate(-24 11 11)" fill="#C084FC" />
      <ellipse cx="27" cy="11" rx="8.2" ry="6.2" transform="rotate(24 27 11)" fill="#C084FC" />
      <ellipse cx="12.5" cy="21" rx="5.5" ry="4.5" transform="rotate(18 12.5 21)" fill="#F472B6" />
      <ellipse cx="25.5" cy="21" rx="5.5" ry="4.5" transform="rotate(-18 25.5 21)" fill="#F472B6" />
      <rect x="17.2" y="7" width="3.6" height="17" rx="1.8" fill="#312E81" />
      <circle cx="10.5" cy="10.5" r="2" fill="#FEF08A" opacity="0.85" />
      <circle cx="27.5" cy="10.5" r="2" fill="#FEF08A" opacity="0.85" />
    </svg>
  );
});

interface KeyHopTrailOverlayProps {
  run: ActiveHopRun | null;
  testId?: string;
}

export const KeyHopTrailOverlay: React.FC<KeyHopTrailOverlayProps> = memo(
  ({ run, testId = 'key-hop-trail-overlay' }) => {
    const timeline = useMemo(
      () =>
        run
          ? run.together
            ? buildSimultaneousHopTimeline(run.points, run.speed, run.startPoint)
            : buildHopPathTimeline(run.points, run.speed, run.startPoint)
          : null,
      [run]
    );
    const [elapsedMs, setElapsedMs] = useState(0);
    const activeRunIdRef = useRef<number | null>(null);

    useEffect(() => {
      if (!run || !timeline || timeline.segments.length === 0) {
        setElapsedMs(0);
        return;
      }
      activeRunIdRef.current = run.id;
      const startTs = performance.now();
      const endMs = timeline.totalDurationMs + 220;
      let rafId = 0;

      const tick = (now: number) => {
        if (activeRunIdRef.current !== run.id) return;
        const dt = now - startTs;
        setElapsedMs(dt);
        if (dt < endMs) {
          rafId = window.requestAnimationFrame(tick);
        }
      };

      setElapsedMs(0);
      rafId = window.requestAnimationFrame(tick);
      return () => {
        if (rafId) window.cancelAnimationFrame(rafId);
      };
    }, [run, timeline]);

    if (!run || !timeline || timeline.segments.length === 0) return null;
    if (elapsedMs > timeline.totalDurationMs + 210) return null;

    const preset = getKeyHopVariantPreset(run.variant);
    const fadeOut =
      elapsedMs <= timeline.totalDurationMs
        ? 1
        : Math.max(0, 1 - (elapsedMs - timeline.totalDurationMs) / 210);

    const spritePx = Math.round(
      (run.variant === 'fish' || run.variant === 'bird' || run.variant === 'butterfly' ? 30 : 24) *
        run.size
    );
    const isDirectional = run.variant === 'fish' || run.variant === 'bird';
    const isSpinning = preset.spinDegPerHop > 0;

    if (run.together) {
      const dur = Math.max(1, timeline.totalDurationMs);
      const t = Math.max(0, Math.min(1, elapsedMs / dur));
      const paletteList =
        run.fishPalettes && run.fishPalettes.length > 0
          ? run.fishPalettes
          : run.fishPalette
          ? [run.fishPalette]
          : undefined;
      const origin = run.startPoint ?? { xPct: 50, yPct: 88, label: 'space' };
      const landingAge = elapsedMs - dur;
      return (
        <div
          data-testid={testId}
          data-together="true"
          className="absolute inset-0 pointer-events-none overflow-visible z-30"
          style={{ opacity: fadeOut }}
          aria-hidden="true"
        >
          {/* Simultaneous Parabolic Dashed Arcs */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full overflow-visible"
          >
            {timeline.segments.map((seg, idx) => {
              const cx = (seg.from.xPct + seg.to.xPct) / 2;
              const cy = (seg.from.yPct + seg.to.yPct) / 2 - seg.arcHeightPct * 1.15;
              const d = `M ${seg.from.xPct} ${seg.from.yPct} Q ${cx} ${cy} ${seg.to.xPct} ${seg.to.yPct}`;
              return (
                <path
                  key={`sim-arc-${idx}`}
                  d={d}
                  fill="none"
                  stroke={preset.trailColor}
                  strokeWidth="1.4"
                  strokeDasharray="2.5 2.5"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  opacity={0.78}
                />
              );
            })}
          </svg>

          {/* Takeoff Ripple at Spacebar */}
          {elapsedMs >= 0 && elapsedMs <= 260 && (
            <span
              className="absolute rounded-full"
              style={{
                left: `${origin.xPct}%`,
                top: `${origin.yPct}%`,
                width: `${Math.round((16 + (elapsedMs / 260) * 34) * run.size)}px`,
                height: `${Math.round((16 + (elapsedMs / 260) * 34) * run.size)}px`,
                transform: 'translate(-50%, -50%)',
                border: `2px solid ${preset.primaryColor}`,
                boxShadow: `0 0 10px ${preset.glowColor}`,
                opacity: Math.max(0, 1 - elapsedMs / 260),
              }}
            />
          )}

          {/* Simultaneous Jumpers — One per typed key */}
          {timeline.segments.map((seg, idx) => {
            const arc = Math.sin(t * Math.PI) * seg.arcHeightPct;
            const xPct = seg.from.xPct + (seg.to.xPct - seg.from.xPct) * t;
            const yPct = seg.from.yPct + (seg.to.yPct - seg.from.yPct) * t - arc;
            const edgeProximity = Math.abs(t - 0.5) * 2;
            const squash = edgeProximity > 0.8 ? (edgeProximity - 0.8) * 1.1 : 0;
            const scaleX = 1 + squash * 0.22;
            const scaleY = 1 - squash * 0.18;
            const dx = seg.to.xPct - seg.from.xPct;
            const dy = seg.to.yPct - seg.from.yPct - Math.cos(t * Math.PI) * Math.PI * seg.arcHeightPct * 0.45;
            const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
            const rotDeg = isDirectional
              ? Math.max(-42, Math.min(42, angleDeg * 0.55))
              : isSpinning
              ? t * preset.spinDegPerHop
              : 0;
            const flipX = isDirectional && seg.to.xPct < seg.from.xPct;
            const itemPalette = paletteList ? paletteList[idx % paletteList.length] : undefined;

            return (
              <React.Fragment key={`sim-jump-${run.id}-${idx}`}>
                {landingAge >= 0 && landingAge <= 240 && (
                  <span
                    className="absolute rounded-full"
                    style={{
                      left: `${seg.to.xPct}%`,
                      top: `${seg.to.yPct}%`,
                      width: `${Math.round((12 + (landingAge / 240) * 24) * run.size)}px`,
                      height: `${Math.round((12 + (landingAge / 240) * 24) * run.size)}px`,
                      transform: 'translate(-50%, -50%)',
                      border: `2px solid ${preset.primaryColor}`,
                      boxShadow: `0 0 10px ${preset.glowColor}`,
                      opacity: Math.max(0, 1 - landingAge / 240),
                    }}
                  />
                )}
                <div
                  data-testid={`${testId}-jumper`}
                  style={{
                    position: 'absolute',
                    left: `${xPct}%`,
                    top: `${yPct}%`,
                    width: `${spritePx}px`,
                    height: `${spritePx}px`,
                    transform: `translate(-50%, -50%) scale(${flipX ? -scaleX : scaleX}, ${scaleY}) rotate(${flipX ? -rotDeg : rotDeg}deg)`,
                    willChange: 'transform, left, top',
                  }}
                >
                  <HopSpriteSvg variant={run.variant} fishPalette={itemPalette} />
                </div>
              </React.Fragment>
            );
          })}
        </div>
      );
    }

    const sampled = sampleHopPosition(timeline, elapsedMs);
    const rotDeg = isDirectional
      ? Math.max(-42, Math.min(42, sampled.angleDeg * 0.55))
      : isSpinning
      ? sampled.progress * preset.spinDegPerHop * Math.min(4, timeline.segments.length)
      : 0;
    const flipX = isDirectional && timeline.segments[sampled.activeSegmentIdx]
      ? timeline.segments[sampled.activeSegmentIdx].to.xPct <
        timeline.segments[sampled.activeSegmentIdx].from.xPct
      : false;

    // Build smooth fading SVG path through visited arcs
    const arcPaths: string[] = [];
    for (let i = 0; i <= sampled.activeSegmentIdx && i < timeline.segments.length; i++) {
      const seg = timeline.segments[i];
      const cx = (seg.from.xPct + seg.to.xPct) / 2;
      const cy = (seg.from.yPct + seg.to.yPct) / 2 - seg.arcHeightPct * 1.15;
      arcPaths.push(`M ${seg.from.xPct} ${seg.from.yPct} Q ${cx} ${cy} ${seg.to.xPct} ${seg.to.yPct}`);
    }

    return (
      <div
        data-testid={testId}
        className="absolute inset-0 pointer-events-none overflow-visible z-30"
        style={{ opacity: fadeOut }}
        aria-hidden="true"
      >
        {/* Parabolic Dashed Arc Trail */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full overflow-visible"
        >
          {arcPaths.map((d, idx) => (
            <path
              key={idx}
              d={d}
              fill="none"
              stroke={preset.trailColor}
              strokeWidth="1.4"
              strokeDasharray="2.5 2.5"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              opacity={idx === sampled.activeSegmentIdx ? 0.92 : 0.42}
            />
          ))}
        </svg>

        {/* Per-key Impact Splashes / Landing Rings */}
        {timeline.points.slice(0, sampled.visitedCount + 1).map((pt, idx) => {
          const hitMs =
            idx === 0
              ? 0
              : (timeline.segments[idx - 1]?.startMs ?? 0) +
                (timeline.segments[idx - 1]?.durationMs ?? 0);
          const age = elapsedMs - hitMs;
          if (age < 0 || age > 260) return null;
          const p = age / 260;
          const ringSize = Math.round((12 + p * 26) * run.size);
          return (
            <span
              key={`hit-${run.id}-${idx}`}
              className="absolute rounded-full"
              style={{
                left: `${pt.xPct}%`,
                top: `${pt.yPct}%`,
                width: `${ringSize}px`,
                height: `${ringSize}px`,
                transform: 'translate(-50%, -50%)',
                border: `2px solid ${preset.primaryColor}`,
                boxShadow: `0 0 10px ${preset.glowColor}`,
                opacity: Math.max(0, 1 - p),
              }}
            />
          );
        })}

        {/* Hopping Animated Creature / Ball */}
        <div
          style={{
            position: 'absolute',
            left: `${sampled.xPct}%`,
            top: `${sampled.yPct}%`,
            width: `${spritePx}px`,
            height: `${spritePx}px`,
            transform: `translate(-50%, -50%) scale(${flipX ? -sampled.scaleX : sampled.scaleX}, ${sampled.scaleY}) rotate(${flipX ? -rotDeg : rotDeg}deg)`,
            willChange: 'transform, left, top',
          }}
        >
          <HopSpriteSvg variant={run.variant} fishPalette={run.fishPalette} />
        </div>
      </div>
    );
  }
);
