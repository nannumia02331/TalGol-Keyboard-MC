import React from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Calculator,
  CheckSquare,
  Clipboard,
  Copy,
  CornerDownLeft,
  Delete,
  Eraser,
  Globe,
  Highlighter,
  Home,
  Keyboard,
  Languages,
  Layers,
  LayoutGrid,
  Maximize2,
  Mic,
  Minimize2,
  MoveHorizontal,
  Palette,
  PenLine,
  Redo2,
  Scissors,
  Settings,
  Smile,
  Space,
  Sparkles,
  Trash2,
  Type,
  Undo2,
  Zap,
} from 'lucide-react';
import { KeyIconFormat, KeyImageScaleType } from '../types/keyboard';
import { getKeyImageObjectStyle } from '../utils/keyImageScale';

export interface CuratedKeyIconOption {
  id: string;
  label: string;
  category: string;
}

export const CURATED_KEY_ICON_PRESETS: CuratedKeyIconOption[] = [
  { id: 'enter', label: 'Enter', category: 'Core' },
  { id: 'backspace', label: 'Backspace', category: 'Core' },
  { id: 'forward_delete', label: 'Forward Del', category: 'Core' },
  { id: 'shift', label: 'Shift', category: 'Core' },
  { id: 'space', label: 'Space', category: 'Core' },
  { id: 'tab', label: 'Tab', category: 'Core' },
  { id: 'globe', label: 'Lang / Back', category: 'Switch' },
  { id: 'next_lang', label: 'Next Lang', category: 'Switch' },
  { id: 'hide_kb', label: 'Hide Keyboard', category: 'Switch' },
  { id: 'ime_picker', label: 'IME Picker', category: 'Switch' },
  { id: 'undo', label: 'Undo', category: 'Edit' },
  { id: 'redo', label: 'Redo', category: 'Edit' },
  { id: 'cut', label: 'Cut', category: 'Edit' },
  { id: 'copy', label: 'Copy', category: 'Edit' },
  { id: 'copy_all', label: 'Copy All', category: 'Edit' },
  { id: 'paste', label: 'Paste', category: 'Edit' },
  { id: 'select_all', label: 'Select All', category: 'Edit' },
  { id: 'toggle_sel', label: 'Toggle Sel', category: 'Edit' },
  { id: 'clear', label: 'Clear', category: 'Edit' },
  { id: 'delete_all', label: 'Delete All', category: 'Edit' },
  { id: 'left', label: 'Cursor Left', category: 'Nav' },
  { id: 'right', label: 'Cursor Right', category: 'Nav' },
  { id: 'up', label: 'Cursor Up', category: 'Nav' },
  { id: 'down', label: 'Cursor Down', category: 'Nav' },
  { id: 'home', label: 'Home', category: 'Nav' },
  { id: 'end', label: 'End', category: 'Nav' },
  { id: 'word_left', label: 'Word Left', category: 'Nav' },
  { id: 'word_right', label: 'Word Right', category: 'Nav' },
  { id: 'emoji', label: 'Emoji', category: 'Tools' },
  { id: 'voice', label: 'Voice', category: 'Tools' },
  { id: 'clipboard', label: 'Clipboard', category: 'Tools' },
  { id: 'edit_pad', label: 'Edit Pad', category: 'Tools' },
  { id: 'calculator', label: 'Calculator', category: 'Tools' },
  { id: 'theme', label: 'Theme', category: 'Tools' },
  { id: 'layout_picker', label: 'Layout Picker', category: 'Tools' },
  { id: 'layout_switcher', label: 'Switcher', category: 'Tools' },
  { id: 'shortcuts', label: 'Shortcuts', category: 'Tools' },
  { id: 'floating', label: 'Floating', category: 'Window' },
  { id: 'one_handed', label: 'One-Handed', category: 'Window' },
  { id: 'resize', label: 'Resize', category: 'Window' },
  { id: 'settings', label: 'Settings', category: 'Tools' },
  { id: 'sparkle', label: 'Neon Spark', category: 'FX' },
];

