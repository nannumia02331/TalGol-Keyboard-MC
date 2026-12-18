import React from 'react';
import {
  KeyboardKey,
  KeyShapeType,
  KeyVisualStyle,
  PopupEffectType,
  PopupShapeStyle,
} from '../types/keyboard';

export type KeyShapeDimension = '2d' | '3d';

export interface KeyShapeMeta {
  id: KeyShapeType;
  label: string;
  desc: string;
  recommendedRadius: number;
  dimension: KeyShapeDimension;
}

export const KEY_SHAPE_OPTIONS: KeyShapeMeta[] = [
  // Core & Existing Shapes
  { id: 'standard', label: 'সাধারণ (2D)', desc: 'মসৃণ ক্লাসিক রাউন্ডেড', recommendedRadius: 8, dimension: '2d' },
  { id: 'rectangle', label: 'আয়তক্ষেত্র (2D)', desc: 'তীক্ষ্ণ কোণা, ফুল-গ্রিড লুক', recommendedRadius: 2, dimension: '2d' },
  { id: 'pill_round', label: 'পিল / রাউন্ড (2D)', desc: 'ক্যাপসুল ও গোল ফাংশনাল কী', recommendedRadius: 22, dimension: '2d' },
  { id: 'squircle_pro', label: 'স্কুইরকল প্রো (2D)', desc: 'প্রিমিয়াম স্মুথ আর্চ কর্নার', recommendedRadius: 14, dimension: '2d' },
  { id: 'folder_tab', label: 'ফোল্ডার ট্যাব (2D)', desc: 'বাম-উঁচু ট্যাব ও কাটা কোণা', recommendedRadius: 4, dimension: '2d' },
  { id: 'typewriter', label: 'টাইপরাইটার (2D)', desc: 'গোল রেট্রো রিং কী ও পিল স্পেস', recommendedRadius: 24, dimension: '2d' },
  { id: 'cyber_tab', label: 'সাইবার ট্যাব (2D)', desc: 'কাটা-কোণা ফিউচারিস্টিক কী', recommendedRadius: 4, dimension: '2d' },
  { id: 'chamfer_gem', label: 'ডায়মন্ড বেভেল (2D)', desc: 'চার কোণা কাটা রত্ন আকৃতি', recommendedRadius: 2, dimension: '2d' },
  { id: 'floating_glass', label: 'গ্লাস ফ্লোটিং (2D)', desc: 'ভাসমান স্বচ্ছ কাঁচের রিম', recommendedRadius: 13, dimension: '2d' },
  { id: 'neon_frame', label: 'নিওন ফ্রেম (2D)', desc: 'উজ্জ্বল হোলো আউটলাইন ফ্রেম', recommendedRadius: 10, dimension: '2d' },
  { id: 'leaf_petal', label: 'লিফ পেটাল (2D)', desc: 'পাতার মতো দুই কোণা বাঁকানো স্টাইল', recommendedRadius: 16, dimension: '2d' },
  { id: 'hex_bevel', label: 'হেক্সা স্লাইস (2D)', desc: 'ষড়ভুজ অ্যাঙ্গেলড জ্যামিতিক শেপ', recommendedRadius: 4, dimension: '2d' },
  { id: 'crystal_notch', label: 'ক্রিস্টাল নচ (2D)', desc: 'চারপাশে খোদাই করা প্রিজম বর্ডার', recommendedRadius: 4, dimension: '2d' },

  // New 2D Shapes (matching 2D Key Shape Styles sheets)
  { id: 'outline_2d', label: 'আউটলাইন (2D)', desc: 'পরিষ্কার হোলো বর্ডার আউটলাইন কী', recommendedRadius: 10, dimension: '2d' },
  { id: 'dashed_2d', label: 'ড্যাশড (2D)', desc: 'ড্যাশ করা লাইন বর্ডার স্টাইল', recommendedRadius: 10, dimension: '2d' },
  { id: 'dotted_2d', label: 'ডটেড / পোলকা (2D)', desc: 'ডট প্যাটার্ন ও ডটেড বর্ডার কী', recommendedRadius: 10, dimension: '2d' },
  { id: 'stripe_2d', label: 'স্ট্রাইপ (2D)', desc: 'তির্যক ক্যান্ডি-স্ট্রাইপ প্যাটার্ন কী', recommendedRadius: 10, dimension: '2d' },
  { id: 'double_border_2d', label: 'ডাবল বর্ডার (2D)', desc: 'ডুয়াল কনসেন্ট্রিক বর্ডার ফ্রেম', recommendedRadius: 10, dimension: '2d' },
  { id: 'corner_cut_2d', label: 'কর্নার কাট (2D)', desc: 'চার কোণা ট্রিম ও অ্যাকসেন্ট কর্নার', recommendedRadius: 4, dimension: '2d' },
  { id: 'diamond_2d', label: 'ডায়মন্ড (2D)', desc: 'হীরক আকৃতির জ্যামিতিক কী', recommendedRadius: 2, dimension: '2d' },
  { id: 'trapezoid_2d', label: 'ট্রাপিজয়েড (2D)', desc: 'উপরে সরু ও নিচে প্রশস্ত ট্রাপিজয়েড', recommendedRadius: 4, dimension: '2d' },
  { id: 'parallelogram_2d', label: 'প্যারালালোগ্রাম (2D)', desc: 'হেলানো সামান্তরিক সিলুয়েট কী', recommendedRadius: 3, dimension: '2d' },
  { id: 'angled_2d', label: 'অ্যাঙ্গেলড স্ল্যাশ (2D)', desc: 'এক কোণা কাটা অ্যাঙ্গেলড স্টাইল', recommendedRadius: 6, dimension: '2d' },
  { id: 'wavy_2d', label: 'ওয়েভি (2D)', desc: 'ঢেউ খেলানো মসৃণ তরঙ্গ প্রান্ত', recommendedRadius: 10, dimension: '2d' },
  { id: 'flower_2d', label: 'ফ্লাওয়ার (2D)', desc: 'ফুলের পাপড়ির মতো নরম কনট্যুর', recommendedRadius: 14, dimension: '2d' },
  { id: 'cloud_2d', label: 'ক্লাউড (2D)', desc: 'মেঘের মতো তুলতুলে পাপড়ি বর্ডার', recommendedRadius: 14, dimension: '2d' },
  { id: 'heart_2d', label: 'হার্ট (2D)', desc: 'মিষ্টি হৃদয় আকৃতির কী', recommendedRadius: 12, dimension: '2d' },
  { id: 'star_2d', label: 'স্টার (2D)', desc: 'তারকা আকৃতির উজ্জ্বল কী', recommendedRadius: 8, dimension: '2d' },
  { id: 'ticket_2d', label: 'টিকেট (2D)', desc: 'দুই পাশে খাঁজকাটা টিকেট স্টাইল', recommendedRadius: 6, dimension: '2d' },
  { id: 'scalloped_2d', label: 'স্ক্যালপড (2D)', desc: 'খাঁজকাটা স্ট্যাম্প/কুকি প্রান্ত', recommendedRadius: 10, dimension: '2d' },
  { id: 'badge_2d', label: 'ব্যাজ (2D)', desc: 'সুসজ্জিত ব্র্যাকেটেড ব্যাজ ফ্রেম', recommendedRadius: 8, dimension: '2d' },
  { id: 'ribbon_2d', label: 'রিবন (2D)', desc: 'ফিতার মতো দুই প্রান্ত কাটা ব্যানার', recommendedRadius: 4, dimension: '2d' },
  { id: 'stitch_2d', label: 'স্টিচ (2D)', desc: 'ভেতরে সেলাই-ড্যাশ বর্ডার স্টাইল', recommendedRadius: 10, dimension: '2d' },
  { id: 'shield_2d', label: 'শিল্ড (2D)', desc: 'বর্ম আকৃতির ক্রেস্ট কী', recommendedRadius: 6, dimension: '2d' },
  { id: 'chevron_2d', label: 'শেভরন (2D)', desc: 'তীর-চিহ্নিত ডানমুখী ব্যানার কী', recommendedRadius: 4, dimension: '2d' },
  { id: 'side_stripe_2d', label: 'সাইড স্ট্রাইপ (2D)', desc: 'দুই পাশে উল্লম্ব কালার-স্ট্রাইপ ব্যান্ড', recommendedRadius: 8, dimension: '2d' },
  { id: 'capsule_2d', label: 'ওভাল ক্যাপসুল (2D)', desc: 'মসৃণ ডিম্বাকৃতি ওভাল ক্যাপসুল', recommendedRadius: 24, dimension: '2d' },
  { id: 'circle_2d', label: 'সার্কেল (2D)', desc: 'নিখুঁত বৃত্তাকার গোলাকার কী', recommendedRadius: 24, dimension: '2d' },
  { id: 'octagon_2d', label: 'অক্টাগন (2D)', desc: 'অষ্টভুজ জ্যামিতিক ফ্ল্যাট কী', recommendedRadius: 2, dimension: '2d' },
  { id: 'leaf_2d', label: 'লিফ (2D)', desc: 'সবুজ পাতার মতো ডালপালা আকৃতি', recommendedRadius: 18, dimension: '2d' },
  { id: 'panel_2d', label: 'প্যানেল (2D)', desc: 'খাঁজকাটা ব্র্যাকেট প্যানেল ফ্রেম', recommendedRadius: 6, dimension: '2d' },
  { id: 'arrow_2d', label: 'অ্যারো (2D)', desc: 'ডানমুখী তীরের মতো পয়েন্টেড কী', recommendedRadius: 4, dimension: '2d' },
  { id: 'rounded_diamond_2d', label: 'রাউন্ড ডায়মন্ড (2D)', desc: 'মসৃণ বৃত্তাকার হীরক শেপ', recommendedRadius: 10, dimension: '2d' },
  { id: 'petal_2d', label: 'পেটাল (2D)', desc: 'বাঁকানো ফুলের পাপড়ি আকৃতি', recommendedRadius: 12, dimension: '2d' },
  { id: 'pentagon_2d', label: 'পেন্টাগন (2D)', desc: 'পঞ্চভুজ আকৃতির সুষম কী', recommendedRadius: 4, dimension: '2d' },
  { id: 'parallelogram_left_2d', label: 'প্যারালালোগ্রাম বাম (2D)', desc: 'বামদিকে হেলানো সামান্তরিক কী', recommendedRadius: 3, dimension: '2d' },
  { id: 'ribbon_notch_2d', label: 'রিবন নচ (2D)', desc: 'বামে সমতল ও ডানে ফিতা-খাঁজ কী', recommendedRadius: 4, dimension: '2d' },
  { id: 'chevron_left_2d', label: 'শেভরন বাম (2D)', desc: 'বামমুখী তীর ও ডানে নচ ব্যানার কী', recommendedRadius: 4, dimension: '2d' },
  { id: 'swept_petal_2d', label: 'সুইপ্ট পেটাল (2D)', desc: 'নিচে ডানদিকে বাঁকানো কার্ভড পেটাল কী', recommendedRadius: 18, dimension: '2d' },

  // Existing & New 3D Shapes (matching Keyboard Key Shape Styles & 3D Glossy sheets)
  { id: 'keycap_3d', label: '3D কীক্যাপ', desc: 'গভীর থ্রিডি হার্ডওয়্যার কীক্যাপ', recommendedRadius: 8, dimension: '3d' },
  { id: 'soft_3d', label: 'সফট ৩ডি', desc: 'পেলব কুশন থ্রিডি ও সফট হাইলাইট', recommendedRadius: 10, dimension: '3d' },
  { id: 'pixel_3d', label: 'পিক্সেল 3D', desc: 'ক্রিস্প ৮-বিট বেভেল পিক্সেল শ্যাডো', recommendedRadius: 0, dimension: '3d' },
  { id: 'macaron_cushion', label: 'ম্যাকারন কুশন (3D)', desc: 'গ্লসি ডুয়াল-রিম নরম পিলো কী', recommendedRadius: 18, dimension: '3d' },
  { id: 'wave_arch', label: 'ওয়েভ আর্চ (3D)', desc: 'উপরে গম্বুজ আর্চ ও নিচে সমতল বেস', recommendedRadius: 14, dimension: '3d' },
  { id: 'glossy_3d', label: 'গ্লসি জেলি (3D)', desc: 'কাঁচের মতো উজ্জ্বল জেলি ডোম ও লিপ', recommendedRadius: 14, dimension: '3d' },
  { id: 'bevel_3d', label: 'বেভেল প্রিজম (3D)', desc: 'চতুর্মুখী তির্যক ৩ডি বেভেল ফ্যাসেট', recommendedRadius: 6, dimension: '3d' },
  { id: 'crystal_3d', label: 'ক্রিস্টাল রত্ন (3D)', desc: 'হীরার ফ্যাসেট কাটা প্রিজম কী', recommendedRadius: 4, dimension: '3d' },
  { id: 'layered_3d', label: 'লেয়ার্ড ডেক (3D)', desc: 'দ্বিস্তর বিশিষ্ট গভীর ৩ডি কীক্যাপ', recommendedRadius: 10, dimension: '3d' },
  { id: 'metallic_3d', label: 'মেটালিক স্টিল (3D)', desc: 'ব্রাশড সিলভার স্টিল ও ক্রোম প্রান্ত', recommendedRadius: 9, dimension: '3d' },
  { id: 'glass_3d', label: 'গ্লাসমরফিজম (3D)', desc: 'ফ্রস্টেড স্বচ্ছ ৩ডি গ্লাস ও বরফ রিম', recommendedRadius: 12, dimension: '3d' },
  { id: 'neon_3d', label: 'নিওন গ্লো (3D)', desc: 'রেডিয়ান্ট ৩ডি নিওন টিউব বর্ডার', recommendedRadius: 10, dimension: '3d' },
  { id: 'textured_3d', label: 'কার্বন টেক্সচার (3D)', desc: 'কার্বন-ফাইবার প্যাটার্ন ৩ডি কীক্যাপ', recommendedRadius: 9, dimension: '3d' },
  { id: 'cartoon_3d', label: 'কার্টুন পপ (3D)', desc: 'মজাদার গ্লসি পপ ও থিক কমিক লিপ', recommendedRadius: 12, dimension: '3d' },
  { id: 'pillow_3d', label: 'পিলো কুশন (3D)', desc: 'ভেতরে বাঁকানো ফোলা পিলো ৩ডি কী', recommendedRadius: 8, dimension: '3d' },
  { id: 'diamond_3d', label: 'ডায়মন্ড (3D)', desc: 'উঁচু গ্লসি ৩ডি হীরক আকৃতি', recommendedRadius: 2, dimension: '3d' },
  { id: 'octagon_3d', label: 'অক্টাগন (3D)', desc: 'অষ্টভুজ ৩ডি বেভেল কীক্যাপ', recommendedRadius: 3, dimension: '3d' },
  { id: 'hex_3d', label: 'হেক্সাগন (3D)', desc: 'ষড়ভুজ ৩ডি চকমকে প্রিজম কী', recommendedRadius: 3, dimension: '3d' },
  { id: 'cloud_3d', label: 'ক্লাউড (3D)', desc: 'গ্লসি ফোলা ৩ডি মেঘ কী', recommendedRadius: 14, dimension: '3d' },
  { id: 'flower_3d', label: 'ফ্লাওয়ার (3D)', desc: 'রঙিন ৩ডি পাপড়ি ফুলের কী', recommendedRadius: 14, dimension: '3d' },
  { id: 'heart_3d', label: 'হার্ট (3D)', desc: 'উঁচু গ্লসি ৩ডি হৃদয় কী', recommendedRadius: 12, dimension: '3d' },
  { id: 'star_3d', label: 'স্টার (3D)', desc: 'সোনালি ৩ডি তারকা কী', recommendedRadius: 8, dimension: '3d' },
  { id: 'shield_3d', label: 'শিল্ড (3D)', desc: 'বর্ম ক্রেস্ট গ্লসি ৩ডি কী', recommendedRadius: 6, dimension: '3d' },
  { id: 'ticket_3d', label: 'টিকেট (3D)', desc: 'খাঁজকাটা গ্লসি ৩ডি টিকেট কী', recommendedRadius: 6, dimension: '3d' },
  { id: 'ribbon_3d', label: 'রিবন (3D)', desc: 'ভাজ-করা গ্লসি ৩ডি রিবন ব্যানার', recommendedRadius: 4, dimension: '3d' },
  { id: 'crown_3d', label: 'ক্রাউন (3D)', desc: 'রাজকীয় মুকুট ৩ডি কী', recommendedRadius: 6, dimension: '3d' },
  { id: 'droplet_3d', label: 'ড্রপলেট (3D)', desc: 'জলের ফোঁটা আকৃতির ৩ডি গ্লসি কী', recommendedRadius: 16, dimension: '3d' },
  { id: 'leaf_3d', label: 'লিফ (3D)', desc: 'গ্লসি ৩ডি সবুজ পাতা কী', recommendedRadius: 16, dimension: '3d' },
  { id: 'arrow_3d', label: 'অ্যারো (3D)', desc: 'গ্লসি ৩ডি নির্দেশক তীর কী', recommendedRadius: 4, dimension: '3d' },
  { id: 'clover_3d', label: 'ক্লোভার (3D)', desc: 'সৌভাগ্যের চারপাপড়ি ৩ডি ক্লোভার কী', recommendedRadius: 12, dimension: '3d' },
  { id: 'panel_3d', label: 'প্যানেল (3D)', desc: 'গ্লসি ৩ডি আর্কেড প্যানেল কী', recommendedRadius: 6, dimension: '3d' },
];

