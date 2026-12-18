import React from 'react';
import {
  KeyboardTheme,
  SuggestionBarConfig,
  SuggestionBarThemeId,
  SuggestionBarVisualStyle,
} from '../types/keyboard';

export type SuggestionThemeCategory =
  | 'animated'
  | 'live_wallpaper'
  | 'colorful'
  | 'nature'
  | 'premium'
  | 'creative'
  | 'solid_gradient';

export type SuggestionParticleKind =
  | 'none'
  | 'aurora'
  | 'sparkles'
  | 'bubbles'
  | 'embers'
  | 'stars'
  | 'sakura'
  | 'waves'
  | 'mesh'
  | 'scanline';

export interface SuggestionThemePalette {
  barBg: string;
  textColor: string;
  borderColor: string;
  chipBg: string;
  chipBorder: string;
  chipText: string;
  primaryChipBg: string;
  primaryChipText: string;
  accentColor: string;
  dynamicChips: string[];
  boxShadow?: string;
  is3D?: boolean;
}

export interface SuggestionBarThemeDef {
  id: SuggestionBarThemeId;
  name: string;
  bnTitle: string;
  bnDesc: string;
  category: SuggestionThemeCategory;
  isAnimated: boolean;
  particleKind: SuggestionParticleKind;
  animationClass: string;
  badge: string;
  light: SuggestionThemePalette;
  dark: SuggestionThemePalette;
}