export interface FormatIconStylePreset {
  id: string;
  label: string;
  from: string;
  to: string;
  textColor?: string;
  border?: string;
  effect?: string;
}

export const SVG_ICON_STYLE_PRESETS: FormatIconStylePreset[] = [
  { id: 'svg_minimal', label: 'Minimal Line', from: 'transparent', to: 'transparent', textColor: 'currentColor' },
  { id: 'svg_liquid_glass', label: 'Liquid Glass', from: 'rgba(255,255,255,0.48)', to: 'rgba(186,230,253,0.34)', textColor: '#0f172a', border: 'rgba(255,255,255,0.85)' },
  { id: 'svg_neon_duotone', label: 'Neon Duotone', from: '#0f172a', to: '#164e63', textColor: '#22d3ee', border: '#22d3ee' },
  { id: 'svg_jewel_orb', label: 'Jewel Blue Orb', from: '#3b82f6', to: '#1d4ed8', textColor: '#ffffff', border: 'rgba(255,255,255,0.75)' },
  { id: 'svg_emerald_3d', label: 'Emerald Gloss', from: '#10b981', to: '#047857', textColor: '#ffffff', border: 'rgba(167,243,208,0.8)' },
  { id: 'svg_sunset_candy', label: 'Sunset Candy', from: '#f97316', to: '#ec4899', textColor: '#ffffff', border: 'rgba(255,255,255,0.7)' },
  { id: 'svg_cyber_frame', label: 'Cyber Prism', from: '#312e81', to: '#581c87', textColor: '#e879f9', border: '#a855f7' },
  { id: 'svg_amber_gold', label: 'Amber Gold 3D', from: '#fbbf24', to: '#d97706', textColor: '#1e1b4b', border: '#fef3c7' },
  { id: 'svg_crimson_ruby', label: 'Ruby Shine', from: '#ef4444', to: '#be123c', textColor: '#ffffff', border: '#fecdd3' },
  { id: 'svg_frosted_ink', label: 'Frosted Slate', from: 'rgba(241,245,249,0.85)', to: 'rgba(203,213,225,0.75)', textColor: '#0f172a', border: '#94a3b8' },
];

export const PNG_ICON_STYLE_PRESETS: FormatIconStylePreset[] = [
  { id: 'png_sky_glass', label: 'Sky Glass', from: '#38bdf8', to: '#2563eb' },
  { id: 'png_emerald_orb', label: 'Emerald Orb', from: '#34d399', to: '#059669' },
  { id: 'png_sunset_gem', label: 'Sunset Gem', from: '#fb923c', to: '#db2777' },
  { id: 'png_obsidian_gold', label: 'Obsidian Gold', from: '#1e293b', to: '#0f172a', border: '#fbbf24' },
  { id: 'png_rose_candy', label: 'Rose Candy', from: '#f472b6', to: '#9333ea' },
  { id: 'png_cyber_aqua', label: 'Cyber Aqua', from: '#06b6d4', to: '#4f46e5' },
  { id: 'png_royal_indigo', label: 'Royal Indigo', from: '#6366f1', to: '#312e81' },
  { id: 'png_frost_crystal', label: 'Frost Crystal', from: '#e0f2fe', to: '#93c5fd', textColor: '#0f172a' },
  { id: 'png_amber_3d', label: 'Amber 3D', from: '#fbbf24', to: '#ea580c' },
  { id: 'png_mint_pearl', label: 'Mint Pearl', from: '#5eead4', to: '#0d9488' },
];