export interface ResolvedKeyShapeStyles {
  borderRadius: string;
  clipPath?: string;
  polygonOutlinePoints?: string;
  polygonOutlineStroke?: string;
  borderOverride?: string;
  boxShadowExtra?: string;
  backgroundOverlay?: string;
  backgroundSizeExtra?: string;
  backdropFilterExtra?: string;
  extraDepthPx?: number;
}

function roundPolygonPoints(
  pts: Array<[number, number]>,
  cornerRadius: number
): Array<[number, number]> {
  const r = Math.max(0, cornerRadius);
  if (r <= 0 || pts.length < 3) return pts;

  const frac = Math.min(0.42, (r / 24) * 0.42);
  const out: Array<[number, number]> = [];
  const n = pts.length;
  const subSteps = 3;

  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];

    const dx0 = p0[0] - p1[0];
    const dy0 = p0[1] - p1[1];
    const dx1 = p2[0] - p1[0];
    const dy1 = p2[1] - p1[1];

    const len0 = Math.hypot(dx0, dy0);
    const len1 = Math.hypot(dx1, dy1);
    if (len0 < 0.01 || len1 < 0.01) {
      out.push(p1);
      continue;
    }

    const cut = Math.min(18, Math.min(len0, len1) * frac);
    const t0 = cut / len0;
    const t1 = cut / len1;

    const ax = p1[0] + dx0 * t0;
    const ay = p1[1] + dy0 * t0;
    const bx = p1[0] + dx1 * t1;
    const by = p1[1] + dy1 * t1;

    for (let s = 0; s <= subSteps; s++) {
      const u = s / subSteps;
      const inv = 1 - u;
      const x = inv * inv * ax + 2 * inv * u * p1[0] + u * u * bx;
      const y = inv * inv * ay + 2 * inv * u * p1[1] + u * u * by;
      out.push([Number(x.toFixed(2)), Number(y.toFixed(2))]);
    }
  }
  return out;
}

