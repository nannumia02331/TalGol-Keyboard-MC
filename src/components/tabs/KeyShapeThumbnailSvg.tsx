import React, { useId } from 'react';
import { KeyShapeType } from '../../types/keyboard';

const FolderTabKeySvg: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  fill?: string;
  stroke?: string;
}> = ({ x, y, w, h, fill = '#161C24', stroke = '#64748B' }) => {
  const x1 = x + w * 0.1;
  const x2 = x + w * 0.45;
  const x3 = x + w * 0.56;
  const x4 = x + w * 0.9;
  const xR = x + w;
  const y1 = y + h * 0.14;
  const y2 = y + h * 0.24;
  const yB = y + h;
  const yCham = y + h * 0.85;
  const xBl = x + w * 0.11;
  const xBr = x + w * 0.89;
  const pts = `${x1},${y} ${x2},${y} ${x3},${y1} ${x4},${y1} ${xR},${y2} ${xR},${yCham} ${xBr},${yB} ${xBl},${yB} ${x},${yCham} ${x},${y1}`;
  return (
    <polygon
      points={pts}
      fill={fill}
      stroke={stroke}
      strokeWidth="0.75"
      strokeLinejoin="round"
    />
  );
};

const HexBevelKeySvg: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  fill?: string;
  stroke?: string;
}> = ({ x, y, w, h, fill = '#FFFFFF', stroke = '#64748B' }) => {
  const dx = Math.min(2.4, w * 0.14);
  const ym = y + h / 2;
  const pts = `${x + dx},${y} ${x + w - dx},${y} ${x + w},${ym} ${x + w - dx},${y + h} ${x + dx},${y + h} ${x},${ym}`;
  return <polygon points={pts} fill={fill} stroke={stroke} strokeWidth="0.75" />;
};

interface HeroStyleSpec {
  bg: string;
  keyFill: string;
  keyStroke: string;
  textColor: string;
  is3d?: boolean;
  depthFill?: string;
  glossy?: boolean;
  path?: string;
  pillRx?: number;
  dashArray?: string;
  dotArray?: string;
  doubleBorder?: boolean;
  stitch?: boolean;
  stripeOverlay?: boolean;
  dotPattern?: boolean;
  cornerCut?: boolean;
  sideStripe?: boolean;
  bevel?: boolean;
  crystal?: boolean;
  layered?: boolean;
  metallic?: boolean;
  glass?: boolean;
  neon?: boolean;
  carbon?: boolean;
  cartoon?: boolean;
}