export const WEBP_ICON_STYLE_PRESETS: FormatIconStylePreset[] = [
  { id: 'webp_aqua_3d', label: 'Aqua 3D', from: '#22d3ee', to: '#0284c7' },
  { id: 'webp_prism_pill', label: 'Prism Pill', from: '#c084fc', to: '#ec4899' },
  { id: 'webp_velvet_ruby', label: 'Velvet Ruby', from: '#f43f5e', to: '#9f1239' },
  { id: 'webp_neon_lime', label: 'Neon Lime', from: '#a3e635', to: '#15803d', textColor: '#052e16' },
  { id: 'webp_holo_silver', label: 'Holo Silver', from: '#f8fafc', to: '#cbd5e1', textColor: '#0f172a' },
  { id: 'webp_gold_badge', label: 'Gold Badge', from: '#fde047', to: '#ca8a04', textColor: '#422006' },
  { id: 'webp_deep_cobalt', label: 'Deep Cobalt', from: '#3b82f6', to: '#1e1b4b' },
  { id: 'webp_peach_glass', label: 'Peach Glass', from: '#fda4af', to: '#fb7185' },
  { id: 'webp_cyber_violet', label: 'Cyber Violet', from: '#8b5cf6', to: '#4c1d95' },
  { id: 'webp_aurora_teal', label: 'Aurora Teal', from: '#2dd4bf', to: '#0369a1' },
];

export const ANIMATED_SVG_STYLE_PRESETS: FormatIconStylePreset[] = [
  { id: 'anim_pulse_halo', label: 'Pulse Halo', from: '#22d3ee', to: '#0284c7', effect: 'animate-pulse' },
  { id: 'anim_float_levitate', label: 'Float Levitate', from: '#a78bfa', to: '#6366f1', effect: 'animate-bounce' },
  { id: 'anim_neon_breathe', label: 'Neon Breathe', from: '#14b8a6', to: '#0f766e', effect: 'animate-pulse' },
  { id: 'anim_spin_shimmer', label: 'Shimmer Spin', from: '#f59e0b', to: '#ea580c', effect: 'animate-[spin_6s_linear_infinite]' },
  { id: 'anim_bounce_tactile', label: 'Tactile Pop', from: '#ec4899', to: '#be185d', effect: 'animate-bounce' },
  { id: 'anim_liquid_shine', label: 'Liquid Shine', from: '#38bdf8', to: '#818cf8', effect: 'animate-pulse' },
  { id: 'anim_cyber_glitch', label: 'Cyber Flicker', from: '#0f172a', to: '#312e81', textColor: '#22d3ee', effect: 'animate-pulse' },
  { id: 'anim_orbit_ring', label: 'Orbit Halo', from: '#34d399', to: '#059669', effect: 'animate-pulse' },
  { id: 'anim_rainbow_prism', label: 'Rainbow Prism', from: '#f43f5e', to: '#8b5cf6', effect: 'animate-bounce' },
  { id: 'anim_heartbeat_pop', label: 'Heartbeat Glow', from: '#ef4444', to: '#dc2626', effect: 'animate-pulse' },
];

