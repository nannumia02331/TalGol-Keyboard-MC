import React from 'react';
import {
  KeyboardTopShape,
  PressEffectType,
  ToolbarOutlineConfig,
  ToolbarOutlineStyle,
} from '../types/keyboard';

export interface ToolbarOutlinePresetMeta {
  id: ToolbarOutlineStyle;
  title: string;
  subtitle: string;
  dotColor: string;
  defaultPrimary: string;
  defaultSecondary: string;
}

export const TOOLBAR_OUTLINE_PRESETS: ToolbarOutlinePresetMeta[] = [
  {
    id: 'aurora_silk',
    title: 'অরোরা সিল্ক রিম',
    subtitle: 'টুলবারের উপরের প্রান্ত জুড়ে প্রবাহিত নরম অরোরা আলো ও ক্রিস্টাল শিমার',
    dotColor: '#00F5D4',
    defaultPrimary: '#00F5D4',
    defaultSecondary: '#FF3D9A',
  },
  {
    id: 'liquid_fountain',
    title: 'তরল ঝরনা ও ঢেউ',
    subtitle: 'উপর থেকে ছিটকে পড়া নীল জলধারা ও ঢেউয়ের মতো প্রবাহিত বর্ডার',
    dotColor: '#00FF9C',
    defaultPrimary: '#00D9FF',
    defaultSecondary: '#00FFA3',
  },
  {
    id: 'molten_lava',
    title: 'গলিত লাভা ও শিখা',
    subtitle: 'উত্তপ্ত সোনালি-কমলা আগুনের শিখা ও ভাসমান ফুলকির বর্ডার',
    dotColor: '#FF6B00',
    defaultPrimary: '#FFB800',
    defaultSecondary: '#FF2E00',
  },
  {
    id: 'electric_lightning',
    title: 'ইলেকট্রিক লাইটনিং',
    subtitle: 'বজ্রবিদ্যুতের নীল-বেগুনি ঝলকানি ও প্লাজমা স্পার্ক',
    dotColor: '#38BDF8',
    defaultPrimary: '#2563EB',
    defaultSecondary: '#E879F9',
  },
  {
    id: 'starlight_meteors',
    title: 'উল্কা ও স্টারলাইট',
    subtitle: 'রাতের আকাশের মতো চলমান উল্কা ও জ্বলজ্বলে তারার শিমার',
    dotColor: '#A855F7',
    defaultPrimary: '#6366F1',
    defaultSecondary: '#FDE047',
  },
  {
    id: 'cyber_pulse_rim',
    title: 'সাইবার নিয়ন পালস',
    subtitle: 'দ্রুতগতির ডুয়াল লেজার ট্রেস ও নিয়ন-পিসিবির আলো',
    dotColor: '#FF2E93',
    defaultPrimary: '#FF2E93',
    defaultSecondary: '#00F0FF',
  },
  {
    id: 'royal_gold_rim',
    title: 'রয়্যাল গোল্ড শিমার',
    subtitle: 'রাজকীয় তরল সোনা ও ক্রিস্টাল শাইন বর্ডার',
    dotColor: '#FACC15',
    defaultPrimary: '#F59E0B',
    defaultSecondary: '#FEF08A',
  },
  {
    id: 'stylish_animated',
    title: 'স্টাইলিশ অ্যানিমেটেড রিম',
    subtitle: 'মসৃণ ডুয়াল প্রিজম শিমার ও ছুটে চলা হীরক কণা বর্ডার',
    dotColor: '#EC4899',
    defaultPrimary: '#A855F7',
    defaultSecondary: '#22D3EE',
  },
  {
    id: 'water_flow',
    title: 'ওয়াটার ফ্লো (পানির প্রবাহ)',
    subtitle: 'প্রবহমান স্বচ্ছ জলতরঙ্গ ও উচ্ছ্বসিত নীল ঢেউয়ের স্রোত',
    dotColor: '#0EA5E9',
    defaultPrimary: '#0284C7',
    defaultSecondary: '#38BDF8',
  },
  {
    id: 'flower_petals',
    title: 'ফ্লাওয়ার গার্ডেন (ফুল ও পাপড়ি)',
    subtitle: 'বাতাসে দুলতে থাকা রঙিন ফুল ও ভাসমান ফুলের কুঁড়ি',
    dotColor: '#F472B6',
    defaultPrimary: '#EC4899',
    defaultSecondary: '#FDE047',
  },
  {
    id: 'bird_flew',
    title: 'বার্ড ফ্লিউ (উড়ন্ত পাখি)',
    subtitle: 'টপ বর্ডার জুড়ে ডানা মেলে উড়ে যাওয়া ছোট পাখির ঝাঁক',
    dotColor: '#38BDF8',
    defaultPrimary: '#38BDF8',
    defaultSecondary: '#F59E0B',
  },
  {
    id: 'fish_wavering',
    title: 'ফিশ ওয়েভারিং (সাঁতার কাটা মাছ)',
    subtitle: 'জলতরঙ্গের মধ্যে ঢেউ তুলে ভেসে বেড়ানো রঙিন গোল্ডফিশ',
    dotColor: '#FB923C',
    defaultPrimary: '#06B6D4',
    defaultSecondary: '#FB923C',
  },
  {
    id: 'fireworks_spark',
    title: 'আঁতশবাজি (Fireworks)',
    subtitle: 'টুলবারের প্রান্তে ঝলসে ওঠা উৎসবের বর্ণিল আতশবাজি',
    dotColor: '#FACC15',
    defaultPrimary: '#F43F5E',
    defaultSecondary: '#FACC15',
  },
  {
    id: 'butterflies_flutter',
    title: 'উড়ন্ত প্রজাপতি (Butterflies)',
    subtitle: 'ডানা ঝাপটে ছুটে চলা রঙিন প্রজাপতি ও ফুলকির সারি',
    dotColor: '#C084FC',
    defaultPrimary: '#C084FC',
    defaultSecondary: '#34D399',
  },
  {
    id: 'music_spectrum',
    title: 'মিউজিক স্পেকট্রাম (Beat EQ)',
    subtitle: 'গানের তালে ওঠানামা করা রিদমিক নিয়ন ইকুয়ালাইজার বার',
    dotColor: '#10B981',
    defaultPrimary: '#10B981',
    defaultSecondary: '#3B82F6',
  },
  {
    id: 'sakura_drift',
    title: 'সাকুরা ব্লসম (Sakura Drift)',
    subtitle: 'গোলাপি চেরি ফুলের পাপড়ির ধীর ও নান্দনিক প্রবাহ',
    dotColor: '#FDA4AF',
    defaultPrimary: '#F472B6',
    defaultSecondary: '#FECDD3',
  },
  {
    id: 'rainbow_prism_flow',
    title: 'রেইনবো প্রিজম ফ্লো',
    subtitle: 'সাতরঙা প্রিজম আলোর দ্রুত প্রবাহ ও ক্রিস্টাল বিচ্ছুরণ',
    dotColor: '#F43F5E',
    defaultPrimary: '#F43F5E',
    defaultSecondary: '#38BDF8',
  },
  {
    id: 'emerald_matrix_pulse',
    title: 'এমারেল্ড ম্যাট্রিক্স পালস',
    subtitle: 'সাইবার-সবুজ ডিজিটাল ডেটা পালস ও শিমার নোড',
    dotColor: '#10B981',
    defaultPrimary: '#10B981',
    defaultSecondary: '#34D399',
  },
  {
    id: 'cosmic_nebula_rim',
    title: 'কসমিক নেবুলা রিম',
    subtitle: 'মহাজাগতিক বেগুনি-নীল নেবুলা ও গ্রহ-তারার দ্যুতি',
    dotColor: '#A855F7',
    defaultPrimary: '#7C3AED',
    defaultSecondary: '#EC4899',
  },
  {
    id: 'cherry_heart_parade',
    title: 'ভাসমান হার্ট প্যারেড',
    subtitle: 'টপ প্রান্ত জুড়ে রঙিন হার্ট ও রোমান্টিক স্পার্কল',
    dotColor: '#FB7185',
    defaultPrimary: '#E11D48',
    defaultSecondary: '#FDA4AF',
  },
  {
    id: 'golden_dragon_spark',
    title: 'গোল্ডেন ড্রাগন স্পার্ক',
    subtitle: 'উত্তপ্ত অগ্নিগোল্ড ও উজ্জ্বল কমলা রাজকীয় আভা',
    dotColor: '#F59E0B',
    defaultPrimary: '#F59E0B',
    defaultSecondary: '#EF4444',
  },
  {
    id: 'ice_aurora_frost',
    title: 'আর্কটিক আইস ফ্রস্ট',
    subtitle: 'হিমশীতল তুষার ক্রিস্টাল ও স্নিগ্ধ গ্লেসিয়ার রিম',
    dotColor: '#7DD3FC',
    defaultPrimary: '#0284C7',
    defaultSecondary: '#E0F2FE',
  },
];

interface LiveTopOutlineProps {
  config: ToolbarOutlineConfig;
  topShape: KeyboardTopShape;
}

