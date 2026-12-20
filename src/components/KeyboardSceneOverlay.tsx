import React, { memo } from 'react';
import type { KeyboardSceneEffectId } from '../utils/keyboardSceneEffects';
import { MiniFishSvg } from './SpacebarAquariumLayer';

export interface ActiveKeyboardScene {
  nonce: number;
  sceneId: KeyboardSceneEffectId;
  durationMs: number;
}

interface KeyboardSceneOverlayProps {
  scene: ActiveKeyboardScene | null;
  testId?: string;
}

const FIREWORK_BURSTS = [
  { left: '18%', top: '30%', color: '#FDE047', delay: '0ms' },
  { left: '78%', top: '26%', color: '#F472B6', delay: '140ms' },
  { left: '50%', top: '42%', color: '#38BDF8', delay: '260ms' },
  { left: '32%', top: '62%', color: '#4ADE80', delay: '400ms' },
  { left: '68%', top: '58%', color: '#FB923C', delay: '520ms' },
  { left: '84%', top: '48%', color: '#C084FC', delay: '650ms' },
  { left: '16%', top: '66%', color: '#22D3EE', delay: '760ms' },
];

const FLAME_SPOTS = [
  { left: '6%', scale: 1.05, delay: '0ms', h: '76%' },
  { left: '18%', scale: 0.85, delay: '110ms', h: '62%' },
  { left: '30%', scale: 1.2, delay: '60ms', h: '88%' },
  { left: '44%', scale: 0.95, delay: '170ms', h: '70%' },
  { left: '57%', scale: 1.25, delay: '40ms', h: '92%' },
  { left: '71%', scale: 0.9, delay: '140ms', h: '68%' },
  { left: '83%', scale: 1.15, delay: '90ms', h: '84%' },
  { left: '92%', scale: 0.85, delay: '200ms', h: '58%' },
];

const RAIN_DROPS = Array.from({ length: 16 }).map((_, i) => ({
  left: `${5 + ((i * 19) % 90)}%`,
  delay: `${(i % 6) * 95}ms`,
  dur: `${520 + (i % 4) * 90}ms`,
  size: i % 3 === 0 ? 18 : 13,
}));

const CONFETTI_PIECES = Array.from({ length: 24 }).map((_, i) => {
  const colors = ['#F43F5E', '#FACC15', '#38BDF8', '#4ADE80', '#A855F7', '#FB923C'];
  return {
    left: `${4 + ((i * 17) % 92)}%`,
    color: colors[i % colors.length],
    delay: `${(i % 8) * 65}ms`,
    rot: `${(i * 47) % 360}deg`,
    w: i % 3 === 0 ? 10 : 7,
    h: i % 2 === 0 ? 5 : 8,
  };
});