export const SUGGESTION_BAR_THEMES: SuggestionBarThemeDef[] = [
  // 1. Animated Themes (1–10)
  {
    id: 'aurora_glow',
    name: 'Aurora Glow',
    bnTitle: 'অরোরা গ্লো',
    bnDesc: 'নীল, বেগুনি ও সবুজ মেরুপ্রভা রঙের মসৃণ চলমান আলো',
    category: 'animated',
    isAnimated: true,
    particleKind: 'aurora',
    animationClass: 'animate-talgol-sug-aurora',
    badge: 'Animated',
    dark: {
      barBg: 'linear-gradient(115deg, #041E2B 0%, #103F52 28%, #3B1F6E 62%, #0B4F4A 100%)',
      textColor: '#ECFEFF',
      borderColor: 'rgba(45, 212, 191, 0.55)',
      chipBg: 'rgba(255, 255, 255, 0.13)',
      chipBorder: 'rgba(94, 234, 212, 0.42)',
      chipText: '#F0FDFA',
      primaryChipBg: 'linear-gradient(135deg, rgba(45,212,191,0.38), rgba(168,85,247,0.42))',
      primaryChipText: '#FFFFFF',
      accentColor: '#2DD4BF',
      dynamicChips: ['#2DD4BF', '#38BDF8', '#C084FC', '#34D399'],
      boxShadow: '0 6px 18px rgba(20, 184, 166, 0.25)',
    },
    light: {
      barBg: 'linear-gradient(115deg, #CCFBF1 0%, #E0E7FF 45%, #FCE7F3 78%, #D1FAE5 100%)',
      textColor: '#0F172A',
      borderColor: 'rgba(20, 184, 166, 0.45)',
      chipBg: 'rgba(255, 255, 255, 0.78)',
      chipBorder: 'rgba(13, 148, 136, 0.3)',
      chipText: '#0F172A',
      primaryChipBg: 'linear-gradient(135deg, #0D9488, #6366F1)',
      primaryChipText: '#FFFFFF',
      accentColor: '#0D9488',
      dynamicChips: ['#0D9488', '#0284C7', '#7C3AED', '#059669'],
    },
  },
  {
    id: 'liquid_rainbow',
    name: 'Liquid Rainbow',
    bnTitle: 'লিকুইড রেইনবো',
    bnDesc: 'নরম তরল রংধনুর মতো ধীরগতির গ্র্যাডিয়েন্ট ওয়েভ',
    category: 'animated',
    isAnimated: true,
    particleKind: 'mesh',
    animationClass: 'animate-talgol-sug-rainbow',
    badge: 'Animated',
    dark: {
      barBg: 'linear-gradient(90deg, #4C1D95, #BE185D, #B45309, #047857, #1D4ED8, #4C1D95)',
      textColor: '#FFFFFF',
      borderColor: 'rgba(255, 255, 255, 0.35)',
      chipBg: 'rgba(15, 23, 42, 0.38)',
      chipBorder: 'rgba(255, 255, 255, 0.35)',
      chipText: '#FFFFFF',
      primaryChipBg: 'rgba(255, 255, 255, 0.28)',
      primaryChipText: '#FFFFFF',
      accentColor: '#F472B6',
      dynamicChips: ['#F472B6', '#FBBF24', '#34D399', '#60A5FA'],
    },
    light: {
      barBg: 'linear-gradient(90deg, #FBCFE8, #FDE68A, #A7F3D0, #BAE6FD, #DDD6FE, #FBCFE8)',
      textColor: '#1E293B',
      borderColor: 'rgba(236, 72, 153, 0.35)',
      chipBg: 'rgba(255, 255, 255, 0.78)',
      chipBorder: 'rgba(255, 255, 255, 0.9)',
      chipText: '#1E293B',
      primaryChipBg: 'linear-gradient(135deg, #EC4899, #8B5CF6)',
      primaryChipText: '#FFFFFF',
      accentColor: '#EC4899',
      dynamicChips: ['#DB2777', '#D97706', '#059669', '#2563EB'],
    },
  },
  {
    id: 'neon_pulse',
    name: 'Neon Pulse',
    bnTitle: 'নিওন পালস',
    bnDesc: 'ডার্ক বেসে সায়ান ও পিঙ্ক নিয়নের উজ্জ্বল পালস ইফেক্ট',
    category: 'animated',
    isAnimated: true,
    particleKind: 'scanline',
    animationClass: 'animate-talgol-sug-neon',
    badge: 'Animated',
    dark: {
      barBg: 'linear-gradient(90deg, #060913 0%, #140826 50%, #051824 100%)',
      textColor: '#E0F2FE',
      borderColor: '#22D3EE',
      chipBg: 'rgba(34, 211, 238, 0.12)',
      chipBorder: 'rgba(236, 72, 153, 0.65)',
      chipText: '#A5F3FC',
      primaryChipBg: 'linear-gradient(135deg, rgba(34,211,238,0.34), rgba(236,72,153,0.4))',
      primaryChipText: '#FFFFFF',
      accentColor: '#22D3EE',
      dynamicChips: ['#22D3EE', '#F472B6', '#A855F7', '#38BDF8'],
      boxShadow: '0 0 16px rgba(34, 211, 238, 0.38)',
    },
    light: {
      barBg: 'linear-gradient(90deg, #ECFEFF 0%, #FAE8FF 50%, #E0F2FE 100%)',
      textColor: '#0F172A',
      borderColor: '#06B6D4',
      chipBg: 'rgba(255, 255, 255, 0.85)',
      chipBorder: '#22D3EE',
      chipText: '#0E7490',
      primaryChipBg: 'linear-gradient(135deg, #06B6D4, #EC4899)',
      primaryChipText: '#FFFFFF',
      accentColor: '#0891B2',
      dynamicChips: ['#0891B2', '#DB2777', '#7C3AED', '#0284C7'],
    },
  },
  {
    id: 'golden_sparkle',
    name: 'Golden Sparkle',
    bnTitle: 'গোল্ডেন স্পার্কেল',
    bnDesc: 'সোনালি ঝলক ও ভাসমান স্টার স্পার্কেল পার্টিকেল',
    category: 'animated',
    isAnimated: true,
    particleKind: 'sparkles',
    animationClass: 'animate-talgol-sug-shimmer',
    badge: 'Animated',
    dark: {
      barBg: 'linear-gradient(120deg, #1A1406 0%, #3A2909 48%, #1C1508 100%)',
      textColor: '#FEF3C7',
      borderColor: 'rgba(251, 191, 36, 0.68)',
      chipBg: 'rgba(251, 191, 36, 0.14)',
      chipBorder: 'rgba(253, 224, 71, 0.45)',
      chipText: '#FEF08A',
      primaryChipBg: 'linear-gradient(135deg, #D97706, #FACC15)',
      primaryChipText: '#1C1002',
      accentColor: '#FACC15',
      dynamicChips: ['#FBBF24', '#F59E0B', '#FDE047', '#FB923C'],
      boxShadow: '0 4px 16px rgba(245, 158, 11, 0.25)',
    },
    light: {
      barBg: 'linear-gradient(120deg, #FFFBEB 0%, #FEF3C7 55%, #FDE68A 100%)',
      textColor: '#451A03',
      borderColor: 'rgba(217, 119, 6, 0.5)',
      chipBg: 'rgba(255, 255, 255, 0.85)',
      chipBorder: 'rgba(245, 158, 11, 0.48)',
      chipText: '#78350F',
      primaryChipBg: 'linear-gradient(135deg, #D97706, #F59E0B)',
      primaryChipText: '#FFFFFF',
      accentColor: '#B45309',
      dynamicChips: ['#B45309', '#D97706', '#CA8A04', '#EA580C'],
    },
  },
  {
    id: 'bubble_float',
    name: 'Bubble Float',
    bnTitle: 'বাবল ফ্লোট',
    bnDesc: 'স্বচ্ছ বৃত্তাকার বাবল ও প্যাস্টেল ফ্লোটিং মোশন',
    category: 'animated',
    isAnimated: true,
    particleKind: 'bubbles',
    animationClass: 'animate-talgol-sug-aurora',
    badge: 'Animated',
    dark: {
      barBg: 'linear-gradient(120deg, #1E1B4B 0%, #312E81 48%, #0F4C81 100%)',
      textColor: '#E0F2FE',
      borderColor: 'rgba(125, 211, 252, 0.45)',
      chipBg: 'rgba(255, 255, 255, 0.14)',
      chipBorder: 'rgba(186, 230, 253, 0.45)',
      chipText: '#F0F9FF',
      primaryChipBg: 'rgba(56, 189, 248, 0.4)',
      primaryChipText: '#FFFFFF',
      accentColor: '#7DD3FC',
      dynamicChips: ['#38BDF8', '#A78BFA', '#F472B6', '#2DD4BF'],
    },
    light: {
      barBg: 'linear-gradient(120deg, #E0F2FE 0%, #F3E8FF 52%, #FCE7F3 100%)',
      textColor: '#1E293B',
      borderColor: 'rgba(56, 189, 248, 0.4)',
      chipBg: 'rgba(255, 255, 255, 0.82)',
      chipBorder: 'rgba(125, 211, 252, 0.65)',
      chipText: '#0F172A',
      primaryChipBg: 'linear-gradient(135deg, #0EA5E9, #8B5CF6)',
      primaryChipText: '#FFFFFF',
      accentColor: '#0284C7',
      dynamicChips: ['#0284C7', '#7C3AED', '#EC4899', '#0D9488'],
    },
  },
  {
    id: 'fire_glow',
    name: 'Fire Glow',
    bnTitle: 'ফায়ার গ্লো',
    bnDesc: 'কমলা, লাল ও হলুদ অগ্নিশিখার চলমান আভা',
    category: 'animated',
    isAnimated: true,
    particleKind: 'embers',
    animationClass: 'animate-talgol-sug-aurora',
    badge: 'Animated',
    dark: {
      barBg: 'linear-gradient(120deg, #1E0704 0%, #6D1407 48%, #B43F06 85%, #2D0904 100%)',
      textColor: '#FFF7ED',
      borderColor: 'rgba(249, 115, 22, 0.72)',
      chipBg: 'rgba(249, 115, 22, 0.18)',
      chipBorder: 'rgba(251, 146, 60, 0.5)',
      chipText: '#FFEDD5',
      primaryChipBg: 'linear-gradient(135deg, #EA580C, #F59E0B)',
      primaryChipText: '#FFFFFF',
      accentColor: '#FB923C',
      dynamicChips: ['#F97316', '#EF4444', '#FACC15', '#FB923C'],
      boxShadow: '0 4px 16px rgba(234, 88, 12, 0.35)',
    },
    light: {
      barBg: 'linear-gradient(120deg, #FFF7ED 0%, #FFEDD5 50%, #FEE2E2 100%)',
      textColor: '#7C2D12',
      borderColor: 'rgba(234, 88, 12, 0.45)',
      chipBg: 'rgba(255, 255, 255, 0.86)',
      chipBorder: 'rgba(251, 146, 60, 0.55)',
      chipText: '#7C2D12',
      primaryChipBg: 'linear-gradient(135deg, #EA580C, #DC2626)',
      primaryChipText: '#FFFFFF',
      accentColor: '#EA580C',
      dynamicChips: ['#EA580C', '#DC2626', '#D97706', '#E11D48'],
    },
  },
  {
    id: 'galaxy_motion',
    name: 'Galaxy Motion',
    bnTitle: 'গ্যালাক্সি মোশন',
    bnDesc: 'ডিপ স্পেস মহাকাশ ও ঝিলমিল তারার গতি',
    category: 'animated',
    isAnimated: true,
    particleKind: 'stars',
    animationClass: 'animate-talgol-sug-aurora',
    badge: 'Animated',
    dark: {
      barBg: 'linear-gradient(125deg, #07051A 0%, #1F1147 45%, #3B1764 78%, #0C1438 100%)',
      textColor: '#F5F3FF',
      borderColor: 'rgba(167, 139, 250, 0.52)',
      chipBg: 'rgba(139, 92, 246, 0.18)',
      chipBorder: 'rgba(196, 181, 253, 0.4)',
      chipText: '#EDE9FE',
      primaryChipBg: 'linear-gradient(135deg, #6366F1, #C026D3)',
      primaryChipText: '#FFFFFF',
      accentColor: '#A78BFA',
      dynamicChips: ['#818CF8', '#C084FC', '#F472B6', '#38BDF8'],
    },
    light: {
      barBg: 'linear-gradient(125deg, #EEF2FF 0%, #F3E8FF 52%, #E0E7FF 100%)',
      textColor: '#1E1B4B',
      borderColor: 'rgba(99, 102, 241, 0.4)',
      chipBg: 'rgba(255, 255, 255, 0.85)',
      chipBorder: 'rgba(129, 140, 248, 0.5)',
      chipText: '#312E81',
      primaryChipBg: 'linear-gradient(135deg, #4F46E5, #9333EA)',
      primaryChipText: '#FFFFFF',
      accentColor: '#4F46E5',
      dynamicChips: ['#4F46E5', '#9333EA', '#DB2777', '#0284C7'],
    },
  },
  {
    id: 'sakura_bloom',
    name: 'Sakura Bloom',
    bnTitle: 'সাকুরা ব্লুম',
    bnDesc: 'গোলাপি চেরি ব্লসম ফুল ও ভেসে যাওয়া পাপড়ি',
    category: 'animated',
    isAnimated: true,
    particleKind: 'sakura',
    animationClass: 'animate-talgol-sug-aurora',
    badge: 'Animated',
    dark: {
      barBg: 'linear-gradient(120deg, #3B0D24 0%, #6B1B40 50%, #4A1230 100%)',
      textColor: '#FFF1F2',
      borderColor: 'rgba(244, 114, 182, 0.55)',
      chipBg: 'rgba(244, 114, 182, 0.16)',
      chipBorder: 'rgba(251, 207, 232, 0.45)',
      chipText: '#FCE7F3',
      primaryChipBg: 'linear-gradient(135deg, #EC4899, #FB7185)',
      primaryChipText: '#FFFFFF',
      accentColor: '#F472B6',
      dynamicChips: ['#F472B6', '#FB7185', '#F9A8D4', '#E879F9'],
    },
    light: {
      barBg: 'linear-gradient(120deg, #FFF1F2 0%, #FCE7F3 52%, #FFE4E6 100%)',
      textColor: '#831843',
      borderColor: 'rgba(244, 114, 182, 0.45)',
      chipBg: 'rgba(255, 255, 255, 0.85)',
      chipBorder: 'rgba(244, 114, 182, 0.45)',
      chipText: '#831843',
      primaryChipBg: 'linear-gradient(135deg, #EC4899, #F43F5E)',
      primaryChipText: '#FFFFFF',
      accentColor: '#DB2777',
      dynamicChips: ['#DB2777', '#E11D48', '#C026D3', '#BE185D'],
    },
  },
  {
    id: 'ocean_wave',
    name: 'Ocean Wave',
    bnTitle: 'ওশান ওয়েভ',
    bnDesc: 'সমুদ্রের নীল ও সায়ান জলতরঙ্গ ও শিমার ঢেউ',
    category: 'animated',
    isAnimated: true,
    particleKind: 'waves',
    animationClass: 'animate-talgol-sug-aurora',
    badge: 'Animated',
    dark: {
      barBg: 'linear-gradient(110deg, #062136 0%, #0C4A6E 45%, #0F766E 80%, #082F49 100%)',
      textColor: '#ECFEFF',
      borderColor: 'rgba(56, 189, 248, 0.55)',
      chipBg: 'rgba(14, 165, 233, 0.16)',
      chipBorder: 'rgba(103, 232, 249, 0.4)',
      chipText: '#E0F2FE',
      primaryChipBg: 'linear-gradient(135deg, #0284C7, #0D9488)',
      primaryChipText: '#FFFFFF',
      accentColor: '#38BDF8',
      dynamicChips: ['#38BDF8', '#22D3EE', '#2DD4BF', '#60A5FA'],
    },
    light: {
      barBg: 'linear-gradient(110deg, #E0F2FE 0%, #CFFAFE 50%, #CCFBF1 100%)',
      textColor: '#0C4A6E',
      borderColor: 'rgba(14, 165, 233, 0.4)',
      chipBg: 'rgba(255, 255, 255, 0.85)',
      chipBorder: 'rgba(56, 189, 248, 0.48)',
      chipText: '#0C4A6E',
      primaryChipBg: 'linear-gradient(135deg, #0284C7, #0D9488)',
      primaryChipText: '#FFFFFF',
      accentColor: '#0284C7',
      dynamicChips: ['#0284C7', '#0891B2', '#0D9488', '#2563EB'],
    },
  },
  {
    id: 'dreamy_mesh',
    name: 'Dreamy Mesh',
    bnTitle: 'ড্রিমি মেশ',
    bnDesc: 'স্বপ্নিল নরম মেশ কালার ও ধীর মোশন পরিবর্তন',
    category: 'animated',
    isAnimated: true,
    particleKind: 'mesh',
    animationClass: 'animate-talgol-sug-rainbow',
    badge: 'Animated',
    dark: {
      barBg:
        'radial-gradient(circle at 18% 50%, rgba(236,72,153,0.45), transparent 52%), radial-gradient(circle at 82% 50%, rgba(56,189,248,0.45), transparent 52%), linear-gradient(120deg, #1E1B4B, #311B4E, #16304B)',
      textColor: '#F8FAFC',
      borderColor: 'rgba(216, 180, 254, 0.48)',
      chipBg: 'rgba(255, 255, 255, 0.14)',
      chipBorder: 'rgba(255, 255, 255, 0.3)',
      chipText: '#FFFFFF',
      primaryChipBg: 'linear-gradient(135deg, #A855F7, #EC4899)',
      primaryChipText: '#FFFFFF',
      accentColor: '#E879F9',
      dynamicChips: ['#E879F9', '#38BDF8', '#F472B6', '#A78BFA'],
    },
    light: {
      barBg:
        'radial-gradient(circle at 20% 50%, rgba(251,207,232,0.85), transparent 55%), radial-gradient(circle at 80% 50%, rgba(186,230,253,0.85), transparent 55%), linear-gradient(120deg, #F5F3FF, #FDF2F8, #ECFEFF)',
      textColor: '#1E293B',
      borderColor: 'rgba(192, 132, 252, 0.45)',
      chipBg: 'rgba(255, 255, 255, 0.8)',
      chipBorder: 'rgba(216, 180, 254, 0.6)',
      chipText: '#1E293B',
      primaryChipBg: 'linear-gradient(135deg, #9333EA, #EC4899)',
      primaryChipText: '#FFFFFF',
      accentColor: '#9333EA',
      dynamicChips: ['#9333EA', '#0284C7', '#DB2777', '#6366F1'],
    },
  },

  // 2. Colorful & Stylish Themes (11–16)
  {
    id: 'pastel_dream',
    name: 'Pastel Dream',
    bnTitle: 'প্যাস্টেল ড্রিম',
    bnDesc: 'মিন্ট, পিচ ও ল্যাভেন্ডার রঙের নরম আধুনিক স্টাইল',
    category: 'colorful',
    isAnimated: false,
    particleKind: 'none',
    animationClass: '',
    badge: 'Stylish',
    light: {
      barBg: 'linear-gradient(90deg, #D1FAE5 0%, #FED7AA 50%, #E9D5FF 100%)',
      textColor: '#1E293B',
      borderColor: 'rgba(167, 139, 250, 0.38)',
      chipBg: 'rgba(255, 255, 255, 0.84)',
      chipBorder: 'rgba(148, 163, 184, 0.35)',
      chipText: '#1E293B',
      primaryChipBg: '#FFFFFF',
      primaryChipText: '#0F766E',
      accentColor: '#14B8A6',
      dynamicChips: ['#0D9488', '#EA580C', '#7C3AED', '#2563EB'],
    },
    dark: {
      barBg: 'linear-gradient(90deg, #163C34 0%, #4A2B20 50%, #2D2246 100%)',
      textColor: '#F8FAFC',
      borderColor: 'rgba(167, 139, 250, 0.4)',
      chipBg: 'rgba(255, 255, 255, 0.13)',
      chipBorder: 'rgba(255, 255, 255, 0.25)',
      chipText: '#F8FAFC',
      primaryChipBg: 'rgba(45, 212, 191, 0.3)',
      primaryChipText: '#FFFFFF',
      accentColor: '#5EEAD4',
      dynamicChips: ['#5EEAD4', '#FDBA74', '#DDD6FE', '#93C5FD'],
    },
  },
  {
    id: 'candy_pop',
    name: 'Candy Pop',
    bnTitle: 'ক্যান্ডি পপ',
    bnDesc: 'হাইলাইট পিঙ্ক ও আকাশি ক্যান্ডি রঙের প্রাণবন্ত ডিজাইন',
    category: 'colorful',
    isAnimated: false,
    particleKind: 'none',
    animationClass: '',
    badge: 'Colorful',
    light: {
      barBg: 'linear-gradient(100deg, #FFE4E6 0%, #FBCFE8 48%, #BAE6FD 100%)',
      textColor: '#4A044E',
      borderColor: '#F472B6',
      chipBg: '#FFFFFF',
      chipBorder: '#F9A8D4',
      chipText: '#831843',
      primaryChipBg: 'linear-gradient(135deg, #EC4899, #06B6D4)',
      primaryChipText: '#FFFFFF',
      accentColor: '#EC4899',
      dynamicChips: ['#EC4899', '#0284C7', '#8B5CF6', '#F43F5E'],
    },
    dark: {
      barBg: 'linear-gradient(100deg, #500724 0%, #701A75 50%, #0C4A6E 100%)',
      textColor: '#FFF1F2',
      borderColor: '#F472B6',
      chipBg: 'rgba(255, 255, 255, 0.14)',
      chipBorder: 'rgba(244, 114, 182, 0.55)',
      chipText: '#FCE7F3',
      primaryChipBg: 'linear-gradient(135deg, #EC4899, #0EA5E9)',
      primaryChipText: '#FFFFFF',
      accentColor: '#F472B6',
      dynamicChips: ['#F472B6', '#38BDF8', '#E879F9', '#FB7185'],
    },
  },
  {
    id: 'sunset_vibe',
    name: 'Sunset Vibe',
    bnTitle: 'সানসেট ভাইব',
    bnDesc: 'সূর্যাস্তের কমলা, গোলাপি ও গভীর বেগুনি গ্র্যাডিয়েন্ট',
    category: 'colorful',
    isAnimated: false,
    particleKind: 'none',
    animationClass: '',
    badge: 'Gradient',
    dark: {
      barBg: 'linear-gradient(95deg, #C2410C 0%, #DB2777 52%, #5B21B6 100%)',
      textColor: '#FFF7ED',
      borderColor: 'rgba(253, 186, 116, 0.55)',
      chipBg: 'rgba(15, 23, 42, 0.34)',
      chipBorder: 'rgba(255, 255, 255, 0.32)',
      chipText: '#FFFFFF',
      primaryChipBg: 'rgba(255, 255, 255, 0.25)',
      primaryChipText: '#FFFFFF',
      accentColor: '#FDBA74',
      dynamicChips: ['#FB923C', '#F472B6', '#C084FC', '#FBBF24'],
    },
    light: {
      barBg: 'linear-gradient(95deg, #FFEDD5 0%, #FCE7F3 52%, #EDE9FE 100%)',
      textColor: '#7C2D12',
      borderColor: 'rgba(234, 88, 12, 0.42)',
      chipBg: 'rgba(255, 255, 255, 0.85)',
      chipBorder: 'rgba(249, 115, 22, 0.38)',
      chipText: '#7C2D12',
      primaryChipBg: 'linear-gradient(135deg, #EA580C, #DB2777)',
      primaryChipText: '#FFFFFF',
      accentColor: '#EA580C',
      dynamicChips: ['#EA580C', '#DB2777', '#7C3AED', '#D97706'],
    },
  },
  {
    id: 'rainbow_glass',
    name: 'Rainbow Glass',
    bnTitle: 'রেইনবো গ্লাস',
    bnDesc: 'বহুরঙা স্বচ্ছ গ্লাস এফেক্ট ও সফট কাঁচের হাইলাইট',
    category: 'colorful',
    isAnimated: true,
    particleKind: 'aurora',
    animationClass: 'animate-talgol-sug-rainbow',
    badge: 'Glass + Color',
    dark: {
      barBg:
        'linear-gradient(115deg, rgba(236,72,153,0.48), rgba(139,92,246,0.48), rgba(6,182,212,0.48), rgba(16,185,129,0.48))',
      textColor: '#FFFFFF',
      borderColor: 'rgba(255, 255, 255, 0.42)',
      chipBg: 'rgba(255, 255, 255, 0.16)',
      chipBorder: 'rgba(255, 255, 255, 0.36)',
      chipText: '#FFFFFF',
      primaryChipBg: 'rgba(255, 255, 255, 0.3)',
      primaryChipText: '#FFFFFF',
      accentColor: '#F472B6',
      dynamicChips: ['#F472B6', '#A78BFA', '#22D3EE', '#34D399'],
    },
    light: {
      barBg:
        'linear-gradient(115deg, rgba(251,207,232,0.8), rgba(221,214,254,0.8), rgba(165,243,252,0.8), rgba(167,243,208,0.8))',
      textColor: '#0F172A',
      borderColor: 'rgba(255, 255, 255, 0.85)',
      chipBg: 'rgba(255, 255, 255, 0.72)',
      chipBorder: 'rgba(255, 255, 255, 0.9)',
      chipText: '#0F172A',
      primaryChipBg: 'rgba(255, 255, 255, 0.95)',
      primaryChipText: '#4F46E5',
      accentColor: '#8B5CF6',
      dynamicChips: ['#DB2777', '#7C3AED', '#0891B2', '#059669'],
    },
  },
  {
    id: 'electric_blue',
    name: 'Electric Blue',
    bnTitle: 'ইলেকট্রিক ব্লু',
    bnDesc: 'উন্নত প্রাণবন্ত নীল ও সায়ান হাই-কন্ট্রাস্ট স্টাইল',
    category: 'colorful',
    isAnimated: false,
    particleKind: 'none',
    animationClass: '',
    badge: 'Stylish',
    dark: {
      barBg: 'linear-gradient(100deg, #03152E 0%, #073B87 55%, #0284C7 100%)',
      textColor: '#F0F9FF',
      borderColor: '#38BDF8',
      chipBg: 'rgba(56, 189, 248, 0.18)',
      chipBorder: 'rgba(125, 211, 252, 0.45)',
      chipText: '#E0F2FE',
      primaryChipBg: 'linear-gradient(135deg, #0EA5E9, #22D3EE)',
      primaryChipText: '#041222',
      accentColor: '#38BDF8',
      dynamicChips: ['#38BDF8', '#22D3EE', '#60A5FA', '#818CF8'],
    },
    light: {
      barBg: 'linear-gradient(100deg, #DBEAFE 0%, #BAE6FD 55%, #CFFAFE 100%)',
      textColor: '#0C4A6E',
      borderColor: '#0284C7',
      chipBg: '#FFFFFF',
      chipBorder: '#7DD3FC',
      chipText: '#0369A1',
      primaryChipBg: '#0284C7',
      primaryChipText: '#FFFFFF',
      accentColor: '#0284C7',
      dynamicChips: ['#0284C7', '#0891B2', '#2563EB', '#4F46E5'],
    },
  },
  {
    id: 'tropical_fresh',
    name: 'Tropical Fresh',
    bnTitle: 'ট্রপিক্যাল ফ্রেশ',
    bnDesc: 'সবুজ পাতা, টিল ও উজ্জ্বল হলুদের প্রাকৃতিক আবহ',
    category: 'colorful',
    isAnimated: false,
    particleKind: 'none',
    animationClass: '',
    badge: 'Fresh',
    dark: {
      barBg: 'linear-gradient(105deg, #063827 0%, #0F5E43 55%, #115E59 100%)',
      textColor: '#ECFDF5',
      borderColor: 'rgba(163, 230, 53, 0.55)',
      chipBg: 'rgba(255, 255, 255, 0.13)',
      chipBorder: 'rgba(163, 230, 53, 0.42)',
      chipText: '#ECFCCB',
      primaryChipBg: 'linear-gradient(135deg, #10B981, #84CC16)',
      primaryChipText: '#052E16',
      accentColor: '#84CC16',
      dynamicChips: ['#34D399', '#A3E635', '#2DD4BF', '#FACC15'],
    },
    light: {
      barBg: 'linear-gradient(105deg, #D1FAE5 0%, #ECFCCB 55%, #FEF9C3 100%)',
      textColor: '#064E3B',
      borderColor: 'rgba(16, 185, 129, 0.45)',
      chipBg: 'rgba(255, 255, 255, 0.88)',
      chipBorder: 'rgba(52, 211, 153, 0.5)',
      chipText: '#065F46',
      primaryChipBg: 'linear-gradient(135deg, #059669, #65A30D)',
      primaryChipText: '#FFFFFF',
      accentColor: '#059669',
      dynamicChips: ['#059669', '#65A30D', '#0D9488', '#CA8A04'],
    },
  },

  // 3. Premium & Elegant Themes (17–21)
  {
    id: 'royal_gold',
    name: 'Royal Gold',
    bnTitle: 'রয়্যাল গোল্ড',
    bnDesc: 'কালো মখমলের ওপর সোনালি বর্ডার ও লাক্সারি প্রিমিয়াম লুক',
    category: 'premium',
    isAnimated: false,
    particleKind: 'none',
    animationClass: '',
    badge: 'Premium',
    dark: {
      barBg: 'linear-gradient(120deg, #0A0A0C 0%, #1C170D 55%, #0D0B07 100%)',
      textColor: '#FEF3C7',
      borderColor: 'rgba(245, 158, 11, 0.72)',
      chipBg: 'rgba(245, 158, 11, 0.12)',
      chipBorder: 'rgba(251, 191, 36, 0.45)',
      chipText: '#FDE68A',
      primaryChipBg: 'linear-gradient(135deg, #B45309, #F59E0B)',
      primaryChipText: '#FFFFFF',
      accentColor: '#F59E0B',
      dynamicChips: ['#F59E0B', '#FBBF24', '#D97706', '#FDE047'],
    },
    light: {
      barBg: 'linear-gradient(120deg, #FFFDF7 0%, #FEF3C7 100%)',
      textColor: '#451A03',
      borderColor: '#D97706',
      chipBg: '#FFFFFF',
      chipBorder: '#F59E0B',
      chipText: '#78350F',
      primaryChipBg: '#B45309',
      primaryChipText: '#FFFFFF',
      accentColor: '#B45309',
      dynamicChips: ['#B45309', '#D97706', '#92400E', '#CA8A04'],
    },
  },
  {
    id: 'crystal_white',
    name: 'Crystal White',
    bnTitle: 'ক্রিস্টাল হোয়াইট',
    bnDesc: 'অতি পরিষ্কার সাদা ও রূপালি ক্রিস্টাল মিনিমাল ডিজাইন',
    category: 'premium',
    isAnimated: false,
    particleKind: 'none',
    animationClass: '',
    badge: 'Elegant',
    light: {
      barBg: 'linear-gradient(180deg, #FFFFFF 0%, #F1F5F9 100%)',
      textColor: '#0F172A',
      borderColor: '#CBD5E1',
      chipBg: '#FFFFFF',
      chipBorder: '#E2E8F0',
      chipText: '#1E293B',
      primaryChipBg: '#0F172A',
      primaryChipText: '#FFFFFF',
      accentColor: '#0284C7',
      dynamicChips: ['#0284C7', '#4F46E5', '#0D9488', '#475569'],
      boxShadow: 'inset 0 1px 0 #FFFFFF, 0 2px 8px rgba(15,23,42,0.06)',
    },
    dark: {
      barBg: 'linear-gradient(180deg, #1E293B 0%, #0F172A 100%)',
      textColor: '#F8FAFC',
      borderColor: 'rgba(226, 232, 240, 0.32)',
      chipBg: 'rgba(255, 255, 255, 0.1)',
      chipBorder: 'rgba(255, 255, 255, 0.22)',
      chipText: '#F8FAFC',
      primaryChipBg: '#F8FAFC',
      primaryChipText: '#0F172A',
      accentColor: '#38BDF8',
      dynamicChips: ['#E2E8F0', '#38BDF8', '#A5B4FC', '#99F6E4'],
    },
  },
  {
    id: 'midnight_blue',
    name: 'Midnight Blue',
    bnTitle: 'মিডনাইট ব্লু',
    bnDesc: 'গভীর রাত্রি-নীল আভিজাত্য ও চোখে আরামদায়ক কনট্রাস্ট',
    category: 'premium',
    isAnimated: false,
    particleKind: 'none',
    animationClass: '',
    badge: 'Pro Dark',
    dark: {
      barBg: 'linear-gradient(120deg, #070B19 0%, #0F172A 55%, #172554 100%)',
      textColor: '#E2E8F0',
      borderColor: 'rgba(96, 165, 250, 0.42)',
      chipBg: 'rgba(30, 58, 138, 0.38)',
      chipBorder: 'rgba(96, 165, 250, 0.35)',
      chipText: '#DBEAFE',
      primaryChipBg: 'linear-gradient(135deg, #2563EB, #0284C7)',
      primaryChipText: '#FFFFFF',
      accentColor: '#60A5FA',
      dynamicChips: ['#60A5FA', '#38BDF8', '#818CF8', '#2DD4BF'],
    },
    light: {
      barBg: 'linear-gradient(120deg, #EFF6FF 0%, #DBEAFE 100%)',
      textColor: '#1E3A8A',
      borderColor: 'rgba(59, 130, 246, 0.38)',
      chipBg: '#FFFFFF',
      chipBorder: 'rgba(147, 197, 253, 0.7)',
      chipText: '#1E3A8A',
      primaryChipBg: '#1D4ED8',
      primaryChipText: '#FFFFFF',
      accentColor: '#2563EB',
      dynamicChips: ['#1D4ED8', '#0284C7', '#4338CA', '#0F766E'],
    },
  },
  {
    id: 'emerald_luxury',
    name: 'Emerald Luxury',
    bnTitle: 'এমেরাল্ড লাক্সারি',
    bnDesc: 'পান্না-সবুজ মখমল ও সোনালি-রূপালি সূক্ষ্ম আউটলাইন',
    category: 'premium',
    isAnimated: false,
    particleKind: 'none',
    animationClass: '',
    badge: 'Luxury',
    dark: {
      barBg: 'linear-gradient(115deg, #031A12 0%, #064E3B 55%, #022C22 100%)',
      textColor: '#ECFDF5',
      borderColor: 'rgba(52, 211, 153, 0.5)',
      chipBg: 'rgba(16, 185, 129, 0.16)',
      chipBorder: 'rgba(110, 231, 183, 0.35)',
      chipText: '#D1FAE5',
      primaryChipBg: 'linear-gradient(135deg, #059669, #10B981)',
      primaryChipText: '#FFFFFF',
      accentColor: '#34D399',
      dynamicChips: ['#34D399', '#FBBF24', '#2DD4BF', '#6EE7B7'],
    },
    light: {
      barBg: 'linear-gradient(115deg, #ECFDF5 0%, #D1FAE5 100%)',
      textColor: '#064E3B',
      borderColor: 'rgba(16, 185, 129, 0.45)',
      chipBg: '#FFFFFF',
      chipBorder: '#6EE7B7',
      chipText: '#065F46',
      primaryChipBg: '#047857',
      primaryChipText: '#FFFFFF',
      accentColor: '#059669',
      dynamicChips: ['#047857', '#B45309', '#0D9488', '#15803D'],
    },
  },
  {
    id: 'rose_gold',
    name: 'Rose Gold',
    bnTitle: 'রোজ গোল্ড',
    bnDesc: 'রোজ-পিঙ্ক ও কপার-গোল্ড শাইনের ক্লাসি ফিনিশ',
    category: 'premium',
    isAnimated: false,
    particleKind: 'none',
    animationClass: '',
    badge: 'Classy',
    light: {
      barBg: 'linear-gradient(115deg, #FFF1F2 0%, #FFE4E6 52%, #FCE7F3 100%)',
      textColor: '#4C0519',
      borderColor: 'rgba(244, 63, 94, 0.38)',
      chipBg: 'rgba(255, 255, 255, 0.88)',
      chipBorder: 'rgba(251, 113, 133, 0.45)',
      chipText: '#881337',
      primaryChipBg: 'linear-gradient(135deg, #E11D48, #D97706)',
      primaryChipText: '#FFFFFF',
      accentColor: '#E11D48',
      dynamicChips: ['#E11D48', '#D97706', '#BE185D', '#DB2777'],
    },
    dark: {
      barBg: 'linear-gradient(115deg, #2D0B16 0%, #581C2F 55%, #3B1222 100%)',
      textColor: '#FFE4E6',
      borderColor: 'rgba(253, 164, 175, 0.5)',
      chipBg: 'rgba(251, 113, 133, 0.16)',
      chipBorder: 'rgba(253, 164, 175, 0.4)',
      chipText: '#FFE4E6',
      primaryChipBg: 'linear-gradient(135deg, #F43F5E, #F59E0B)',
      primaryChipText: '#FFFFFF',
      accentColor: '#FDA4AF',
      dynamicChips: ['#FDA4AF', '#FBBF24', '#F472B6', '#FB7185'],
    },
  },

  // 4. Creative & Unique Themes (22–25)
  {
    id: '3d_arcade',
    name: '3D Arcade',
    bnTitle: '৩ডি আর্কেড',
    bnDesc: 'ট্যাক্টাইল পপ-আউট ৩ডি চিপ, নিচে স্পষ্ট শ্যাডো',
    category: 'creative',
    isAnimated: false,
    particleKind: 'none',
    animationClass: '',
    badge: '3D Pop',
    light: {
      barBg: '#EEF2FF',
      textColor: '#1E1B4B',
      borderColor: '#C7D2FE',
      chipBg: '#FFFFFF',
      chipBorder: '#A5B4FC',
      chipText: '#1E1B4B',
      primaryChipBg: '#4F46E5',
      primaryChipText: '#FFFFFF',
      accentColor: '#4F46E5',
      dynamicChips: ['#4F46E5', '#EC4899', '#0EA5E9', '#10B981'],
      boxShadow: 'inset 0 2px 0 #FFFFFF, 0 3px 0 #C7D2FE',
      is3D: true,
    },
    dark: {
      barBg: '#18182B',
      textColor: '#EEF2FF',
      borderColor: '#4338CA',
      chipBg: '#272742',
      chipBorder: '#6366F1',
      chipText: '#E0E7FF',
      primaryChipBg: '#6366F1',
      primaryChipText: '#FFFFFF',
      accentColor: '#818CF8',
      dynamicChips: ['#818CF8', '#F472B6', '#38BDF8', '#34D399'],
      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.2), 0 3px 0 #090915',
      is3D: true,
    },
  },
  {
    id: 'soft_neumorphism',
    name: 'Soft Neumorphism',
    bnTitle: 'সফট নিউমরফিজম',
    bnDesc: 'উঁচু-নিচু নরম থ্রিডি ক্লে-শ্যাডো ও মিনিমাল লুক',
    category: 'creative',
    isAnimated: false,
    particleKind: 'none',
    animationClass: '',
    badge: 'Soft 3D',
    light: {
      barBg: '#E6ECF5',
      textColor: '#334155',
      borderColor: '#FFFFFF',
      chipBg: '#E6ECF5',
      chipBorder: 'rgba(255, 255, 255, 0.85)',
      chipText: '#1E293B',
      primaryChipBg: '#E6ECF5',
      primaryChipText: '#0F766E',
      accentColor: '#0D9488',
      dynamicChips: ['#0D9488', '#2563EB', '#7C3AED', '#EA580C'],
      boxShadow: '3px 3px 6px rgba(148,163,184,0.45), -3px -3px 6px rgba(255,255,255,0.9)',
      is3D: true,
    },
    dark: {
      barBg: '#1D2432',
      textColor: '#E2E8F0',
      borderColor: 'rgba(255,255,255,0.08)',
      chipBg: '#232B3B',
      chipBorder: 'rgba(255,255,255,0.08)',
      chipText: '#F1F5F9',
      primaryChipBg: '#2A3447',
      primaryChipText: '#2DD4BF',
      accentColor: '#2DD4BF',
      dynamicChips: ['#2DD4BF', '#60A5FA', '#A78BFA', '#FB923C'],
      boxShadow: '3px 3px 6px rgba(9,13,22,0.75), -2px -2px 5px rgba(255,255,255,0.06)',
      is3D: true,
    },
  },
  {
    id: 'frosted_glass',
    name: 'Frosted Glass',
    bnTitle: 'ফ্রস্টেড গ্লাস',
    bnDesc: 'আধুনিক কাঁচের মতো স্বচ্ছ ও নরম ব্লার এফেক্ট',
    category: 'creative',
    isAnimated: false,
    particleKind: 'none',
    animationClass: '',
    badge: 'Glass',
    dark: {
      barBg: 'linear-gradient(135deg, rgba(15,23,42,0.68), rgba(30,41,59,0.5))',
      textColor: '#F8FAFC',
      borderColor: 'rgba(255, 255, 255, 0.34)',
      chipBg: 'rgba(255, 255, 255, 0.14)',
      chipBorder: 'rgba(255, 255, 255, 0.28)',
      chipText: '#FFFFFF',
      primaryChipBg: 'rgba(255, 255, 255, 0.28)',
      primaryChipText: '#FFFFFF',
      accentColor: '#38BDF8',
      dynamicChips: ['#38BDF8', '#2DD4BF', '#A78BFA', '#F472B6'],
    },
    light: {
      barBg: 'linear-gradient(135deg, rgba(255,255,255,0.76), rgba(241,245,249,0.62))',
      textColor: '#0F172A',
      borderColor: 'rgba(255, 255, 255, 0.92)',
      chipBg: 'rgba(255, 255, 255, 0.78)',
      chipBorder: 'rgba(148, 163, 184, 0.35)',
      chipText: '#0F172A',
      primaryChipBg: '#0F172A',
      primaryChipText: '#FFFFFF',
      accentColor: '#0284C7',
      dynamicChips: ['#0284C7', '#0D9488', '#6366F1', '#DB2777'],
    },
  },
  {
    id: 'holographic_hud',
    name: 'Holographic HUD',
    bnTitle: 'হলোগ্রাফিক HUD',
    bnDesc: 'ফিউচারিস্টিক সায়ান গ্রিড, লেজার স্ক্যানলাইন ও গ্লো',
    category: 'creative',
    isAnimated: true,
    particleKind: 'scanline',
    animationClass: 'animate-talgol-sug-aurora',
    badge: 'Sci-Fi',
    dark: {
      barBg: 'linear-gradient(90deg, #04131D 0%, #092638 50%, #061A2E 100%)',
      textColor: '#CFFAFE',
      borderColor: '#06B6D4',
      chipBg: 'rgba(6, 182, 212, 0.14)',
      chipBorder: 'rgba(34, 211, 238, 0.58)',
      chipText: '#67E8F9',
      primaryChipBg: 'rgba(6, 182, 212, 0.34)',
      primaryChipText: '#ECFEFF',
      accentColor: '#22D3EE',
      dynamicChips: ['#22D3EE', '#38BDF8', '#34D399', '#A855F7'],
      boxShadow: 'inset 0 0 12px rgba(34,211,238,0.22)',
    },
    light: {
      barBg: 'linear-gradient(90deg, #ECFEFF 0%, #E0F2FE 50%, #F0FDFA 100%)',
      textColor: '#0E7490',
      borderColor: '#0891B2',
      chipBg: 'rgba(255, 255, 255, 0.85)',
      chipBorder: '#06B6D4',
      chipText: '#155E75',
      primaryChipBg: '#0891B2',
      primaryChipText: '#FFFFFF',
      accentColor: '#0891B2',
      dynamicChips: ['#0891B2', '#0284C7', '#0D9488', '#7C3AED'],
    },
  },

  // 5. Solid & Gradient Studio Themes (26–30)
  {
    id: 'obsidian_solid',
    name: 'Obsidian Matte',
    bnTitle: 'অবসিডিয়ান সলিড',
    bnDesc: 'ক্লিন গাঢ় সলিড কালার ও স্পষ্ট কনট্রাস্ট',
    category: 'solid_gradient',
    isAnimated: false,
    particleKind: 'none',
    animationClass: '',
    badge: 'Solid',
    dark: {
      barBg: '#111827',
      textColor: '#F9FAFB',
      borderColor: '#374151',
      chipBg: '#1F2937',
      chipBorder: '#374151',
      chipText: '#F3F4F6',
      primaryChipBg: '#14B8A6',
      primaryChipText: '#FFFFFF',
      accentColor: '#14B8A6',
      dynamicChips: ['#14B8A6', '#38BDF8', '#A78BFA', '#F59E0B'],
    },
    light: {
      barBg: '#F1F5F9',
      textColor: '#0F172A',
      borderColor: '#CBD5E1',
      chipBg: '#FFFFFF',
      chipBorder: '#CBD5E1',
      chipText: '#0F172A',
      primaryChipBg: '#0F172A',
      primaryChipText: '#FFFFFF',
      accentColor: '#0D9488',
      dynamicChips: ['#0D9488', '#0284C7', '#7C3AED', '#D97706'],
    },
  },
  {
    id: 'ivory_cloud',
    name: 'Ivory Cloud',
    bnTitle: 'আইভরি ক্লাউড সলিড',
    bnDesc: 'চোখের আরামদায়ক নরম ক্রিম-সাদা সলিড বার',
    category: 'solid_gradient',
    isAnimated: false,
    particleKind: 'none',
    animationClass: '',
    badge: 'Solid',
    light: {
      barBg: '#FAF7F0',
      textColor: '#292524',
      borderColor: '#E7E5E4',
      chipBg: '#FFFFFF',
      chipBorder: '#D6D3D1',
      chipText: '#292524',
      primaryChipBg: '#D97706',
      primaryChipText: '#FFFFFF',
      accentColor: '#D97706',
      dynamicChips: ['#D97706', '#0D9488', '#E11D48', '#4F46E5'],
    },
    dark: {
      barBg: '#292524',
      textColor: '#FAF7F0',
      borderColor: '#44403C',
      chipBg: '#3B3633',
      chipBorder: '#57534E',
      chipText: '#F5F5F4',
      primaryChipBg: '#F59E0B',
      primaryChipText: '#1C1917',
      accentColor: '#F59E0B',
      dynamicChips: ['#F59E0B', '#2DD4BF', '#FB7185', '#A5B4FC'],
    },
  },
  {
    id: 'emerald_solid',
    name: 'Teal Mint Solid',
    bnTitle: 'টিল মিন্ট সলিড',
    bnDesc: 'সতেজ একরঙা মিন্ট-টিল ফ্ল্যাট প্রো স্টাইল',
    category: 'solid_gradient',
    isAnimated: false,
    particleKind: 'none',
    animationClass: '',
    badge: 'Solid',
    dark: {
      barBg: '#0F3D3E',
      textColor: '#F0FDFA',
      borderColor: '#14B8A6',
      chipBg: '#134E4A',
      chipBorder: '#2DD4BF',
      chipText: '#CCFBF1',
      primaryChipBg: '#14B8A6',
      primaryChipText: '#042F2E',
      accentColor: '#2DD4BF',
      dynamicChips: ['#2DD4BF', '#5EEAD4', '#38BDF8', '#A3E635'],
    },
    light: {
      barBg: '#CCFBF1',
      textColor: '#134E4A',
      borderColor: '#5EEAD4',
      chipBg: '#FFFFFF',
      chipBorder: '#99F6E4',
      chipText: '#0F766E',
      primaryChipBg: '#0F766E',
      primaryChipText: '#FFFFFF',
      accentColor: '#0F766E',
      dynamicChips: ['#0F766E', '#0284C7', '#059669', '#4F46E5'],
    },
  },
  {
    id: 'amber_sunset_grad',
    name: 'Amber Peach Gradient',
    bnTitle: 'অ্যাম্বার পিচ গ্র্যাডিয়েন্ট',
    bnDesc: 'সোনালি অ্যাম্বার ও কোমল পিচ গ্র্যাডিয়েন্ট',
    category: 'solid_gradient',
    isAnimated: false,
    particleKind: 'none',
    animationClass: '',
    badge: 'Gradient',
    dark: {
      barBg: 'linear-gradient(90deg, #9A3412 0%, #BE123C 100%)',
      textColor: '#FFF7ED',
      borderColor: 'rgba(251, 146, 60, 0.5)',
      chipBg: 'rgba(255, 255, 255, 0.16)',
      chipBorder: 'rgba(255, 255, 255, 0.28)',
      chipText: '#FFFFFF',
      primaryChipBg: '#F59E0B',
      primaryChipText: '#1C1917',
      accentColor: '#FBBF24',
      dynamicChips: ['#FBBF24', '#FB7185', '#FDBA74', '#E879F9'],
    },
    light: {
      barBg: 'linear-gradient(90deg, #FEF3C7 0%, #FECDD3 100%)',
      textColor: '#7C2D12',
      borderColor: '#FDBA74',
      chipBg: '#FFFFFF',
      chipBorder: '#FDE68A',
      chipText: '#9A3412',
      primaryChipBg: '#EA580C',
      primaryChipText: '#FFFFFF',
      accentColor: '#EA580C',
      dynamicChips: ['#EA580C', '#E11D48', '#D97706', '#7C3AED'],
    },
  },
  {
    id: 'cobalt_cyan_grad',
    name: 'Cobalt Cyan Gradient',
    bnTitle: 'কোবাল্ট সায়ান গ্র্যাডিয়েন্ট',
    bnDesc: 'কর্পোরেট নীল থেকে উজ্জ্বল সায়ান গ্রেডিয়েন্ট',
    category: 'solid_gradient',
    isAnimated: false,
    particleKind: 'none',
    animationClass: '',
    badge: 'Gradient',
    dark: {
      barBg: 'linear-gradient(90deg, #1E3A8A 0%, #0E7490 100%)',
      textColor: '#F0F9FF',
      borderColor: 'rgba(56, 189, 248, 0.45)',
      chipBg: 'rgba(255, 255, 255, 0.15)',
      chipBorder: 'rgba(186, 230, 253, 0.3)',
      chipText: '#FFFFFF',
      primaryChipBg: '#22D3EE',
      primaryChipText: '#082F49',
      accentColor: '#22D3EE',
      dynamicChips: ['#22D3EE', '#60A5FA', '#34D399', '#A78BFA'],
    },
    light: {
      barBg: 'linear-gradient(90deg, #DBEAFE 0%, #CFFAFE 100%)',
      textColor: '#0C4A6E',
      borderColor: '#7DD3FC',
      chipBg: '#FFFFFF',
      chipBorder: '#BAE6FD',
      chipText: '#0369A1',
      primaryChipBg: '#0284C7',
      primaryChipText: '#FFFFFF',
      accentColor: '#0284C7',
      dynamicChips: ['#0284C7', '#0891B2', '#2563EB', '#059669'],
    },
  },
  // 6. Live Wallpaper Suggestion Bar Themes
  {
    id: 'live_aurora_ocean',
    name: 'Live Aurora Ocean',
    bnTitle: 'লাইভ অরোরা ওশান',
    bnDesc: 'চলমান গভীর সমুদ্রের ঢেউ ও মেরুপ্রভার আলোর লাইভ ওয়ালপেপার',
    category: 'live_wallpaper',
    isAnimated: true,
    particleKind: 'waves',
    animationClass: 'animate-talgol-sug-live-ocean',
    badge: 'Live Wallpaper',
    dark: {
      barBg: 'linear-gradient(125deg, #021B2E 0%, #0B4F6C 35%, #0D9488 68%, #1E1B4B 100%)',
      textColor: '#ECFEFF',
      borderColor: 'rgba(34, 211, 238, 0.5)',
      chipBg: 'rgba(8, 47, 73, 0.56)',
      chipBorder: 'rgba(103, 232, 249, 0.42)',
      chipText: '#E0F2FE',
      primaryChipBg: 'linear-gradient(135deg, #06B6D4, #2DD4BF)',
      primaryChipText: '#042F2E',
      accentColor: '#22D3EE',
      dynamicChips: ['#22D3EE', '#2DD4BF', '#38BDF8', '#A5B4FC'],
      boxShadow: '0 6px 20px rgba(6, 182, 212, 0.25)',
    },
    light: {
      barBg: 'linear-gradient(125deg, #E0F2FE 0%, #CCFBF1 45%, #CFFAFE 78%, #E0E7FF 100%)',
      textColor: '#0F172A',
      borderColor: 'rgba(6, 182, 212, 0.42)',
      chipBg: 'rgba(255, 255, 255, 0.8)',
      chipBorder: 'rgba(8, 145, 178, 0.35)',
      chipText: '#0F172A',
      primaryChipBg: 'linear-gradient(135deg, #0284C7, #0D9488)',
      primaryChipText: '#FFFFFF',
      accentColor: '#0891B2',
      dynamicChips: ['#0284C7', '#0D9488', '#0891B2', '#4F46E5'],
    },
  },
  {
    id: 'live_neon_matrix',
    name: 'Live Neon Matrix',
    bnTitle: 'লাইভ নিয়ন ম্যাট্রিক্স',
    bnDesc: 'সাইবার ম্যাট্রিক্স স্ক্যানলাইন ও গ্লোয়িং গ্রিড ওয়ালপেপার',
    category: 'live_wallpaper',
    isAnimated: true,
    particleKind: 'scanline',
    animationClass: 'animate-talgol-sug-live-matrix',
    badge: 'Live Wallpaper',
    dark: {
      barBg: 'linear-gradient(110deg, #02120B 0%, #052E16 40%, #064E3B 75%, #020617 100%)',
      textColor: '#86EFAC',
      borderColor: 'rgba(34, 197, 94, 0.65)',
      chipBg: 'rgba(5, 46, 22, 0.68)',
      chipBorder: 'rgba(74, 222, 128, 0.5)',
      chipText: '#DCFCE7',
      primaryChipBg: 'linear-gradient(135deg, #16A34A, #22D3EE)',
      primaryChipText: '#022C22',
      accentColor: '#4ADE80',
      dynamicChips: ['#4ADE80', '#2DD4BF', '#A3E635', '#22D3EE'],
      boxShadow: '0 0 18px rgba(34, 197, 94, 0.3)',
    },
    light: {
      barBg: 'linear-gradient(110deg, #DCFCE7 0%, #D1FAE5 50%, #ECFCCB 100%)',
      textColor: '#064E3B',
      borderColor: 'rgba(22, 163, 74, 0.45)',
      chipBg: 'rgba(255, 255, 255, 0.85)',
      chipBorder: 'rgba(22, 163, 74, 0.38)',
      chipText: '#065F46',
      primaryChipBg: '#16A34A',
      primaryChipText: '#FFFFFF',
      accentColor: '#16A34A',
      dynamicChips: ['#16A34A', '#0D9488', '#65A30D', '#059669'],
    },
  },
  {
    id: 'live_nebula_stars',
    name: 'Live Nebula Starlight',
    bnTitle: 'লাইভ নেবুলা স্টারলাইট',
    bnDesc: 'মহাকাশের তারকা ও নীহারিকার চলমান লাইভ ওয়ালপেপার',
    category: 'live_wallpaper',
    isAnimated: true,
    particleKind: 'stars',
    animationClass: 'animate-talgol-sug-aurora',
    badge: 'Live Wallpaper',
    dark: {
      barBg: 'linear-gradient(125deg, #09061D 0%, #2E1065 38%, #701A75 72%, #1E1B4B 100%)',
      textColor: '#F5F3FF',
      borderColor: 'rgba(192, 132, 252, 0.55)',
      chipBg: 'rgba(255, 255, 255, 0.12)',
      chipBorder: 'rgba(216, 180, 254, 0.4)',
      chipText: '#FAF5FF',
      primaryChipBg: 'linear-gradient(135deg, #A855F7, #EC4899)',
      primaryChipText: '#FFFFFF',
      accentColor: '#E879F9',
      dynamicChips: ['#E879F9', '#C084FC', '#38BDF8', '#F472B6'],
      boxShadow: '0 6px 20px rgba(168, 85, 247, 0.3)',
    },
    light: {
      barBg: 'linear-gradient(125deg, #F3E8FF 0%, #FCE7F3 50%, #E0E7FF 100%)',
      textColor: '#3B0764',
      borderColor: 'rgba(168, 85, 247, 0.42)',
      chipBg: 'rgba(255, 255, 255, 0.84)',
      chipBorder: 'rgba(168, 85, 247, 0.35)',
      chipText: '#4C1D95',
      primaryChipBg: 'linear-gradient(135deg, #9333EA, #DB2777)',
      primaryChipText: '#FFFFFF',
      accentColor: '#9333EA',
      dynamicChips: ['#9333EA', '#DB2777', '#6366F1', '#7C3AED'],
    },
  },
  {
    id: 'live_sunset_lava',
    name: 'Live Sunset Lava Flow',
    bnTitle: 'লাইভ সানসেট লাভা ফ্লো',
    bnDesc: 'উষ্ণ কমলা ও ম্যাজেন্টা রঙের চলমান লাভা প্রবাহ',
    category: 'live_wallpaper',
    isAnimated: true,
    particleKind: 'embers',
    animationClass: 'animate-talgol-sug-rainbow',
    badge: 'Live Wallpaper',
    dark: {
      barBg: 'linear-gradient(120deg, #3B0712 0%, #991B1B 35%, #EA580C 70%, #7C2D12 100%)',
      textColor: '#FFF7ED',
      borderColor: 'rgba(251, 146, 60, 0.55)',
      chipBg: 'rgba(255, 255, 255, 0.14)',
      chipBorder: 'rgba(253, 186, 116, 0.4)',
      chipText: '#FFEDD5',
      primaryChipBg: 'linear-gradient(135deg, #F97316, #F43F5E)',
      primaryChipText: '#FFFFFF',
      accentColor: '#FB923C',
      dynamicChips: ['#FB923C', '#FB7185', '#FBBF24', '#F87171'],
      boxShadow: '0 6px 18px rgba(249, 115, 22, 0.28)',
    },
    light: {
      barBg: 'linear-gradient(120deg, #FFEDD5 0%, #FFE4E6 52%, #FEF3C7 100%)',
      textColor: '#7C2D12',
      borderColor: 'rgba(249, 115, 22, 0.42)',
      chipBg: 'rgba(255, 255, 255, 0.84)',
      chipBorder: 'rgba(249, 115, 22, 0.35)',
      chipText: '#9A3412',
      primaryChipBg: 'linear-gradient(135deg, #EA580C, #E11D48)',
      primaryChipText: '#FFFFFF',
      accentColor: '#EA580C',
      dynamicChips: ['#EA580C', '#E11D48', '#D97706', '#F43F5E'],
    },
  },
  {
    id: 'live_blossom_float',
    name: 'Live Blossom Float',
    bnTitle: 'লাইভ ব্লসম ফ্লোট',
    bnDesc: 'সাকুরা পাপড়ি ভাসমান প্যাস্টেল লাইভ ওয়ালপেপার',
    category: 'live_wallpaper',
    isAnimated: true,
    particleKind: 'sakura',
    animationClass: 'animate-talgol-sug-aurora',
    badge: 'Live Wallpaper',
    dark: {
      barBg: 'linear-gradient(120deg, #3B0726 0%, #831843 45%, #4C1D95 100%)',
      textColor: '#FDF2F8',
      borderColor: 'rgba(244, 114, 182, 0.5)',
      chipBg: 'rgba(255, 255, 255, 0.14)',
      chipBorder: 'rgba(249, 168, 212, 0.4)',
      chipText: '#FCE7F3',
      primaryChipBg: 'linear-gradient(135deg, #EC4899, #F472B6)',
      primaryChipText: '#FFFFFF',
      accentColor: '#F472B6',
      dynamicChips: ['#F472B6', '#FB7185', '#C084FC', '#FBBF24'],
    },
    light: {
      barBg: 'linear-gradient(120deg, #FCE7F3 0%, #FFE4E6 48%, #F3E8FF 100%)',
      textColor: '#831843',
      borderColor: 'rgba(236, 72, 153, 0.4)',
      chipBg: 'rgba(255, 255, 255, 0.86)',
      chipBorder: 'rgba(244, 114, 182, 0.35)',
      chipText: '#9D174D',
      primaryChipBg: 'linear-gradient(135deg, #DB2777, #EC4899)',
      primaryChipText: '#FFFFFF',
      accentColor: '#DB2777',
      dynamicChips: ['#DB2777', '#E11D48', '#9333EA', '#F59E0B'],
    },
  },
  {
    id: 'live_prism_wave',
    name: 'Live Prism Spectrum',
    bnTitle: 'লাইভ প্রিজম স্পেকট্রাম',
    bnDesc: 'হোলোগ্রাফিক প্রিজম ও ভাসমান বাবলের ডায়নামিক লাইভ বার',
    category: 'live_wallpaper',
    isAnimated: true,
    particleKind: 'bubbles',
    animationClass: 'animate-talgol-sug-rainbow',
    badge: 'Live Wallpaper',
    dark: {
      barBg: 'linear-gradient(115deg, #0F172A 0%, #1D4ED8 30%, #7C3AED 62%, #0D9488 100%)',
      textColor: '#F8FAFC',
      borderColor: 'rgba(56, 189, 248, 0.5)',
      chipBg: 'rgba(15, 23, 42, 0.42)',
      chipBorder: 'rgba(147, 197, 253, 0.42)',
      chipText: '#F8FAFC',
      primaryChipBg: 'linear-gradient(135deg, #38BDF8, #A855F7)',
      primaryChipText: '#FFFFFF',
      accentColor: '#38BDF8',
      dynamicChips: ['#38BDF8', '#A855F7', '#34D399', '#F472B6'],
      boxShadow: '0 6px 20px rgba(59, 130, 246, 0.28)',
    },
    light: {
      barBg: 'linear-gradient(115deg, #DBEAFE 0%, #EDE9FE 48%, #CCFBF1 100%)',
      textColor: '#1E293B',
      borderColor: 'rgba(59, 130, 246, 0.38)',
      chipBg: 'rgba(255, 255, 255, 0.85)',
      chipBorder: 'rgba(99, 102, 241, 0.32)',
      chipText: '#1E293B',
      primaryChipBg: 'linear-gradient(135deg, #2563EB, #7C3AED)',
      primaryChipText: '#FFFFFF',
      accentColor: '#2563EB',
      dynamicChips: ['#2563EB', '#7C3AED', '#0D9488', '#DB2777'],
    },
  },
  {
    id: 'dewdrop_nature_glass',
    name: 'Dewdrop Crystal Glass',
    bnTitle: 'ডিউড্রপ ক্রিস্টাল গ্লাস',
    bnDesc: 'স্বচ্ছ বরফ-নীল গ্লাস ক্যাপসুল ও প্রাকৃতিক শিশির বিন্দু সাজেশন বার',
    category: 'nature',
    isAnimated: false,
    particleKind: 'none',
    animationClass: '',
    badge: 'Dewdrop Glass',
    dark: {
      barBg: 'linear-gradient(180deg, rgba(224, 245, 255, 0.88) 0%, rgba(145, 214, 252, 0.80) 48%, rgba(112, 198, 250, 0.78) 82%, rgba(210, 242, 255, 0.90) 100%)',
      textColor: '#0B192C',
      borderColor: 'rgba(255, 255, 255, 0.92)',
      chipBg: 'transparent',
      chipBorder: 'transparent',
      chipText: '#0B192C',
      primaryChipBg: 'rgba(255, 255, 255, 0.34)',
      primaryChipText: '#0B192C',
      accentColor: '#0284C7',
      dynamicChips: ['#0B192C', '#0B192C', '#0B192C', '#0B192C'],
      boxShadow:
        'inset 0 1.5px 0 rgba(255, 255, 255, 0.96), inset 0 -1.5px 0 rgba(125, 211, 252, 0.65), 0 4px 14px rgba(14, 165, 233, 0.25)',
    },
    light: {
      barBg: 'linear-gradient(180deg, rgba(224, 245, 255, 0.88) 0%, rgba(145, 214, 252, 0.80) 48%, rgba(112, 198, 250, 0.78) 82%, rgba(210, 242, 255, 0.90) 100%)',
      textColor: '#0B192C',
      borderColor: 'rgba(255, 255, 255, 0.92)',
      chipBg: 'transparent',
      chipBorder: 'transparent',
      chipText: '#0B192C',
      primaryChipBg: 'rgba(255, 255, 255, 0.34)',
      primaryChipText: '#0B192C',
      accentColor: '#0284C7',
      dynamicChips: ['#0B192C', '#0B192C', '#0B192C', '#0B192C'],
      boxShadow:
        'inset 0 1.5px 0 rgba(255, 255, 255, 0.96), inset 0 -1.5px 0 rgba(125, 211, 252, 0.65), 0 4px 14px rgba(14, 165, 233, 0.25)',
    },
  },
];

