import React from 'react';
import { PressEffectType } from '../types/keyboard';

interface KeyPressBurstOverlayProps {
  effect: PressEffectType;
  nonce: number;
  accentColor: string;
  useCustomColor?: boolean;
  glow01: number;
  sizeScale: number;
  particleCount: number;
  borderRadius?: string;
}

export const KeyPressBurstOverlay: React.FC<KeyPressBurstOverlayProps> = ({
  effect: keyPressFx,
  nonce,
  accentColor,
  useCustomColor = false,
  glow01,
  sizeScale,
  particleCount,
  borderRadius,
}) => {
  const customOr = (fallback: string) => (useCustomColor ? accentColor : fallback);

  return (
    <span
      key={nonce}
      className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-visible z-30"
      style={{ borderRadius }}
      aria-hidden="true"
    >
      {/* 1. Glass Press: Frosted diagonal glass sheen + crisp crystal rim */}
      {keyPressFx === 'glass_press' && (
        <span
          className="absolute inset-0 rounded-[inherit] overflow-hidden border border-white/85 bg-white/20 shadow-[inset_0_1px_10px_rgba(255,255,255,0.75)]"
          style={{
            borderColor: useCustomColor ? accentColor : undefined,
            boxShadow: `0 0 ${Math.round(12 * glow01)}px ${customOr('rgba(255,255,255,0.65)')}, inset 0 1px 10px rgba(255,255,255,0.75)`,
          }}
        >
          <span
            className="absolute inset-y-0 w-8 animate-talgol-fx-glass-wipe"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(255,255,255,0.95), transparent)',
            }}
          />
        </span>
      )}

      {/* 2. Jelly Bounce: Squishy mint gel blob */}
      {keyPressFx === 'jelly_bounce' && (
        <span
          className="absolute inset-[-3px] rounded-2xl border-2 animate-talgol-fx-gel-blob"
          style={{
            borderColor: customOr('#34D399'),
            background: `radial-gradient(circle, ${customOr('#10B981')}66, ${customOr('#34D399')}22)`,
            boxShadow: `0 0 ${Math.round(14 * glow01)}px ${customOr('rgba(16,185,129,0.8)')}`,
          }}
        />
      )}

      {/* 3. Rubber Pop: Elastic side stretch bars & magenta snap frame */}
      {keyPressFx === 'rubber_pop' && (
        <>
          <span
            className="absolute inset-[-2px] rounded-[inherit] border-2 animate-talgol-fx-spring-coil"
            style={{
              borderColor: customOr('#EC4899'),
              boxShadow: `0 0 ${Math.round(12 * glow01)}px ${customOr('#EC4899')}`,
            }}
          />
          <span
            className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-1.5 h-4 rounded-full animate-talgol-fx-spring-coil"
            style={{ backgroundColor: customOr('#F472B6') }}
          />
          <span
            className="absolute -right-1.5 top-1/2 -translate-y-1/2 w-1.5 h-4 rounded-full animate-talgol-fx-spring-coil"
            style={{ backgroundColor: customOr('#F472B6') }}
          />
        </>
      )}

      {/* 4. Chrome Flash: Silver-cyan metallic mirror sweep */}
      {keyPressFx === 'chrome_flash' && (
        <span
          className="absolute inset-0 rounded-[inherit] overflow-hidden border border-sky-200/90 bg-slate-200/20"
          style={{ borderColor: useCustomColor ? accentColor : undefined }}
        >
          <span
            className="absolute inset-y-0 w-9 animate-talgol-fx-chrome-sweep"
            style={{
              background: `linear-gradient(90deg, transparent, rgba(224,242,254,0.95), ${customOr('rgba(56,189,248,0.8)')}, transparent)`,
            }}
          />
        </span>
      )}

      {/* 5. Rainbow Ripple: 3 concentric rainbow rings */}
      {(keyPressFx === 'rainbow_ripple' || keyPressFx === 'color_wave') && (
        <>
          {[
            { col: customOr('#EC4899'), sz: 34, delay: '0ms' },
            { col: '#F59E0B', sz: 26, delay: '55ms' },
            { col: '#06B6D4', sz: 18, delay: '110ms' },
          ].map((rr, rI) => (
            <span
              key={rI}
              className="absolute rounded-full border-2 animate-talgol-fx-rainbow-ring"
              style={{
                width: `${Math.round(rr.sz * sizeScale)}px`,
                height: `${Math.round(rr.sz * sizeScale)}px`,
                borderColor: rr.col,
                boxShadow: `0 0 ${Math.round(9 * glow01)}px ${rr.col}`,
                animationDelay: rr.delay,
              }}
            />
          ))}
        </>
      )}

      {/* 6. Neon Glow: Inner laser pulse on tapped key */}
      {keyPressFx === 'neon_glow' && (
        <span
          className="absolute inset-[-2px] rounded-[inherit] border-2 animate-talgol-fx-sonic-ring"
          style={{
            borderColor: customOr('#22D3EE'),
            boxShadow: `0 0 ${Math.round(16 * glow01)}px ${customOr('#22D3EE')}`,
          }}
        />
      )}

      {/* 7. Magic Sparkle: Gold & violet 4-point wand sparkles */}
      {(keyPressFx === 'magic_sparkle' || keyPressFx === 'spark') && (
        <>
          {[
            { tx: '-16px', ty: '-18px', col: customOr('#FDE047'), delay: '0ms' },
            { tx: '17px', ty: '-16px', col: '#C084FC', delay: '45ms' },
            { tx: '-14px', ty: '14px', col: '#38BDF8', delay: '90ms' },
            { tx: '15px', ty: '15px', col: customOr('#FDE047'), delay: '65ms' },
            { tx: '0px', ty: '-24px', col: '#FFFFFF', delay: '30ms' },
          ].map((sp, sI) => (
            <span
              key={sI}
              className="absolute text-sm font-bold animate-talgol-fx-confetti"
              style={
                {
                  color: sp.col,
                  textShadow: `0 0 ${Math.round(9 * glow01)}px ${sp.col}`,
                  '--tx': `${Math.round(parseInt(sp.tx, 10) * sizeScale)}px`,
                  '--ty': `${Math.round(parseInt(sp.ty, 10) * sizeScale)}px`,
                  '--rot': '90deg',
                  animationDelay: sp.delay,
                } as React.CSSProperties
              }
            >
              ✦
            </span>
          ))}
        </>
      )}

      {/* 8. Liquid Splash / Aqua Splash: Cyan water droplets + ring */}
      {(keyPressFx === 'liquid_splash' || keyPressFx === 'aqua_splash') && (
        <>
          <span
            className="absolute w-8 h-8 rounded-full border-2 animate-talgol-fx-sonic-ring"
            style={{
              borderColor: customOr('#67E8F9'),
              boxShadow: `0 0 ${Math.round(10 * glow01)}px ${customOr('#06B6D4')}`,
            }}
          />
          {Array.from({ length: Math.min(8, particleCount) }).map((_, aIdx) => {
            const ang = (aIdx / Math.min(8, particleCount)) * Math.PI * 2;
            const r = 18 * sizeScale;
            return (
              <span
                key={aIdx}
                className="absolute w-2 h-2.5 rounded-full animate-talgol-fx-crystal-shard"
                style={
                  {
                    backgroundColor: customOr('#67E8F9'),
                    boxShadow: `0 0 6px ${customOr('#0EA5E9')}`,
                    '--tx': `${Math.round(Math.cos(ang) * r)}px`,
                    '--ty': `${Math.round(Math.sin(ang) * r)}px`,
                    '--rot': `${Math.round((ang * 180) / Math.PI)}deg`,
                  } as React.CSSProperties
                }
              />
            );
          })}
        </>
      )}

      {/* 9. Cartoon Pop: Comic jagged burst SVG */}
      {keyPressFx === 'cartoon_pop' && (
        <svg
          viewBox="0 0 64 64"
          className="w-12 h-12 animate-talgol-fx-comic-pop overflow-visible"
          style={{ transform: `scale(${sizeScale})` }}
        >
          <polygon
            points="32,2 38,16 54,10 47,25 62,32 46,39 52,54 36,47 32,62 27,47 11,54 17,39 2,32 17,25 10,10 26,16"
            fill="#FACC15"
            stroke="#0F172A"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <polygon
            points="32,12 36,22 46,19 41,29 51,32 41,36 45,46 35,42 32,51 28,42 18,46 22,36 13,32 22,29 18,19 28,22"
            fill={customOr('#FB7185')}
          />
        </svg>
      )}

      {/* 10. Confetti Burst / Particle Burst: Tilted party ribbons */}
      {(keyPressFx === 'confetti_burst' || keyPressFx === 'particle_burst') && (
        <>
          {Array.from({ length: particleCount }).map((_, cIdx) => {
            const angle = (cIdx / particleCount) * Math.PI * 2;
            const radius = 19 * sizeScale;
            const palette = ['#EC4899', '#10B981', '#F59E0B', '#38BDF8', '#A855F7', '#F43F5E'];
            const col =
              keyPressFx === 'confetti_burst' && !useCustomColor
                ? palette[cIdx % palette.length]
                : accentColor;
            return (
              <span
                key={cIdx}
                className={`absolute ${
                  keyPressFx === 'confetti_burst' ? 'w-2.5 h-1.5 rounded-[1px]' : 'w-2 h-2 rounded-full'
                } animate-talgol-fx-confetti`}
                style={
                  {
                    backgroundColor: col,
                    boxShadow: `0 0 ${Math.round(7 * glow01)}px ${col}`,
                    '--tx': `${Math.round(Math.cos(angle) * radius)}px`,
                    '--ty': `${Math.round(Math.sin(angle) * radius - 5)}px`,
                    '--rot': `${(cIdx * 75) % 360}deg`,
                  } as React.CSSProperties
                }
              />
            );
          })}
        </>
      )}

      {/* 11. Fire Touch / Key Blaze: Glowing ember core + rising SVG flames */}
      {(keyPressFx === 'fire_touch' || keyPressFx === 'key_blaze') && (
        <>
          <span
            className="absolute inset-0 rounded-[inherit]"
            style={{
              border: `2px solid ${customOr('#F97316')}`,
              backgroundColor: 'rgba(249, 115, 22, 0.28)',
              boxShadow: `0 0 ${Math.round(16 * glow01)}px rgba(249, 115, 22, 0.9)`,
            }}
          />
          <span className="absolute -top-4 inset-x-0 flex items-end justify-center gap-0.5">
            {[0, 1, 2].map((fIdx) => (
              <svg
                key={fIdx}
                viewBox="0 0 16 18"
                className="w-4 h-4.5 animate-talgol-blaze-flicker"
                style={{ animationDelay: `${fIdx * 45}ms` }}
              >
                <path
                  d="M8,1 C11,5 15,9 13,15 C11,17 5,17 3,15 C1,9 5,5 8,1 Z"
                  fill={customOr('#F97316')}
                />
                <path
                  d="M8,6 C10,9 11,12 10,15 C9,16 7,16 6,15 C5,12 6,9 8,6 Z"
                  fill="#FDE047"
                />
              </svg>
            ))}
          </span>
        </>
      )}

      {/* 12. Ice Touch / Frost Crystal: Frosted rim + crisp snowflake SVG */}
      {(keyPressFx === 'ice_touch' || keyPressFx === 'frost_crystal') && (
        <>
          <span
            className="absolute inset-0 rounded-[inherit]"
            style={{
              border: `1.5px solid ${customOr('#7DD3FC')}`,
              backgroundColor: 'rgba(56, 189, 248, 0.24)',
              boxShadow: `0 0 ${Math.round(15 * glow01)}px rgba(125, 211, 252, 0.9)`,
            }}
          />
          <svg
            viewBox="0 0 32 32"
            className="w-8 h-8 animate-talgol-frost-shatter"
            style={{ transform: `scale(${sizeScale})` }}
          >
            <g stroke="#E0F2FE" strokeWidth="2.2" strokeLinecap="round">
              <line x1="16" y1="3" x2="16" y2="29" />
              <line x1="3" y1="16" x2="29" y2="16" />
              <line x1="7" y1="7" x2="25" y2="25" />
              <line x1="25" y1="7" x2="7" y2="25" />
            </g>
          </svg>
        </>
      )}

      {/* 13. Heart Pop: Floating pink/crimson hearts */}
      {keyPressFx === 'heart_pop' && (
        <span className="absolute -top-2.5 inset-x-0 flex justify-center">
          {[
            { tx: '-12px', delay: '0ms', col: customOr('#F43F5E'), sz: 'text-sm' },
            { tx: '1px', delay: '50ms', col: '#EC4899', sz: 'text-xs' },
            { tx: '13px', delay: '95ms', col: '#FB7185', sz: 'text-sm' },
            { tx: '-5px', delay: '135ms', col: '#FDA4AF', sz: 'text-[10px]' },
          ].map((h, hIdx) => (
            <span
              key={hIdx}
              className={`${h.sz} font-bold animate-talgol-heart-float`}
              style={
                {
                  color: h.col,
                  '--tx': h.tx,
                  animationDelay: h.delay,
                  textShadow: '0 1px 6px rgba(244,63,94,0.65)',
                } as React.CSSProperties
              }
            >
              ♥
            </span>
          ))}
        </span>
      )}

      {/* 14. Bubble Pop: Translucent rising soap bubbles */}
      {keyPressFx === 'bubble_pop_fx' && (
        <span className="absolute -top-2 inset-x-0 flex justify-center">
          {[
            { tx: '-12px', ty: '-22px', sz: 9, delay: '0ms' },
            { tx: '3px', ty: '-28px', sz: 11, delay: '40ms' },
            { tx: '15px', ty: '-20px', sz: 8, delay: '80ms' },
          ].map((bb, bIdx) => (
            <span
              key={bIdx}
              className="absolute rounded-full border border-white/80 bg-sky-300/40 shadow-[inset_-2px_-2px_4px_rgba(255,255,255,0.6)] animate-talgol-bubble-pop-up"
              style={
                {
                  width: `${Math.round(bb.sz * sizeScale)}px`,
                  height: `${Math.round(bb.sz * sizeScale)}px`,
                  borderColor: useCustomColor ? accentColor : undefined,
                  '--tx': bb.tx,
                  '--ty': bb.ty,
                  animationDelay: bb.delay,
                } as React.CSSProperties
              }
            />
          ))}
        </span>
      )}

      {/* 15. Electric Shock: Crackling cyan-white lightning zigzag */}
      {(keyPressFx === 'electric_shock' || keyPressFx === 'circuit_pulse' || keyPressFx === 'plasma_arc') && (
        <svg
          viewBox="0 0 48 36"
          className="w-11 h-9 animate-talgol-fx-lightning overflow-visible"
          style={{ filter: `drop-shadow(0 0 ${Math.round(8 * glow01)}px ${customOr('#38BDF8')})` }}
        >
          <polyline
            points="4,18 15,8 19,21 30,6 27,24 44,14"
            fill="none"
            stroke="#E0F2FE"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points="4,18 15,8 19,21 30,6 27,24 44,14"
            fill="none"
            stroke={keyPressFx === 'circuit_pulse' ? '#22C55E' : customOr('#38BDF8')}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}

      {/* 16. Wave Press: Smooth gliding cyan ocean sine wave */}
      {keyPressFx === 'wave_press' && (
        <span className="absolute inset-0 rounded-[inherit] overflow-hidden border border-sky-400/80 bg-sky-500/20">
          <svg
            viewBox="0 0 80 28"
            preserveAspectRatio="none"
            className="w-[180%] h-full animate-talgol-fx-wave-glide"
          >
            <path
              d="M0,14 Q10,4 20,14 T40,14 T60,14 T80,14"
              fill="none"
              stroke={customOr('#38BDF8')}
              strokeWidth="3"
            />
          </svg>
        </span>
      )}

      {/* 17. Pixel Burst: Retro 8-bit square arcade pixels */}
      {(keyPressFx === 'pixel_burst' || keyPressFx === 'pixel_shatter') && (
        <>
          {[
            { tx: '-18px', ty: '-16px', c: customOr('#38BDF8') },
            { tx: '18px', ty: '-16px', c: '#A855F7' },
            { tx: '-16px', ty: '14px', c: '#10B981' },
            { tx: '16px', ty: '14px', c: '#F59E0B' },
            { tx: '0px', ty: '-22px', c: '#EC4899' },
            { tx: '0px', ty: '20px', c: '#FACC15' },
          ].map((px, pIdx) => (
            <span
              key={pIdx}
              className="absolute w-2.5 h-2.5 rounded-[1px] animate-talgol-spark"
              style={
                {
                  backgroundColor: px.c,
                  boxShadow: `0 0 6px ${px.c}`,
                  '--tx': `${Math.round(parseInt(px.tx, 10) * sizeScale)}px`,
                  '--ty': `${Math.round(parseInt(px.ty, 10) * sizeScale)}px`,
                } as React.CSSProperties
              }
            />
          ))}
        </>
      )}

      {/* 18. Star Explosion: Spinning multi-ray golden star */}
      {(keyPressFx === 'star_explosion' || keyPressFx === 'starburst') && (
        <svg
          viewBox="0 0 40 40"
          className="w-10 h-10 animate-talgol-starburst overflow-visible"
          style={{ filter: `drop-shadow(0 0 ${Math.round(9 * glow01)}px ${customOr('#FACC15')})` }}
        >
          <polygon
            points="20,2 24,14 37,14 27,22 31,35 20,27 9,35 13,22 3,14 16,14"
            fill={customOr('#FACC15')}
            stroke="#FEF08A"
            strokeWidth="1.5"
          />
        </svg>
      )}

      {/* 19. Flower Bloom: 6-petal pink/gold SVG blossom + flying petals */}
      {(keyPressFx === 'flower_bloom' || keyPressFx === 'petal_bloom') && (
        <>
          <svg viewBox="0 0 36 36" className="w-9 h-9 animate-talgol-fx-comic-pop overflow-visible">
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <ellipse
                key={deg}
                cx="18"
                cy="8"
                rx="3.8"
                ry="6"
                fill={customOr('#F472B6')}
                transform={`rotate(${deg} 18 18)`}
              />
            ))}
            <circle cx="18" cy="18" r="4.2" fill="#FACC15" />
          </svg>
          {[
            { tx: '-16px', ty: '-18px', rot: '-25deg', col: customOr('#F472B6') },
            { tx: '16px', ty: '-18px', rot: '25deg', col: '#FB7185' },
            { tx: '-8px', ty: '-25px', rot: '-10deg', col: '#FDE047' },
          ].map((pt, pIdx) => (
            <span
              key={pIdx}
              className="absolute w-2.5 h-1.5 rounded-full animate-talgol-petal-scatter"
              style={
                {
                  backgroundColor: pt.col,
                  '--tx': pt.tx,
                  '--ty': pt.ty,
                  '--rot': pt.rot,
                } as React.CSSProperties
              }
            />
          ))}
        </>
      )}

      {/* 20. Smoke Puff / Ink: Soft billowing smoke clouds */}
      {(keyPressFx === 'smoke_puff' || keyPressFx === 'ink') && (
        <>
          {[
            { tx: '-10px', ty: '-18px', sz: 14, delay: '0ms' },
            { tx: '4px', ty: '-24px', sz: 18, delay: '45ms' },
            { tx: '12px', ty: '-16px', sz: 13, delay: '85ms' },
          ].map((sm, sI) => (
            <span
              key={sI}
              className="absolute rounded-full blur-[2px] animate-talgol-fx-smoke-billow"
              style={
                {
                  width: `${Math.round(sm.sz * sizeScale)}px`,
                  height: `${Math.round(sm.sz * sizeScale)}px`,
                  backgroundColor:
                    keyPressFx === 'ink'
                      ? 'rgba(15,23,42,0.72)'
                      : useCustomColor
                      ? `${accentColor}aa`
                      : 'rgba(148,163,184,0.78)',
                  '--tx': sm.tx,
                  '--ty': sm.ty,
                  animationDelay: sm.delay,
                } as React.CSSProperties
              }
            />
          ))}
        </>
      )}

      {/* 21. 3D Flip FX: Rotating cyan-indigo holographic ring */}
      {keyPressFx === 'flip_3d_fx' && (
        <span
          className="absolute inset-[-2px] rounded-xl border-2 animate-talgol-fx-3d-flip-glow"
          style={{
            borderColor: customOr('#818CF8'),
            backgroundColor: `${customOr('#6366F1')}40`,
            boxShadow: `0 0 ${Math.round(14 * glow01)}px ${customOr('rgba(99,102,241,0.85)')}`,
          }}
        />
      )}

      {/* 22. Spring Bounce: Emerald double coil recoil */}
      {keyPressFx === 'spring_bounce' && (
        <svg viewBox="0 0 48 40" className="w-11 h-9 animate-talgol-fx-spring-coil overflow-visible">
          <path d="M8,10 Q24,1 40,10" fill="none" stroke={customOr('#10B981')} strokeWidth="3" strokeLinecap="round" />
          <path d="M10,30 Q24,39 38,30" fill="none" stroke="#34D399" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )}

      {/* 23. Magnetic Pull: Dashed magenta diamond pulling inward */}
      {keyPressFx === 'magnetic_pull' && (
        <span
          className="absolute inset-[-4px] rounded-xl border-2 border-dashed animate-talgol-fx-magnet-in"
          style={{
            borderColor: customOr('#F472B6'),
            boxShadow: `0 0 ${Math.round(11 * glow01)}px ${customOr('rgba(236,72,153,0.75)')}`,
          }}
        />
      )}

      {/* 24. Laser Flash / Laser Cross: Crimson & cyan slicing beams */}
      {(keyPressFx === 'laser_flash' || keyPressFx === 'laser_cross') && (
        <span className="absolute inset-[-4px] flex items-center justify-center animate-talgol-fx-laser-slice">
          <span
            className="absolute inset-x-0 h-[2.5px]"
            style={{ backgroundColor: customOr('#F43F5E'), boxShadow: `0 0 10px ${customOr('#F43F5E')}` }}
          />
          <span
            className="absolute inset-y-0 w-[2.5px]"
            style={{ backgroundColor: '#22D3EE', boxShadow: '0 0 10px #22D3EE' }}
          />
          <span className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_10px_#FFFFFF]" />
        </span>
      )}

      {/* 25. Golden Shine: Luxury gold halo + rotating star glints */}
      {keyPressFx === 'golden_shine' && (
        <>
          <span
            className="absolute inset-0 rounded-[inherit] border-2 border-amber-400 bg-amber-300/25"
            style={{
              borderColor: customOr('#FBBF24'),
              boxShadow: `0 0 ${Math.round(14 * glow01)}px ${customOr('#F59E0B')}`,
            }}
          />
          <svg viewBox="0 0 24 24" className="absolute -top-2 -right-2 w-6 h-6 animate-talgol-fx-gold-glint">
            <polygon points="12,1 14.5,9.5 23,12 14.5,14.5 12,23 9.5,14.5 1,12 9.5,9.5" fill="#FACC15" />
          </svg>
          <svg viewBox="0 0 24 24" className="absolute -bottom-1.5 -left-1.5 w-4 h-4 animate-talgol-fx-gold-glint">
            <polygon points="12,1 14.5,9.5 23,12 14.5,14.5 12,23 9.5,14.5 1,12 9.5,9.5" fill="#FEF08A" />
          </svg>
        </>
      )}

      {/* 26. Crystal Shatter / Prism Tile: Faceted diamond + flying prism shards */}
      {(keyPressFx === 'crystal_shatter' || keyPressFx === 'prism_tile') && (
        <>
          <span
            className="absolute w-7 h-7 border-2 rotate-45 animate-talgol-frost-shatter"
            style={{
              borderColor: customOr('#7DD3FC'),
              boxShadow: `0 0 10px ${customOr('#38BDF8')}`,
            }}
          />
          {[
            { tx: '-16px', ty: '-14px', col: customOr('#A855F7'), rot: '35deg' },
            { tx: '16px', ty: '-14px', col: '#EC4899', rot: '-40deg' },
            { tx: '-15px', ty: '14px', col: '#38BDF8', rot: '65deg' },
            { tx: '15px', ty: '14px', col: '#22D3EE', rot: '-55deg' },
          ].map((sh, sIdx) => (
            <span
              key={sIdx}
              className="absolute w-2.5 h-2.5 animate-talgol-fx-crystal-shard"
              style={
                {
                  backgroundColor: sh.col,
                  clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
                  '--tx': sh.tx,
                  '--ty': sh.ty,
                  '--rot': sh.rot,
                } as React.CSSProperties
              }
            />
          ))}
        </>
      )}

      {/* 27. Liquid Gel / Ripple: Glossy teal-emerald gel dome wobble */}
      {(keyPressFx === 'liquid_gel' || keyPressFx === 'ripple') && (
        <span
          className="absolute inset-0 rounded-full border-2 animate-talgol-fx-gel-blob"
          style={{
            borderColor: customOr('#5EEAD4'),
            background: `radial-gradient(circle at 35% 30%, rgba(255,255,255,0.6), ${customOr('#14B8A6')}59)`,
            boxShadow: `0 0 ${Math.round(12 * glow01)}px ${customOr('#14B8A6')}`,
          }}
        />
      )}

      {/* 28. Shockwave Ring / Neon Orbit: Dual sonic pressure rings */}
      {(keyPressFx === 'shockwave_ring' || keyPressFx === 'neon_orbit') && (
        <>
          <span
            className="absolute w-8 h-8 rounded-full border-2 animate-talgol-fx-sonic-ring"
            style={{
              borderColor: customOr('#C084FC'),
              boxShadow: `0 0 12px ${customOr('#A855F7')}`,
            }}
          />
          <span
            className="absolute w-6 h-6 rounded-full border-2 border-cyan-300 animate-talgol-fx-sonic-ring"
            style={{ animationDelay: '75ms', boxShadow: '0 0 10px #22D3EE' }}
          />
        </>
      )}

      {/* 29. Rainbow Trail / Aurora Prism: Sweeping multi-stripe rainbow arc */}
      {(keyPressFx === 'rainbow_trail' || keyPressFx === 'aurora_prism') && (
        <span
          className="absolute inset-[-3px] rounded-xl animate-talgol-fx-rainbow-arc"
          style={{
            background:
              'linear-gradient(125deg, rgba(244,63,94,0.55), rgba(250,204,21,0.55), rgba(16,185,129,0.55), rgba(56,189,248,0.55), rgba(168,85,247,0.55))',
            boxShadow: `0 0 ${Math.round(14 * glow01)}px ${customOr('rgba(236,72,153,0.65)')}`,
          }}
        />
      )}

      {/* 30. Emoji Burst: Joyful popping emoji burst */}
      {keyPressFx === 'emoji_burst' && (
        <>
          {[
            { tx: '-16px', ty: '-18px', emoji: '✨', delay: '0ms' },
            { tx: '0px', ty: '-25px', emoji: '😄', delay: '35ms' },
            { tx: '16px', ty: '-18px', emoji: '🎉', delay: '70ms' },
            { tx: '12px', ty: '14px', emoji: '💫', delay: '50ms' },
          ].map((em, eIdx) => (
            <span
              key={eIdx}
              className="absolute text-xs animate-talgol-fx-confetti"
              style={
                {
                  '--tx': em.tx,
                  '--ty': em.ty,
                  '--rot': '20deg',
                  animationDelay: em.delay,
                } as React.CSSProperties
              }
            >
              {em.emoji}
            </span>
          ))}
        </>
      )}

      {/* Legacy Matrix Flash */}
      {keyPressFx === 'matrix_flash' && (
        <span
          className="absolute inset-0 rounded-[inherit] border-2 border-emerald-400 bg-emerald-500/30 animate-talgol-fx-sonic-ring"
          style={{ boxShadow: '0 0 12px #10B981' }}
        />
      )}
    </span>
  );
};