function buildPoly(
  pts: Array<[number, number]>,
  cornerRadius = 0
): {
  clipPath: string;
  outlinePoints: string;
} {
  const resolvedPts = roundPolygonPoints(pts, cornerRadius);
  const clipPath = `polygon(${resolvedPts.map(([x, y]) => `${x}% ${y}%`).join(', ')})`;
  const outlinePoints = resolvedPts
    .map(([x, y]) => `${Math.max(1, Math.min(99, x))},${Math.max(1, Math.min(99, y))}`)
    .join(' ');
  return { clipPath, outlinePoints };
}

const POLY_DIAMOND: Array<[number, number]> = [
  [50, 2],
  [98, 50],
  [50, 98],
  [2, 50],
];

const POLY_TRAPEZOID: Array<[number, number]> = [
  [14, 4],
  [86, 4],
  [99, 96],
  [1, 96],
];

const POLY_PARALLELOGRAM: Array<[number, number]> = [
  [14, 4],
  [99, 4],
  [86, 96],
  [1, 96],
];

const POLY_ANGLED: Array<[number, number]> = [
  [2, 22],
  [18, 3],
  [98, 3],
  [98, 97],
  [2, 97],
];

const POLY_WAVY: Array<[number, number]> = [
  [6, 10],
  [28, 3],
  [50, 8],
  [72, 3],
  [94, 10],
  [98, 50],
  [94, 90],
  [72, 97],
  [50, 92],
  [28, 97],
  [6, 90],
  [2, 50],
];

const POLY_FLOWER: Array<[number, number]> = [
  [14, 18],
  [28, 5],
  [44, 14],
  [56, 5],
  [72, 14],
  [86, 5],
  [95, 22],
  [90, 44],
  [98, 60],
  [92, 82],
  [76, 95],
  [58, 86],
  [42, 95],
  [24, 86],
  [8, 92],
  [3, 66],
  [10, 44],
  [4, 26],
];

const POLY_CLOUD: Array<[number, number]> = [
  [18, 22],
  [34, 6],
  [54, 12],
  [70, 5],
  [86, 18],
  [96, 36],
  [94, 64],
  [84, 86],
  [66, 94],
  [50, 88],
  [34, 94],
  [16, 86],
  [4, 66],
  [4, 38],
];

const POLY_HEART: Array<[number, number]> = [
  [50, 24],
  [64, 6],
  [82, 5],
  [95, 18],
  [96, 40],
  [84, 64],
  [66, 84],
  [50, 97],
  [34, 84],
  [16, 64],
  [4, 40],
  [5, 18],
  [18, 5],
  [36, 6],
];

const POLY_STAR: Array<[number, number]> = [
  [50, 2],
  [63, 33],
  [97, 36],
  [71, 59],
  [79, 96],
  [50, 76],
  [21, 96],
  [29, 59],
  [3, 36],
  [37, 33],
];

const POLY_TICKET: Array<[number, number]> = [
  [4, 4],
  [96, 4],
  [96, 32],
  [89, 44],
  [89, 56],
  [96, 68],
  [96, 96],
  [4, 96],
  [4, 68],
  [11, 56],
  [11, 44],
  [4, 32],
];

const POLY_SCALLOPED: Array<[number, number]> = [
  [10, 8],
  [22, 2],
  [36, 8],
  [50, 2],
  [64, 8],
  [78, 2],
  [90, 8],
  [97, 26],
  [92, 42],
  [98, 58],
  [92, 76],
  [90, 92],
  [76, 97],
  [62, 91],
  [50, 98],
  [38, 91],
  [24, 97],
  [10, 92],
  [8, 76],
  [2, 58],
  [8, 42],
  [3, 26],
];

const POLY_BADGE: Array<[number, number]> = [
  [10, 12],
  [28, 10],
  [50, 3],
  [72, 10],
  [90, 12],
  [97, 34],
  [92, 50],
  [97, 66],
  [90, 88],
  [72, 90],
  [50, 97],
  [28, 90],
  [10, 88],
  [3, 66],
  [8, 50],
  [3, 34],
];

const POLY_RIBBON: Array<[number, number]> = [
  [2, 6],
  [98, 6],
  [87, 50],
  [98, 94],
  [2, 94],
  [13, 50],
];

const POLY_SHIELD: Array<[number, number]> = [
  [6, 10],
  [50, 3],
  [94, 10],
  [94, 54],
  [80, 78],
  [50, 97],
  [20, 78],
  [6, 54],
];

const POLY_CHEVRON: Array<[number, number]> = [
  [3, 8],
  [82, 8],
  [98, 50],
  [82, 92],
  [3, 92],
  [16, 50],
];

const POLY_PILLOW: Array<[number, number]> = [
  [6, 6],
  [30, 12],
  [50, 14],
  [70, 12],
  [94, 6],
  [98, 50],
  [94, 94],
  [70, 88],
  [50, 86],
  [30, 88],
  [6, 94],
  [2, 50],
];

const POLY_CROWN: Array<[number, number]> = [
  [4, 24],
  [22, 48],
  [36, 12],
  [50, 42],
  [64, 12],
  [78, 48],
  [96, 24],
  [90, 92],
  [10, 92],
];

const POLY_DROPLET: Array<[number, number]> = [
  [50, 3],
  [74, 26],
  [92, 54],
  [88, 78],
  [70, 95],
  [50, 98],
  [30, 95],
  [12, 78],
  [8, 54],
  [26, 26],
];

const POLY_OCTAGON: Array<[number, number]> = [
  [28, 4],
  [72, 4],
  [96, 28],
  [96, 72],
  [72, 96],
  [28, 96],
  [4, 72],
  [4, 28],
];

const POLY_ARROW: Array<[number, number]> = [
  [3, 8],
  [80, 8],
  [98, 50],
  [80, 92],
  [3, 92],
  [14, 50],
];

const POLY_ROUNDED_DIAMOND: Array<[number, number]> = [
  [50, 4],
  [74, 24],
  [96, 50],
  [74, 76],
  [50, 96],
  [26, 76],
  [4, 50],
  [26, 24],
];

const POLY_PANEL: Array<[number, number]> = [
  [8, 4],
  [92, 4],
  [98, 14],
  [98, 86],
  [92, 96],
  [8, 96],
  [2, 86],
  [2, 14],
];

const POLY_PETAL: Array<[number, number]> = [
  [14, 14],
  [50, 6],
  [86, 14],
  [96, 50],
  [86, 86],
  [50, 94],
  [14, 86],
  [4, 50],
];

const POLY_LEAF: Array<[number, number]> = [
  [10, 15],
  [48, 8],
  [88, 20],
  [98, 50],
  [80, 84],
  [46, 92],
  [12, 80],
  [2, 45],
];

const POLY_CLOVER: Array<[number, number]> = [
  [35, 12],
  [50, 6],
  [65, 12],
  [80, 26],
  [94, 50],
  [80, 74],
  [65, 88],
  [50, 94],
  [35, 88],
  [20, 74],
  [6, 50],
  [20, 26],
];