export const BUILTIN_LOTTIE_ICON_PRESETS: Array<{
  id: string;
  label: string;
  json: string;
}> = [
  {
    id: 'lottie_pulse_orb',
    label: 'Pulse Cyan Orb',
    json: JSON.stringify({
      v: '5.7.4',
      nm: 'PulseOrb',
      fr: 30,
      op: 60,
      talgolEffect: 'pulse_orb',
      layers: [{ ty: 4, nm: 'Ring', c: '#22d3ee', c2: '#38bdf8' }],
    }),
  },
  {
    id: 'lottie_spark_star',
    label: 'Neon Starburst',
    json: JSON.stringify({
      v: '5.7.4',
      nm: 'NeonStar',
      fr: 30,
      op: 60,
      talgolEffect: 'star_spin',
      layers: [{ ty: 4, nm: 'Star', c: '#fbbf24', c2: '#f43f5e' }],
    }),
  },
  {
    id: 'lottie_voice_bars',
    label: 'Wave EQ Bars',
    json: JSON.stringify({
      v: '5.7.4',
      nm: 'WaveEQ',
      fr: 30,
      op: 60,
      talgolEffect: 'wave_bars',
      layers: [{ ty: 4, nm: 'Bars', c: '#34d399', c2: '#14b8a6' }],
    }),
  },
  {
    id: 'lottie_orbit_ring',
    label: 'Orbit Ring',
    json: JSON.stringify({
      v: '5.7.4',
      nm: 'OrbitRing',
      fr: 30,
      op: 60,
      talgolEffect: 'orbit_ring',
      layers: [{ ty: 4, nm: 'Orbit', c: '#a78bfa', c2: '#ec4899' }],
    }),
  },
  {
    id: 'lottie_liquid_wave',
    label: 'Liquid Drop Wave',
    json: JSON.stringify({
      v: '5.7.4',
      nm: 'LiquidWave',
      fr: 30,
      op: 60,
      talgolEffect: 'liquid_wave',
      layers: [{ ty: 4, nm: 'Wave', c: '#06b6d4', c2: '#3b82f6' }],
    }),
  },
  {
    id: 'lottie_prism_diamond',
    label: 'Prism Diamond',
    json: JSON.stringify({
      v: '5.7.4',
      nm: 'PrismDiamond',
      fr: 30,
      op: 60,
      talgolEffect: 'prism_diamond',
      layers: [{ ty: 4, nm: 'Diamond', c: '#f472b6', c2: '#8b5cf6' }],
    }),
  },
  {
    id: 'lottie_neon_target',
    label: 'Neon Target',
    json: JSON.stringify({
      v: '5.7.4',
      nm: 'NeonTarget',
      fr: 30,
      op: 60,
      talgolEffect: 'pulse_orb',
      layers: [{ ty: 4, nm: 'Target', c: '#fb7185', c2: '#f97316' }],
    }),
  },
  {
    id: 'lottie_meteor_arc',
    label: 'Meteor Arc',
    json: JSON.stringify({
      v: '5.7.4',
      nm: 'MeteorArc',
      fr: 30,
      op: 60,
      talgolEffect: 'orbit_ring',
      layers: [{ ty: 4, nm: 'Meteor', c: '#fde047', c2: '#10b981' }],
    }),
  },
  {
    id: 'lottie_cyber_hex',
    label: 'Cyber Hex Pulse',
    json: JSON.stringify({
      v: '5.7.4',
      nm: 'CyberHex',
      fr: 30,
      op: 60,
      talgolEffect: 'prism_diamond',
      layers: [{ ty: 4, nm: 'Hex', c: '#2dd4bf', c2: '#6366f1' }],
    }),
  },
  {
    id: 'lottie_glow_infinity',
    label: 'Aurora Halo',
    json: JSON.stringify({
      v: '5.7.4',
      nm: 'AuroraHalo',
      fr: 30,
      op: 60,
      talgolEffect: 'liquid_wave',
      layers: [{ ty: 4, nm: 'Halo', c: '#e879f9', c2: '#38bdf8' }],
    }),
  },
];

const GLYPH_MAP: Record<string, string> = {
  enter: '↵',
  backspace: '⌫',
  forward_delete: '⌦',
  shift: '⇧',
  space: '␣',
  tab: '⇥',
  globe: '🌐',
  next_lang: 'অA',
  hide_kb: '⌄',
  undo: '↶',
  redo: '↷',
  cut: '✂',
  copy: '❐',
  copy_all: '⧉',
  paste: '📋',
  select_all: '▣',
  toggle_sel: '◈',
  clear: '⌫',
  delete_all: '🗑',
  left: '◀',
  right: '▶',
  up: '▲',
  down: '▼',
  home: '⇤',
  end: '⇥',
  word_left: '↞',
  word_right: '↠',
  emoji: '☺',
  voice: '🎙',
  clipboard: '📋',
  edit_pad: '✎',
  calculator: '🧮',
  theme: '🎨',
  layout_picker: '⊞',
  layout_switcher: '⇄',
  shortcuts: '⚡',
  floating: '❐',
  one_handed: '◧',
  resize: '⤢',
  ime_picker: '⌨',
  settings: '⚙',
  sparkle: '✦',
};