export const KeyboardTopOutlineEffect: React.FC<LiveTopOutlineProps> = ({
  config,
  topShape,
}) => {
  if (!config.enabled) return null;

  const preset =
    TOOLBAR_OUTLINE_PRESETS.find((p) => p.id === config.style) ??
    TOOLBAR_OUTLINE_PRESETS[0];

  const c1 = config.useCustomColors ? config.primaryColor : preset.defaultPrimary;
  const c2 = config.useCustomColors ? config.secondaryColor : preset.defaultSecondary;
  const thickness = Math.max(1, Math.min(16, config.thicknessPx || 3));
  const glowRatio = Math.max(0, Math.min(1, (config.glowIntensity ?? 78) / 100));
  const hasGlow = glowRatio > 0.01;
  const speedDur = Math.max(0.9, 4.2 / Math.max(0.4, config.speed || 1.2));
  const alpha = typeof config.alpha === 'number' ? Math.max(0.05, Math.min(1, config.alpha)) : 1;

  const radiusClass =
    topShape === 'pill_gap' ||
    topShape === 'floating_ribbon' ||
    topShape === 'twin_pods' ||
    topShape === 'notch_capsule' ||
    topShape === 'dual_toolbar_bar' ||
    topShape === 'single_dewdrop_bar'
      ? 'rounded-full'
      : topShape === 'crown_arch' || topShape === 'scallop_lace'
      ? 'rounded-t-[44px]'
      : topShape === 'stepped_terrace' || topShape === 'wave_crest'
      ? 'rounded-t-2xl'
      : topShape === 'bevel_hex' ||
        topShape === 'bracket_wing' ||
        topShape === 'cathedral_arch' ||
        topShape === 'chevron_crown' ||
        topShape === 'double_bezel'
      ? 'rounded-none'
      : topShape === 'concave_dip'
      ? 'rounded-b-xl'
      : topShape === 'rounded'
      ? 'rounded-t-[26px]'
      : 'rounded-t-md';

  const gradientStr =
    config.style === 'aurora_silk' && !config.useCustomColors
      ? 'linear-gradient(90deg, #00F5D4, #00BBF9, #7C3AED, #FF2E93, #FFE600, #00FF87, #00F5D4)'
      : config.style === 'stylish_animated' && !config.useCustomColors
      ? 'linear-gradient(90deg, #6366F1, #EC4899, #22D3EE, #A855F7, #F59E0B, #6366F1)'
      : config.style === 'water_flow' && !config.useCustomColors
      ? 'linear-gradient(90deg, #0369A1, #0EA5E9, #7DD3FC, #06B6D4, #38BDF8, #0369A1)'
      : config.style === 'flower_petals' && !config.useCustomColors
      ? 'linear-gradient(90deg, #EC4899, #F472B6, #A7F3D0, #FBBF24, #F43F5E, #EC4899)'
      : config.style === 'sakura_drift' && !config.useCustomColors
      ? 'linear-gradient(90deg, #FB7185, #F9A8D4, #FFE4E6, #F472B6, #FB7185)'
      : config.style === 'bird_flew' && !config.useCustomColors
      ? 'linear-gradient(90deg, #0EA5E9, #7DD3FC, #FDE047, #38BDF8, #0EA5E9)'
      : config.style === 'fish_wavering' && !config.useCustomColors
      ? 'linear-gradient(90deg, #06B6D4, #0EA5E9, #FB923C, #22D3EE, #06B6D4)'
      : config.style === 'fireworks_spark' && !config.useCustomColors
      ? 'linear-gradient(90deg, #F43F5E, #FACC15, #A855F7, #38BDF8, #FB923C, #F43F5E)'
      : config.style === 'butterflies_flutter' && !config.useCustomColors
      ? 'linear-gradient(90deg, #A855F7, #F472B6, #34D399, #38BDF8, #A855F7)'
      : config.style === 'music_spectrum' && !config.useCustomColors
      ? 'linear-gradient(90deg, #10B981, #06B6D4, #3B82F6, #8B5CF6, #10B981)'
      : config.style === 'molten_lava' && !config.useCustomColors
      ? 'linear-gradient(90deg, #FF3D00, #FF9100, #FFEE00, #FF6D00, #FF1744, #FF9100)'
      : config.style === 'liquid_fountain' && !config.useCustomColors
      ? 'linear-gradient(90deg, #0099FF, #00E5FF, #72F7FF, #00FFA3, #00B4D8, #00E5FF)'
      : config.style === 'royal_gold_rim' && !config.useCustomColors
      ? 'linear-gradient(90deg, #D97706, #FFB800, #FFF3B0, #FACC15, #B45309, #FFF3B0)'
      : config.style === 'cyber_pulse_rim' && !config.useCustomColors
      ? 'linear-gradient(90deg, #FF007F, #FF55B8, #00F0FF, #7000FF, #FF007F)'
      : config.style === 'rainbow_prism_flow' && !config.useCustomColors
      ? 'linear-gradient(90deg, #EF4444, #F59E0B, #10B981, #06B6D4, #3B82F6, #A855F7, #EC4899, #EF4444)'
      : config.style === 'emerald_matrix_pulse' && !config.useCustomColors
      ? 'linear-gradient(90deg, #059669, #10B981, #6EE7B7, #047857, #34D399, #059669)'
      : config.style === 'cosmic_nebula_rim' && !config.useCustomColors
      ? 'linear-gradient(90deg, #4C1D95, #7C3AED, #EC4899, #38BDF8, #6D28D9, #4C1D95)'
      : config.style === 'cherry_heart_parade' && !config.useCustomColors
      ? 'linear-gradient(90deg, #BE123C, #FB7185, #FECDD3, #F43F5E, #BE123C)'
      : config.style === 'golden_dragon_spark' && !config.useCustomColors
      ? 'linear-gradient(90deg, #B45309, #F59E0B, #FEF08A, #EF4444, #F59E0B, #B45309)'
      : config.style === 'ice_aurora_frost' && !config.useCustomColors
      ? 'linear-gradient(90deg, #0369A1, #38BDF8, #E0F2FE, #A5F3FC, #0EA5E9, #0369A1)'
      : `linear-gradient(90deg, ${c1}, ${c2}, ${c1}, ${c2})`;

  const glowSpread = Math.round((8 + thickness * 2.4) * glowRatio);

  return (
    <div
      className={`pointer-events-none absolute inset-x-0 top-0 z-30 overflow-visible ${radiusClass}`}
      style={{
        height: `${Math.max(26, thickness + 20)}px`,
        opacity: alpha,
      }}
      aria-hidden="true"
    >
      {/* Main Top Rim Strip (Crisp & Vivid Contour) */}
      <div
        className={`absolute inset-x-0 top-0 overflow-hidden ${radiusClass}`}
        style={{ height: `${Math.max(18, thickness + 12)}px` }}
      >
        <div
          className="w-full"
          style={{
            height: `${thickness}px`,
            backgroundImage: gradientStr,
            backgroundSize: '240% 100%',
            animation: `talgol-border-flow ${speedDur.toFixed(2)}s linear infinite`,
            boxShadow: hasGlow
              ? `0 0 ${glowSpread}px ${c1}, 0 2px ${Math.round(glowSpread * 0.85)}px ${c2}`
              : 'none',
            filter: 'saturate(1.22) contrast(1.12)',
            opacity: 1,
          }}
        />
        {/* Soft Downward Light Wash (0 opacity when Glow is 0%) */}
        {hasGlow && (
          <div
            className="w-full h-3.5"
            style={{
              background: `linear-gradient(180deg, ${c1}52 0%, transparent 100%)`,
              opacity: glowRatio,
            }}
          />
        )}

        {/* Cyber / Starlight Racing Streak */}
        {(config.style === 'starlight_meteors' ||
          config.style === 'cyber_pulse_rim' ||
          config.style === 'royal_gold_rim') && (
          <div
            className="absolute top-0 left-0 h-[3px] w-16 rounded-full"
            style={{
              height: `${thickness}px`,
              background: `linear-gradient(90deg, transparent, #FFFFFF, ${c2}, transparent)`,
              filter: hasGlow ? `drop-shadow(0 0 ${Math.max(2, Math.round(7 * glowRatio))}px ${c2})` : undefined,
              animation: `talgol-meteor-streak ${(speedDur * 0.85).toFixed(2)}s ease-in-out infinite`,
            }}
          />
        )}

        {/* Electric Lightning Crackle */}
        {config.style === 'electric_lightning' && (
          <svg
            viewBox="0 0 320 18"
            preserveAspectRatio="none"
            className="absolute inset-x-0 top-0 w-full h-4"
            style={{
              animation: `talgol-lightning-flash ${(speedDur * 0.65).toFixed(2)}s infinite`,
            }}
          >
            <polyline
              points="0,2 34,2 42,6 54,1 74,2 112,2 122,7 132,1 168,2 208,2 218,6 229,1 264,2 276,5 288,1 320,2"
              fill="none"
              stroke="#E0F2FE"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        )}
      </div>

      {/* Liquid Fountain Center Spout + Spraying Droplets */}
      {config.style === 'liquid_fountain' && (
        <div className="absolute left-1/2 -top-1 -translate-x-1/2 flex items-center justify-center">
          {hasGlow && (
            <span
              className="w-4 h-2.5 rounded-full blur-[2px]"
              style={{ backgroundColor: c2, opacity: glowRatio }}
            />
          )}
          {[
            { fx: '-18px', fy: '-12px', d: '0ms', col: c1 },
            { fx: '-10px', fy: '-15px', d: '160ms', col: '#E0F2FE' },
            { fx: '0px', fy: '-17px', d: '80ms', col: c2 },
            { fx: '10px', fy: '-15px', d: '240ms', col: '#E0F2FE' },
            { fx: '18px', fy: '-12px', d: '320ms', col: c1 },
            { fx: '-26px', fy: '-8px', d: '420ms', col: c2 },
            { fx: '26px', fy: '-8px', d: '500ms', col: c2 },
          ].map((drop, i) => (
            <span
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full"
              style={
                {
                  backgroundColor: drop.col,
                  boxShadow: hasGlow ? `0 0 ${Math.round(7 * glowRatio)}px ${drop.col}` : 'none',
                  '--fx': drop.fx,
                  '--fy': drop.fy,
                  animation: `talgol-fountain-spray ${Math.max(0.75, speedDur * 0.42).toFixed(2)}s ease-out infinite`,
                  animationDelay: drop.d,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      )}

      {/* Molten Lava Rising Flames & Embers Along Top Rim */}
      {config.style === 'molten_lava' && (
        <div className="absolute inset-x-3 -top-2 flex items-end justify-between">
          {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
            <div key={idx} className="relative flex items-end justify-center">
              <svg
                viewBox="0 0 20 14"
                className="w-5 h-3.5"
                style={{
                  transformOrigin: 'bottom center',
                  animation: `talgol-lava-flame-tongue ${(0.75 + (idx % 3) * 0.18).toFixed(2)}s ease-in-out infinite`,
                  animationDelay: `${idx * 110}ms`,
                  filter: hasGlow ? `drop-shadow(0 0 ${Math.round(6 * glowRatio)}px ${c1})` : undefined,
                }}
              >
                <path
                  d="M2,14 Q5,5 10,1 Q15,6 18,14 Z"
                  fill={c1}
                  opacity={0.96}
                />
                <path
                  d="M6,14 Q8,8 10,4 Q12,8 14,14 Z"
                  fill="#FFF066"
                  opacity={0.98}
                />
              </svg>
              {idx % 2 === 0 && (
                <span
                  className="absolute -top-1 w-1 h-1 rounded-full"
                  style={
                    {
                      backgroundColor: '#FFF066',
                      boxShadow: hasGlow ? `0 0 ${Math.round(6 * glowRatio)}px ${c2}` : 'none',
                      '--ex': idx % 4 === 0 ? '-6px' : '6px',
                      animation: `talgol-lava-ember ${Math.max(0.8, speedDur * 0.48).toFixed(2)}s ease-out infinite`,
                      animationDelay: `${idx * 140}ms`,
                    } as React.CSSProperties
                  }
                />
              )}
            </div>
          ))}
        </div>
      )}

      {/* Starlight Twinkles */}
      {config.style === 'starlight_meteors' && (
        <div className="absolute inset-x-4 -top-1 flex items-center justify-around">
          {[0, 1, 2, 3, 4].map((idx) => (
            <span
              key={idx}
              className="w-1.5 h-1.5 rounded-full bg-amber-200 animate-pulse"
              style={{
                boxShadow: hasGlow ? `0 0 ${Math.round(7 * glowRatio)}px ${c2}` : 'none',
                animationDelay: `${idx * 240}ms`,
              }}
            />
          ))}
        </div>
      )}

      {/* Stylish Animated Dual Shimmer Diamonds */}
      {config.style === 'stylish_animated' && (
        <div className="absolute inset-x-3 -top-1.5 flex items-center justify-between overflow-hidden">
          {[0, 1, 2, 3, 4, 5].map((idx) => (
            <span
              key={idx}
              className="w-2 h-2 rotate-45 rounded-[2px]"
              style={{
                background: idx % 2 === 0 ? c1 : c2,
                boxShadow: hasGlow ? `0 0 ${Math.round(8 * glowRatio)}px ${c2}` : 'none',
                animation: `talgol-flower-bloom-sway ${(1.3 + (idx % 3) * 0.2).toFixed(2)}s ease-in-out infinite`,
                animationDelay: `${idx * 170}ms`,
              }}
            />
          ))}
        </div>
      )}

      {/* Water Flow (Continuous Flowing Sine Wave) */}
      {config.style === 'water_flow' && (
        <div className="absolute inset-x-0 -top-1.5 h-4 overflow-hidden">
          <svg
            viewBox="0 0 640 16"
            preserveAspectRatio="none"
            className="w-[200%] h-4"
            style={{
              animation: `talgol-water-wave-glide ${(speedDur * 1.1).toFixed(2)}s linear infinite`,
              filter: hasGlow ? `drop-shadow(0 0 ${Math.round(6 * glowRatio)}px ${c2})` : undefined,
            }}
          >
            <path
              d="M0,10 Q40,2 80,10 T160,10 T240,10 T320,10 T400,10 T480,10 T560,10 T640,10"
              fill="none"
              stroke={c2}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M0,12 Q40,6 80,12 T160,12 T240,12 T320,12 T400,12 T480,12 T560,12 T640,12"
              fill="none"
              stroke="#E0F2FE"
              strokeWidth="1.4"
              opacity="0.85"
            />
          </svg>
        </div>
      )}

      {/* Flower Petals & Sakura Drift */}
      {(config.style === 'flower_petals' || config.style === 'sakura_drift') && (
        <div className="absolute inset-x-3 -top-2 flex items-center justify-between">
          {[0, 1, 2, 3, 4, 5].map((idx) => (
            <svg
              key={idx}
              viewBox="0 0 18 18"
              className="w-4 h-4"
              style={{
                animation: `talgol-flower-bloom-sway ${(1.6 + (idx % 3) * 0.25).toFixed(2)}s ease-in-out infinite`,
                animationDelay: `${idx * 190}ms`,
                filter: hasGlow ? `drop-shadow(0 0 ${Math.round(5 * glowRatio)}px ${c1})` : undefined,
              }}
            >
              {[0, 72, 144, 216, 288].map((deg) => (
                <ellipse
                  key={deg}
                  cx="9"
                  cy="4.2"
                  rx="2.3"
                  ry="3.6"
                  fill={
                    config.style === 'sakura_drift'
                      ? idx % 2 === 0
                        ? '#F9A8D4'
                        : '#FECDD3'
                      : idx % 3 === 0
                      ? '#F472B6'
                      : idx % 3 === 1
                      ? '#A78BFA'
                      : '#FB7185'
                  }
                  transform={`rotate(${deg} 9 9)`}
                />
              ))}
              <circle cx="9" cy="9" r="2.2" fill="#FDE047" />
            </svg>
          ))}
        </div>
      )}

      {/* Bird Flew (Flapping Flying Birds Across Top Rim) */}
      {config.style === 'bird_flew' && (
        <div className="absolute inset-x-0 -top-2.5 h-5 overflow-hidden">
          {[
            { delay: '0s', top: '0px', col: '#38BDF8' },
            { delay: '1.6s', top: '3px', col: '#FDE047' },
            { delay: '3.1s', top: '1px', col: '#F472B6' },
          ].map((bird, idx) => (
            <svg
              key={idx}
              viewBox="0 0 24 14"
              className="absolute left-0 w-5 h-3.5"
              style={{
                top: bird.top,
                animation: `talgol-bird-glide ${(speedDur * 1.8).toFixed(2)}s linear infinite`,
                animationDelay: bird.delay,
                filter: hasGlow ? `drop-shadow(0 0 ${Math.round(5 * glowRatio)}px ${bird.col})` : undefined,
              }}
            >
              <path
                d="M2,8 Q7,2 12,7 Q17,2 22,8"
                fill="none"
                stroke={bird.col}
                strokeWidth="2.2"
                strokeLinecap="round"
                style={{
                  transformOrigin: 'center',
                  animation: 'talgol-wing-beat 0.38s ease-in-out infinite',
                }}
              />
              <circle cx="12" cy="8.5" r="1.6" fill="#FFFFFF" />
            </svg>
          ))}
        </div>
      )}

      {/* Fish Wavering (Graceful Swimming Goldfish & Cyan Fish) */}
      {config.style === 'fish_wavering' && (
        <div className="absolute inset-x-0 -top-2 h-5 overflow-hidden">
          {[
            { delay: '0s', body: '#FB923C', fin: '#FDE047' },
            { delay: '2.2s', body: '#22D3EE', fin: '#E0F2FE' },
          ].map((fish, idx) => (
            <svg
              key={idx}
              viewBox="0 0 28 14"
              className="absolute left-0 w-6 h-3.5"
              style={{
                animation: `talgol-fish-swim-across ${(speedDur * 2.1).toFixed(2)}s ease-in-out infinite`,
                animationDelay: fish.delay,
                filter: hasGlow ? `drop-shadow(0 0 ${Math.round(5 * glowRatio)}px ${fish.body})` : undefined,
              }}
            >
              <polygon points="0,3 6,7 0,11" fill={fish.fin} />
              <ellipse cx="14" cy="7" rx="8.5" ry="4.5" fill={fish.body} />
              <circle cx="19" cy="6" r="1.1" fill="#0F172A" />
            </svg>
          ))}
        </div>
      )}

      {/* Fireworks Spark */}
      {config.style === 'fireworks_spark' && (
        <div className="absolute inset-x-4 -top-2 flex items-center justify-around">
          {[
            { col: '#FACC15', delay: '0ms' },
            { col: '#F43F5E', delay: '450ms' },
            { col: '#38BDF8', delay: '900ms' },
            { col: '#A855F7', delay: '1300ms' },
          ].map((fw, idx) => (
            <svg
              key={idx}
              viewBox="0 0 20 20"
              className="w-5 h-5"
              style={{
                animation: `talgol-firework-burst ${Math.max(1.1, speedDur * 0.55).toFixed(2)}s ease-out infinite`,
                animationDelay: fw.delay,
                filter: hasGlow ? `drop-shadow(0 0 ${Math.round(6 * glowRatio)}px ${fw.col})` : undefined,
              }}
            >
              {[0, 45, 90, 135, 180, 225, 270, 315].map((ang) => (
                <line
                  key={ang}
                  x1="10"
                  y1="10"
                  x2={10 + Math.cos((ang * Math.PI) / 180) * 8}
                  y2={10 + Math.sin((ang * Math.PI) / 180) * 8}
                  stroke={fw.col}
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              ))}
              <circle cx="10" cy="10" r="1.8" fill="#FFFFFF" />
            </svg>
          ))}
        </div>
      )}

      {/* Butterflies Flutter */}
      {config.style === 'butterflies_flutter' && (
        <div className="absolute inset-x-5 -top-2 flex items-center justify-between">
          {['#C084FC', '#34D399', '#F472B6', '#38BDF8'].map((col, idx) => (
            <svg
              key={idx}
              viewBox="0 0 20 16"
              className="w-4.5 h-3.5"
              style={{
                animation: `talgol-flower-bloom-sway ${(1.2 + idx * 0.18).toFixed(2)}s ease-in-out infinite`,
                animationDelay: `${idx * 220}ms`,
              }}
            >
              <ellipse cx="6.5" cy="7" rx="4.5" ry="5" fill={col} opacity="0.92" />
              <ellipse cx="13.5" cy="7" rx="4.5" ry="5" fill={col} opacity="0.92" />
              <rect x="9.2" y="3" width="1.6" height="9" rx="0.8" fill="#FFFFFF" />
            </svg>
          ))}
        </div>
      )}

      {/* Music Spectrum Beat EQ */}
      {config.style === 'music_spectrum' && (
        <div className="absolute inset-x-4 -top-1.5 flex items-end justify-between h-3">
          {Array.from({ length: 14 }).map((_, idx) => (
            <span
              key={idx}
              className="w-1 rounded-full origin-bottom"
              style={{
                height: '10px',
                backgroundColor: idx % 3 === 0 ? c1 : idx % 3 === 1 ? c2 : '#A855F7',
                animation: `talgol-music-eq ${(0.55 + (idx % 4) * 0.14).toFixed(2)}s ease-in-out infinite`,
                animationDelay: `${idx * 75}ms`,
              }}
            />
          ))}
        </div>
      )}

      {/* Rainbow Prism Flow */}
      {config.style === 'rainbow_prism_flow' && (
        <div className="absolute inset-x-3 -top-1.5 flex items-center justify-between">
          {['#EF4444', '#F59E0B', '#10B981', '#06B6D4', '#3B82F6', '#A855F7', '#EC4899'].map((col, idx) => (
            <span
              key={col}
              className="w-2 h-2 rounded-full animate-pulse"
              style={{
                backgroundColor: col,
                boxShadow: hasGlow ? `0 0 ${Math.round(8 * glowRatio)}px ${col}` : 'none',
                animationDelay: `${idx * 120}ms`,
              }}
            />
          ))}
        </div>
      )}

      {/* Emerald Matrix Pulse */}
      {config.style === 'emerald_matrix_pulse' && (
        <div className="absolute inset-x-3 -top-1 flex items-center justify-between">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => (
            <span
              key={idx}
              className="w-1.5 h-2 rounded-sm animate-pulse"
              style={{
                backgroundColor: idx % 2 === 0 ? '#10B981' : '#6EE7B7',
                boxShadow: hasGlow ? `0 0 ${Math.round(7 * glowRatio)}px #10B981` : 'none',
                animationDelay: `${idx * 110}ms`,
              }}
            />
          ))}
        </div>
      )}

      {/* Cosmic Nebula Rim */}
      {config.style === 'cosmic_nebula_rim' && (
        <div className="absolute inset-x-4 -top-2 flex items-center justify-between">
          {[0, 1, 2, 3, 4].map((idx) => (
            <span
              key={idx}
              className="text-[10px] leading-none animate-pulse"
              style={{
                color: idx % 2 === 0 ? '#FDE047' : '#E879F9',
                textShadow: hasGlow ? `0 0 ${Math.round(8 * glowRatio)}px #A855F7` : 'none',
                animationDelay: `${idx * 200}ms`,
              }}
            >
              {idx === 2 ? '🪐' : '✦'}
            </span>
          ))}
        </div>
      )}

      {/* Cherry Heart Parade */}
      {config.style === 'cherry_heart_parade' && (
        <div className="absolute inset-x-4 -top-2 flex items-center justify-between">
          {[0, 1, 2, 3, 4, 5].map((idx) => (
            <span
              key={idx}
              className="text-[11px] leading-none"
              style={{
                color: idx % 2 === 0 ? '#FB7185' : '#FECDD3',
                animation: `talgol-flower-bloom-sway ${(1.4 + (idx % 3) * 0.2).toFixed(2)}s ease-in-out infinite`,
                animationDelay: `${idx * 160}ms`,
                filter: hasGlow ? `drop-shadow(0 0 ${Math.round(5 * glowRatio)}px #F43F5E)` : undefined,
              }}
            >
              ♥
            </span>
          ))}
        </div>
      )}

      {/* Golden Dragon Spark */}
      {config.style === 'golden_dragon_spark' && (
        <div className="absolute inset-x-3 -top-2 flex items-end justify-between">
          {[0, 1, 2, 3, 4, 5].map((idx) => (
            <span
              key={idx}
              className="w-2 h-2 rotate-45 rounded-[2px]"
              style={{
                background: idx % 2 === 0 ? '#FACC15' : '#EF4444',
                boxShadow: hasGlow ? `0 0 ${Math.round(9 * glowRatio)}px #F59E0B` : 'none',
                animation: `talgol-lava-flame-tongue ${(0.8 + (idx % 3) * 0.16).toFixed(2)}s ease-in-out infinite`,
                animationDelay: `${idx * 130}ms`,
              }}
            />
          ))}
        </div>
      )}

      {/* Ice Aurora Frost */}
      {config.style === 'ice_aurora_frost' && (
        <div className="absolute inset-x-4 -top-2 flex items-center justify-between">
          {[0, 1, 2, 3, 4, 5].map((idx) => (
            <span
              key={idx}
              className="text-[10px] text-sky-100 leading-none animate-pulse"
              style={{
                textShadow: hasGlow ? `0 0 ${Math.round(7 * glowRatio)}px #38BDF8` : 'none',
                animationDelay: `${idx * 180}ms`,
              }}
            >
              ❄
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export const KeyPressEffectThumbnail: React.FC<{ type: PressEffectType }> = ({
  type,
}) => {
  const darkBg = [
    'neon_glow',
    'electric_shock',
    'laser_flash',
    'fire_touch',
    'key_blaze',
    'magic_sparkle',
    'star_explosion',
    'starburst',
    'pixel_burst',
    'pixel_shatter',
    'flip_3d_fx',
    'shockwave_ring',
    'neon_orbit',
    'matrix_flash',
  ].includes(type);

  const keyBg =
    type === 'glass_press'
      ? 'rgba(255,255,255,0.58)'
      : type === 'chrome_flash'
      ? '#E2E8F0'
      : type === 'golden_shine'
      ? '#FEF3C7'
      : type === 'cartoon_pop'
      ? '#FEF08A'
      : type === 'jelly_bounce'
      ? '#D1FAE5'
      : type === 'liquid_gel'
      ? '#A7F3D0'
      : darkBg
      ? '#1E293B'
      : '#FFFFFF';

  const keyStroke = darkBg ? '#475569' : type === 'cartoon_pop' ? '#0F172A' : '#CBD5E1';
  const keyText = darkBg ? '#F8FAFC' : '#0F172A';

  return (
    <svg
      viewBox="0 0 132 76"
      className={`w-full h-16 rounded-xl border overflow-hidden ${
        darkBg ? 'bg-slate-900 border-slate-700' : 'bg-slate-100/90 border-slate-200/80'
      }`}
    >
      {/* Background aura for wave / rainbow / fire / aurora */}
      {(type === 'rainbow_ripple' || type === 'color_wave') && (
        <>
          <circle cx="62" cy="30" r="34" fill="none" stroke="#EC4899" strokeWidth="2.5" opacity="0.65" />
          <circle cx="62" cy="30" r="24" fill="none" stroke="#F59E0B" strokeWidth="2.5" opacity="0.8" />
          <circle cx="62" cy="30" r="14" fill="none" stroke="#06B6D4" strokeWidth="2.5" opacity="0.9" />
        </>
      )}
      {type === 'rainbow_trail' && (
        <>
          <path d="M12,56 Q56,12 118,22" fill="none" stroke="#F43F5E" strokeWidth="4" opacity="0.7" strokeLinecap="round" />
          <path d="M14,61 Q58,17 120,27" fill="none" stroke="#FACC15" strokeWidth="3.5" opacity="0.8" strokeLinecap="round" />
          <path d="M16,66 Q60,22 122,32" fill="none" stroke="#06B6D4" strokeWidth="3" opacity="0.85" strokeLinecap="round" />
        </>
      )}
      {type === 'wave_press' && (
        <path d="M0,44 Q22,26 44,44 T88,44 T132,44 L132,76 L0,76 Z" fill="#0EA5E9" opacity="0.28" />
      )}

      {/* Row 1 Keys */}
      {[
        { x: 12, label: 'q' },
        { x: 48, label: 'w' },
        { x: 84, label: 'e' },
      ].map((item, idx) => {
        const isCenter = idx === 1;
        const wRect = isCenter && type === 'jelly_bounce' ? 32 : isCenter && type === 'rubber_pop' ? 24 : 28;
        const hRect = isCenter && type === 'jelly_bounce' ? 24 : isCenter && type === 'rubber_pop' ? 32 : 28;
        const rx =
          type === 'liquid_gel' && isCenter
            ? 14
            : type === 'rubber_pop' && isCenter
            ? 11
            : 7;
        return (
          <g key={item.label}>
            {isCenter && type === 'neon_glow' && (
              <rect x={item.x - 3} y={13} width={34} height={34} rx={9} fill="none" stroke="#22D3EE" strokeWidth="2.8" />
            )}
            {isCenter && type === 'magnetic_pull' && (
              <rect x={item.x - 5} y={11} width={38} height={38} rx={10} fill="none" stroke="#EC4899" strokeWidth="1.8" strokeDasharray="4 3" />
            )}
            <rect
              x={item.x + (28 - wRect) / 2}
              y={16 + (28 - hRect) / 2}
              width={wRect}
              height={hRect}
              rx={rx}
              fill={
                isCenter && type === 'neon_glow'
                  ? '#0F172A'
                  : isCenter && type === 'flip_3d_fx'
                  ? '#4F46E5'
                  : keyBg
              }
              stroke={
                isCenter && type === 'cartoon_pop'
                  ? '#0F172A'
                  : isCenter && type === 'golden_shine'
                  ? '#F59E0B'
                  : keyStroke
              }
              strokeWidth={isCenter && type === 'cartoon_pop' ? 2.2 : 1.2}
            />
            <text
              x={item.x + 14}
              y={34}
              textAnchor="middle"
              fontSize="13"
              fontWeight="700"
              fill={isCenter && type === 'flip_3d_fx' ? '#FFFFFF' : keyText}
            >
              {item.label}
            </text>
          </g>
        );
      })}

      {/* Row 2 keys */}
      {[2, 38, 74, 110].map((xPos, i) => (
        <rect key={i} x={xPos} y={52} width={28} height={22} rx={6} fill={keyBg} stroke={keyStroke} strokeWidth={1} />
      ))}

      {/* Distinct Overlays per Effect */}
      {type === 'glass_press' && (
        <polygon points="44,12 62,12 52,48 36,48" fill="#FFFFFF" opacity="0.72" />
      )}
      {type === 'chrome_flash' && (
        <polygon points="52,14 66,14 54,46 42,46" fill="#38BDF8" opacity="0.55" />
      )}
      {type === 'golden_shine' && (
        <g fill="#F59E0B">
          <polygon points="48,10 51,16 57,18 51,20 48,26 45,20 39,18 45,16" />
          <circle cx="80" cy="40" r="3" fill="#FACC15" />
        </g>
      )}
      {(type === 'fire_touch' || type === 'key_blaze') && (
        <g>
          <path d="M46,24 Q54,2 62,16 Q68,0 74,18 Q78,8 82,24 Z" fill="#F97316" />
          <path d="M52,24 Q58,9 63,18 Q68,9 74,24 Z" fill="#FACC15" />
        </g>
      )}
      {(type === 'ice_touch' || type === 'frost_crystal') && (
        <g stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round">
          <line x1="62" y1="12" x2="62" y2="46" />
          <line x1="45" y1="29" x2="79" y2="29" />
          <line x1="50" y1="17" x2="74" y2="41" />
          <line x1="74" y1="17" x2="50" y2="41" />
        </g>
      )}
      {type === 'crystal_shatter' && (
        <g>
          <polygon points="62,10 78,28 62,48 46,28" fill="#38BDF8" fillOpacity="0.28" stroke="#0EA5E9" strokeWidth="1.8" />
          <polygon points="42,14 50,20 40,26" fill="#A855F7" />
          <polygon points="84,16 74,22 86,28" fill="#EC4899" />
        </g>
      )}
      {type === 'heart_pop' && (
        <g fill="#F43F5E">
          <text x="45" y="20" fontSize="14">♥</text>
          <text x="68" y="14" fontSize="11" fill="#EC4899">♥</text>
          <text x="58" y="45" fontSize="10" fill="#FB7185">♥</text>
        </g>
      )}
      {type === 'emoji_burst' && (
        <g>
          <text x="42" y="19" fontSize="12">✨</text>
          <text x="58" y="15" fontSize="13">😄</text>
          <text x="74" y="21" fontSize="12">🎉</text>
        </g>
      )}
      {type === 'confetti_burst' && (
        <g>
          <rect x="40" y="10" width="7" height="3.5" rx="1" fill="#EC4899" transform="rotate(25 43 12)" />
          <rect x="78" y="12" width="7" height="3.5" rx="1" fill="#10B981" transform="rotate(-30 81 14)" />
          <rect x="44" y="42" width="7" height="3.5" rx="1" fill="#F59E0B" transform="rotate(-20 47 44)" />
          <rect x="76" y="40" width="7" height="3.5" rx="1" fill="#38BDF8" transform="rotate(35 79 42)" />
        </g>
      )}
      {type === 'magic_sparkle' && (
        <g fill="#FDE047">
          <polygon points="44,10 46,15 51,17 46,19 44,24 42,19 37,17 42,15" />
          <polygon points="80,14 81.5,18 85.5,19.5 81.5,21 80,25 78.5,21 74.5,19.5 78.5,18" fill="#C084FC" />
          <circle cx="62" cy="12" r="2.2" fill="#38BDF8" />
        </g>
      )}
      {(type === 'star_explosion' || type === 'starburst') && (
        <g stroke="#FACC15" strokeWidth="2" strokeLinecap="round">
          <line x1="62" y1="8" x2="62" y2="18" />
          <line x1="62" y1="40" x2="62" y2="50" />
          <line x1="40" y1="29" x2="50" y2="29" />
          <line x1="74" y1="29" x2="84" y2="29" />
          <line x1="46" y1="13" x2="53" y2="20" />
          <line x1="78" y1="13" x2="71" y2="20" />
          <text x="56" y="34" fontSize="13" fill="#FACC15" stroke="none">★</text>
        </g>
      )}
      {type === 'electric_shock' && (
        <polyline
          points="36,22 54,14 58,28 74,18 68,36 86,28"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {type === 'laser_flash' && (
        <g stroke="#F43F5E" strokeWidth="2.4" strokeLinecap="round">
          <line x1="16" y1="30" x2="114" y2="30" />
          <line x1="62" y1="6" x2="62" y2="62" stroke="#22D3EE" />
          <circle cx="62" cy="30" r="4" fill="#FFFFFF" stroke="none" />
        </g>
      )}
      {type === 'pixel_burst' && (
        <g>
          <rect x="38" y="10" width="6" height="6" fill="#38BDF8" />
          <rect x="80" y="10" width="6" height="6" fill="#A855F7" />
          <rect x="38" y="42" width="6" height="6" fill="#10B981" />
          <rect x="80" y="42" width="6" height="6" fill="#F59E0B" />
          <rect x="59" y="6" width="6" height="6" fill="#EC4899" />
        </g>
      )}
      {type === 'bubble_pop_fx' && (
        <g stroke="#0284C7" strokeWidth="1.6" fill="#BAE6FD" fillOpacity="0.55">
          <circle cx="44" cy="18" r="6" />
          <circle cx="78" cy="14" r="7" />
          <circle cx="62" cy="48" r="4.5" />
        </g>
      )}
      {type === 'liquid_splash' && (
        <g fill="#06B6D4">
          <path d="M44,18 Q36,8 40,22 Z" />
          <path d="M80,18 Q88,8 84,22 Z" />
          <circle cx="62" cy="10" r="3" fill="#0EA5E9" />
          <circle cx="38" cy="38" r="2.8" />
          <circle cx="86" cy="38" r="2.8" />
        </g>
      )}
      {type === 'liquid_gel' && (
        <ellipse cx="62" cy="30" rx="18" ry="12" fill="#10B981" opacity="0.32" stroke="#059669" strokeWidth="1.5" />
      )}
      {type === 'cartoon_pop' && (
        <polygon
          points="62,6 68,15 80,12 75,23 86,30 74,36 78,46 66,42 62,52 57,42 46,46 49,36 38,30 49,23 44,12 56,15"
          fill="none"
          stroke="#F43F5E"
          strokeWidth="2.2"
        />
      )}
      {type === 'flower_bloom' && (
        <g>
          {[0, 60, 120, 180, 240, 300].map((ang) => (
            <ellipse
              key={ang}
              cx={62 + Math.cos((ang * Math.PI) / 180) * 14}
              cy={30 + Math.sin((ang * Math.PI) / 180) * 14}
              rx="4.8"
              ry="2.6"
              fill="#F472B6"
              transform={`rotate(${ang} ${62 + Math.cos((ang * Math.PI) / 180) * 14} ${30 + Math.sin((ang * Math.PI) / 180) * 14})`}
            />
          ))}
          <circle cx="62" cy="30" r="3.8" fill="#FACC15" />
        </g>
      )}
      {type === 'smoke_puff' && (
        <g fill="#94A3B8" opacity="0.58">
          <circle cx="50" cy="22" r="8" />
          <circle cx="63" cy="16" r="9.5" />
          <circle cx="76" cy="23" r="7.5" />
        </g>
      )}
      {type === 'spring_bounce' && (
        <g stroke="#10B981" strokeWidth="2" fill="none">
          <path d="M46,14 Q62,6 78,14" />
          <path d="M48,46 Q62,54 76,46" />
        </g>
      )}
      {type === 'shockwave_ring' && (
        <g fill="none">
          <circle cx="62" cy="30" r="24" stroke="#A855F7" strokeWidth="2.4" opacity="0.85" />
          <circle cx="62" cy="30" r="15" stroke="#22D3EE" strokeWidth="2" opacity="0.95" />
        </g>
      )}
      {type === 'flip_3d_fx' && (
        <path d="M44,14 A20,20 0 0,1 80,14" fill="none" stroke="#22D3EE" strokeWidth="2.2" markerEnd="none" />
      )}
      {type === 'rubber_pop' && (
        <g stroke="#EC4899" strokeWidth="2.2" fill="none">
          <line x1="40" y1="22" x2="40" y2="38" />
          <line x1="84" y1="22" x2="84" y2="38" />
        </g>
      )}
      {type === 'jelly_bounce' && (
        <circle cx="80" cy="16" r="4" fill="#10B981" opacity="0.7" />
      )}
    </svg>
  );
};

export const TopShapeThumbnail: React.FC<{ shape: KeyboardTopShape }> = ({
  shape,
}) => {
  const renderKeyGrid = (yOffset: number) => (
    <g fill="#CBD5E1">
      {Array.from({ length: 10 }).map((_, idx) => (
        <rect key={`r1-${idx}`} x={13 + idx * 10.6} y={yOffset} width={8.6} height={8} rx={2} />
      ))}
      {Array.from({ length: 9 }).map((_, idx) => (
        <rect key={`r2-${idx}`} x={18 + idx * 10.6} y={yOffset + 10.5} width={8.6} height={8} rx={2} />
      ))}
      <rect x={13} y={yOffset + 21} width={13} height={8} rx={2} />
      {Array.from({ length: 7 }).map((_, idx) => (
        <rect key={`r3-${idx}`} x={28.5 + idx * 10.4} y={yOffset + 21} width={8.6} height={8} rx={2} />
      ))}
      <rect x={103} y={yOffset + 21} width={15} height={8} rx={2} />
      <rect x={13} y={yOffset + 31.5} width={12} height={8} rx={2} />
      <rect x={27} y={yOffset + 31.5} width={9} height={8} rx={2} />
      <rect x={38} y={yOffset + 31.5} width={48} height={8} rx={2.5} />
      <rect x={88} y={yOffset + 31.5} width={11} height={8} rx={2} />
      <rect x={101} y={yOffset + 31.5} width={17} height={8} rx={2} />
    </g>
  );

  if (shape === 'pill_gap') {
    return (
      <svg viewBox="0 0 132 82" className="w-full h-20">
        {/* Elevated Accent-Rimmed Capsule Toolbar */}
        <rect x={10} y={6} width={112} height={15} rx={7.5} fill="#0F172A" stroke="#14B8A6" strokeWidth="1.6" />
        {[22, 44, 66, 88, 110].map((cx, i) => (
          <circle key={cx} cx={cx} cy={13.5} r={1.9} fill={i === 2 ? '#2DD4BF' : '#94A3B8'} />
        ))}
        {/* Separated Elevated Key Matrix */}
        <rect x={8} y={26} width={116} height={50} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        {renderKeyGrid(31)}
      </svg>
    );
  }

  if (shape === 'crown_arch') {
    return (
      <svg viewBox="0 0 132 82" className="w-full h-20">
        {/* High Royal Dome Arch Top */}
        <path
          d="M8,76 L8,21 Q66,-1 124,21 L124,76 Z"
          fill="#FFFFFF"
          stroke="#F59E0B"
          strokeWidth="1.6"
        />
        {[24, 45, 66, 87, 108].map((cx, i) => (
          <circle key={cx} cx={cx} cy={i === 2 ? 12 : i === 1 || i === 3 ? 14.5 : 18.5} r={1.8} fill="#F59E0B" />
        ))}
        <path d="M12,25 Q66,18 120,25" fill="none" stroke="#FDE68A" strokeWidth="1.2" />
        {renderKeyGrid(30)}
      </svg>
    );
  }

  if (shape === 'twin_pods') {
    return (
      <svg viewBox="0 0 132 82" className="w-full h-20">
        {/* Left & Right Separated Twin Capsule Pods */}
        <rect x={8} y={6} width={50} height={14} rx={7} fill="#0F172A" stroke="#EC4899" strokeWidth="1.5" />
        <circle cx={21} cy={13} r={1.8} fill="#F472B6" />
        <circle cx={34} cy={13} r={1.8} fill="#E2E8F0" />
        <circle cx={47} cy={13} r={1.8} fill="#E2E8F0" />
        <rect x={74} y={6} width={50} height={14} rx={7} fill="#0F172A" stroke="#8B5CF6" strokeWidth="1.5" />
        <circle cx={87} cy={13} r={1.8} fill="#E2E8F0" />
        <circle cx={100} cy={13} r={1.8} fill="#E2E8F0" />
        <circle cx={113} cy={13} r={1.8} fill="#A78BFA" />
        <rect x={8} y={25} width={116} height={51} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        {renderKeyGrid(30)}
      </svg>
    );
  }

  if (shape === 'bevel_hex') {
    return (
      <svg viewBox="0 0 132 82" className="w-full h-20">
        {/* 45-degree Geometric Diamond Chamfer Corners */}
        <polygon
          points="20,7 112,7 124,19 124,76 8,76 8,19"
          fill="#0F172A"
          stroke="#22D3EE"
          strokeWidth="1.6"
        />
        {[25, 45, 66, 87, 107].map((cx) => (
          <rect key={cx} x={cx - 1.6} y={13.5} width={3.2} height={3.2} transform={`rotate(45 ${cx} 15.1)`} fill="#22D3EE" />
        ))}
        <line x1="12" y1="23" x2="120" y2="23" stroke="#1E293B" strokeWidth="1.2" />
        {renderKeyGrid(29)}
      </svg>
    );
  }

  if (shape === 'floating_ribbon') {
    return (
      <svg viewBox="0 0 132 82" className="w-full h-20">
        {/* Slim Floating Ribbon Strip */}
        <rect x={16} y={7} width={100} height={11} rx={5.5} fill="#0284C7" stroke="#7DD3FC" strokeWidth="1.4" />
        {[30, 48, 66, 84, 102].map((cx) => (
          <circle key={cx} cx={cx} cy={12.5} r={1.5} fill="#FFFFFF" />
        ))}
        <rect x={8} y={24} width={116} height={52} rx={10} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        {renderKeyGrid(29)}
      </svg>
    );
  }

  if (shape === 'stepped_terrace') {
    return (
      <svg viewBox="0 0 132 82" className="w-full h-20">
        {/* Two-tier Stepped Terrace Deck */}
        <path
          d="M20,7 L112,7 L112,21 L124,21 L124,76 L8,76 L8,21 L20,21 Z"
          fill="#FFFFFF"
          stroke="#6366F1"
          strokeWidth="1.5"
        />
        {[32, 49, 66, 83, 100].map((cx) => (
          <circle key={cx} cx={cx} cy={14.5} r={1.7} fill="#6366F1" />
        ))}
        <line x1="12" y1="24" x2="120" y2="24" stroke="#E2E8F0" strokeWidth="1.1" />
        {renderKeyGrid(29)}
      </svg>
    );
  }

  if (shape === 'concave_dip') {
    return (
      <svg viewBox="0 0 132 82" className="w-full h-20">
        {/* Inward U-Curve Concave Dip Top Edge */}
        <path
          d="M8,76 L8,9 Q66,22 124,9 L124,76 Z"
          fill="#FFFFFF"
          stroke="#10B981"
          strokeWidth="1.6"
        />
        {[22, 44, 66, 88, 110].map((cx, i) => (
          <circle key={cx} cx={cx} cy={i === 2 ? 20 : i === 1 || i === 3 ? 18 : 15} r={1.7} fill="#10B981" />
        ))}
        <path d="M12,24 Q66,29 120,24" fill="none" stroke="#D1FAE5" strokeWidth="1.2" />
        {renderKeyGrid(30)}
      </svg>
    );
  }

  if (shape === 'bracket_wing') {
    return (
      <svg viewBox="0 0 132 82" className="w-full h-20">
        {/* Extended Winged Bracket Corners */}
        <path
          d="M4,10 L36,10 L44,18 L88,18 L96,10 L128,10 L124,23 L124,76 L8,76 L8,23 Z"
          fill="#1E1B4B"
          stroke="#A855F7"
          strokeWidth="1.5"
        />
        {[19, 48, 66, 84, 113].map((cx, i) => (
          <circle key={cx} cx={cx} cy={i === 0 || i === 4 ? 15 : 22} r={1.6} fill="#E879F9" />
        ))}
        {renderKeyGrid(30)}
      </svg>
    );
  }

  if (shape === 'scallop_lace') {
    return (
      <svg viewBox="0 0 132 82" className="w-full h-20">
        <path
          d="M8,76 L8,16 Q21,5 34,15 Q47,5 60,15 Q73,5 86,15 Q99,5 112,15 Q118,9 124,16 L124,76 Z"
          fill="#FFFFFF"
          stroke="#EC4899"
          strokeWidth="1.6"
        />
        {[22, 44, 66, 88, 110].map((cx) => (
          <circle key={cx} cx={cx} cy={17} r={1.8} fill="#F472B6" />
        ))}
        <path d="M12,24 Q66,20 120,24" fill="none" stroke="#FBCFE8" strokeWidth="1.1" />
        {renderKeyGrid(30)}
      </svg>
    );
  }

  if (shape === 'cathedral_arch') {
    return (
      <svg viewBox="0 0 132 82" className="w-full h-20">
        <path
          d="M8,76 L8,24 Q24,10 66,3 Q108,10 124,24 L124,76 Z"
          fill="#0F172A"
          stroke="#38BDF8"
          strokeWidth="1.6"
        />
        {[24, 45, 66, 87, 108].map((cx, i) => (
          <circle key={cx} cx={cx} cy={i === 2 ? 12 : i === 1 || i === 3 ? 15 : 20} r={1.7} fill="#38BDF8" />
        ))}
        <path d="M14,26 L66,18 L118,26" fill="none" stroke="#1E293B" strokeWidth="1.2" />
        {renderKeyGrid(30)}
      </svg>
    );
  }

  if (shape === 'chevron_crown') {
    return (
      <svg viewBox="0 0 132 82" className="w-full h-20">
        <path
          d="M8,76 L8,17 L44,17 L66,5 L88,17 L124,17 L124,76 Z"
          fill="#FFFFFF"
          stroke="#F59E0B"
          strokeWidth="1.6"
        />
        <polygon points="66,9 69,13 66,17 63,13" fill="#F59E0B" />
        {[22, 42, 90, 110].map((cx) => (
          <circle key={cx} cx={cx} cy={21} r={1.6} fill="#94A3B8" />
        ))}
        {renderKeyGrid(30)}
      </svg>
    );
  }

  if (shape === 'notch_capsule') {
    return (
      <svg viewBox="0 0 132 82" className="w-full h-20">
        <rect x={24} y={5} width={84} height={13} rx={6.5} fill="#0F172A" stroke="#22D3EE" strokeWidth="1.5" />
        {[36, 51, 66, 81, 96].map((cx, i) => (
          <circle key={cx} cx={cx} cy={11.5} r={1.6} fill={i === 2 ? '#22D3EE' : '#94A3B8'} />
        ))}
        <path
          d="M8,76 L8,21 L22,21 Q25,15 32,15 L100,15 Q107,15 110,21 L124,21 L124,76 Z"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="1.4"
        />
        {renderKeyGrid(29)}
      </svg>
    );
  }

  if (shape === 'wave_crest') {
    return (
      <svg viewBox="0 0 132 82" className="w-full h-20">
        <path
          d="M8,76 L8,16 C36,3 54,23 82,11 C102,4 114,10 124,16 L124,76 Z"
          fill="#FFFFFF"
          stroke="#0EA5E9"
          strokeWidth="1.6"
        />
        {[24, 45, 66, 87, 108].map((cx, i) => (
          <circle key={cx} cx={cx} cy={i % 2 === 0 ? 15 : 18} r={1.7} fill="#0EA5E9" />
        ))}
        <line x1="12" y1="25" x2="120" y2="25" stroke="#E0F2FE" strokeWidth="1.2" />
        {renderKeyGrid(30)}
      </svg>
    );
  }

  if (shape === 'double_bezel') {
    return (
      <svg viewBox="0 0 132 82" className="w-full h-20">
        <path
          d="M16,6 L116,6 L124,15 L124,76 L8,76 L8,15 Z"
          fill="#0F172A"
          stroke="#A855F7"
          strokeWidth="1.6"
        />
        <path
          d="M20,10 L112,10 L119,17 L119,23 L13,23 L13,17 Z"
          fill="#1E1B4B"
          stroke="#38BDF8"
          strokeWidth="1"
        />
        {[26, 46, 66, 86, 106].map((cx) => (
          <circle key={cx} cx={cx} cy={16.5} r={1.6} fill="#E879F9" />
        ))}
        {renderKeyGrid(29)}
      </svg>
    );
  }

  if (shape === 'dual_toolbar_bar') {
    return (
      <svg viewBox="0 0 132 82" className="w-full h-20">
        <defs>
          <linearGradient id="thumb-dual-bg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#7DD3FC" />
            <stop offset="55%" stopColor="#86EFAC" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
        <rect x={8} y={4} width={116} height={74} rx={8} fill="url(#thumb-dual-bg)" fillOpacity="0.45" />
        {/* Top Toolbar Capsule */}
        <rect x={11} y={7} width={110} height={15} rx={7.5} fill="#E0F2FE" fillOpacity="0.92" stroke="#38BDF8" strokeWidth="1.3" />
        <circle cx={20} cy={14.5} r={4.5} fill="#2563EB" stroke="#FFFFFF" strokeWidth="0.9" />
        <rect x={27} y={12} width={18} height={5} rx={2} fill="#0284C7" fillOpacity="0.45" />
        <line x1={49} y1={10} x2={49} y2={19} stroke="#0284C7" strokeOpacity="0.45" strokeWidth="0.9" />
        {[60, 72, 84, 96, 108].map((cx) => (
          <circle key={cx} cx={cx} cy={14.5} r={4} fill="#FFFFFF" fillOpacity="0.85" stroke="#0EA5E9" strokeWidth="0.9" />
        ))}
        {/* Bottom Suggestion Capsule */}
        <rect x={11} y={24} width={110} height={12} rx={6} fill="#BAE6FD" fillOpacity="0.9" stroke="#FFFFFF" strokeWidth="1.2" />
        <circle cx={19} cy={30} r={3.6} fill="#818CF8" />
        <rect x={28} y={28.5} width={16} height={3} rx={1.5} fill="#0F172A" fillOpacity="0.7" />
        <line x1={48} y1={27} x2={48} y2={33} stroke="#0284C7" strokeOpacity="0.5" strokeWidth="0.9" />
        <rect x={53} y={28.5} width={16} height={3} rx={1.5} fill="#0F172A" fillOpacity="0.7" />
        <line x1={73} y1={27} x2={73} y2={33} stroke="#0284C7" strokeOpacity="0.5" strokeWidth="0.9" />
        <rect x={78} y={28.5} width={16} height={3} rx={1.5} fill="#0F172A" fillOpacity="0.7" />
        <circle cx={113} cy={30} r={3.6} fill="#0EA5E9" />
        {/* Key rows */}
        {renderKeyGrid(39)}
      </svg>
    );
  }

  if (shape === 'single_dewdrop_bar') {
    return (
      <svg viewBox="0 0 132 82" className="w-full h-20">
        <defs>
          <linearGradient id="thumb-single-dew-bg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#7DD3FC" />
            <stop offset="55%" stopColor="#86EFAC" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
        <rect x={8} y={6} width={116} height={72} rx={8} fill="url(#thumb-single-dew-bg)" fillOpacity="0.42" />
        {/* Unified Single Dewdrop Crystal Bar */}
        <rect x={11} y={10} width={110} height={15} rx={7.5} fill="#E0F2FE" fillOpacity="0.94" stroke="#FFFFFF" strokeWidth="1.3" />
        <circle cx={19} cy={17.5} r={4.4} fill="#2563EB" stroke="#FFFFFF" strokeWidth="0.9" />
        <line x1={27} y1={13.5} x2={27} y2={21.5} stroke="#0284C7" strokeOpacity="0.45" strokeWidth="0.9" />
        <rect x={31} y={16} width={14} height={3} rx={1.5} fill="#0F172A" fillOpacity="0.72" />
        <line x1={49} y1={14} x2={49} y2={21} stroke="#0284C7" strokeOpacity="0.45" strokeWidth="0.8" />
        <rect x={53} y={16} width={14} height={3} rx={1.5} fill="#0F172A" fillOpacity="0.72" />
        <line x1={71} y1={14} x2={71} y2={21} stroke="#0284C7" strokeOpacity="0.45" strokeWidth="0.8" />
        <rect x={75} y={16} width={14} height={3} rx={1.5} fill="#0F172A" fillOpacity="0.72" />
        <circle cx={99} cy={17.5} r={3.6} fill="#FFFFFF" fillOpacity="0.9" stroke="#0EA5E9" strokeWidth="0.8" />
        <circle cx={111} cy={17.5} r={3.8} fill="#0EA5E9" stroke="#FFFFFF" strokeWidth="0.8" />
        {/* Key rows */}
        {renderKeyGrid(30)}
      </svg>
    );
  }

  if (shape === 'rounded') {
    return (
      <svg viewBox="0 0 132 82" className="w-full h-20">
        <path
          d="M8,76 L8,24 Q8,8 26,8 L106,8 Q124,8 124,24 L124,76 Z"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="1.5"
        />
        {[22, 44, 66, 88, 110].map((cx) => (
          <circle key={cx} cx={cx} cy={17} r={1.8} fill="#64748B" />
        ))}
        <line x1="14" y1="24" x2="118" y2="24" stroke="#E2E8F0" strokeWidth="1" />
        {renderKeyGrid(29)}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 132 82" className="w-full h-20">
      <rect x={8} y={8} width={116} height={68} rx={3} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
      {[20, 43, 66, 89, 112].map((cx) => (
        <circle key={cx} cx={cx} cy={16} r={1.8} fill="#64748B" />
      ))}
      <line x1="12" y1="23" x2="120" y2="23" stroke="#E2E8F0" strokeWidth="1" />
      {renderKeyGrid(28)}
    </svg>
  );
};

export const ToolbarOutlineThumbnail: React.FC<{
  styleId: ToolbarOutlineStyle;
  dotColor: string;
}> = ({ styleId, dotColor }) => {
  return (
    <svg viewBox="0 0 140 94" className="w-full h-20 rounded-xl bg-[#111827]">
      {/* Dark Keyboard Body */}
      <rect x={7} y={10} width={126} height={76} rx={14} fill="#1E2430" stroke="#334155" strokeWidth="1.2" />

      {/* Top Contour Effects */}
      {styleId === 'aurora_silk' && (
        <>
          <defs>
            <linearGradient id="thumbAurora" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00F5D4" />
              <stop offset="35%" stopColor="#7C3AED" />
              <stop offset="70%" stopColor="#FF2E93" />
              <stop offset="100%" stopColor="#00FF87" />
            </linearGradient>
          </defs>
          <path
            d="M10,23 Q10,10 23,10 L117,10 Q130,10 130,23"
            fill="none"
            stroke="url(#thumbAurora)"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </>
      )}

      {styleId === 'liquid_fountain' && (
        <>
          <path
            d="M10,23 Q10,10 23,10 L117,10 Q130,10 130,23"
            fill="none"
            stroke="#00E5FF"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <path d="M56,10 Q64,3 70,9 Q76,3 84,10" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="70" cy="6" r="2.2" fill="#E0F2FE" />
          <circle cx="60" cy="7" r="1.6" fill="#00FFA3" />
          <circle cx="80" cy="7" r="1.6" fill="#00FFA3" />
        </>
      )}

      {styleId === 'molten_lava' && (
        <>
          <path
            d="M10,23 Q10,10 23,10 L117,10 Q130,10 130,23"
            fill="none"
            stroke="#FF5500"
            strokeWidth="3.8"
            strokeLinecap="round"
          />
          {[24, 44, 68, 92, 114].map((fx) => (
            <path
              key={fx}
              d={`M${fx - 5},10 Q${fx},2 ${fx + 5},10 Z`}
              fill="#FFE600"
            />
          ))}
        </>
      )}

      {styleId === 'electric_lightning' && (
        <polyline
          points="10,22 14,11 40,11 46,15 54,8 78,11 86,6 94,12 126,11 130,22"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      )}

      {styleId === 'starlight_meteors' && (
        <>
          <path d="M12,11 L128,11" stroke="#818CF8" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="76" y1="11" x2="104" y2="11" stroke="#FDE047" strokeWidth="3.6" strokeLinecap="round" />
          <circle cx="34" cy="9" r="1.8" fill="#FDE047" />
          <circle cx="106" cy="11" r="2.2" fill="#FFFFFF" />
        </>
      )}

      {styleId === 'cyber_pulse_rim' && (
        <>
          <path d="M12,11 L70,11" stroke="#FF2E93" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M70,11 L128,11" stroke="#00F0FF" strokeWidth="3.6" strokeLinecap="round" />
        </>
      )}

      {styleId === 'royal_gold_rim' && (
        <path
          d="M10,23 Q10,10 23,10 L117,10 Q130,10 130,23"
          fill="none"
          stroke="#FACC15"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
      )}

      {styleId === 'stylish_animated' && (
        <>
          <path d="M10,23 Q10,10 23,10 L117,10 Q130,10 130,23" fill="none" stroke="#EC4899" strokeWidth="3.8" strokeLinecap="round" />
          {[32, 70, 108].map((cx) => (
            <polygon key={cx} points={`${cx},6 ${cx + 4},10 ${cx},14 ${cx - 4},10`} fill="#22D3EE" />
          ))}
        </>
      )}

      {styleId === 'water_flow' && (
        <path
          d="M10,15 Q26,7 42,13 T74,12 T106,12 T130,15"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
      )}

      {(styleId === 'flower_petals' || styleId === 'sakura_drift') && (
        <>
          <path d="M12,11 L128,11" stroke={styleId === 'sakura_drift' ? '#F9A8D4' : '#EC4899'} strokeWidth="3" strokeLinecap="round" />
          {[30, 56, 84, 110].map((fx) => (
            <g key={fx}>
              <circle cx={fx} cy={10} r={4.5} fill={styleId === 'sakura_drift' ? '#FECDD3' : '#F472B6'} />
              <circle cx={fx} cy={10} r={1.8} fill="#FDE047" />
            </g>
          ))}
        </>
      )}

      {styleId === 'bird_flew' && (
        <>
          <path d="M12,11 L128,11" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
          <path d="M36,9 Q41,4 46,9 Q51,4 56,9" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M84,8 Q89,3 94,8 Q99,3 104,8" fill="none" stroke="#FDE047" strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}

      {styleId === 'fish_wavering' && (
        <>
          <path d="M12,11 Q42,8 70,11 T128,11" fill="none" stroke="#06B6D4" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="52" cy="10" rx="6.5" ry="3.2" fill="#FB923C" />
          <polygon points="41,7 46,10 41,13" fill="#FDE047" />
          <ellipse cx="94" cy="10" rx="5.5" ry="2.8" fill="#38BDF8" />
        </>
      )}

      {styleId === 'fireworks_spark' && (
        <>
          <path d="M12,11 L128,11" stroke="#F43F5E" strokeWidth="3" strokeLinecap="round" />
          {[38, 70, 102].map((fx, i) => (
            <g key={fx} stroke={i === 1 ? '#FACC15' : i === 0 ? '#38BDF8' : '#FB7185'} strokeWidth="1.6">
              <line x1={fx - 5} y1={5} x2={fx + 5} y2={15} />
              <line x1={fx + 5} y1={5} x2={fx - 5} y2={15} />
              <line x1={fx} y1={3} x2={fx} y2={17} />
            </g>
          ))}
        </>
      )}

      {styleId === 'butterflies_flutter' && (
        <>
          <path d="M12,11 L128,11" stroke="#C084FC" strokeWidth="3" strokeLinecap="round" />
          {[42, 94].map((bx, i) => (
            <g key={bx}>
              <ellipse cx={bx - 3} cy={9} rx={3} ry={3.5} fill={i === 0 ? '#C084FC' : '#34D399'} />
              <ellipse cx={bx + 3} cy={9} rx={3} ry={3.5} fill={i === 0 ? '#C084FC' : '#34D399'} />
            </g>
          ))}
        </>
      )}

      {styleId === 'music_spectrum' && (
        <>
          {[20, 28, 36, 44, 52, 60, 68, 76, 84, 92, 100, 108, 116].map((mx, i) => (
            <rect
              key={mx}
              x={mx}
              y={11 - ((i % 4) + 2) * 1.5}
              width={4}
              height={((i % 4) + 2) * 1.5}
              rx={1.5}
              fill={i % 2 === 0 ? '#10B981' : '#38BDF8'}
            />
          ))}
        </>
      )}

      {styleId === 'rainbow_prism_flow' && (
        <>
          <path d="M12,11 L128,11" stroke="#F43F5E" strokeWidth="3.2" strokeLinecap="round" />
          {['#EF4444', '#F59E0B', '#10B981', '#06B6D4', '#A855F7'].map((col, idx) => (
            <circle key={col} cx={24 + idx * 23} cy={11} r={2.8} fill={col} />
          ))}
        </>
      )}

      {styleId === 'emerald_matrix_pulse' && (
        <>
          <path d="M12,11 L128,11" stroke="#059669" strokeWidth="3" strokeLinecap="round" />
          {[22, 42, 62, 82, 102, 118].map((mx, i) => (
            <rect key={mx} x={mx} y={7} width={5} height={5} rx={1} fill={i % 2 === 0 ? '#10B981' : '#6EE7B7'} />
          ))}
        </>
      )}

      {styleId === 'cosmic_nebula_rim' && (
        <>
          <path d="M10,22 Q10,10 23,10 L117,10 Q130,10 130,22" fill="none" stroke="#7C3AED" strokeWidth="3.6" strokeLinecap="round" />
          <circle cx={70} cy={10} r={4.2} fill="#EC4899" stroke="#FDE047" strokeWidth="1.2" />
          <circle cx={38} cy={10} r={2} fill="#FDE047" />
          <circle cx={102} cy={10} r={2} fill="#38BDF8" />
        </>
      )}

      {styleId === 'cherry_heart_parade' && (
        <>
          <path d="M12,11 L128,11" stroke="#E11D48" strokeWidth="3" strokeLinecap="round" />
          {[34, 70, 106].map((hx, i) => (
            <text key={hx} x={hx - 4} y={13} fontSize="11" fill={i === 1 ? '#FECDD3' : '#FB7185'}>
              ♥
            </text>
          ))}
        </>
      )}

      {styleId === 'golden_dragon_spark' && (
        <>
          <path d="M10,22 Q10,10 23,10 L117,10 Q130,10 130,22" fill="none" stroke="#F59E0B" strokeWidth="3.8" strokeLinecap="round" />
          {[30, 56, 84, 110].map((dx) => (
            <polygon key={dx} points={`${dx},5 ${dx + 4},10 ${dx},15 ${dx - 4},10`} fill="#EF4444" stroke="#FEF08A" strokeWidth="0.9" />
          ))}
        </>
      )}

      {styleId === 'ice_aurora_frost' && (
        <>
          <path d="M12,11 L128,11" stroke="#38BDF8" strokeWidth="3.4" strokeLinecap="round" />
          {[32, 70, 108].map((sx) => (
            <text key={sx} x={sx - 4} y={13} fontSize="11" fill="#E0F2FE">
              ❄
            </text>
          ))}
        </>
      )}

      {/* Toolbar dots */}
      {[26, 48, 70, 92, 114].map((cx) => (
        <circle key={cx} cx={cx} cy={22} r={1.8} fill="#64748B" />
      ))}

      {/* Miniature Dark Keys */}
      <g fill="#334155">
        {Array.from({ length: 9 }).map((_, idx) => (
          <rect key={`k1-${idx}`} x={15 + idx * 12.2} y={32} width={10} height={9.5} rx={2.5} />
        ))}
        {Array.from({ length: 8 }).map((_, idx) => (
          <rect key={`k2-${idx}`} x={21 + idx * 12.2} y={44.5} width={10} height={9.5} rx={2.5} />
        ))}
        {Array.from({ length: 7 }).map((_, idx) => (
          <rect key={`k3-${idx}`} x={27 + idx * 12.2} y={57} width={10} height={9.5} rx={2.5} />
        ))}
        <rect x={42} y={70} width={56} height={9.5} rx={3.5} />
      </g>

      {/* Bottom Right Colored Status Dot matching reference cards */}
      <circle cx={121} cy={76} r={3.6} fill={dotColor} />
    </svg>
  );
};