const POLY_PENTAGON: Array<[number, number]> = [
  [50, 4],
  [96, 36],
  [78, 96],
  [22, 96],
  [4, 36],
];

const POLY_PARALLELOGRAM_LEFT: Array<[number, number]> = [
  [1, 4],
  [86, 4],
  [99, 96],
  [14, 96],
];

const POLY_RIBBON_NOTCH: Array<[number, number]> = [
  [4, 8],
  [96, 8],
  [84, 50],
  [96, 92],
  [4, 92],
];

const POLY_CHEVRON_LEFT: Array<[number, number]> = [
  [18, 8],
  [97, 8],
  [84, 50],
  [97, 92],
  [18, 92],
  [2, 50],
];

export function getKeyShapeStylePatch(
  shape: KeyShapeType | undefined,
  keyStyle: KeyVisualStyle,
  accentColor: string,
  key?: KeyboardKey,
  isPressed = false
): ResolvedKeyShapeStyles {
  const s = shape ?? 'standard';
  const r = Math.max(0, keyStyle.cornerRadius ?? 8);
  const pillOrRadius = r >= 20 ? '9999px' : `${r}px`;
  const isSpecial = Boolean(key?.role && key.role !== 'char');
  const isSpace = key?.role === 'space';
  const customBorderCol = keyStyle.borderColor || accentColor || 'rgba(148,163,184,0.68)';

  const resolvePoly = (pts: Array<[number, number]>, opts?: { is3d?: boolean; glossy?: boolean; strokeCol?: string; extraOverlay?: string }) => {
    const built = buildPoly(pts, r);
    return {
      borderRadius: `${r}px`,
      clipPath: built.clipPath,
      polygonOutlinePoints: built.outlinePoints,
      polygonOutlineStroke:
        keyStyle.borderWidth && keyStyle.borderWidth > 0
          ? keyStyle.borderColor || accentColor
          : opts?.strokeCol || customBorderCol,
      borderOverride: 'none',
      extraDepthPx: opts?.is3d ? (isPressed ? 1 : 4) : undefined,
      backgroundOverlay: opts?.extraOverlay ?? (opts?.glossy
        ? 'linear-gradient(180deg, rgba(255,255,255,0.44) 0%, rgba(255,255,255,0.08) 46%, rgba(0,0,0,0.16) 100%)'
        : undefined),
      boxShadowExtra: opts?.is3d
        ? isPressed
          ? 'inset 0 2px 6px rgba(0,0,0,0.35)'
          : 'inset 0 2px 3px rgba(255,255,255,0.52), inset 0 -3px 5px rgba(15,23,42,0.28)'
        : 'inset 0 1px 0 rgba(255,255,255,0.28)',
    };
  };

  switch (s) {
    case 'folder_tab': {
      const folderPts: Array<[number, number]> = isSpace
        ? [
            [3, 0],
            [44, 0],
            [49, 14],
            [97, 14],
            [100, 24],
            [100, 84],
            [96, 100],
            [4, 100],
            [0, 84],
            [0, 14],
          ]
        : [
            [10, 0],
            [45, 0],
            [56, 14],
            [90, 14],
            [100, 24],
            [100, 86],
            [89, 100],
            [11, 100],
            [0, 86],
            [0, 12],
          ];
      const built = buildPoly(folderPts, r);
      return {
        borderRadius: `${r}px`,
        clipPath: built.clipPath,
        polygonOutlinePoints: built.outlinePoints,
        polygonOutlineStroke:
          keyStyle.borderWidth && keyStyle.borderWidth > 0 ? keyStyle.borderColor || accentColor : customBorderCol,
        borderOverride: 'none',
        boxShadowExtra: isPressed
          ? 'inset 0 2px 6px rgba(0,0,0,0.45)'
          : 'inset 0 1px 0 rgba(255,255,255,0.18), inset 0 -2px 6px rgba(0,0,0,0.28)',
      };
    }

    case 'rectangle':
      return {
        borderRadius: `${r}px`,
      };

    case 'pill_round':
    case 'capsule_2d':
      return {
        borderRadius: pillOrRadius,
        borderOverride: s === 'capsule_2d' ? `1.5px solid ${customBorderCol}` : undefined,
        boxShadowExtra: isSpecial || s === 'capsule_2d' ? 'inset 0 1px 0 rgba(255,255,255,0.34)' : undefined,
      };

    case 'keycap_3d':
      return {
        borderRadius: `${r}px`,
        extraDepthPx: isPressed ? 1 : 4,
        borderOverride:
          keyStyle.borderWidth && keyStyle.borderWidth > 0
            ? undefined
            : '1px solid rgba(255,255,255,0.22)',
        boxShadowExtra:
          'inset 0 2px 0 rgba(255,255,255,0.34), inset 0 -2px 0 rgba(0,0,0,0.2)',
      };

    case 'soft_3d':
      return {
        borderRadius: `${r}px`,
        extraDepthPx: isPressed ? 1 : 3,
        boxShadowExtra:
          'inset 0 2px 4px rgba(255,255,255,0.42), inset 0 -2px 4px rgba(15,23,42,0.16), 0 3px 6px rgba(15,23,42,0.18)',
      };

    case 'typewriter':
      return {
        borderRadius: pillOrRadius,
        borderOverride: `2px solid ${keyStyle.borderColor || 'rgba(226,232,240,0.72)'}`,
        boxShadowExtra:
          'inset 0 1.5px 0 rgba(255,255,255,0.45), 0 2px 0 rgba(15,23,42,0.45)',
      };

    case 'pixel_3d':
      return {
        borderRadius: `${r}px`,
        borderOverride: `2px solid ${keyStyle.borderColor || 'rgba(15,23,42,0.55)'}`,
        boxShadowExtra: isPressed
          ? 'inset 1px 1px 0 rgba(0,0,0,0.35)'
          : 'inset -2px -2px 0 rgba(0,0,0,0.28), inset 2px 2px 0 rgba(255,255,255,0.32), 2px 2px 0 rgba(0,0,0,0.4)',
      };

    case 'cyber_tab': {
      const cyberPts: Array<[number, number]> = isSpace
        ? [
            [0, 0],
            [96, 0],
            [100, 18],
            [100, 100],
            [4, 100],
            [0, 82],
          ]
        : [
            [0, 0],
            [86, 0],
            [100, 18],
            [100, 100],
            [14, 100],
            [0, 82],
          ];
      const built = buildPoly(cyberPts, r);
      return {
        borderRadius: `${r}px`,
        clipPath:
          r === 0
            ? isSpace
              ? 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))'
              : 'polygon(0 0, calc(100% - 7px) 0, 100% 7px, 100% 100%, 7px 100%, 0 calc(100% - 7px))'
            : built.clipPath,
        polygonOutlinePoints: built.outlinePoints,
        polygonOutlineStroke: `${accentColor}AA`,
        borderOverride: 'none',
        boxShadowExtra: `inset 0 0 0 1px ${accentColor}66`,
      };
    }

    case 'squircle_pro':
      return {
        borderRadius: `${r}px`,
        boxShadowExtra: 'inset 0 1px 1px rgba(255,255,255,0.35)',
      };

    case 'chamfer_gem':
    case 'octagon_3d': {
      const is3dOct = s === 'octagon_3d';
      const pts: Array<[number, number]> = isSpace
        ? [[6, 2], [94, 2], [99, 18], [99, 82], [94, 98], [6, 98], [1, 82], [1, 18]]
        : [[15, 2], [85, 2], [99, 19], [99, 81], [85, 98], [15, 98], [1, 81], [1, 19]];
      return resolvePoly(pts, { is3d: is3dOct, glossy: is3dOct });
    }

    case 'floating_glass':
      return {
        borderRadius: `${r}px`,
        borderOverride: '1px solid rgba(255,255,255,0.38)',
        boxShadowExtra:
          'inset 0 1px 1px rgba(255,255,255,0.48), 0 6px 14px rgba(15,23,42,0.24)',
      };

    case 'neon_frame':
      return {
        borderRadius: `${r}px`,
        borderOverride: `1.5px solid ${accentColor}`,
        boxShadowExtra: `0 0 8px ${accentColor}77, inset 0 0 6px ${accentColor}33`,
      };

    case 'leaf_petal': {
      const large = r === 0 ? 0 : Math.min(32, Math.round(r * 1.35) + 2);
      const small = Math.round(r * 0.25);
      return {
        borderRadius: r === 0 ? '0px' : `${large}px ${small}px ${large}px ${small}px`,
        borderOverride: `1px solid ${keyStyle.borderColor || 'rgba(255,255,255,0.26)'}`,
        boxShadowExtra:
          'inset 0 1px 2px rgba(255,255,255,0.35), 0 2px 5px rgba(15,23,42,0.2)',
      };
    }

    case 'hex_bevel':
    case 'hex_3d': {
      const is3dHex = s === 'hex_3d';
      const pts: Array<[number, number]> = isSpace
        ? [[4, 2], [96, 2], [99, 50], [96, 98], [4, 98], [1, 50]]
        : [[13, 2], [87, 2], [99, 50], [87, 98], [13, 98], [1, 50]];
      return resolvePoly(pts, {
        is3d: is3dHex,
        glossy: is3dHex,
        strokeCol:
          keyStyle.borderWidth && keyStyle.borderWidth > 0 ? keyStyle.borderColor || accentColor : `${accentColor}BB`,
      });
    }

    case 'macaron_cushion':
      return {
        borderRadius: `${r}px`,
        extraDepthPx: isPressed ? 1 : 4,
        borderOverride: '1.5px solid rgba(255,255,255,0.48)',
        boxShadowExtra:
          'inset 0 3px 6px rgba(255,255,255,0.5), inset 0 -3px 5px rgba(15,23,42,0.18), 0 4px 10px rgba(15,23,42,0.2)',
      };

    case 'crystal_notch': {
      const crystalPts: Array<[number, number]> = isSpace
        ? [
            [0, 18],
            [4, 0],
            [96, 0],
            [100, 18],
            [100, 82],
            [96, 100],
            [4, 100],
            [0, 82],
          ]
        : [
            [0, 18],
            [14, 0],
            [86, 0],
            [100, 18],
            [100, 82],
            [86, 100],
            [14, 100],
            [0, 82],
          ];
      const built = buildPoly(crystalPts, r);
      return {
        borderRadius: `${r}px`,
        clipPath: built.clipPath,
        polygonOutlinePoints: built.outlinePoints,
        polygonOutlineStroke: `rgba(255,255,255,0.52)`,
        borderOverride: 'none',
        boxShadowExtra: `inset 0 2px 6px rgba(255,255,255,0.22), 0 0 8px ${accentColor}33`,
      };
    }

    case 'wave_arch': {
      const archTop = r === 0 ? 0 : Math.min(34, Math.round(r * 1.4) + 2);
      const baseBottom = Math.round(r * 0.4);
      return {
        borderRadius: r === 0 ? '0px' : `${archTop}px ${archTop}px ${baseBottom}px ${baseBottom}px`,
        extraDepthPx: isPressed ? 1 : 3,
        borderOverride: `1px solid ${keyStyle.borderColor || 'rgba(255,255,255,0.26)'}`,
        boxShadowExtra:
          'inset 0 2px 0 rgba(255,255,255,0.34), inset 0 -1px 0 rgba(0,0,0,0.22)',
      };
    }

    // ==================== NEW 2D KEY SHAPES ====================
    case 'outline_2d':
      return {
        borderRadius: `${r}px`,
        borderOverride: `2px solid ${keyStyle.borderColor || accentColor}`,
        boxShadowExtra: `inset 0 0 0 1px rgba(255,255,255,0.22)`,
      };

    case 'dashed_2d':
      return {
        borderRadius: `${r}px`,
        borderOverride: `2px dashed ${keyStyle.borderColor || accentColor}`,
      };

    case 'dotted_2d':
      return {
        borderRadius: `${r}px`,
        borderOverride: `2px dotted ${keyStyle.borderColor || accentColor}`,
        backgroundOverlay:
          'radial-gradient(circle, rgba(255,255,255,0.26) 20%, transparent 22%)',
        backgroundSizeExtra: '10px 10px',
      };

    case 'stripe_2d':
      return {
        borderRadius: `${r}px`,
        borderOverride: `1.5px solid ${customBorderCol}`,
        backgroundOverlay:
          'repeating-linear-gradient(135deg, rgba(255,255,255,0.18) 0px, rgba(255,255,255,0.18) 6px, transparent 6px, transparent 12px)',
      };

    case 'double_border_2d':
      return {
        borderRadius: `${r}px`,
        borderOverride: `2px solid ${keyStyle.borderColor || accentColor}`,
        boxShadowExtra: `inset 0 0 0 2px rgba(255,255,255,0.48), inset 0 0 0 3.5px ${keyStyle.borderColor || accentColor}`,
      };

    case 'corner_cut_2d':
      return {
        borderRadius: `${r}px`,
        borderOverride: `1.5px solid ${keyStyle.borderColor || accentColor}`,
        backgroundOverlay: `radial-gradient(circle at 0% 0%, ${accentColor}55 0%, ${accentColor}55 9px, transparent 10px), radial-gradient(circle at 100% 0%, ${accentColor}55 0%, ${accentColor}55 9px, transparent 10px), radial-gradient(circle at 0% 100%, ${accentColor}55 0%, ${accentColor}55 9px, transparent 10px), radial-gradient(circle at 100% 100%, ${accentColor}55 0%, ${accentColor}55 9px, transparent 10px)`,
      };

    case 'diamond_2d':
      return resolvePoly(POLY_DIAMOND, { is3d: false });

    case 'trapezoid_2d':
      return resolvePoly(POLY_TRAPEZOID, { is3d: false });

    case 'parallelogram_2d':
      return resolvePoly(POLY_PARALLELOGRAM, { is3d: false });

    case 'angled_2d':
      return resolvePoly(POLY_ANGLED, { is3d: false });

    case 'wavy_2d':
      return resolvePoly(POLY_WAVY, { is3d: false });

    case 'flower_2d':
      return resolvePoly(POLY_FLOWER, { is3d: false });

    case 'cloud_2d':
      return resolvePoly(POLY_CLOUD, { is3d: false });

    case 'heart_2d':
      return resolvePoly(POLY_HEART, { is3d: false });

    case 'star_2d':
      return resolvePoly(POLY_STAR, { is3d: false });

    case 'ticket_2d':
      return resolvePoly(POLY_TICKET, { is3d: false });

    case 'scalloped_2d':
      return resolvePoly(POLY_SCALLOPED, { is3d: false });

    case 'badge_2d':
      return resolvePoly(POLY_BADGE, { is3d: false });

    case 'ribbon_2d':
      return resolvePoly(POLY_RIBBON, { is3d: false });

    case 'stitch_2d':
      return {
        borderRadius: `${r}px`,
        borderOverride: `1.5px solid ${customBorderCol}`,
        boxShadowExtra: `inset 0 0 0 2px rgba(255,255,255,0.32)`,
        backgroundOverlay: `repeating-linear-gradient(90deg, ${customBorderCol} 0 4px, transparent 4px 8px)`,
        backgroundSizeExtra: '100% 1.5px',
      };

    case 'shield_2d':
      return resolvePoly(POLY_SHIELD, { is3d: false });

    case 'chevron_2d':
      return resolvePoly(POLY_CHEVRON, { is3d: false });

    case 'side_stripe_2d':
      return {
        borderRadius: `${r}px`,
        borderOverride: `1.5px solid ${customBorderCol}`,
        backgroundOverlay: `linear-gradient(90deg, ${accentColor}44 0%, ${accentColor}44 14%, transparent 14.5%, transparent 85.5%, ${accentColor}44 86%, ${accentColor}44 100%)`,
      };

    // ==================== NEW 3D KEY SHAPES ====================
    case 'glossy_3d':
      return {
        borderRadius: `${r}px`,
        extraDepthPx: isPressed ? 1 : 4,
        borderOverride: `1.5px solid rgba(255,255,255,0.68)`,
        backgroundOverlay:
          'linear-gradient(180deg, rgba(255,255,255,0.52) 0%, rgba(255,255,255,0.14) 44%, rgba(255,255,255,0) 50%, rgba(0,0,0,0.14) 100%)',
        boxShadowExtra: isPressed
          ? 'inset 0 2px 5px rgba(0,0,0,0.32)'
          : 'inset 0 2px 4px rgba(255,255,255,0.72), inset 0 -3px 5px rgba(15,23,42,0.22), 0 4px 8px rgba(15,23,42,0.24)',
      };

    case 'bevel_3d':
      return {
        borderRadius: `${r}px`,
        extraDepthPx: isPressed ? 1 : 4,
        borderOverride: `1.5px solid rgba(255,255,255,0.42)`,
        backgroundOverlay:
          'linear-gradient(135deg, rgba(255,255,255,0.28) 0%, transparent 45%, rgba(0,0,0,0.2) 100%)',
        boxShadowExtra: isPressed
          ? 'inset 2px 2px 4px rgba(0,0,0,0.35)'
          : 'inset 3px 3px 0 rgba(255,255,255,0.45), inset -3px -3px 0 rgba(15,23,42,0.28)',
      };

    case 'crystal_3d': {
      const pts: Array<[number, number]> = isSpace
        ? [[5, 2], [95, 2], [99, 24], [99, 76], [95, 98], [5, 98], [1, 76], [1, 24]]
        : [[16, 2], [84, 2], [99, 24], [99, 76], [84, 98], [16, 98], [1, 76], [1, 24]];
      return resolvePoly(pts, {
        is3d: true,
        strokeCol: 'rgba(255,255,255,0.78)',
        extraOverlay:
          'linear-gradient(135deg, rgba(255,255,255,0.52) 0%, rgba(255,255,255,0.08) 38%, rgba(56,189,248,0.18) 56%, rgba(255,255,255,0.35) 100%)',
      });
    }

    case 'layered_3d':
      return {
        borderRadius: `${r}px`,
        extraDepthPx: isPressed ? 1 : 5,
        borderOverride: `1.5px solid rgba(255,255,255,0.48)`,
        backgroundOverlay:
          'linear-gradient(180deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0) 55%, rgba(0,0,0,0.12) 100%)',
        boxShadowExtra: isPressed
          ? 'inset 0 2px 4px rgba(0,0,0,0.3)'
          : `0 3px 0 ${accentColor}BB, 0 6px 0 rgba(15,23,42,0.42), inset 0 1.5px 0 rgba(255,255,255,0.55)`,
      };

    case 'metallic_3d':
      return {
        borderRadius: `${r}px`,
        extraDepthPx: isPressed ? 1 : 4,
        borderOverride: '1.5px solid rgba(226,232,240,0.85)',
        backgroundOverlay:
          'linear-gradient(115deg, rgba(255,255,255,0.42) 0%, rgba(148,163,184,0.12) 28%, rgba(255,255,255,0.55) 50%, rgba(100,116,139,0.2) 72%, rgba(255,255,255,0.32) 100%)',
        boxShadowExtra: isPressed
          ? 'inset 0 2px 4px rgba(0,0,0,0.38)'
          : 'inset 0 1.5px 2px rgba(255,255,255,0.85), inset 0 -2px 3px rgba(15,23,42,0.32), 0 3px 6px rgba(15,23,42,0.25)',
      };

    case 'glass_3d':
      return {
        borderRadius: `${r}px`,
        extraDepthPx: isPressed ? 1 : 4,
        borderOverride: '1.5px solid rgba(255,255,255,0.68)',
        backdropFilterExtra: 'blur(10px) saturate(145%)',
        backgroundOverlay:
          'linear-gradient(155deg, rgba(255,255,255,0.46) 0%, rgba(255,255,255,0.1) 48%, rgba(255,255,255,0.25) 100%)',
        boxShadowExtra: isPressed
          ? 'inset 0 2px 6px rgba(255,255,255,0.3)'
          : 'inset 0 2px 4px rgba(255,255,255,0.65), inset 0 -2px 4px rgba(148,163,184,0.32), 0 6px 14px rgba(15,23,42,0.22)',
      };

    case 'neon_3d':
      return {
        borderRadius: `${r}px`,
        extraDepthPx: isPressed ? 1 : 4,
        borderOverride: `2px solid ${accentColor}`,
        backgroundOverlay:
          `linear-gradient(180deg, rgba(255,255,255,0.18) 0%, transparent 50%, rgba(0,0,0,0.18) 100%)`,
        boxShadowExtra: isPressed
          ? `0 0 8px ${accentColor}AA, inset 0 0 10px ${accentColor}66`
          : `0 0 12px ${accentColor}AA, 0 3px 0 ${accentColor}99, inset 0 0 8px ${accentColor}44, inset 0 1.5px 0 rgba(255,255,255,0.45)`,
      };

    case 'textured_3d':
      return {
        borderRadius: `${r}px`,
        extraDepthPx: isPressed ? 1 : 4,
        borderOverride: '1.5px solid rgba(255,255,255,0.34)',
        backgroundOverlay:
          'repeating-linear-gradient(45deg, rgba(255,255,255,0.09) 0px, rgba(255,255,255,0.09) 2px, rgba(0,0,0,0.1) 2px, rgba(0,0,0,0.1) 4px), repeating-linear-gradient(-45deg, rgba(255,255,255,0.07) 0px, rgba(255,255,255,0.07) 2px, transparent 2px, transparent 4px)',
        boxShadowExtra: isPressed
          ? 'inset 0 2px 4px rgba(0,0,0,0.4)'
          : 'inset 0 2px 2px rgba(255,255,255,0.38), inset 0 -2px 3px rgba(0,0,0,0.35)',
      };

    case 'cartoon_3d':
      return {
        borderRadius: `${r}px`,
        extraDepthPx: isPressed ? 1 : 4,
        borderOverride: `2px solid ${keyStyle.borderColor || '#0F172A'}`,
        backgroundOverlay:
          'linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0) 42%)',
        boxShadowExtra: isPressed
          ? 'inset 0 2px 0 rgba(255,255,255,0.5)'
          : `0 3px 0 #0F172A, inset 0 2px 0 rgba(255,255,255,0.58)`,
      };

    case 'pillow_3d':
      return resolvePoly(POLY_PILLOW, { is3d: true, glossy: true });

    case 'diamond_3d':
      return resolvePoly(POLY_DIAMOND, { is3d: true, glossy: true });

    case 'cloud_3d':
      return resolvePoly(POLY_CLOUD, { is3d: true, glossy: true });

    case 'flower_3d':
      return resolvePoly(POLY_FLOWER, { is3d: true, glossy: true });

    case 'heart_3d':
      return resolvePoly(POLY_HEART, { is3d: true, glossy: true });

    case 'star_3d':
      return resolvePoly(POLY_STAR, { is3d: true, glossy: true });

    case 'shield_3d':
      return resolvePoly(POLY_SHIELD, { is3d: true, glossy: true });

    case 'ticket_3d':
      return resolvePoly(POLY_TICKET, { is3d: true, glossy: true });

    case 'ribbon_3d':
      return resolvePoly(POLY_RIBBON, { is3d: true, glossy: true });

    case 'crown_3d':
      return resolvePoly(POLY_CROWN, { is3d: true, glossy: true });

    case 'droplet_3d':
      return resolvePoly(POLY_DROPLET, { is3d: true, glossy: true });

    case 'circle_2d':
      return {
        borderRadius: pillOrRadius,
        borderOverride: `2px solid ${customBorderCol}`,
        boxShadowExtra: 'inset 0 1px 0 rgba(255,255,255,0.4)',
      };

    case 'octagon_2d':
      return resolvePoly(POLY_OCTAGON, { is3d: false });

    case 'leaf_2d':
      return resolvePoly(POLY_LEAF, { is3d: false });

    case 'panel_2d':
      return resolvePoly(POLY_PANEL, { is3d: false });

    case 'arrow_2d':
      return resolvePoly(POLY_ARROW, { is3d: false });

    case 'rounded_diamond_2d':
      return resolvePoly(POLY_ROUNDED_DIAMOND, { is3d: false });

    case 'petal_2d':
      return resolvePoly(POLY_PETAL, { is3d: false });

    case 'pentagon_2d':
      return resolvePoly(POLY_PENTAGON, { is3d: false });

    case 'parallelogram_left_2d':
      return resolvePoly(POLY_PARALLELOGRAM_LEFT, { is3d: false });

    case 'ribbon_notch_2d':
      return resolvePoly(POLY_RIBBON_NOTCH, { is3d: false });

    case 'chevron_left_2d':
      return resolvePoly(POLY_CHEVRON_LEFT, { is3d: false });

    case 'swept_petal_2d': {
      const lg = r === 0 ? 0 : Math.min(30, Math.round(r * 1.25));
      const xl = r === 0 ? 0 : Math.min(40, Math.round(r * 1.75));
      const sm = Math.round(r * 0.33);
      return {
        borderRadius: r === 0 ? '0px' : `${lg}px ${sm}px ${xl}px ${sm}px`,
        borderOverride: `1.5px solid ${customBorderCol}`,
        boxShadowExtra: 'inset 0 1px 0 rgba(255,255,255,0.34)',
      };
    }

    case 'leaf_3d':
      return resolvePoly(POLY_LEAF, { is3d: true, glossy: true });

    case 'arrow_3d':
      return resolvePoly(POLY_ARROW, { is3d: true, glossy: true });

    case 'clover_3d':
      return resolvePoly(POLY_CLOVER, { is3d: true, glossy: true });

    case 'panel_3d':
      return resolvePoly(POLY_PANEL, { is3d: true, glossy: true });

    case 'standard':
    default:
      return {
        borderRadius: `${r}px`,
      };
  }
}