export function generateStylizedPngOrWebpDataUrl(
  iconName: string,
  format: 'png' | 'webp',
  accentOrStyleId = '#22d3ee'
): string {
  if (typeof document === 'undefined') return '';
  const presets = format === 'webp' ? WEBP_ICON_STYLE_PRESETS : PNG_ICON_STYLE_PRESETS;
  const preset = presets.find((p) => p.id === accentOrStyleId);
  const fromColor = preset?.from || accentOrStyleId || '#22d3ee';
  const toColor = preset?.to || '#6366f1';
  const textColor = preset?.textColor || '#ffffff';
  const borderColor = preset?.border || 'rgba(255,255,255,0.75)';

  const canvas = document.createElement('canvas');
  canvas.width = 72;
  canvas.height = 72;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const grad = ctx.createLinearGradient(0, 0, 72, 72);
  grad.addColorStop(0, fromColor);
  grad.addColorStop(1, toColor);

  ctx.clearRect(0, 0, 72, 72);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.roundRect(6, 6, 60, 60, 18);
  ctx.fill();

  // Top glossy specular highlight
  const shine = ctx.createLinearGradient(0, 6, 0, 36);
  shine.addColorStop(0, 'rgba(255,255,255,0.52)');
  shine.addColorStop(1, 'rgba(255,255,255,0.0)');
  ctx.fillStyle = shine;
  ctx.beginPath();
  ctx.roundRect(10, 9, 52, 26, 13);
  ctx.fill();

  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(6, 6, 60, 60, 18);
  ctx.stroke();

  ctx.fillStyle = textColor;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 28px sans-serif';
  ctx.fillText(GLYPH_MAP[iconName] || '✦', 36, 38);
  return canvas.toDataURL(format === 'webp' ? 'image/webp' : 'image/png');
}

function renderCuratedLucideIcon(iconName: string, className: string, animated: boolean): React.ReactNode {
  const animCls = animated ? 'drop-shadow-[0_0_6px_rgba(56,189,248,0.65)]' : '';
  const merged = `${className} ${animCls}`.trim();
  switch (iconName) {
    case 'enter':
      return <CornerDownLeft className={merged} />;
    case 'backspace':
      return <Delete className={merged} />;
    case 'forward_delete':
      return <Eraser className={merged} />;
    case 'shift':
      return <ArrowUp className={merged} />;
    case 'space':
      return <Space className={merged} />;
    case 'tab':
      return <MoveHorizontal className={merged} />;
    case 'globe':
      return <Globe className={merged} />;
    case 'next_lang':
      return <Languages className={merged} />;
    case 'hide_kb':
      return <Minimize2 className={merged} />;
    case 'ime_picker':
      return <Keyboard className={merged} />;
    case 'undo':
      return <Undo2 className={merged} />;
    case 'redo':
      return <Redo2 className={merged} />;
    case 'cut':
      return <Scissors className={merged} />;
    case 'copy':
    case 'copy_all':
      return <Copy className={merged} />;
    case 'paste':
    case 'clipboard':
      return <Clipboard className={merged} />;
    case 'select_all':
      return <CheckSquare className={merged} />;
    case 'toggle_sel':
      return <Highlighter className={merged} />;
    case 'clear':
    case 'delete_all':
      return <Trash2 className={merged} />;
    case 'left':
    case 'word_left':
      return <ArrowLeft className={merged} />;
    case 'right':
    case 'word_right':
      return <ArrowRight className={merged} />;
    case 'up':
      return <ArrowUp className={merged} />;
    case 'down':
      return <ArrowDown className={merged} />;
    case 'home':
      return <Home className={merged} />;
    case 'end':
      return <ArrowRight className={merged} />;
    case 'emoji':
      return <Smile className={merged} />;
    case 'voice':
      return <Mic className={merged} />;
    case 'edit_pad':
      return <PenLine className={merged} />;
    case 'calculator':
      return <Calculator className={merged} />;
    case 'theme':
      return <Palette className={merged} />;
    case 'layout_picker':
      return <LayoutGrid className={merged} />;
    case 'layout_switcher':
      return <Layers className={merged} />;
    case 'shortcuts':
      return <Type className={merged} />;
    case 'floating':
      return <Zap className={merged} />;
    case 'one_handed':
      return <MoveHorizontal className={merged} />;
    case 'resize':
      return <Maximize2 className={merged} />;
    case 'settings':
      return (
        <Settings
          className={
            animated ? `${className} animate-[spin_5s_linear_infinite]` : className
          }
        />
      );
    case 'sparkle':
    default:
      return <Sparkles className={merged} />;
  }
}