export const KeyboardSceneOverlay: React.FC<KeyboardSceneOverlayProps> = memo(
  ({ scene, testId = 'keyboard-scene-overlay' }) => {
    if (!scene) return null;
    const durStyle = {
      animationDuration: `${scene.durationMs}ms`,
    } as React.CSSProperties;

    return (
      <div
        key={`${scene.nonce}-${scene.sceneId}`}
        data-testid={testId}
        data-scene-id={scene.sceneId}
        className="pointer-events-none absolute inset-0 z-[28] overflow-hidden rounded-[inherit] select-none talgol-scene-fade"
        style={durStyle}
        aria-hidden="true"
      >
        {scene.sceneId === 'pond_fish' && (
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(56,189,248,0.62) 0%, rgba(14,165,233,0.72) 52%, rgba(3,105,161,0.82) 100%)',
            }}
          >
            {/* Shimmer ripples */}
            <svg
              viewBox="0 0 240 40"
              preserveAspectRatio="none"
              className="talgol-water-wave-a absolute top-0 left-0 w-[200%] h-[28%] opacity-80"
            >
              <path
                d="M0 16 Q20 4, 40 16 T80 16 T120 16 T160 16 T200 16 T240 16 L240 0 L0 0 Z"
                fill="rgba(255,255,255,0.34)"
              />
              <path
                d="M0 18 Q20 6, 40 18 T80 18 T120 18 T160 18 T200 18 T240 18"
                fill="none"
                stroke="#E0F2FE"
                strokeWidth="2"
              />
            </svg>
            {/* Bubbles */}
            {Array.from({ length: 12 }).map((_, i) => (
              <span
                key={i}
                className="talgol-bubble-rise absolute bottom-0 rounded-full bg-white/80"
                style={{
                  left: `${6 + ((i * 15) % 88)}%`,
                  width: `${4 + (i % 3) * 3}px`,
                  height: `${4 + (i % 3) * 3}px`,
                  animationDuration: `${1.1 + (i % 4) * 0.25}s`,
                  animationDelay: `${(i % 5) * 90}ms`,
                }}
              />
            ))}
            {/* Swimming & Leaping Fish across full keyboard */}
            {[
              { top: '16%', dir: 'lr', dur: '1.5s', size: 34, palette: { body: '#FB923C', stripe: '#FFFFFF', fin: '#EA580C', kind: 'clown' as const } },
              { top: '42%', dir: 'rl', dur: '1.7s', size: 38, palette: { body: '#FACC15', stripe: '#0284C7', fin: '#FEF08A', kind: 'tang' as const } },
              { top: '68%', dir: 'lr', dur: '1.4s', size: 32, palette: { body: '#FFFFFF', stripe: '#EF4444', fin: '#FCA5A5', kind: 'koi' as const } },
              { top: '28%', dir: 'rl', dur: '1.85s', size: 28, palette: { body: '#34D399', stripe: '#A7F3D0', fin: '#059669', kind: 'minnow' as const } },
              { top: '56%', dir: 'lr', dur: '1.6s', size: 30, palette: { body: '#F472B6', stripe: '#FFFFFF', fin: '#FBCFE8', kind: 'gold' as const } },
            ].map((f, i) => (
              <span
                key={i}
                className={`${f.dir === 'lr' ? 'talgol-swim-lr' : 'talgol-swim-rl'} absolute`}
                style={{
                  top: f.top,
                  width: `${f.size}px`,
                  height: `${Math.round(f.size * 0.64)}px`,
                  animationDuration: f.dur,
                  animationDelay: `${-i * 0.2}s`,
                }}
              >
                <MiniFishSvg palette={f.palette} className="w-full h-full drop-shadow-md" />
              </span>
            ))}
            {/* Big leaping fish splash */}
            <span
              className="talgol-scene-leap absolute left-1/2 -translate-x-1/2 bottom-4"
              style={{ width: 46, height: 30 }}
            >
              <MiniFishSvg
                palette={{ body: '#F97316', stripe: '#FFFFFF', fin: '#FDE047', kind: 'clown' }}
                className="w-full h-full drop-shadow-lg"
              />
            </span>
          </div>
        )}

        {scene.sceneId === 'fireworks' && (
          <div className="absolute inset-0 bg-indigo-950/55">
            {FIREWORK_BURSTS.map((b, i) => (
              <div
                key={i}
                className="talgol-scene-firework absolute"
                style={{ left: b.left, top: b.top, animationDelay: b.delay }}
              >
                <span
                  className="block w-3 h-3 -ml-1.5 -mt-1.5 rounded-full"
                  style={{
                    backgroundColor: '#FFFFFF',
                    boxShadow: `0 0 18px 8px ${b.color}`,
                  }}
                />
                {Array.from({ length: 12 }).map((_, j) => (
                  <span
                    key={j}
                    className="talgol-scene-spark absolute top-0 left-0 w-1.5 h-5 rounded-full origin-bottom"
                    style={{
                      backgroundColor: j % 2 === 0 ? b.color : '#FFFFFF',
                      boxShadow: `0 0 8px ${b.color}`,
                      transform: `rotate(${j * 30}deg) translateY(-10px)`,
                      animationDelay: b.delay,
                    }}
                  />
                ))}
              </div>
            ))}
          </div>
        )}

        {scene.sceneId === 'fire_blaze' && (
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(249,115,22,0.08) 0%, rgba(234,88,12,0.42) 60%, rgba(185,28,28,0.72) 100%)',
            }}
          >
            {FLAME_SPOTS.map((f, i) => (
              <div
                key={i}
                className="talgol-scene-flame absolute bottom-0 -translate-x-1/2"
                style={{
                  left: f.left,
                  height: f.h,
                  width: `${42 * f.scale}px`,
                  animationDelay: f.delay,
                }}
              >
                <svg viewBox="0 0 40 72" className="w-full h-full drop-shadow-[0_0_12px_rgba(249,115,22,0.85)]">
                  <path
                    d="M20 4C28 18 38 30 38 48C38 62 30 70 20 70C10 70 2 62 2 48C2 34 10 24 14 14C16 10 18 6 20 4Z"
                    fill="#EF4444"
                    opacity="0.92"
                  />
                  <path
                    d="M20 18C26 30 32 38 32 50C32 60 27 66 20 66C13 66 8 60 8 50C8 40 14 30 20 18Z"
                    fill="#F97316"
                    opacity="0.95"
                  />
                  <path
                    d="M20 34C24 42 26 48 26 54C26 60 23 64 20 64C17 64 14 60 14 54C14 48 16 42 20 34Z"
                    fill="#FDE047"
                  />
                </svg>
              </div>
            ))}
          </div>
        )}

        {scene.sceneId === 'birds_butterflies' && (
          <div className="absolute inset-0 bg-gradient-to-b from-sky-400/35 via-sky-200/20 to-emerald-300/25">
            {[
              { emoji: '🦋', top: '18%', delay: '0ms', dir: 'lr', size: 28 },
              { emoji: '🕊️', top: '34%', delay: '120ms', dir: 'rl', size: 30 },
              { emoji: '🦜', top: '52%', delay: '80ms', dir: 'lr', size: 28 },
              { emoji: '🦋', top: '68%', delay: '220ms', dir: 'rl', size: 26 },
              { emoji: '🐦', top: '26%', delay: '280ms', dir: 'lr', size: 25 },
              { emoji: '🦋', top: '46%', delay: '360ms', dir: 'rl', size: 24 },
              { emoji: '🕊️', top: '76%', delay: '40ms', dir: 'lr', size: 26 },
            ].map((b, i) => (
              <span
                key={i}
                className={`${b.dir === 'lr' ? 'talgol-scene-fly-lr' : 'talgol-scene-fly-rl'} absolute drop-shadow-md`}
                style={{
                  top: b.top,
                  fontSize: `${b.size}px`,
                  animationDelay: b.delay,
                }}
              >
                {b.emoji}
              </span>
            ))}
          </div>
        )}

        {scene.sceneId === 'planes_rockets' && (
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/45 via-blue-950/35 to-sky-900/45">
            {[
              { emoji: '🚀', top: '22%', delay: '0ms', size: 32, trail: 'linear-gradient(90deg, transparent, rgba(251,146,60,0.85), rgba(254,240,138,0.95))' },
              { emoji: '✈️', top: '46%', delay: '150ms', size: 30, trail: 'linear-gradient(90deg, transparent, rgba(224,242,254,0.65), rgba(255,255,255,0.95))' },
              { emoji: '🛸', top: '68%', delay: '260ms', size: 28, trail: 'linear-gradient(90deg, transparent, rgba(56,189,248,0.75), rgba(168,85,247,0.9))' },
              { emoji: '🚀', top: '34%', delay: '380ms', size: 26, trail: 'linear-gradient(90deg, transparent, rgba(244,114,182,0.8), rgba(254,240,138,0.9))' },
            ].map((p, i) => (
              <div
                key={i}
                className="talgol-scene-zoom absolute flex items-center"
                style={{ top: p.top, animationDelay: p.delay }}
              >
                <span
                  className="h-1.5 w-28 rounded-full mr-[-4px]"
                  style={{ background: p.trail }}
                />
                <span
                  style={{ fontSize: `${p.size}px` }}
                  className="drop-shadow-[0_0_10px_rgba(255,255,255,0.75)] rotate-45 inline-block"
                >
                  {p.emoji}
                </span>
              </div>
            ))}
          </div>
        )}

        {scene.sceneId === 'rain_drops' && (
          <div className="absolute inset-0 bg-gradient-to-b from-slate-800/45 via-sky-900/35 to-cyan-800/45">
            {RAIN_DROPS.map((d, i) => (
              <span
                key={i}
                className="talgol-scene-raindrop absolute top-[-18px] flex flex-col items-center"
                style={{
                  left: d.left,
                  animationDelay: d.delay,
                  animationDuration: d.dur,
                }}
              >
                <svg viewBox="0 0 18 26" width={d.size} height={Math.round(d.size * 1.4)}>
                  <path
                    d="M9 1C9 1 1 11 1 17C1 21.4 4.6 25 9 25C13.4 25 17 21.4 17 17C17 11 9 1 9 1Z"
                    fill="#7DD3FC"
                    opacity="0.92"
                    stroke="#E0F2FE"
                    strokeWidth="1.2"
                  />
                  <ellipse cx="6.2" cy="15.5" rx="1.8" ry="3.2" fill="#FFFFFF" opacity="0.65" />
                </svg>
              </span>
            ))}
            {[20, 48, 76].map((leftPct, i) => (
              <span
                key={i}
                className="talgol-scene-ripple absolute bottom-4 rounded-full border-2 border-sky-200/80"
                style={{ left: `${leftPct}%`, animationDelay: `${i * 180}ms` }}
              />
            ))}
          </div>
        )}

        {scene.sceneId === 'meteors' && (
          <div className="absolute inset-0 bg-indigo-950/60">
            {[12, 34, 56, 78, 22, 64].map((leftPct, i) => (
              <div
                key={i}
                className="talgol-scene-meteor absolute -top-6"
                style={{ left: `${leftPct}%`, animationDelay: `${i * 140}ms` }}
              >
                <span className="block w-1.5 h-24 rounded-full bg-gradient-to-t from-amber-300 via-sky-300 to-transparent shadow-[0_0_14px_#FDE047]" />
                <span className="block w-3.5 h-3.5 -ml-1 -mt-2 rounded-full bg-white shadow-[0_0_18px_6px_#FACC15]" />
              </div>
            ))}
          </div>
        )}

        {scene.sceneId === 'lightning_storm' && (
          <div className="talgol-scene-lightning-bg absolute inset-0 bg-slate-950/60">
            {[22, 54, 79].map((leftPct, i) => (
              <svg
                key={i}
                viewBox="0 0 60 120"
                className="talgol-scene-bolt absolute top-0 h-full w-16 -translate-x-1/2 drop-shadow-[0_0_16px_#38BDF8]"
                style={{ left: `${leftPct}%`, animationDelay: `${i * 210}ms` }}
              >
                <path
                  d="M34 0 L18 46 L32 48 L12 96 L44 42 L30 40 Z"
                  fill="#E0F2FE"
                  stroke="#38BDF8"
                  strokeWidth="2"
                />
              </svg>
            ))}
          </div>
        )}

        {scene.sceneId === 'sakura_breeze' && (
          <div className="absolute inset-0 bg-gradient-to-br from-pink-400/25 via-rose-200/20 to-fuchsia-300/25">
            {Array.from({ length: 18 }).map((_, i) => (
              <span
                key={i}
                className="talgol-scene-petal absolute -top-6"
                style={{
                  left: `${3 + ((i * 17) % 94)}%`,
                  fontSize: `${15 + (i % 3) * 5}px`,
                  animationDelay: `${(i % 7) * 110}ms`,
                  animationDuration: `${1100 + (i % 4) * 200}ms`,
                }}
              >
                {i % 3 === 0 ? '🌺' : '🌸'}
              </span>
            ))}
          </div>
        )}

        {scene.sceneId === 'ocean_wave' && (
          <div className="absolute inset-0 overflow-hidden">
            <div
              className="talgol-scene-ocean-sweep absolute inset-y-0 -left-full w-[200%]"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(14,165,233,0.45) 30%, rgba(56,189,248,0.85) 55%, rgba(255,255,255,0.92) 64%, rgba(2,132,199,0.55) 75%, transparent 100%)',
              }}
            />
          </div>
        )}

        {scene.sceneId === 'confetti_party' && (
          <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 to-transparent">
            {CONFETTI_PIECES.map((c, i) => (
              <span
                key={i}
                className="talgol-scene-confetti absolute -top-4 rounded-[2px]"
                style={{
                  left: c.left,
                  width: `${c.w}px`,
                  height: `${c.h}px`,
                  backgroundColor: c.color,
                  animationDelay: c.delay,
                  transform: `rotate(${c.rot})`,
                }}
              />
            ))}
          </div>
        )}

        {scene.sceneId === 'aurora_sky' && (
          <div className="absolute inset-0 bg-slate-950/48 overflow-hidden">
            <div
              className="talgol-scene-aurora absolute -inset-x-1/2 -top-6 h-[130%] blur-xl opacity-85"
              style={{
                background:
                  'conic-gradient(from 120deg at 50% 50%, #10b981, #06b6d4, #6366f1, #a855f7, #ec4899, #10b981)',
              }}
            />
          </div>
        )}

        {scene.sceneId === 'snowfall' && (
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/45 via-sky-900/35 to-blue-950/45">
            {Array.from({ length: 22 }).map((_, i) => (
              <span
                key={i}
                className="talgol-scene-snow absolute -top-5 text-white drop-shadow-[0_0_6px_rgba(224,242,254,0.9)]"
                style={{
                  left: `${2 + ((i * 13) % 94)}%`,
                  fontSize: `${11 + (i % 4) * 5}px`,
                  animationDelay: `${(i % 7) * 110}ms`,
                  animationDuration: `${1150 + (i % 4) * 220}ms`,
                }}
              >
                {i % 3 === 0 ? '❄' : '•'}
              </span>
            ))}
          </div>
        )}

        {scene.sceneId === 'bubble_storm' && (
          <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/40 via-sky-500/20 to-fuchsia-400/20">
            {Array.from({ length: 18 }).map((_, i) => {
              const size = 14 + (i % 4) * 10;
              return (
                <span
                  key={i}
                  className="talgol-scene-bubble absolute -bottom-8 rounded-full border border-white/80"
                  style={{
                    left: `${3 + ((i * 17) % 92)}%`,
                    width: `${size}px`,
                    height: `${size}px`,
                    background:
                      'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.85), rgba(56,189,248,0.22) 55%, rgba(232,121,249,0.32))',
                    boxShadow: 'inset 0 0 8px rgba(255,255,255,0.65)',
                    animationDelay: `${(i % 6) * 95}ms`,
                    animationDuration: `${950 + (i % 4) * 210}ms`,
                  }}
                />
              );
            })}
          </div>
        )}

        {scene.sceneId === 'heart_shower' && (
          <div className="absolute inset-0 bg-gradient-to-b from-rose-950/35 via-pink-500/20 to-rose-400/25">
            {Array.from({ length: 18 }).map((_, i) => (
              <span
                key={i}
                className="talgol-scene-heart absolute -top-6 drop-shadow-[0_0_8px_rgba(244,63,94,0.75)]"
                style={{
                  left: `${3 + ((i * 19) % 92)}%`,
                  fontSize: `${15 + (i % 4) * 5}px`,
                  animationDelay: `${(i % 6) * 90}ms`,
                  animationDuration: `${1050 + (i % 3) * 180}ms`,
                }}
              >
                {i % 3 === 0 ? '💖' : i % 3 === 1 ? '❤️' : '💗'}
              </span>
            ))}
          </div>
        )}

        {scene.sceneId === 'galaxy_vortex' && (
          <div className="absolute inset-0 bg-slate-950/65 flex items-center justify-center overflow-hidden">
            <div
              className="talgol-scene-vortex w-[140%] aspect-square rounded-full opacity-85 blur-[1px]"
              style={{
                background:
                  'conic-gradient(from 0deg, transparent 0deg, #6366f1 40deg, #c084fc 85deg, transparent 130deg, #38bdf8 190deg, #e879f9 250deg, transparent 310deg)',
              }}
            />
            {Array.from({ length: 14 }).map((_, i) => (
              <span
                key={i}
                className="talgol-star-twinkle absolute rounded-full bg-white"
                style={{
                  left: `${8 + ((i * 23) % 84)}%`,
                  top: `${10 + ((i * 31) % 80)}%`,
                  width: `${2 + (i % 3)}px`,
                  height: `${2 + (i % 3)}px`,
                  boxShadow: '0 0 8px #FDE047',
                  animationDelay: `${i * 110}ms`,
                }}
              />
            ))}
          </div>
        )}

        {scene.sceneId === 'laser_show' && (
          <div className="absolute inset-0 bg-slate-950/70 overflow-hidden">
            {[
              { left: '12%', color: '#F43F5E', delay: '0ms', deg: '28deg' },
              { left: '34%', color: '#22D3EE', delay: '90ms', deg: '-22deg' },
              { left: '54%', color: '#4ADE80', delay: '170ms', deg: '14deg' },
              { left: '72%', color: '#E879F9', delay: '60ms', deg: '-32deg' },
              { left: '88%', color: '#FACC15', delay: '140ms', deg: '20deg' },
            ].map((beam, i) => (
              <span
                key={i}
                className="talgol-scene-laser absolute -top-6 h-[135%] w-1 origin-top"
                style={{
                  left: beam.left,
                  background: `linear-gradient(180deg, #FFFFFF 0%, ${beam.color} 45%, transparent 100%)`,
                  boxShadow: `0 0 14px 4px ${beam.color}`,
                  transform: `rotate(${beam.deg})`,
                  animationDelay: beam.delay,
                }}
              />
            ))}
            <span
              className="talgol-neon-scan absolute inset-x-0 top-1/2 h-1"
              style={{
                background: 'linear-gradient(90deg, transparent, #22D3EE, #FFFFFF, #F43F5E, transparent)',
                boxShadow: '0 0 14px #22D3EE',
              }}
            />
          </div>
        )}

        {scene.sceneId === 'golden_coins' && (
          <div className="absolute inset-0 bg-gradient-to-b from-amber-950/35 via-amber-500/15 to-yellow-900/30">
            {Array.from({ length: 18 }).map((_, i) => (
              <span
                key={i}
                className="talgol-scene-coin absolute -top-6 flex items-center justify-center rounded-full border-2 border-yellow-200 font-black text-amber-950 shadow-[0_0_12px_rgba(250,204,21,0.8)]"
                style={{
                  left: `${4 + ((i * 17) % 90)}%`,
                  width: `${18 + (i % 3) * 4}px`,
                  height: `${18 + (i % 3) * 4}px`,
                  fontSize: '10px',
                  background: 'radial-gradient(circle at 35% 30%, #FEF9C3 0%, #FACC15 55%, #B45309 100%)',
                  animationDelay: `${(i % 7) * 85}ms`,
                  animationDuration: `${950 + (i % 4) * 160}ms`,
                }}
              >
                ৳
              </span>
            ))}
          </div>
        )}

        {scene.sceneId === 'autumn_leaves' && (
          <div className="absolute inset-0 bg-gradient-to-b from-amber-950/30 via-orange-600/20 to-amber-400/25">
            {Array.from({ length: 16 }).map((_, i) => (
              <span
                key={i}
                className="talgol-scene-leaf absolute -top-6 drop-shadow-md"
                style={{
                  left: `${4 + ((i * 19) % 92)}%`,
                  fontSize: `${17 + (i % 3) * 5}px`,
                  animationDelay: `${(i % 6) * 115}ms`,
                  animationDuration: `${1150 + (i % 4) * 200}ms`,
                }}
              >
                {i % 3 === 0 ? '🍁' : i % 3 === 1 ? '🍂' : '🍃'}
              </span>
            ))}
          </div>
        )}

        {scene.sceneId === 'neon_matrix' && (
          <div className="absolute inset-0 bg-slate-950/75 overflow-hidden font-mono font-bold">
            {Array.from({ length: 14 }).map((_, i) => {
              const glyphs = '01কখগঘবাংলাতালগোল';
              const colChars = Array.from({ length: 7 })
                .map((__, r) => glyphs[(i * 3 + r * 5) % glyphs.length])
                .join('\n');
              return (
                <pre
                  key={i}
                  className="talgol-scene-matrix absolute -top-24 text-[11px] leading-[1.15] text-emerald-400 whitespace-pre drop-shadow-[0_0_8px_rgba(34,197,94,0.95)]"
                  style={{
                    left: `${2 + i * 7.1}%`,
                    animationDelay: `${(i % 5) * 130}ms`,
                    animationDuration: `${950 + (i % 4) * 180}ms`,
                  }}
                >
                  {colChars}
                </pre>
              );
            })}
          </div>
        )}
      </div>
    );
  }
);