export interface PopupShapeMeta {
  id: PopupShapeStyle;
  label: string;
  desc: string;
  accentStyle?: 'bloom' | 'hud' | 'liquid' | 'clay' | 'aurora' | 'flip' | 'crown' | 'comic' | 'neon' | 'glass' | 'classic';
}

export const POPUP_SHAPE_OPTIONS: PopupShapeMeta[] = [
  { id: 'auto', label: 'অটো (কী অনুযায়ী)', desc: 'এক্টিভ কী-শেপের সাথে মিলিয়ে পপ-আপ দেখাবে', accentStyle: 'classic' },
  { id: 'magnetic_bloom', label: 'ম্যাগনেটিক ব্লুম', desc: 'হ্যালো রিং, স্প্রিং গ্লো ও স্টাইলিশ বাবল কার্ভ', accentStyle: 'bloom' },
  { id: 'cyber_hud', label: 'সাইবার HUD', desc: 'কাটা-কোণা নিওন স্ক্যানার ও কর্নার লেজার ফ্রেম', accentStyle: 'hud' },
  { id: 'liquid_drop', label: 'লিকুইড ড্রপ', desc: 'পানির ফোঁটার মতো স্টাইলিশ পিন ও গ্লসি টপ', accentStyle: 'liquid' },
  { id: 'clay_3d', label: 'ক্লে ৩ডি পপ', desc: 'নরম ফোলা থ্রিডি কুশন ও গভীর ড্রপ শ্যাডো', accentStyle: 'clay' },
  { id: 'aurora_glass', label: 'অরোরা গ্লাস', desc: 'বহুরঙা স্বচ্ছ কাঁচ ও রেইনবো প্রিজম বর্ডার', accentStyle: 'aurora' },
  { id: 'retro_flip', label: 'রেট্রো ফ্লিপ কার্ড', desc: 'ফ্লিপবোর্ড মেকানিক্যাল ডুয়াল-টোন কীক্যাপ', accentStyle: 'flip' },
  { id: 'sparkle_crown', label: 'স্পার্কেল ক্রাউন', desc: 'সোনালি তারকা-মুকুট হাইলাইট ও প্রিমিয়াম রিম', accentStyle: 'crown' },
  { id: 'comic_pop', label: 'কমিক পপ বোল্ড', desc: 'বোল্ড ব্ল্যাক স্ট্রোক ও অফসেট পপ-আর্ট শ্যাডো', accentStyle: 'comic' },
  { id: 'teardrop_3d', label: 'টিয়ারড্রপ ৩ডি', desc: 'ফোঁটা আকৃতির থ্রিডি ক্যাপ', accentStyle: 'liquid' },
  { id: 'glass_pill', label: 'ফ্রস্টেড গ্লাস', desc: 'ব্লার স্বচ্ছ কাঁচের পপ-আপ কার্ড', accentStyle: 'glass' },
  { id: 'neon_card', label: 'নিওন রিম কার্ড', desc: 'উজ্জ্বল নিয়নের বর্ডার ও গ্লো', accentStyle: 'neon' },
  { id: 'large_rounded', label: 'লার্জ রাউন্ডেড', desc: 'কী-এর ওপর লম্বা গোলাকার আর্চ পপ-আপ', accentStyle: 'classic' },
  { id: 'pill_circle', label: 'পিল / গোল', desc: 'গোল বা ক্যাপসুল বাবল পপ-আপ', accentStyle: 'classic' },
  { id: 'rectangle', label: 'আয়তক্ষেত্র', desc: 'ক্লাসিক তীক্ষ্ণ আয়তাকার পপ-আপ', accentStyle: 'classic' },
  { id: 'large_rectangle', label: 'লার্জ রেক্ট্যাঙ্গেল', desc: 'কী-এর সাথে যুক্ত লম্বা আয়তাকার পপ-আপ', accentStyle: 'classic' },
  { id: 'normal', label: 'সাধারণ', desc: 'স্ট্যান্ডার্ড ভাসমান রাউন্ডেড কার্ড', accentStyle: 'classic' },
];