function renderLottieJsonPreview(iconData: string, className: string): React.ReactNode {
  let effect = 'pulse_orb';
  let color1 = '#22d3ee';
  let color2 = '#6366f1';
  let title = '';
  try {
    const parsed = JSON.parse(iconData);
    if (parsed?.talgolEffect) effect = String(parsed.talgolEffect);
    if (parsed?.nm) title = String(parsed.nm);
    if (Array.isArray(parsed?.layers) && parsed.layers[0]) {
      if (parsed.layers[0].c) color1 = String(parsed.layers[0].c);
      if (parsed.layers[0].c2) color2 = String(parsed.layers[0].c2);
    }
  } catch {
    // fallback animated badge
  }

  if (effect === 'wave_bars') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label={title || 'Lottie EQ'}>
        <rect x="3" y="8" width="3" height="8" rx="1.5" fill={color1}>
          <animate attributeName="height" values="6;16;6" dur="0.9s" repeatCount="indefinite" />
          <animate attributeName="y" values="9;4;9" dur="0.9s" repeatCount="indefinite" />
        </rect>
        <rect x="10.5" y="5" width="3" height="14" rx="1.5" fill={color2}>
          <animate attributeName="height" values="14;6;14" dur="0.9s" repeatCount="indefinite" />
          <animate attributeName="y" values="5;9;5" dur="0.9s" repeatCount="indefinite" />
        </rect>
        <rect x="18" y="8" width="3" height="8" rx="1.5" fill={color1}>
          <animate attributeName="height" values="6;16;6" dur="0.9s" begin="0.3s" repeatCount="indefinite" />
          <animate attributeName="y" values="9;4;9" dur="0.9s" begin="0.3s" repeatCount="indefinite" />
        </rect>
      </svg>
    );
  }

  if (effect === 'star_spin') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label={title || 'Lottie Star'}>
        <polygon
          points="12,2 14.9,8.6 22,9.3 16.6,14 18.2,21 12,17.3 5.8,21 7.4,14 2,9.3 9.1,8.6"
          fill={color1}
          stroke={color2}
          strokeWidth="1.2"
        >
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 12 12"
            to="360 12 12"
            dur="4s"
            repeatCount="indefinite"
          />
        </polygon>
      </svg>
    );
  }

  if (effect === 'orbit_ring') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label={title || 'Lottie Orbit'}>
        <circle cx="12" cy="12" r="8" fill="none" stroke={color1} strokeWidth="2" strokeDasharray="16 8">
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 12 12"
            to="360 12 12"
            dur="2.4s"
            repeatCount="indefinite"
          />
        </circle>
        <circle cx="12" cy="12" r="3" fill={color2}>
          <animate attributeName="r" values="2.2;3.6;2.2" dur="1.2s" repeatCount="indefinite" />
        </circle>
      </svg>
    );
  }

  if (effect === 'liquid_wave') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label={title || 'Lottie Wave'}>
        <path
          d="M3 13 C6 8, 10 18, 13 12 C16 7, 19 16, 21 11"
          fill="none"
          stroke={color1}
          strokeWidth="2.4"
          strokeLinecap="round"
        >
          <animate
            attributeName="d"
            values="M3 13 C6 8, 10 18, 13 12 C16 7, 19 16, 21 11;M3 11 C6 17, 10 7, 13 13 C16 18, 19 8, 21 13;M3 13 C6 8, 10 18, 13 12 C16 7, 19 16, 21 11"
            dur="1.8s"
            repeatCount="indefinite"
          />
        </path>
        <circle cx="12" cy="12" r="9" fill="none" stroke={color2} strokeWidth="1.2" opacity="0.45" />
      </svg>
    );
  }

  if (effect === 'prism_diamond') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label={title || 'Lottie Diamond'}>
        <polygon points="12,3 21,12 12,21 3,12" fill={color1} fillOpacity="0.28" stroke={color2} strokeWidth="1.8">
          <animateTransform
            attributeName="transform"
            type="scale"
            values="1;0.84;1"
            additive="sum"
            dur="1.5s"
            repeatCount="indefinite"
          />
        </polygon>
        <circle cx="12" cy="12" r="2.8" fill={color1} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className={className} aria-label={title || 'Lottie Icon'}>
      <circle cx="12" cy="12" r="7" fill={color1} opacity="0.28">
        <animate attributeName="r" values="5;10;5" dur="1.6s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.4;0.05;0.4" dur="1.6s" repeatCount="indefinite" />
      </circle>
      <circle cx="12" cy="12" r="4.5" fill={color2} />
    </svg>
  );
}