function getHeroSpec(shape: KeyShapeType): HeroStyleSpec | null {
  switch (shape) {
    // New 2D Shapes
    case 'outline_2d':
      return { bg: '#F8FAFC', keyFill: '#FFFFFF', keyStroke: '#2563EB', textColor: '#0F172A', pillRx: 7 };
    case 'dashed_2d':
      return { bg: '#F8FAFC', keyFill: '#FFFFFF', keyStroke: '#2563EB', textColor: '#0F172A', pillRx: 7, dashArray: '4 2.5' };
    case 'dotted_2d':
      return { bg: '#FDF2F8', keyFill: '#F472B6', keyStroke: '#DB2777', textColor: '#FFFFFF', pillRx: 7, dotArray: '1.5 2.5', dotPattern: true };
    case 'stripe_2d':
      return { bg: '#EFF6FF', keyFill: '#60A5FA', keyStroke: '#1D4ED8', textColor: '#0F172A', pillRx: 7, stripeOverlay: true };
    case 'double_border_2d':
      return { bg: '#F5F3FF', keyFill: '#DDD6FE', keyStroke: '#7C3AED', textColor: '#1E1B4B', pillRx: 7, doubleBorder: true };
    case 'corner_cut_2d':
      return { bg: '#FFFBEB', keyFill: '#FDE68A', keyStroke: '#D97706', textColor: '#1E293B', pillRx: 4, cornerCut: true };
    case 'diamond_2d':
      return { bg: '#F5F3FF', keyFill: '#C084FC', keyStroke: '#7E22CE', textColor: '#0F172A', path: 'M 60 11 L 104 45 L 60 79 L 16 45 Z' };
    case 'trapezoid_2d':
      return { bg: '#ECFEFF', keyFill: '#67E8F9', keyStroke: '#0E7490', textColor: '#0F172A', path: 'M 28 16 L 92 16 L 106 74 L 14 74 Z' };
    case 'parallelogram_2d':
      return { bg: '#FDF2F8', keyFill: '#F472B6', keyStroke: '#BE185D', textColor: '#0F172A', path: 'M 28 16 L 106 16 L 92 74 L 14 74 Z' };
    case 'angled_2d':
      return { bg: '#EFF6FF', keyFill: '#93C5FD', keyStroke: '#0284C7', textColor: '#0F172A', path: 'M 14 30 L 30 15 L 104 15 L 104 74 L 14 74 Z' };
    case 'wavy_2d':
      return { bg: '#FEFCE8', keyFill: '#FDE047', keyStroke: '#CA8A04', textColor: '#0F172A', path: 'M 18 20 Q 38 10 60 18 Q 82 10 102 20 Q 108 45 102 70 Q 82 80 60 72 Q 38 80 18 70 Q 12 45 18 20 Z' };
    case 'flower_2d':
      return { bg: '#FDF2F8', keyFill: '#F9A8D4', keyStroke: '#DB2777', textColor: '#0F172A', path: 'M 26 24 Q 36 10 50 18 Q 60 8 70 18 Q 84 10 94 24 Q 108 32 100 45 Q 108 58 94 66 Q 84 80 70 72 Q 60 82 50 72 Q 36 80 26 66 Q 12 58 20 45 Q 12 32 26 24 Z' };
    case 'cloud_2d':
      return { bg: '#F0F9FF', keyFill: '#BAE6FD', keyStroke: '#0284C7', textColor: '#0F172A', path: 'M 28 32 Q 34 14 52 18 Q 66 10 82 22 Q 98 24 100 42 Q 106 60 90 70 Q 74 78 60 72 Q 44 78 28 70 Q 14 60 18 44 Q 16 34 28 32 Z' };
    case 'heart_2d':
      return { bg: '#FFF1F2', keyFill: '#FB7185', keyStroke: '#BE123C', textColor: '#0F172A', path: 'M 60 28 C 52 10 22 12 20 34 C 18 54 44 68 60 79 C 76 68 102 54 100 34 C 98 12 68 10 60 28 Z' };
    case 'star_2d':
      return { bg: '#FFFBEB', keyFill: '#FACC15', keyStroke: '#D97706', textColor: '#0F172A', path: 'M 60 10 L 72 32 L 98 35 L 78 53 L 84 78 L 60 66 L 36 78 L 42 53 L 22 35 L 48 32 Z' };
    case 'ticket_2d':
      return { bg: '#F5F3FF', keyFill: '#DDD6FE', keyStroke: '#7C3AED', textColor: '#1E1B4B', path: 'M 18 16 L 102 16 L 102 34 A 8 8 0 0 0 102 56 L 102 74 L 18 74 L 18 56 A 8 8 0 0 0 18 34 Z' };
    case 'scalloped_2d':
      return { bg: '#ECFDF5', keyFill: '#A7F3D0', keyStroke: '#059669', textColor: '#0F172A', path: 'M 22 18 Q 32 10 42 18 Q 52 10 60 18 Q 68 10 78 18 Q 88 10 98 18 Q 106 30 98 40 Q 106 50 98 60 Q 104 72 94 74 Q 82 82 72 74 Q 60 82 48 74 Q 36 82 26 74 Q 14 72 22 60 Q 14 50 22 40 Q 14 30 22 18 Z' };
    case 'badge_2d':
      return { bg: '#EFF6FF', keyFill: '#7DD3FC', keyStroke: '#0284C7', textColor: '#0F172A', path: 'M 22 22 Q 42 20 60 12 Q 78 20 98 22 Q 106 36 98 45 Q 106 54 98 68 Q 78 70 60 78 Q 42 70 22 68 Q 14 54 22 45 Q 14 36 22 22 Z' };
    case 'ribbon_2d':
      return { bg: '#F5F3FF', keyFill: '#C084FC', keyStroke: '#7E22CE', textColor: '#0F172A', path: 'M 14 20 L 106 20 L 94 45 L 106 70 L 14 70 L 26 45 Z' };
    case 'stitch_2d':
      return { bg: '#F0FDF4', keyFill: '#BBF7D0', keyStroke: '#16A34A', textColor: '#0F172A', pillRx: 8, stitch: true };
    case 'shield_2d':
      return { bg: '#EFF6FF', keyFill: '#60A5FA', keyStroke: '#1D4ED8', textColor: '#0F172A', path: 'M 22 18 Q 60 10 98 18 L 96 48 Q 86 68 60 79 Q 34 68 24 48 Z' };
    case 'chevron_2d':
      return { bg: '#FFF7ED', keyFill: '#FDBA74', keyStroke: '#EA580C', textColor: '#0F172A', path: 'M 16 18 L 88 18 L 106 45 L 88 72 L 16 72 L 30 45 Z' };
    case 'side_stripe_2d':
      return { bg: '#F5F3FF', keyFill: '#E9D5FF', keyStroke: '#7C3AED', textColor: '#0F172A', pillRx: 7, sideStripe: true };
    case 'capsule_2d':
      return { bg: '#FDF2F8', keyFill: '#F472B6', keyStroke: '#BE185D', textColor: '#FFFFFF', pillRx: 26 };
    case 'circle_2d':
      return { bg: '#F5F3FF', keyFill: '#8B5CF6', keyStroke: '#6D28D9', textColor: '#FFFFFF', pillRx: 29 };
    case 'octagon_2d':
      return { bg: '#FFF7ED', keyFill: '#FB923C', keyStroke: '#C2410C', textColor: '#0F172A', path: 'M 34 15 L 86 15 L 104 33 L 104 55 L 86 73 L 34 73 L 16 55 L 16 33 Z' };
    case 'leaf_2d':
      return { bg: '#F0FDF4', keyFill: '#4ADE80', keyStroke: '#15803D', textColor: '#0F172A', path: 'M 20 18 C 50 12 90 20 104 32 C 102 62 70 78 22 76 C 16 58 14 36 20 18 Z' };
    case 'panel_2d':
      return { bg: '#ECFEFF', keyFill: '#67E8F9', keyStroke: '#0891B2', textColor: '#0F172A', path: 'M 24 15 L 96 15 L 104 23 L 104 65 L 96 73 L 24 73 L 16 65 L 16 23 Z' };
    case 'arrow_2d':
      return { bg: '#FFF7ED', keyFill: '#FB923C', keyStroke: '#C2410C', textColor: '#0F172A', path: 'M 16 18 L 86 18 L 104 44 L 86 70 L 16 70 L 26 44 Z' };
    case 'rounded_diamond_2d':
      return { bg: '#F0FDFA', keyFill: '#2DD4BF', keyStroke: '#0F766E', textColor: '#0F172A', path: 'M 60 15 Q 92 28 104 44 Q 92 60 60 73 Q 28 60 16 44 Q 28 28 60 15 Z' };
    case 'petal_2d':
      return { bg: '#FDF2F8', keyFill: '#F472B6', keyStroke: '#BE185D', textColor: '#0F172A', path: 'M 22 18 Q 60 12 98 18 Q 106 44 98 70 Q 60 76 22 70 Q 14 44 22 18 Z' };
    case 'pentagon_2d':
      return { bg: '#F5F3FF', keyFill: '#A855F7', keyStroke: '#6B21A8', textColor: '#FFFFFF', path: 'M 60 12 L 100 38 L 84 76 L 36 76 L 20 38 Z' };
    case 'parallelogram_left_2d':
      return { bg: '#F0F9FF', keyFill: '#7DD3FC', keyStroke: '#0284C7', textColor: '#0F172A', path: 'M 14 16 L 92 16 L 106 74 L 28 74 Z' };
    case 'ribbon_notch_2d':
      return { bg: '#F5F3FF', keyFill: '#D8B4FE', keyStroke: '#7E22CE', textColor: '#0F172A', path: 'M 18 16 L 102 16 L 88 45 L 102 74 L 18 74 Z' };
    case 'chevron_left_2d':
      return { bg: '#FFF7ED', keyFill: '#FB923C', keyStroke: '#C2410C', textColor: '#0F172A', path: 'M 28 18 L 104 18 L 90 45 L 104 72 L 28 72 L 12 45 Z' };
    case 'swept_petal_2d':
      return { bg: '#FDF2F8', keyFill: '#EC4899', keyStroke: '#BE185D', textColor: '#FFFFFF', path: 'M 18 32 Q 18 14 40 14 L 102 14 Q 102 74 52 74 L 18 74 Z' };

    // New 3D Shapes
    case 'glossy_3d':
      return { bg: '#0F172A', keyFill: '#2563EB', keyStroke: '#93C5FD', textColor: '#FFFFFF', is3d: true, depthFill: '#1E3A8A', glossy: true, pillRx: 14 };
    case 'bevel_3d':
      return { bg: '#0F172A', keyFill: '#7C3AED', keyStroke: '#DDD6FE', textColor: '#FFFFFF', is3d: true, depthFill: '#4C1D95', bevel: true, pillRx: 6 };
    case 'crystal_3d':
      return { bg: '#09111E', keyFill: '#0EA5E9', keyStroke: '#E0F2FE', textColor: '#FFFFFF', is3d: true, depthFill: '#0369A1', crystal: true, path: 'M 30 14 L 90 14 L 105 32 L 105 58 L 90 76 L 30 76 L 15 58 L 15 32 Z' };
    case 'layered_3d':
      return { bg: '#0F172A', keyFill: '#0284C7', keyStroke: '#BAE6FD', textColor: '#FFFFFF', is3d: true, depthFill: '#075985', layered: true, pillRx: 10 };
    case 'metallic_3d':
      return { bg: '#0F172A', keyFill: '#CBD5E1', keyStroke: '#F8FAFC', textColor: '#0F172A', is3d: true, depthFill: '#64748B', metallic: true, pillRx: 9 };
    case 'glass_3d':
      return { bg: '#1E293B', keyFill: 'rgba(148,163,184,0.48)', keyStroke: '#FFFFFF', textColor: '#FFFFFF', is3d: true, depthFill: '#334155', glass: true, pillRx: 12 };
    case 'neon_3d':
      return { bg: '#09090D', keyFill: '#111827', keyStroke: '#D946EF', textColor: '#FFFFFF', is3d: true, depthFill: '#701A75', neon: true, pillRx: 10 };
    case 'textured_3d':
      return { bg: '#0F172A', keyFill: '#334155', keyStroke: '#94A3B8', textColor: '#FFFFFF', is3d: true, depthFill: '#0F172A', carbon: true, pillRx: 9 };
    case 'cartoon_3d':
      return { bg: '#0F172A', keyFill: '#FACC15', keyStroke: '#0F172A', textColor: '#0F172A', is3d: true, depthFill: '#CA8A04', cartoon: true, glossy: true, pillRx: 13 };
    case 'pillow_3d':
      return { bg: '#0F172A', keyFill: '#3B82F6', keyStroke: '#BAE6FD', textColor: '#FFFFFF', is3d: true, depthFill: '#1D4ED8', glossy: true, path: 'M 18 16 Q 60 26 102 16 Q 108 45 102 74 Q 60 64 18 74 Q 12 45 18 16 Z' };
    case 'diamond_3d':
      return { bg: '#0F172A', keyFill: '#2563EB', keyStroke: '#BAE6FD', textColor: '#FFFFFF', is3d: true, depthFill: '#1E3A8A', glossy: true, path: 'M 60 11 L 104 45 L 60 79 L 16 45 Z' };
    case 'octagon_3d':
      return { bg: '#0F172A', keyFill: '#16A34A', keyStroke: '#BBF7D0', textColor: '#FFFFFF', is3d: true, depthFill: '#14532D', glossy: true, path: 'M 32 14 L 88 14 L 103 29 L 103 61 L 88 76 L 32 76 L 17 61 L 17 29 Z' };
    case 'hex_3d':
      return { bg: '#0F172A', keyFill: '#EC4899', keyStroke: '#FBCFE8', textColor: '#FFFFFF', is3d: true, depthFill: '#9D174D', glossy: true, path: 'M 32 14 L 88 14 L 105 45 L 88 76 L 32 76 L 15 45 Z' };
    case 'cloud_3d':
      return { bg: '#0F172A', keyFill: '#38BDF8', keyStroke: '#E0F2FE', textColor: '#FFFFFF', is3d: true, depthFill: '#0369A1', glossy: true, path: 'M 28 32 Q 34 14 52 18 Q 66 10 82 22 Q 98 24 100 42 Q 106 60 90 70 Q 74 78 60 72 Q 44 78 28 70 Q 14 60 18 44 Q 16 34 28 32 Z' };
    case 'flower_3d':
      return { bg: '#0F172A', keyFill: '#EC4899', keyStroke: '#FCE7F3', textColor: '#FFFFFF', is3d: true, depthFill: '#9D174D', glossy: true, path: 'M 26 24 Q 36 10 50 18 Q 60 8 70 18 Q 84 10 94 24 Q 108 32 100 45 Q 108 58 94 66 Q 84 80 70 72 Q 60 82 50 72 Q 36 80 26 66 Q 12 58 20 45 Q 12 32 26 24 Z' };
    case 'heart_3d':
      return { bg: '#0F172A', keyFill: '#EF4444', keyStroke: '#FECACA', textColor: '#FFFFFF', is3d: true, depthFill: '#991B1B', glossy: true, path: 'M 60 28 C 52 10 22 12 20 34 C 18 54 44 68 60 79 C 76 68 102 54 100 34 C 98 12 68 10 60 28 Z' };
    case 'star_3d':
      return { bg: '#0F172A', keyFill: '#F59E0B', keyStroke: '#FEF08A', textColor: '#FFFFFF', is3d: true, depthFill: '#B45309', glossy: true, path: 'M 60 10 L 72 32 L 98 35 L 78 53 L 84 78 L 60 66 L 36 78 L 42 53 L 22 35 L 48 32 Z' };
    case 'shield_3d':
      return { bg: '#0F172A', keyFill: '#0284C7', keyStroke: '#BAE6FD', textColor: '#FFFFFF', is3d: true, depthFill: '#075985', glossy: true, path: 'M 22 18 Q 60 10 98 18 L 96 48 Q 86 68 60 79 Q 34 68 24 48 Z' };
    case 'ticket_3d':
      return { bg: '#0F172A', keyFill: '#A855F7', keyStroke: '#F3E8FF', textColor: '#FFFFFF', is3d: true, depthFill: '#6B21A8', glossy: true, path: 'M 18 16 L 102 16 L 102 34 A 8 8 0 0 0 102 56 L 102 74 L 18 74 L 18 56 A 8 8 0 0 0 18 34 Z' };
    case 'ribbon_3d':
      return { bg: '#0F172A', keyFill: '#8B5CF6', keyStroke: '#DDD6FE', textColor: '#FFFFFF', is3d: true, depthFill: '#5B21B6', glossy: true, path: 'M 14 20 L 106 20 L 94 45 L 106 70 L 14 70 L 26 45 Z' };
    case 'crown_3d':
      return { bg: '#0F172A', keyFill: '#F59E0B', keyStroke: '#FEF08A', textColor: '#FFFFFF', is3d: true, depthFill: '#B45309', glossy: true, path: 'M 16 26 L 34 46 L 46 16 L 60 40 L 74 16 L 86 46 L 104 26 L 96 74 L 24 74 Z' };
    case 'droplet_3d':
      return { bg: '#0F172A', keyFill: '#0EA5E9', keyStroke: '#BAE6FD', textColor: '#FFFFFF', is3d: true, depthFill: '#0369A1', glossy: true, path: 'M 60 10 C 80 30 92 46 92 60 A 32 28 0 0 1 28 60 C 28 46 40 30 60 10 Z' };
    case 'leaf_3d':
      return { bg: '#0F172A', keyFill: '#22C55E', keyStroke: '#DCFCE7', textColor: '#FFFFFF', is3d: true, depthFill: '#15803D', glossy: true, path: 'M 20 18 C 50 12 90 20 104 32 C 102 62 70 78 22 76 C 16 58 14 36 20 18 Z' };
    case 'arrow_3d':
      return { bg: '#0F172A', keyFill: '#0284C7', keyStroke: '#BAE6FD', textColor: '#FFFFFF', is3d: true, depthFill: '#0369A1', glossy: true, path: 'M 16 18 L 86 18 L 104 44 L 86 70 L 16 70 L 26 44 Z' };
    case 'clover_3d':
      return { bg: '#0F172A', keyFill: '#16A34A', keyStroke: '#DCFCE7', textColor: '#FFFFFF', is3d: true, depthFill: '#14532D', glossy: true, path: 'M 60 44 C 60 28 42 16 38 28 C 34 38 46 44 60 44 C 46 44 34 50 38 60 C 42 72 60 60 60 44 C 60 60 78 72 82 60 C 86 50 74 44 60 44 C 74 44 86 38 82 28 C 78 16 60 28 60 44 Z' };
    case 'panel_3d':
      return { bg: '#0F172A', keyFill: '#6366F1', keyStroke: '#E0E7FF', textColor: '#FFFFFF', is3d: true, depthFill: '#4338CA', glossy: true, path: 'M 24 15 L 96 15 L 104 23 L 104 65 L 96 73 L 24 73 L 16 65 L 16 23 Z' };
    default:
      return null;
  }
}