export const POPUP_ANIMATION_OPTIONS: Array<{
  id: NonNullable<import('../types/keyboard').EffectSettings['popupAnimation']>;
  label: string;
  desc: string;
}> = [
  { id: 'spring_pop', label: 'স্প্রিং পপ', desc: 'দ্রুত ও বাউন্সি এন্ট্রান্স' },
  { id: 'elastic_bounce', label: 'ইলাস্টিক বাউন্স', desc: 'জেলি ওভারশুট অ্যানিমেশন' },
  { id: 'slide_glide', label: 'সিল্ক গ্লাইড', desc: 'নিচ থেকে স্মুথভাবে ভেসে ওঠা' },
  { id: 'flip_3d', label: '৩ডি ফ্লিপ', desc: 'থ্রিডি রোটেট হয়ে প্রদর্শন' },
  { id: 'zoom_glow', label: 'জুম গ্লো', desc: 'আলো ছড়িয়ে জুম-ইন হওয়া' },
  { id: 'none', label: 'সাধারণ (স্থির)', desc: 'অ্যানিমেশন ছাড়া তাৎক্ষণিক' },
];

export function getPopupAnimationClass(
  animation: import('../types/keyboard').EffectSettings['popupAnimation'] | undefined
): string {
  const anim = animation ?? 'spring_pop';
  if (anim === 'none') return '';
  return `animate-talgol-popup-${anim}`;
}