interface KeyIconRendererProps {
  iconFormat?: KeyIconFormat;
  iconStyleId?: string;
  iconName?: string;
  iconData?: string;
  iconScale?: KeyImageScaleType;
  iconSizeScale?: number;
  iconOffsetX?: number;
  iconOffsetY?: number;
  iconAlpha?: number;
  className?: string;
}

function getScaleWrapperStyle(iconScale?: KeyImageScaleType): React.CSSProperties {
  switch (iconScale) {
    case 'full_cover':
      return {};
    case 'fit_xy':
      return { transform: 'scale(1.24, 0.92)' };
    case 'center_crop':
      return { transform: 'scale(1.22)' };
    case 'center_inside':
      return { transform: 'scale(0.8)' };
    case 'fit_start':
      return { transform: 'translate(-2px, -2px) scale(0.92)' };
    case 'fit_end':
      return { transform: 'translate(2px, 2px) scale(0.92)' };
    case 'center':
      return { transform: 'scale(1)' };
    case 'fit_center':
    default:
      return {};
  }
}

export const KeyIconRenderer: React.FC<KeyIconRendererProps> = ({
  iconFormat = 'svg',
  iconStyleId,
  iconName,
  iconData,
  iconScale = 'fit_center',
  iconSizeScale = 1,
  iconOffsetX = 0,
  iconOffsetY = 0,
  iconAlpha = 1,
  className = 'w-4 h-4',
}) => {
  if (!iconName && !iconData && !iconStyleId) return null;

  const isFullCover = iconScale === 'full_cover';
  const effectiveClassName = isFullCover ? 'w-full h-full' : className;
  const clampedAlpha = Math.max(0.05, Math.min(1, iconAlpha ?? 1));
  const clampedSizeScale = Math.max(0.4, Math.min(2.5, iconSizeScale ?? 1));
  const sizeScaleTransform =
    Math.abs(clampedSizeScale - 1) > 0.001 ? `scale(${clampedSizeScale})` : undefined;
  const scaleWrap = getScaleWrapperStyle(iconScale);
  const offsetTransform =
    iconOffsetX || iconOffsetY
      ? `translate(${iconOffsetX}px, ${iconOffsetY}px)`
      : undefined;
  const combinedTransform = [offsetTransform, sizeScaleTransform, scaleWrap.transform]
    .filter(Boolean)
    .join(' ') || undefined;
  const fullCoverOrSkippedTransform = [offsetTransform, sizeScaleTransform]
    .filter(Boolean)
    .join(' ') || undefined;

  const wrapWithPositionAndAlpha = (node: React.ReactNode, skipScale = false) => {
    const transform = skipScale || isFullCover ? fullCoverOrSkippedTransform : combinedTransform;
    if (!transform && clampedAlpha === 1 && !isFullCover) return node;
    return (
      <span
        className={
          isFullCover
            ? 'w-full h-full flex items-center justify-center pointer-events-none select-none transition-transform'
            : 'inline-flex items-center justify-center shrink-0 pointer-events-none select-none transition-transform'
        }
        style={{
          opacity: clampedAlpha,
          transform,
        }}
      >
        {node}
      </span>
    );
  };

  if ((iconFormat === 'png' || iconFormat === 'webp') && iconData) {
    return wrapWithPositionAndAlpha(
      <img
        src={iconData}
        alt={iconName || 'key icon'}
        className={`${effectiveClassName} pointer-events-none select-none`}
        style={getKeyImageObjectStyle(iconScale)}
      />,
      true
    );
  }

  if (iconFormat === 'lottie_json' && iconData) {
    return wrapWithPositionAndAlpha(renderLottieJsonPreview(iconData, effectiveClassName));
  }

  if ((iconFormat === 'svg' || iconFormat === 'animated_svg') && iconData && iconData.trim().startsWith('<svg')) {
    return wrapWithPositionAndAlpha(
      <span
        className={`inline-flex items-center justify-center ${
          iconFormat === 'animated_svg' ? 'animate-pulse' : ''
        } ${isFullCover ? 'w-full h-full [&>svg]:w-full [&>svg]:h-full' : effectiveClassName}`}
        dangerouslySetInnerHTML={{
          __html: iconData.replace(/on\w+\s*=\s*["'][^"']*["']/gi, ''),
        }}
      />
    );
  }

  if ((iconFormat === 'svg' || iconFormat === 'animated_svg') && iconData && iconData.startsWith('data:image')) {
    return wrapWithPositionAndAlpha(
      <img
        src={iconData}
        alt={iconName || 'key icon'}
        className={`${effectiveClassName} pointer-events-none select-none ${
          iconFormat === 'animated_svg' ? 'animate-bounce' : ''
        }`}
        style={getKeyImageObjectStyle(iconScale)}
      />,
      true
    );
  }

  const styledSvgPreset =
    iconFormat === 'animated_svg'
      ? ANIMATED_SVG_STYLE_PRESETS.find((p) => p.id === iconStyleId)
      : SVG_ICON_STYLE_PRESETS.find((p) => p.id === iconStyleId);

  const innerIcon = renderCuratedLucideIcon(
    iconName || 'sparkle',
    isFullCover ? 'w-full h-full p-1' : effectiveClassName,
    iconFormat === 'animated_svg'
  );

  if (styledSvgPreset && styledSvgPreset.id !== 'svg_minimal') {
    return wrapWithPositionAndAlpha(
      <span
        className={`inline-flex items-center justify-center ${
          isFullCover ? 'w-full h-full p-1' : 'rounded-lg p-1 shadow-sm'
        } ${styledSvgPreset.effect || ''}`}
        style={{
          background: `linear-gradient(145deg, ${styledSvgPreset.from}, ${styledSvgPreset.to})`,
          color: styledSvgPreset.textColor || '#ffffff',
          border: styledSvgPreset.border ? `1px solid ${styledSvgPreset.border}` : undefined,
        }}
      >
        {innerIcon}
      </span>
    );
  }

  return wrapWithPositionAndAlpha(innerIcon);
};