export const KeyShapeThumbnailSvg: React.FC<{
  shape: KeyShapeType;
  selected: boolean;
  heightClass?: string;
}> = ({ shape, selected, heightClass = 'h-24' }) => {
  const uid = useId().replace(/:/g, '');
  const accent = selected ? '#10B981' : '#94A3B8';

  const heroSpec = getHeroSpec(shape);
  if (heroSpec) {
    const clipId = `clip-${uid}`;
    const glossId = `gloss-${uid}`;
    const stripeId = `stripe-${uid}`;
    const dotId = `dot-${uid}`;
    const carbonId = `carbon-${uid}`;
    const metalId = `metal-${uid}`;

    return (
      <svg viewBox="0 0 120 90" className={`w-full ${heightClass} rounded-xl bg-slate-200/75 p-1`}>
        <defs>
          <linearGradient id={glossId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.6" />
            <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.18" />
          </linearGradient>
          <linearGradient id={metalId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="35%" stopColor="#94A3B8" />
            <stop offset="55%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#64748B" />
          </linearGradient>
          <pattern id={stripeId} width="10" height="10" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
            <rect width="5" height="10" fill="#FFFFFF" fillOpacity="0.34" />
          </pattern>
          <pattern id={dotId} width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="5" cy="5" r="2.2" fill="#FFFFFF" fillOpacity="0.38" />
          </pattern>
          <pattern id={carbonId} width="6" height="6" patternUnits="userSpaceOnUse">
            <rect width="3" height="3" fill="#FFFFFF" fillOpacity="0.12" />
            <rect x="3" y="3" width="3" height="3" fill="#000000" fillOpacity="0.28" />
          </pattern>
          {heroSpec.path ? (
            <clipPath id={clipId}>
              <path d={heroSpec.path} />
            </clipPath>
          ) : (
            <clipPath id={clipId}>
              <rect x="16" y="15" width="88" height="58" rx={heroSpec.pillRx ?? 8} />
            </clipPath>
          )}
        </defs>

        <rect x="3" y="3" width="114" height="84" rx="12" fill={heroSpec.bg} />

        {/* Layered 3D Back Tier */}
        {heroSpec.layered && (
          <rect
            x="16"
            y="22"
            width="88"
            height="58"
            rx={heroSpec.pillRx ?? 10}
            fill={heroSpec.depthFill || '#075985'}
            stroke="#38BDF8"
            strokeWidth="1"
          />
        )}

        {/* 3D Depth Base Layer */}
        {heroSpec.is3d && (
          <g transform="translate(0, 5)">
            {heroSpec.path ? (
              <path d={heroSpec.path} fill={heroSpec.depthFill || '#0F172A'} opacity="0.92" />
            ) : (
              <rect
                x="16"
                y="15"
                width="88"
                height="58"
                rx={heroSpec.pillRx ?? 8}
                fill={heroSpec.depthFill || '#0F172A'}
                opacity="0.92"
              />
            )}
          </g>
        )}

        {/* Main Hero Key Shape Body */}
        {heroSpec.path ? (
          <path
            d={heroSpec.path}
            fill={heroSpec.metallic ? `url(#${metalId})` : heroSpec.keyFill}
            stroke={heroSpec.keyStroke}
            strokeWidth={heroSpec.neon ? '2.4' : '1.8'}
            strokeLinejoin="round"
            strokeDasharray={heroSpec.dashArray ?? heroSpec.dotArray}
          />
        ) : (
          <rect
            x="16"
            y="15"
            width="88"
            height="58"
            rx={heroSpec.pillRx ?? 8}
            fill={heroSpec.metallic ? `url(#${metalId})` : heroSpec.keyFill}
            stroke={heroSpec.keyStroke}
            strokeWidth={heroSpec.neon ? '2.4' : heroSpec.cartoon ? '2.2' : '1.8'}
            strokeDasharray={heroSpec.dashArray ?? heroSpec.dotArray}
          />
        )}

        {/* Clipped Pattern / Gloss / Facet Overlays */}
        <g clipPath={`url(#${clipId})`}>
          {heroSpec.stripeOverlay && <rect x="0" y="0" width="120" height="90" fill={`url(#${stripeId})`} />}
          {heroSpec.dotPattern && <rect x="0" y="0" width="120" height="90" fill={`url(#${dotId})`} />}
          {heroSpec.carbon && <rect x="0" y="0" width="120" height="90" fill={`url(#${carbonId})`} />}
          {heroSpec.sideStripe && (
            <>
              <rect x="16" y="15" width="12" height="58" fill="#A855F7" fillOpacity="0.45" />
              <rect x="92" y="15" width="12" height="58" fill="#A855F7" fillOpacity="0.45" />
            </>
          )}
          {heroSpec.cornerCut && (
            <>
              <circle cx="16" cy="15" r="8" fill="#F59E0B" fillOpacity="0.65" />
              <circle cx="104" cy="15" r="8" fill="#F59E0B" fillOpacity="0.65" />
              <circle cx="16" cy="73" r="8" fill="#F59E0B" fillOpacity="0.65" />
              <circle cx="104" cy="73" r="8" fill="#F59E0B" fillOpacity="0.65" />
            </>
          )}
          {heroSpec.bevel && (
            <>
              <polygon points="16,15 104,15 92,26 28,26" fill="#FFFFFF" fillOpacity="0.35" />
              <polygon points="16,73 104,73 92,62 28,62" fill="#000000" fillOpacity="0.28" />
            </>
          )}
          {heroSpec.crystal && (
            <>
              <polygon points="15,32 60,14 60,45" fill="#FFFFFF" fillOpacity="0.38" />
              <polygon points="105,32 60,14 60,45" fill="#BAE6FD" fillOpacity="0.28" />
              <polygon points="15,58 60,76 60,45" fill="#0284C7" fillOpacity="0.28" />
            </>
          )}
          {heroSpec.glossy && <rect x="0" y="0" width="120" height="90" fill={`url(#${glossId})`} />}
          {heroSpec.glass && (
            <path d="M 16 15 L 70 15 L 44 73 L 16 73 Z" fill="#FFFFFF" fillOpacity="0.25" />
          )}
        </g>

        {heroSpec.doubleBorder && (
          <rect
            x="20"
            y="19"
            width="80"
            height="50"
            rx="5"
            fill="none"
            stroke={heroSpec.keyStroke}
            strokeWidth="1.4"
          />
        )}

        {heroSpec.stitch && (
          <rect
            x="20"
            y="19"
            width="80"
            height="50"
            rx="6"
            fill="none"
            stroke={heroSpec.keyStroke}
            strokeWidth="1.5"
            strokeDasharray="4 2.5"
          />
        )}

        {heroSpec.cartoon && (
          <g fill="#0F172A" opacity="0.78">
            <circle cx="91" cy="26" r="2.2" />
            <circle cx="85" cy="23" r="1.4" />
            <circle cx="91" cy="20.5" r="1.4" />
            <circle cx="96" cy="23" r="1.4" />
          </g>
        )}

        {/* Crisp Hero Bengali Key Glyph */}
        <text
          x="60"
          y={shape === 'crown_3d' ? '56' : shape === 'droplet_3d' ? '57' : '52'}
          textAnchor="middle"
          fontSize="24"
          fontWeight="800"
          fill={heroSpec.textColor}
          style={{ fontFamily: 'sans-serif' }}
        >
          ক
        </text>
      </svg>
    );
  }

  if (shape === 'folder_tab') {
    return (
      <svg viewBox="0 0 120 90" className={`w-full ${heightClass} rounded-xl bg-slate-900/90 p-1`}>
        <rect x="3" y="3" width="114" height="84" rx="11" fill="#0B0F14" />
        {Array.from({ length: 10 }).map((_, i) => (
          <FolderTabKeySvg key={`ft1-${i}`} x={8 + i * 10.6} y={9} w={8.8} h={14.5} stroke="#475569" />
        ))}
        {Array.from({ length: 9 }).map((_, i) => (
          <FolderTabKeySvg key={`ft2-${i}`} x={13 + i * 10.6} y={27} w={8.8} h={14.5} stroke="#475569" />
        ))}
        <FolderTabKeySvg x={8} y={45} w={14} h={15} fill="#1E293B" stroke="#38BDF8" />
        {Array.from({ length: 7 }).map((_, i) => (
          <FolderTabKeySvg key={`ft3-${i}`} x={24 + i * 10.4} y={45} w={8.6} h={15} stroke="#475569" />
        ))}
        <FolderTabKeySvg x={98} y={45} w={14} h={15} fill="#1E293B" stroke="#38BDF8" />
        <FolderTabKeySvg x={8} y={64} w={12} h={16} fill="#1E293B" stroke="#64748B" />
        <FolderTabKeySvg x={22} y={64} w={9} h={16} stroke="#475569" />
        <FolderTabKeySvg x={33} y={64} w={52} h={16} fill="#131922" stroke="#64748B" />
        <line x1="51" y1="72.5" x2="67" y2="72.5" stroke="#EC4899" strokeWidth="1.7" strokeLinecap="round" />
        <FolderTabKeySvg x={87} y={64} w={9} h={16} stroke="#475569" />
        <FolderTabKeySvg x={98} y={64} w={14} h={16} fill="#1E293B" stroke="#22C55E" />
      </svg>
    );
  }

  if (shape === 'hex_bevel') {
    return (
      <svg viewBox="0 0 120 90" className={`w-full ${heightClass} rounded-xl bg-slate-200/75 p-1`}>
        <rect x="3" y="3" width="114" height="84" rx="12" fill="#0F172A" />
        {Array.from({ length: 10 }).map((_, i) => (
          <HexBevelKeySvg key={`hx1-${i}`} x={8 + i * 10.6} y={9} w={8.6} h={14.5} fill="#1E293B" stroke="#38BDF8" />
        ))}
        {Array.from({ length: 9 }).map((_, i) => (
          <HexBevelKeySvg key={`hx2-${i}`} x={13 + i * 10.6} y={27} w={8.6} h={14.5} fill="#1E293B" stroke="#38BDF8" />
        ))}
        <HexBevelKeySvg x={8} y={45} w={14} h={15} fill="#334155" stroke="#38BDF8" />
        {Array.from({ length: 7 }).map((_, i) => (
          <HexBevelKeySvg key={`hx3-${i}`} x={24 + i * 10.4} y={45} w={8.6} h={15} fill="#1E293B" stroke="#38BDF8" />
        ))}
        <HexBevelKeySvg x={98} y={45} w={14} h={15} fill="#334155" stroke="#38BDF8" />
        <HexBevelKeySvg x={8} y={64} w={12} h={16} fill="#334155" stroke="#38BDF8" />
        <HexBevelKeySvg x={22} y={64} w={9} h={16} fill="#1E293B" stroke="#38BDF8" />
        <HexBevelKeySvg x={33} y={64} w={52} h={16} fill="#1E293B" stroke="#38BDF8" />
        <HexBevelKeySvg x={87} y={64} w={9} h={16} fill="#1E293B" stroke="#38BDF8" />
        <HexBevelKeySvg x={98} y={64} w={14} h={16} fill="#334155" stroke="#38BDF8" />
      </svg>
    );
  }

  if (shape === 'leaf_petal') {
    return (
      <svg viewBox="0 0 120 90" className={`w-full ${heightClass} rounded-xl bg-slate-200/75 p-1`}>
        <rect x="3" y="3" width="114" height="84" rx="12" fill="#ECFDF5" />
        {Array.from({ length: 10 }).map((_, i) => (
          <path
            key={`lp1-${i}`}
            d={`M${8 + i * 10.6 + 4},9 H${8 + i * 10.6 + 8.4} V${19} Q${8 + i * 10.6 + 8.4},23.5 ${8 + i * 10.6 + 4},23.5 H${8 + i * 10.6} V13 Q${8 + i * 10.6},9 ${8 + i * 10.6 + 4},9 Z`}
            fill="#FFFFFF"
            stroke="#10B981"
            strokeWidth="0.7"
          />
        ))}
        {Array.from({ length: 9 }).map((_, i) => (
          <path
            key={`lp2-${i}`}
            d={`M${13 + i * 10.6 + 4},27 H${13 + i * 10.6 + 8.4} V37 Q${13 + i * 10.6 + 8.4},41.5 ${13 + i * 10.6 + 4},41.5 H${13 + i * 10.6} V31 Q${13 + i * 10.6},27 ${13 + i * 10.6 + 4},27 Z`}
            fill="#FFFFFF"
            stroke="#10B981"
            strokeWidth="0.7"
          />
        ))}
        <rect x={8} y={45} width={14} height={15} rx={4} fill="#D1FAE5" stroke="#10B981" strokeWidth="0.8" />
        {Array.from({ length: 7 }).map((_, i) => (
          <path
            key={`lp3-${i}`}
            d={`M${24 + i * 10.4 + 4},45 H${24 + i * 10.4 + 8.4} V55.5 Q${24 + i * 10.4 + 8.4},60 ${24 + i * 10.4 + 4},60 H${24 + i * 10.4} V49.5 Q${24 + i * 10.4},45 ${24 + i * 10.4 + 4},45 Z`}
            fill="#FFFFFF"
            stroke="#10B981"
            strokeWidth="0.7"
          />
        ))}
        <rect x={98} y={45} width={14} height={15} rx={4} fill="#D1FAE5" stroke="#10B981" strokeWidth="0.8" />
        <rect x={8} y={64} width={12} height={16} rx={4} fill="#D1FAE5" stroke="#10B981" strokeWidth="0.8" />
        <rect x={22} y={64} width={9} height={16} rx={3} fill="#FFFFFF" stroke="#10B981" strokeWidth="0.7" />
        <path d="M40,64 H85 V73 Q85,80 78,80 H33 V71 Q33,64 40,64 Z" fill="#FFFFFF" stroke="#10B981" strokeWidth="0.9" />
        <line x1="51" y1="72" x2="67" y2="72" stroke="#10B981" strokeWidth="1.8" strokeLinecap="round" />
        <rect x={87} y={64} width={9} height={16} rx={3} fill="#FFFFFF" stroke="#10B981" strokeWidth="0.7" />
        <rect x={98} y={64} width={14} height={16} rx={4} fill="#D1FAE5" stroke="#10B981" strokeWidth="0.8" />
      </svg>
    );
  }

  if (shape === 'typewriter') {
    return (
      <svg viewBox="0 0 120 90" className={`w-full ${heightClass} rounded-xl bg-slate-200/75 p-1`}>
        <rect x="3" y="3" width="114" height="84" rx="12" fill="#E2E8F0" />
        {Array.from({ length: 10 }).map((_, i) => (
          <circle key={`r1-${i}`} cx={12 + i * 10.6} cy={15} r={3.8} fill="#FFFFFF" stroke="#475569" strokeWidth="1.2" />
        ))}
        {Array.from({ length: 9 }).map((_, i) => (
          <circle key={`r2-${i}`} cx={17 + i * 10.6} cy={31} r={3.8} fill="#FFFFFF" stroke="#475569" strokeWidth="1.2" />
        ))}
        <circle cx={14} cy={49} r={5.4} fill="#CBD5E1" stroke="#475569" strokeWidth="1.3" />
        {Array.from({ length: 7 }).map((_, i) => (
          <circle key={`r3-${i}`} cx={27 + i * 10.6} cy={49} r={3.8} fill="#FFFFFF" stroke="#475569" strokeWidth="1.2" />
        ))}
        <circle cx={106} cy={49} r={5.4} fill="#CBD5E1" stroke="#475569" strokeWidth="1.3" />
        <circle cx={14} cy={69} r={5.2} fill="#CBD5E1" stroke="#475569" strokeWidth="1.3" />
        <circle cx={26} cy={69} r={3.6} fill="#FFFFFF" stroke="#475569" strokeWidth="1.2" />
        <rect x={34} y={62} width={52} height={13} rx={6.5} fill="#FFFFFF" stroke="#475569" strokeWidth="1.4" />
        <line x1="52" y1="68.5" x2="68" y2="68.5" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx={94} cy={69} r={3.6} fill="#FFFFFF" stroke="#475569" strokeWidth="1.2" />
        <circle cx={106} cy={69} r={5.2} fill="#CBD5E1" stroke="#475569" strokeWidth="1.3" />
      </svg>
    );
  }

  const rx =
    shape === 'rectangle' || shape === 'pixel_3d' || shape === 'chamfer_gem' || shape === 'crystal_notch'
      ? 0.8
      : shape === 'pill_round' || shape === 'macaron_cushion'
      ? 5.5
      : shape === 'squircle_pro' || shape === 'wave_arch'
      ? 4.4
      : shape === 'cyber_tab'
      ? 1.5
      : 2.5;

  const isPixel = shape === 'pixel_3d';
  const is3D = shape === 'keycap_3d' || shape === 'soft_3d' || shape === 'macaron_cushion' || shape === 'wave_arch';
  const isNeon = shape === 'neon_frame';
  const isGlass = shape === 'floating_glass' || shape === 'crystal_notch';
  const stroke = isPixel
    ? '#334155'
    : isNeon
    ? '#06B6D4'
    : shape === 'macaron_cushion'
    ? '#F472B6'
    : shape === 'wave_arch'
    ? '#6366F1'
    : isGlass
    ? '#FFFFFF'
    : shape === 'cyber_tab'
    ? '#64748B'
    : '#CBD5E1';

  return (
    <svg viewBox="0 0 120 90" className={`w-full ${heightClass} rounded-xl bg-slate-200/75 p-1`}>
      <rect
        x="3"
        y="3"
        width="114"
        height="84"
        rx="12"
        fill={
          isNeon
            ? '#0F172A'
            : shape === 'macaron_cushion'
            ? '#FCE7F3'
            : shape === 'crystal_notch'
            ? '#1E293B'
            : isGlass
            ? '#CBD5E1'
            : '#E2E8F0'
        }
      />

      {Array.from({ length: 10 }).map((_, i) => (
        <g key={`k1-${i}`}>
          {is3D && (
            <rect
              x={8 + i * 10.6}
              y={10.5}
              width={8.4}
              height={15}
              rx={rx}
              fill={shape === 'macaron_cushion' ? '#F9A8D4' : '#94A3B8'}
              opacity={0.65}
            />
          )}
          <rect
            x={8 + i * 10.6}
            y={9}
            width={8.4}
            height={14.5}
            rx={rx}
            fill={isNeon ? '#1E293B' : isGlass ? 'rgba(255,255,255,0.72)' : '#FFFFFF'}
            stroke={stroke}
            strokeWidth={isPixel || isNeon ? 1.1 : 0.75}
          />
        </g>
      ))}

      {Array.from({ length: 9 }).map((_, i) => (
        <g key={`k2-${i}`}>
          {is3D && (
            <rect
              x={13 + i * 10.6}
              y={28.5}
              width={8.4}
              height={15}
              rx={rx}
              fill={shape === 'macaron_cushion' ? '#F9A8D4' : '#94A3B8'}
              opacity={0.65}
            />
          )}
          <rect
            x={13 + i * 10.6}
            y={27}
            width={8.4}
            height={14.5}
            rx={rx}
            fill={isNeon ? '#1E293B' : isGlass ? 'rgba(255,255,255,0.72)' : '#FFFFFF'}
            stroke={stroke}
            strokeWidth={isPixel || isNeon ? 1.1 : 0.75}
          />
        </g>
      ))}

      <rect
        x={8}
        y={45}
        width={14}
        height={15}
        rx={shape === 'pill_round' || shape === 'macaron_cushion' ? 7 : rx}
        fill={isNeon ? '#1E293B' : shape === 'macaron_cushion' ? '#FBCFE8' : '#CBD5E1'}
        stroke={stroke}
        strokeWidth={isPixel || isNeon ? 1.1 : 0.75}
      />
      {Array.from({ length: 7 }).map((_, i) => (
        <rect
          key={`k3-${i}`}
          x={24 + i * 10.4}
          y={45}
          width={8.4}
          height={15}
          rx={rx}
          fill={isNeon ? '#1E293B' : isGlass ? 'rgba(255,255,255,0.72)' : '#FFFFFF'}
          stroke={stroke}
          strokeWidth={isPixel || isNeon ? 1.1 : 0.75}
        />
      ))}
      <rect
        x={98}
        y={45}
        width={14}
        height={15}
        rx={shape === 'pill_round' || shape === 'macaron_cushion' ? 7 : rx}
        fill={isNeon ? '#1E293B' : shape === 'macaron_cushion' ? '#FBCFE8' : '#CBD5E1'}
        stroke={stroke}
        strokeWidth={isPixel || isNeon ? 1.1 : 0.75}
      />

      <rect
        x={8}
        y={64}
        width={12}
        height={16}
        rx={shape === 'pill_round' || shape === 'macaron_cushion' ? 6 : rx}
        fill={isNeon ? '#1E293B' : shape === 'macaron_cushion' ? '#FBCFE8' : '#CBD5E1'}
        stroke={stroke}
        strokeWidth={isPixel || isNeon ? 1.1 : 0.75}
      />
      <rect
        x={22}
        y={64}
        width={9}
        height={16}
        rx={shape === 'pill_round' || shape === 'macaron_cushion' ? 4.5 : rx}
        fill={isNeon ? '#1E293B' : '#FFFFFF'}
        stroke={stroke}
        strokeWidth={isPixel || isNeon ? 1.1 : 0.75}
      />
      <rect
        x={33}
        y={64}
        width={52}
        height={16}
        rx={shape === 'pill_round' || shape === 'squircle_pro' || shape === 'macaron_cushion' ? 8 : rx}
        fill={isNeon ? '#1E293B' : isGlass ? 'rgba(255,255,255,0.8)' : '#FFFFFF'}
        stroke={stroke}
        strokeWidth={isPixel || isNeon ? 1.1 : 0.75}
      />
      <line x1="51" y1="72" x2="67" y2="72" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
      <rect
        x={87}
        y={64}
        width={9}
        height={16}
        rx={shape === 'pill_round' || shape === 'macaron_cushion' ? 4.5 : rx}
        fill={isNeon ? '#1E293B' : '#FFFFFF'}
        stroke={stroke}
        strokeWidth={isPixel || isNeon ? 1.1 : 0.75}
      />
      <rect
        x={98}
        y={64}
        width={14}
        height={16}
        rx={shape === 'pill_round' || shape === 'macaron_cushion' ? 7 : rx}
        fill={isNeon ? '#1E293B' : shape === 'macaron_cushion' ? '#FBCFE8' : '#CBD5E1'}
        stroke={stroke}
        strokeWidth={isPixel || isNeon ? 1.1 : 0.75}
      />

      {shape === 'cyber_tab' && (
        <polygon points="104,64 112,64 112,72" fill="#94A3B8" opacity="0.7" />
      )}
    </svg>
  );
};