export function resolveEffectivePopupShape(
  popupShapeStyle: PopupShapeStyle | undefined,
  keyShape: KeyShapeType | undefined,
  popupEffect: PopupEffectType
): Exclude<PopupShapeStyle, 'auto'> {
  if (popupShapeStyle && popupShapeStyle !== 'auto') {
    return popupShapeStyle;
  }
  if (
    popupEffect === 'magnetic_bloom' ||
    popupEffect === 'cyber_hud' ||
    popupEffect === 'liquid_drop' ||
    popupEffect === 'clay_3d' ||
    popupEffect === 'aurora_glass' ||
    popupEffect === 'retro_flip' ||
    popupEffect === 'sparkle_crown' ||
    popupEffect === 'comic_pop' ||
    popupEffect === 'teardrop_3d' ||
    popupEffect === 'glass_pill' ||
    popupEffect === 'neon_card'
  ) {
    return popupEffect;
  }
  if (
    keyShape === 'rectangle' ||
    keyShape === 'pixel_3d' ||
    keyShape === 'folder_tab' ||
    keyShape === 'hex_bevel' ||
    keyShape === 'hex_3d' ||
    keyShape === 'octagon_3d' ||
    keyShape === 'octagon_2d' ||
    keyShape === 'trapezoid_2d' ||
    keyShape === 'parallelogram_2d' ||
    keyShape === 'parallelogram_left_2d' ||
    keyShape === 'pentagon_2d' ||
    keyShape === 'ribbon_notch_2d' ||
    keyShape === 'chevron_left_2d' ||
    keyShape === 'angled_2d' ||
    keyShape === 'bevel_3d' ||
    keyShape === 'textured_3d' ||
    keyShape === 'panel_2d' ||
    keyShape === 'panel_3d' ||
    keyShape === 'arrow_2d' ||
    keyShape === 'arrow_3d'
  ) {
    return 'cyber_hud';
  }
  if (
    keyShape === 'pill_round' ||
    keyShape === 'capsule_2d' ||
    keyShape === 'circle_2d' ||
    keyShape === 'typewriter' ||
    keyShape === 'macaron_cushion' ||
    keyShape === 'glossy_3d' ||
    keyShape === 'pillow_3d' ||
    keyShape === 'cloud_3d' ||
    keyShape === 'heart_3d'
  ) {
    return 'clay_3d';
  }
  if (keyShape === 'floating_glass' || keyShape === 'crystal_notch' || keyShape === 'glass_3d' || keyShape === 'crystal_3d') {
    return 'aurora_glass';
  }
  if (keyShape === 'neon_frame' || keyShape === 'neon_3d') return 'neon_card';
  if (keyShape === 'cartoon_3d') return 'comic_pop';
  if (keyShape === 'crown_3d' || keyShape === 'star_3d' || keyShape === 'star_2d') return 'sparkle_crown';
  if (keyShape === 'droplet_3d') return 'liquid_drop';
  if (
    keyShape === 'soft_3d' ||
    keyShape === 'squircle_pro' ||
    keyShape === 'wave_arch' ||
    keyShape === 'leaf_petal' ||
    keyShape === 'leaf_2d' ||
    keyShape === 'leaf_3d' ||
    keyShape === 'clover_3d' ||
    keyShape === 'petal_2d' ||
    keyShape === 'swept_petal_2d' ||
    keyShape === 'rounded_diamond_2d'
  ) {
    return 'magnetic_bloom';
  }
  return 'magnetic_bloom';
}