function isColorDark(color?: string): boolean {
  if (!color) return true;
  const hex = color.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!hex) return true;
  const raw = hex[1];
  const full = raw.length === 3 ? raw[0] + raw[0] + raw[1] + raw[1] + raw[2] + raw[2] : raw;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.55;
}

function applyOpacityToBackground(bgStr: string, opacityRatio: number): string {
  if (opacityRatio >= 0.98) return bgStr;
  const hexMatch = bgStr.trim().match(/^#([0-9a-f]{6})$/i);
  if (hexMatch) {
    const raw = hexMatch[1];
    const r = parseInt(raw.slice(0, 2), 16);
    const g = parseInt(raw.slice(2, 4), 16);
    const b = parseInt(raw.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacityRatio.toFixed(2)})`;
  }
  return bgStr;
}

export function mapVisualStyleToDefaultThemeId(
  visualStyle: SuggestionBarVisualStyle | undefined
): SuggestionBarThemeId | null {
  switch (visualStyle) {
    case 'glassmorphism':
      return 'frosted_glass';
    case 'cyberpunk_neon':
      return 'neon_pulse';
    case 'claymorphism_3d':
      return '3d_arcade';
    case 'minimalist_pastel':
      return 'pastel_dream';
    case 'aurora_bar':
      return 'aurora_glow';
    case 'neon_glass':
      return 'rainbow_glass';
    case 'neumorphic_soft':
      return 'soft_neumorphism';
    case 'holographic_bar':
      return 'holographic_hud';
    case 'sunset_pill':
      return 'sunset_vibe';
    default:
      return null;
  }
}

export interface ResolvedSuggestionVisuals {
  themeDef: SuggestionBarThemeDef | null;
  resolvedMode: 'light' | 'dark';
  isLightBar: boolean;
  barStyle: React.CSSProperties;
  barAnimClass: string;
  particleKind: SuggestionParticleKind;
  accentColor: string;
  textColor: string;
  chipBaseStyle: React.CSSProperties;
  primaryChipStyle: React.CSSProperties;
  dynamicChipColors: string[];
  speedDurationSec: string;
}

export function resolveSuggestionBarVisuals(
  sugCfg: SuggestionBarConfig,
  activeTheme: KeyboardTheme,
  systemPrefersDark = true,
  overrideThemeId?: SuggestionBarThemeId | null
): ResolvedSuggestionVisuals {
  const effectiveThemeId =
    overrideThemeId !== undefined
      ? overrideThemeId
      : sugCfg.themeId !== undefined
      ? sugCfg.themeId
      : mapVisualStyleToDefaultThemeId(sugCfg.visualStyle);

  const customTheme = effectiveThemeId
    ? sugCfg.customThemes?.find((ct) => ct.id === effectiveThemeId)
    : undefined;

  const builtInDef = effectiveThemeId
    ? SUGGESTION_BAR_THEMES.find((t) => t.id === effectiveThemeId) ?? null
    : null;

  const themeDef: SuggestionBarThemeDef | null = customTheme
    ? {
        id: customTheme.id,
        name: customTheme.name,
        bnTitle: customTheme.bnTitle,
        bnDesc: customTheme.bnDesc,
        category: (customTheme.category as SuggestionThemeCategory) || 'creative',
        isAnimated: Boolean(customTheme.isAnimated),
        particleKind: (customTheme.particleKind as SuggestionParticleKind) || 'none',
        animationClass: customTheme.animationClass || '',
        badge: 'Custom',
        light: {
          barBg: customTheme.barBg,
          textColor: customTheme.textColor,
          borderColor: customTheme.borderColor,
          chipBg: customTheme.chipBg,
          chipBorder: customTheme.chipBorder,
          chipText: customTheme.chipText,
          primaryChipBg: customTheme.primaryChipBg,
          primaryChipText: customTheme.primaryChipText,
          accentColor: customTheme.accentColor,
          dynamicChips: customTheme.dynamicChips?.length
            ? customTheme.dynamicChips
            : [customTheme.accentColor, '#38BDF8', '#A855F7', '#F59E0B'],
        },
        dark: {
          barBg: customTheme.barBg,
          textColor: customTheme.textColor,
          borderColor: customTheme.borderColor,
          chipBg: customTheme.chipBg,
          chipBorder: customTheme.chipBorder,
          chipText: customTheme.chipText,
          primaryChipBg: customTheme.primaryChipBg,
          primaryChipText: customTheme.primaryChipText,
          accentColor: customTheme.accentColor,
          dynamicChips: customTheme.dynamicChips?.length
            ? customTheme.dynamicChips
            : [customTheme.accentColor, '#38BDF8', '#A855F7', '#F59E0B'],
        },
      }
    : builtInDef;

  const modePref = sugCfg.colorMode ?? 'auto';
  const themeDefaultIsDark = isColorDark(activeTheme.defaultBackground.solidColor);
  const resolvedMode: 'light' | 'dark' =
    modePref === 'light'
      ? 'light'
      : modePref === 'dark'
      ? 'dark'
      : themeDef
      ? themeDefaultIsDark || systemPrefersDark
        ? 'dark'
        : 'light'
      : isColorDark(activeTheme.suggestionBar.backgroundColor)
      ? 'dark'
      : 'light';

  const speed = Math.max(0.4, Math.min(2.5, sugCfg.animationSpeed ?? 1));
  const speedDurationSec = `${(4.2 / speed).toFixed(2)}s`;

  const bgMode =
    sugCfg.bgMode === 'solid' || sugCfg.bgMode === 'gradient'
      ? sugCfg.bgMode
      : sugCfg.visualStyle === 'solid_color'
      ? 'solid'
      : sugCfg.visualStyle === 'gradient_style'
      ? 'gradient'
      : 'theme';

  const glassEnabled = sugCfg.glassEnabled ?? (sugCfg.visualStyle === 'glassmorphism' || effectiveThemeId === 'frosted_glass' || effectiveThemeId === 'rainbow_glass');
  const glassOpacity = Math.max(0.25, Math.min(0.96, (sugCfg.glassOpacity ?? 78) / 100));

  const palette: SuggestionThemePalette = themeDef
    ? themeDef[resolvedMode]
    : {
        barBg: activeTheme.suggestionBar.backgroundColor,
        textColor: activeTheme.suggestionBar.textColor,
        borderColor: `${activeTheme.accentColor}44`,
        chipBg: resolvedMode === 'dark' ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.07)',
        chipBorder: resolvedMode === 'dark' ? 'rgba(255,255,255,0.2)' : 'rgba(15,23,42,0.14)',
        chipText: activeTheme.suggestionBar.textColor,
        primaryChipBg: activeTheme.accentColor,
        primaryChipText: '#FFFFFF',
        accentColor: activeTheme.accentColor,
        dynamicChips: [activeTheme.accentColor, '#38BDF8', '#A855F7', '#F59E0B'],
      };

  let barBg = palette.barBg;
  let textColor = sugCfg.customTextColor || palette.textColor;

  if (bgMode === 'solid') {
    const solidHex = sugCfg.customBgColor || (resolvedMode === 'dark' ? '#111827' : '#F8FAFC');
    barBg = glassEnabled ? applyOpacityToBackground(solidHex, glassOpacity) : solidHex;
    if (!sugCfg.customTextColor) {
      textColor = isColorDark(solidHex) ? '#F8FAFC' : '#0F172A';
    }
  } else if (bgMode === 'gradient') {
    const from = sugCfg.customGradientFrom || '#4F46E5';
    const to = sugCfg.customGradientTo || '#06B6D4';
    const angle = sugCfg.customGradientAngle ?? 115;
    barBg = `linear-gradient(${angle}deg, ${from}, ${to})`;
    if (!sugCfg.customTextColor) {
      textColor = isColorDark(from) ? '#FFFFFF' : '#0F172A';
    }
  } else if (glassEnabled) {
    barBg = applyOpacityToBackground(barBg, glassOpacity);
  }

  const barStyle: React.CSSProperties = {
    background: barBg,
    color: textColor,
    borderBottom: `1px solid ${palette.borderColor}`,
    boxShadow: palette.boxShadow,
    opacity: glassEnabled && barBg.includes('gradient') ? Math.max(0.75, glassOpacity) : undefined,
    backdropFilter: glassEnabled ? 'blur(14px) saturate(155%)' : undefined,
    WebkitBackdropFilter: glassEnabled ? 'blur(14px) saturate(155%)' : undefined,
    ['--talgol-sug-speed-dur' as string]: speedDurationSec,
  };

  if (sugCfg.customBorderEnabled) {
    const bw = Math.max(1, Math.min(4, sugCfg.borderWidthPx ?? 1.5));
    const br = Math.max(0, Math.min(26, sugCfg.borderRadiusPx ?? 12));
    barStyle.border = `${bw}px solid ${sugCfg.borderColor || palette.accentColor}`;
    barStyle.borderRadius = `${br}px`;
  }

  const isLightBar =
    bgMode === 'solid'
      ? !isColorDark(sugCfg.customBgColor || '#111827')
      : bgMode === 'gradient'
      ? !isColorDark(sugCfg.customGradientFrom || '#4F46E5')
      : resolvedMode === 'light';

  const chipRadius = sugCfg.customBorderEnabled
    ? `${Math.max(4, Math.min(18, (sugCfg.borderRadiusPx ?? 12) - 2))}px`
    : '10px';

  return {
    themeDef,
    resolvedMode,
    isLightBar,
    barStyle,
    barAnimClass: themeDef?.animationClass ?? '',
    particleKind: themeDef?.particleKind ?? 'none',
    accentColor: palette.accentColor,
    textColor,
    chipBaseStyle: {
      background: palette.chipBg,
      borderColor: palette.chipBorder,
      borderWidth: '1px',
      borderStyle: 'solid',
      color: palette.chipText,
      borderRadius: chipRadius,
      boxShadow: palette.is3D ? palette.boxShadow : undefined,
    },
    primaryChipStyle: {
      background: palette.primaryChipBg,
      borderColor: palette.accentColor,
      borderWidth: '1px',
      borderStyle: 'solid',
      color: palette.primaryChipText,
      borderRadius: chipRadius,
      boxShadow: palette.is3D ? palette.boxShadow : `0 2px 10px ${palette.accentColor}40`,
    },
    dynamicChipColors: palette.dynamicChips,
    speedDurationSec,
  };
}