export function getPopupPresentationConfig(
  effectiveShape: Exclude<PopupShapeStyle, 'auto'>,
  popupColor: string,
  popupScale: number,
  accentColor: string,
  hasPopupImage: boolean,
  popupPosition: import('../types/keyboard').PopupPositionType = 'above',
  popupOffsetY: number = 0
): {
  positionClass: string;
  shapeClass: string;
  inlineStyle: React.CSSProperties;
  badgeIcon?: 'sparkle' | 'hud' | 'drop';
} {
  let posClassPrefix = '-top-14 left-1/2';
  let baseTransform = `translateX(-50%) scale(${popupScale})`;

  if (popupPosition === 'high_float') {
    posClassPrefix = '-top-20 left-1/2';
    baseTransform = `translateX(-50%) scale(${popupScale})`;
  } else if (popupPosition === 'top_left') {
    posClassPrefix = '-top-14 left-0';
    baseTransform = `translateX(-15%) scale(${popupScale})`;
  } else if (popupPosition === 'top_right') {
    posClassPrefix = '-top-14 right-0';
    baseTransform = `translateX(15%) scale(${popupScale})`;
  } else if (popupPosition === 'center') {
    posClassPrefix = 'top-1/2 left-1/2';
    baseTransform = `translate(-50%, -50%) scale(${popupScale})`;
  }

  const cssVarScale: React.CSSProperties = {
    ['--talgol-popup-scale' as string]: String(popupScale),
    ...(popupOffsetY ? { marginTop: `${-popupOffsetY}px` } : {}),
  };

  switch (effectiveShape) {
    case 'magnetic_bloom':
      return {
        positionClass: `${posClassPrefix} min-w-[46px] h-12 px-3`,
        shapeClass: 'rounded-2xl border border-white/55',
        inlineStyle: {
          ...cssVarScale,
          background: hasPopupImage
            ? popupColor
            : `linear-gradient(145deg, ${popupColor}, ${accentColor})`,
          boxShadow: `0 8px 22px ${accentColor}75, 0 0 0 3px ${accentColor}26, inset 0 1px 0 rgba(255,255,255,0.55)`,
          transform: baseTransform,
        },
        badgeIcon: 'sparkle',
      };
    case 'cyber_hud':
      return {
        positionClass: `${posClassPrefix} min-w-[46px] h-11 px-3`,
        shapeClass: 'rounded-[6px]',
        inlineStyle: {
          ...cssVarScale,
          backgroundColor: hasPopupImage ? '#070B14' : '#09111E',
          color: '#A5F3FC',
          border: `1.8px solid ${accentColor}`,
          clipPath: 'polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)',
          boxShadow: `0 0 16px ${accentColor}99, inset 0 0 10px ${accentColor}38`,
          transform: baseTransform,
        },
        badgeIcon: 'hud',
      };
    case 'liquid_drop':
      return {
        positionClass: `${posClassPrefix} min-w-[46px] h-12 px-3 pb-1`,
        shapeClass: 'rounded-t-full rounded-b-[14px] border border-white/60',
        inlineStyle: {
          ...cssVarScale,
          background: hasPopupImage
            ? popupColor
            : `radial-gradient(circle at 30% 22%, rgba(255,255,255,0.58), transparent 44%), linear-gradient(160deg, ${popupColor} 0%, ${accentColor} 100%)`,
          boxShadow: `0 10px 22px rgba(2,6,23,0.42), inset 0 2px 4px rgba(255,255,255,0.65)`,
          transform: baseTransform,
        },
        badgeIcon: 'drop',
      };
    case 'clay_3d':
      return {
        positionClass: `${posClassPrefix} min-w-[48px] h-12 px-3`,
        shapeClass: 'rounded-[20px] border-2 border-white/80',
        inlineStyle: {
          ...cssVarScale,
          background: hasPopupImage ? popupColor : '#FFFFFF',
          color: hasPopupImage ? '#FFFFFF' : '#0F172A',
          boxShadow: `0 8px 18px rgba(15,23,42,0.28), 0 4px 0 ${accentColor}AA, inset 0 3px 4px rgba(255,255,255,0.95)`,
          transform: baseTransform,
        },
      };
    case 'aurora_glass':
      return {
        positionClass: `${posClassPrefix} min-w-[48px] h-11 px-3`,
        shapeClass: 'rounded-2xl backdrop-blur-md border border-white/60',
        inlineStyle: {
          ...cssVarScale,
          background: hasPopupImage
            ? 'rgba(15, 23, 42, 0.36)'
            : 'linear-gradient(135deg, rgba(45,212,191,0.72), rgba(99,102,241,0.72), rgba(236,72,153,0.72))',
          boxShadow: '0 8px 24px rgba(99, 102, 241, 0.4), inset 0 1px 1px rgba(255,255,255,0.65)',
          transform: baseTransform,
        },
        badgeIcon: 'sparkle',
      };
    case 'retro_flip':
      return {
        positionClass: `${posClassPrefix} min-w-[46px] h-12 px-3`,
        shapeClass: 'rounded-lg border border-slate-300/60',
        inlineStyle: {
          ...cssVarScale,
          background: hasPopupImage
            ? popupColor
            : 'linear-gradient(180deg, #1E293B 0%, #1E293B 48%, #0F172A 52%, #1E293B 100%)',
          borderBottom: `3px solid ${accentColor}`,
          boxShadow: '0 8px 16px rgba(2,6,23,0.5), inset 0 1px 0 rgba(255,255,255,0.25)',
          transform: baseTransform,
        },
      };
    case 'sparkle_crown':
      return {
        positionClass: `${posClassPrefix} min-w-[48px] h-12 px-3`,
        shapeClass: 'rounded-2xl',
        inlineStyle: {
          ...cssVarScale,
          background: hasPopupImage
            ? popupColor
            : 'linear-gradient(145deg, #271A06 0%, #452C0A 60%, #1E1405 100%)',
          color: '#FEF3C7',
          border: '1.8px solid #FACC15',
          boxShadow: '0 6px 20px rgba(250, 204, 21, 0.45), inset 0 1px 0 rgba(254, 240, 138, 0.6)',
          transform: baseTransform,
        },
        badgeIcon: 'sparkle',
      };
    case 'comic_pop':
      return {
        positionClass: `${posClassPrefix} min-w-[46px] h-11 px-3`,
        shapeClass: 'rounded-xl',
        inlineStyle: {
          ...cssVarScale,
          backgroundColor: hasPopupImage ? popupColor : '#FACC15',
          color: hasPopupImage ? '#FFFFFF' : '#0F172A',
          border: '2.5px solid #0F172A',
          boxShadow: `3px 3px 0 #0F172A, 0 6px 14px ${accentColor}44`,
          transform: baseTransform,
        },
      };
    case 'rectangle':
      return {
        positionClass: `${posClassPrefix} min-w-[40px] h-10 px-2.5`,
        shapeClass: 'rounded-[3px] shadow-lg border border-white/25',
        inlineStyle: {
          ...cssVarScale,
          backgroundColor: popupColor,
          transform: baseTransform,
        },
      };
    case 'large_rectangle':
      return {
        positionClass: `${posClassPrefix} min-w-[44px] h-14 px-3 pb-3`,
        shapeClass: 'rounded-t-[4px] rounded-b-none shadow-xl border border-white/30',
        inlineStyle: {
          ...cssVarScale,
          backgroundColor: popupColor,
          transform: baseTransform,
        },
      };
    case 'large_rounded':
      return {
        positionClass: `${posClassPrefix} min-w-[46px] h-14 px-3 pb-2.5`,
        shapeClass: 'rounded-t-2xl rounded-b-lg shadow-xl border border-white/30',
        inlineStyle: {
          ...cssVarScale,
          backgroundColor: popupColor,
          transform: baseTransform,
        },
      };
    case 'pill_circle':
      return {
        positionClass: `${posClassPrefix} min-w-[42px] h-[42px] px-2.5`,
        shapeClass: 'rounded-full shadow-xl border border-white/30',
        inlineStyle: {
          ...cssVarScale,
          backgroundColor: popupColor,
          transform: baseTransform,
        },
      };
    case 'teardrop_3d':
      return {
        positionClass: `${posClassPrefix} min-w-[42px] h-11 px-2.5`,
        shapeClass: 'rounded-t-full rounded-b-lg shadow-2xl border border-white/35',
        inlineStyle: {
          ...cssVarScale,
          backgroundColor: popupColor,
          transform: baseTransform,
        },
      };
    case 'glass_pill':
      return {
        positionClass: `${posClassPrefix} min-w-[42px] h-10 px-3`,
        shapeClass: 'rounded-2xl backdrop-blur-md border border-white/40 shadow-xl',
        inlineStyle: {
          ...cssVarScale,
          backgroundColor: hasPopupImage ? 'rgba(15, 23, 42, 0.35)' : 'rgba(15, 23, 42, 0.72)',
          transform: baseTransform,
        },
      };
    case 'neon_card':
      return {
        positionClass: `${posClassPrefix} min-w-[42px] h-10 px-3`,
        shapeClass: 'rounded-xl shadow-2xl',
        inlineStyle: {
          ...cssVarScale,
          backgroundColor: hasPopupImage ? '#09090D' : popupColor,
          border: `2px solid ${accentColor}`,
          boxShadow: `0 0 14px ${accentColor}AA`,
          transform: baseTransform,
        },
      };
    case 'normal':
    default:
      return {
        positionClass: `${posClassPrefix} min-w-[40px] h-10 px-2.5`,
        shapeClass: 'rounded-xl shadow-lg border border-white/20',
        inlineStyle: {
          ...cssVarScale,
          backgroundColor: popupColor,
          transform: baseTransform,
        },
      };
  }
}
