import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpDown, Check, ChevronRight, GripVertical, RotateCcw, X } from 'lucide-react';
import { HomeTab } from '../types/keyboard';
import {
  DEFAULT_TASK_MENU_ORDER,
  isTaskMenuOrderCustomized,
  moveTaskMenuItem,
  normalizeTaskMenuOrder,
} from '../utils/taskMenuOrder';

export type TaskMenuActionId =
  | 'numpad'
  | 'edit'
  | 'clipboard'
  | 'ai'
  | 'symbol'
  | 'calculator'
  | 'symbol2'
  | 'numpad2'
  | 'edit2'
  | 'themes'
  | 'settings'
  | 'layout_studio'
  | 'theme_generator'
  | 'size'
  | 'backup'
  | 'home'
  | 'theme_studio'
  | 'effect'
  | 'desk_buddy';

interface TalGolTaskMenuPanelProps {
  order?: string[];
  onReorder?: (nextOrder: string[]) => void;
  onSelectLayout: (
    cat: 'numpad' | 'numpadBengali' | 'symbol' | 'symbol2' | 'calculator' | 'edit' | 'edit2'
  ) => void;
  onOpenSubPanel: (panel: 'clipboard' | 'ai_studio') => void;
  onNavigateTab: (tab: HomeTab) => void;
  onClose: () => void;
}

interface TaskItemConfig {
  id: TaskMenuActionId;
  label: string;
  twoLine?: boolean;
  fullWidth?: boolean;
  gradient: string;
  border: string;
  shadow: string;
  chevronColor: string;
  icon: React.ReactNode;
}

/* ===== Crisp Colorful Sticker SVG Icons matching the reference ===== */

const NumpadStickerSvg = () => (
  <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0" fill="none">
    <rect x="2" y="2" width="32" height="28" rx="6" fill="#1D4ED8" stroke="#0F172A" strokeWidth="1.8" />
    {[0, 1, 2].map((col) =>
      [0, 1].map((row) => (
        <rect
          key={`${col}-${row}`}
          x={5 + col * 9}
          y={5 + row * 12}
          width="8"
          height="10"
          rx="2"
          fill="#60A5FA"
          stroke="#1E3A8A"
          strokeWidth="0.9"
        />
      ))
    )}
    <text x="9" y="13" fontSize="6.5" fontWeight="900" fill="#FFFFFF" textAnchor="middle">1</text>
    <text x="18" y="13" fontSize="6.5" fontWeight="900" fill="#FFFFFF" textAnchor="middle">2</text>
    <text x="27" y="13" fontSize="6.5" fontWeight="900" fill="#FFFFFF" textAnchor="middle">3</text>
    <text x="9" y="25" fontSize="6.5" fontWeight="900" fill="#FFFFFF" textAnchor="middle">4</text>
    <text x="18" y="25" fontSize="6.5" fontWeight="900" fill="#FFFFFF" textAnchor="middle">5</text>
    <text x="27" y="25" fontSize="6.5" fontWeight="900" fill="#FFFFFF" textAnchor="middle">6</text>
  </svg>
);

const PencilStickerSvg = () => (
  <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0" fill="none">
    <g transform="rotate(-38 18 16)">
      <rect x="4" y="11" width="6" height="10" rx="2" fill="#F43F5E" stroke="#0F172A" strokeWidth="1.6" />
      <rect x="10" y="11" width="4" height="10" fill="#CBD5E1" stroke="#0F172A" strokeWidth="1.4" />
      <rect x="14" y="11" width="12" height="10" fill="#FACC15" stroke="#0F172A" strokeWidth="1.6" />
      <line x1="14" y1="14.5" x2="26" y2="14.5" stroke="#4ADE80" strokeWidth="2.4" />
      <path d="M26 11L33 16L26 21V11Z" fill="#FDE68A" stroke="#0F172A" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M30.5 14.2L33 16L30.5 17.8V14.2Z" fill="#0F172A" />
    </g>
  </svg>
);

const ClipboardStickerSvg = () => (
  <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0" fill="none">
    <rect x="7" y="5" width="22" height="25" rx="4" fill="#2563EB" stroke="#0F172A" strokeWidth="1.7" />
    <rect x="10" y="8" width="16" height="19" rx="2" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="1.1" />
    <rect x="13" y="2" width="10" height="6" rx="2" fill="#93C5FD" stroke="#0F172A" strokeWidth="1.5" />
    <rect x="12.5" y="12" width="11" height="2.4" rx="1.2" fill="#60A5FA" />
    <rect x="12.5" y="16.5" width="11" height="2.4" rx="1.2" fill="#3B82F6" />
    <rect x="12.5" y="21" width="7" height="2.4" rx="1.2" fill="#93C5FD" />
  </svg>
);

const AiChipStickerSvg = () => (
  <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0" fill="none">
    <path
      d="M12 2v4M18 2v4M24 2v4M12 26v4M18 26v4M24 26v4M3 10h4M3 16h4M3 22h4M29 10h4M29 16h4M29 22h4"
      stroke="#1E3A8A"
      strokeWidth="2.1"
      strokeLinecap="round"
    />
    <rect x="7" y="6" width="22" height="20" rx="5" fill="#2563EB" stroke="#0F172A" strokeWidth="1.7" />
    <rect x="10" y="9" width="16" height="14" rx="3" fill="#38BDF8" fillOpacity="0.45" />
    <text x="18" y="20" fontSize="10.5" fontWeight="900" fill="#FFFFFF" textAnchor="middle" fontFamily="sans-serif">
      AI
    </text>
  </svg>
);

const SymbolStickerSvg = () => (
  <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0" fill="none">
    <path d="M10 3l2 4.2 4.6.5-3.4 3.1.9 4.5-4.1-2.2-4.1 2.2.9-4.5-3.4-3.1 4.6-.5L10 3z" fill="#60A5FA" stroke="#0F172A" strokeWidth="1.4" strokeLinejoin="round" />
    <path d="M25.5 14c-4-2.8-6-5.2-6-7.6A3.4 3.4 0 0 1 25.5 4.4a3.4 3.4 0 0 1 6 2c0 2.4-2 4.8-6 7.6z" fill="#F43F5E" stroke="#0F172A" strokeWidth="1.4" strokeLinejoin="round" />
    <path d="M10 17.5l5 6-5 6-5-6 5-6z" fill="#38BDF8" stroke="#0F172A" strokeWidth="1.4" strokeLinejoin="round" />
    <circle cx="25.5" cy="21" r="2.8" fill="#1E293B" />
    <circle cx="22.8" cy="24.5" r="2.6" fill="#1E293B" />
    <circle cx="28.2" cy="24.5" r="2.6" fill="#1E293B" />
    <path d="M25.5 24l-2 5.2h4L25.5 24z" fill="#1E293B" />
  </svg>
);

const CalcStickerSvg = () => (
  <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0" fill="none">
    <rect x="7" y="2" width="22" height="28" rx="4.5" fill="#2563EB" stroke="#0F172A" strokeWidth="1.7" />
    <rect x="10" y="5" width="16" height="6.5" rx="1.5" fill="#E0F2FE" stroke="#0F172A" strokeWidth="1.1" />
    <rect x="10" y="14" width="4" height="3.5" rx="1" fill="#FFFFFF" />
    <rect x="16" y="14" width="4" height="3.5" rx="1" fill="#FFFFFF" />
    <rect x="10" y="19.5" width="4" height="3.5" rx="1" fill="#FFFFFF" />
    <rect x="16" y="19.5" width="4" height="3.5" rx="1" fill="#FFFFFF" />
    <rect x="10" y="24.5" width="10" height="2.8" rx="1" fill="#93C5FD" />
    <rect x="22" y="14" width="4" height="13.3" rx="1.2" fill="#EF4444" stroke="#0F172A" strokeWidth="1" />
  </svg>
);

const Symbol2StickerSvg = () => (
  <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0" fill="none">
    <circle cx="10.5" cy="9.5" r="6" fill="#2DD4BF" stroke="#0F172A" strokeWidth="1.6" />
    <path d="M25.5 3.5l6.5 11.5H19L25.5 3.5z" fill="#F43F5E" stroke="#0F172A" strokeWidth="1.6" strokeLinejoin="round" />
    <rect x="5" y="18" width="11" height="11" rx="2.5" fill="#FACC15" stroke="#0F172A" strokeWidth="1.6" />
    <rect x="20" y="18" width="11" height="11" rx="2.5" fill="#38BDF8" stroke="#0F172A" strokeWidth="1.6" />
  </svg>
);

const Edit2StickerSvg = () => (
  <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0" fill="none">
    <rect x="5" y="3" width="20" height="26" rx="3.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.7" />
    <rect x="8.5" y="8" width="13" height="2.2" rx="1.1" fill="#3B82F6" />
    <rect x="8.5" y="13" width="13" height="2.2" rx="1.1" fill="#60A5FA" />
    <rect x="8.5" y="18" width="9" height="2.2" rx="1.1" fill="#93C5FD" />
    <rect x="8.5" y="23" width="7" height="2.2" rx="1.1" fill="#BFDBFE" />
    <g transform="rotate(-42 25 20)">
      <rect x="19" y="17" width="11" height="5.5" rx="1" fill="#FACC15" stroke="#0F172A" strokeWidth="1.3" />
      <path d="M19 17L14.5 19.75L19 22.5V17Z" fill="#FDE68A" stroke="#0F172A" strokeWidth="1.2" />
      <rect x="30" y="17" width="3.5" height="5.5" rx="1" fill="#F43F5E" stroke="#0F172A" strokeWidth="1.2" />
    </g>
  </svg>
);

const PaletteStickerSvg = () => (
  <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0" fill="none">
    <path
      d="M18 3C9.7 3 3 9 3 16c0 6.5 5 11.5 10.5 11.5 2 0 3-1 3-2.5 0-.8-.4-1.5-.4-2.2 0-1.6 1.3-2.8 3-2.8h3.5c5.8 0 10.4-3.7 10.4-8.8C33 6.8 26.3 3 18 3z"
      fill="#FACC15"
      stroke="#0F172A"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <circle cx="11.5" cy="12" r="2.7" fill="#EF4444" stroke="#0F172A" strokeWidth="1" />
    <circle cx="18.5" cy="9" r="2.7" fill="#3B82F6" stroke="#0F172A" strokeWidth="1" />
    <circle cx="25.5" cy="12.5" r="2.7" fill="#22C55E" stroke="#0F172A" strokeWidth="1" />
    <circle cx="10.5" cy="19.5" r="2.6" fill="#A855F7" stroke="#0F172A" strokeWidth="1" />
  </svg>
);

const GearStickerSvg = () => (
  <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0" fill="none">
    <path
      d="M18 3l2.4 3.2 4-.8 1.2 3.8 4 1-.3 4.1 3.3 2.5-2.1 3.6 1.9 3.7-3.4 2.4.1 4.1-4.1.6-1.4 3.8-4-.9L18 30l-2.4-3.2-4 .9-1.4-3.8-4.1-.6.1-4.1-3.4-2.4 1.9-3.7-2.1-3.6 3.3-2.5-.3-4.1 4-1L11.6 5.4l4 .8L18 3z"
      transform="scale(0.84) translate(3.5 1.8)"
      fill="#3B82F6"
      stroke="#0F172A"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <circle cx="18" cy="16" r="5" fill="#E0F2FE" stroke="#0F172A" strokeWidth="1.7" />
  </svg>
);

const LayoutStudioStickerSvg = () => (
  <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0" fill="none">
    <rect x="3" y="3" width="30" height="26" rx="5" fill="#2563EB" stroke="#0F172A" strokeWidth="1.7" />
    <rect x="6.5" y="6.5" width="11" height="9.5" rx="2" fill="#93C5FD" stroke="#0F172A" strokeWidth="1.1" />
    <rect x="19.5" y="6.5" width="10" height="9.5" rx="2" fill="#60A5FA" stroke="#0F172A" strokeWidth="1.1" />
    <rect x="6.5" y="18" width="13" height="7.5" rx="2" fill="#FACC15" stroke="#0F172A" strokeWidth="1.1" />
    <rect x="21.5" y="18" width="8" height="7.5" rx="2" fill="#93C5FD" stroke="#0F172A" strokeWidth="1.1" />
  </svg>
);

const WandStickerSvg = () => (
  <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0" fill="none">
    <g transform="rotate(-42 17 17)">
      <rect x="4" y="13.5" width="24" height="6" rx="3" fill="#1E293B" stroke="#0F172A" strokeWidth="1.5" />
      <rect x="21" y="13.5" width="7" height="6" rx="2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.3" />
    </g>
    <path d="M24 2l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2L24 2z" fill="#FACC15" stroke="#B45309" strokeWidth="0.7" />
    <path d="M30 13l1 2.2 2.2 1-2.2 1-1 2.2-1-2.2-2.2-1 2.2-1 1-2.2z" fill="#FDE047" />
    <circle cx="15" cy="6" r="1.8" fill="#FEF08A" />
  </svg>
);

const SpeakerStickerSvg = () => (
  <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0" fill="none">
    <path
      d="M5 12h6l8-7v22l-8-7H5a1.5 1.5 0 0 1-1.5-1.5v-5A1.5 1.5 0 0 1 5 12z"
      fill="#2563EB"
      stroke="#0F172A"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <path d="M23 11a7 7 0 0 1 0 10" stroke="#0284C7" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M27.5 7.5a12 12 0 0 1 0 17" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

const BackupStickerSvg = () => (
  <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0" fill="none">
    <ellipse cx="14" cy="7.5" rx="9" ry="4" fill="#60A5FA" stroke="#0F172A" strokeWidth="1.6" />
    <path d="M5 7.5v15c0 2.2 4 4 9 4s9-1.8 9-4v-15" fill="#2563EB" stroke="#0F172A" strokeWidth="1.6" />
    <path d="M5 14c0 2.2 4 4 9 4s9-1.8 9-4" stroke="#93C5FD" strokeWidth="1.5" />
    <circle cx="24.5" cy="21" r="6.5" fill="#22C55E" stroke="#0F172A" strokeWidth="1.6" />
    <path d="M21.5 20.5a3.2 3.2 0 1 1 .8 2.8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
    <path d="M21.5 17.8v3h3" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const HomeStickerSvg = () => (
  <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0" fill="none">
    <rect x="7" y="13" width="22" height="16" rx="2" fill="#FEF3C7" stroke="#0F172A" strokeWidth="1.6" />
    <path d="M3 15L18 3l15 12H3z" fill="#EF4444" stroke="#0F172A" strokeWidth="1.7" strokeLinejoin="round" />
    <rect x="14.5" y="19" width="7" height="10" rx="1.5" fill="#2563EB" stroke="#0F172A" strokeWidth="1.4" />
  </svg>
);

const EffectStickerSvg = () => (
  <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0" fill="none">
    <rect x="3" y="3" width="30" height="26" rx="6" fill="#2563EB" stroke="#0F172A" strokeWidth="1.7" />
    <path
      d="M18 5.5l2.5 7.5 7.5 2.5-7.5 2.5-2.5 7.5-2.5-7.5L8 15.5l7.5-2.5L18 5.5z"
      fill="#FEF08A"
      stroke="#F59E0B"
      strokeWidth="0.9"
      strokeLinejoin="round"
    />
    <path d="M26 7l3 2-3 2M10 23l-3-2 3-2" stroke="#F472B6" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="10.5" cy="9.5" r="1.6" fill="#67E8F9" />
    <circle cx="26.5" cy="22.5" r="1.6" fill="#A5F3FC" />
  </svg>
);

const DeskBuddyKidMascot = () => (
  <svg viewBox="0 0 76 52" className="w-16 h-11 shrink-0 -mt-3 -mb-1 drop-shadow-md" fill="none">
    {/* Legs & sneakers */}
    <path d="M8 38c0-5 5-8 10-5l12 8H10l-2-3z" fill="#2563EB" stroke="#0F172A" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M6 34l6-4 5 5-6 4-5-5z" fill="#60A5FA" stroke="#0F172A" strokeWidth="1.5" strokeLinejoin="round" />
    {/* Shirt */}
    <path d="M23 33h24l-2 12H23l-3-6 3-6z" fill="#FB923C" stroke="#0F172A" strokeWidth="1.7" strokeLinejoin="round" />
    {/* Head */}
    <circle cx="48" cy="24" r="14" fill="#FDE6C4" stroke="#0F172A" strokeWidth="1.8" />
    {/* Hair */}
    <path
      d="M35 22c0-11 7-17 16-16 6 1 11 5 11 12 0 1-1 3-2 3-2-5-7-8-13-7-5 1-8 4-10 8h-2z"
      fill="#451A03"
      stroke="#0F172A"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    {/* Eyes & smile */}
    <circle cx="45" cy="24" r="2.2" fill="#0F172A" />
    <circle cx="53.5" cy="24" r="2.2" fill="#0F172A" />
    <circle cx="45.8" cy="23.2" r="0.8" fill="#FFFFFF" />
    <circle cx="54.3" cy="23.2" r="0.8" fill="#FFFFFF" />
    <circle cx="41.5" cy="28" r="2" fill="#FCA5A5" opacity="0.7" />
    <circle cx="57" cy="28" r="2" fill="#FCA5A5" opacity="0.7" />
    <path d="M46 29.5c2 2.5 5 2.5 7 0" stroke="#7F1D1D" strokeWidth="1.8" strokeLinecap="round" />
    {/* Hands resting chin */}
    <ellipse cx="44" cy="39" rx="5.5" ry="3.5" fill="#FDE6C4" stroke="#0F172A" strokeWidth="1.5" />
    <ellipse cx="55" cy="39" rx="5.5" ry="3.5" fill="#FDE6C4" stroke="#0F172A" strokeWidth="1.5" />
  </svg>
);

/* ===== Exact Row-by-Row Glossy Pill Palette matching the Reference Image ===== */

const SKY = {
  gradient: 'linear-gradient(180deg, #E0F2FE 0%, #60A5FA 52%, #2596FF 100%)',
  border: '#1D74D8',
  shadow: '0 2.5px 0 #1D6AC4, inset 0 2px 1px rgba(255,255,255,0.82), 0 3px 8px rgba(37,99,235,0.18)',
  chevronColor: '#1E3A8A',
};

const PINK = {
  gradient: 'linear-gradient(180deg, #FCE7F3 0%, #F472B6 55%, #EC4899 100%)',
  border: '#DB2777',
  shadow: '0 2.5px 0 #BE185D, inset 0 2px 1px rgba(255,255,255,0.82), 0 3px 8px rgba(219,39,119,0.18)',
  chevronColor: '#831843',
};

const LIME = {
  gradient: 'linear-gradient(180deg, #F0FCC4 0%, #A3E635 55%, #65C814 100%)',
  border: '#4D9E0E',
  shadow: '0 2.5px 0 #3E820A, inset 0 2px 1px rgba(255,255,255,0.82), 0 3px 8px rgba(77,124,15,0.18)',
  chevronColor: '#14532D',
};

const PURPLE = {
  gradient: 'linear-gradient(180deg, #F3E8FF 0%, #C084FC 55%, #9353F3 100%)',
  border: '#7C3AED',
  shadow: '0 2.5px 0 #6D28D9, inset 0 2px 1px rgba(255,255,255,0.82), 0 3px 8px rgba(124,58,237,0.18)',
  chevronColor: '#4C1D95',
};

const ORANGE = {
  gradient: 'linear-gradient(180deg, #FEF3C7 0%, #FBBF24 52%, #F59E0B 100%)',
  border: '#D97706',
  shadow: '0 2.5px 0 #B45309, inset 0 2px 1px rgba(255,255,255,0.82), 0 3px 8px rgba(217,119,6,0.18)',
  chevronColor: '#78350F',
};

const MINT = {
  gradient: 'linear-gradient(180deg, #CCFBF1 0%, #5EEAD4 52%, #26C6A8 100%)',
  border: '#0D9488',
  shadow: '0 2.5px 0 #0F766E, inset 0 2px 1px rgba(255,255,255,0.82), 0 3px 8px rgba(13,148,136,0.18)',
  chevronColor: '#134E4A',
};

const TASK_ITEMS: TaskItemConfig[] = [
  { id: 'numpad', label: 'Numpad', ...SKY, icon: <NumpadStickerSvg /> },
  { id: 'edit', label: 'Edit', ...PINK, icon: <PencilStickerSvg /> },
  { id: 'clipboard', label: 'Clipboard', ...LIME, icon: <ClipboardStickerSvg /> },
  { id: 'ai', label: 'AI', ...PURPLE, icon: <AiChipStickerSvg /> },
  { id: 'symbol', label: 'Symbol', ...ORANGE, icon: <SymbolStickerSvg /> },
  { id: 'calculator', label: 'Calculator', ...MINT, icon: <CalcStickerSvg /> },
  { id: 'symbol2', label: 'Symbol2', ...PURPLE, icon: <Symbol2StickerSvg /> },
  { id: 'numpad2', label: 'Numpad2', ...SKY, icon: <NumpadStickerSvg /> },
  { id: 'edit2', label: 'Edit2', ...LIME, icon: <Edit2StickerSvg /> },
  { id: 'themes', label: 'Themes', ...PINK, icon: <PaletteStickerSvg /> },
  { id: 'settings', label: 'Settings', ...ORANGE, icon: <GearStickerSvg /> },
  {
    id: 'layout_studio',
    label: 'Layout Editor Studio',
    twoLine: true,
    ...PURPLE,
    icon: <LayoutStudioStickerSvg />,
  },
  {
    id: 'theme_generator',
    label: 'Theme Generator',
    twoLine: true,
    ...SKY,
    icon: <WandStickerSvg />,
  },
  { id: 'size', label: 'Size & Sound', ...LIME, icon: <SpeakerStickerSvg /> },
  { id: 'backup', label: 'Backup', ...PURPLE, icon: <BackupStickerSvg /> },
  { id: 'home', label: 'Home', ...ORANGE, icon: <HomeStickerSvg /> },
  {
    id: 'theme_studio',
    label: 'Theme Studio',
    twoLine: true,
    ...LIME,
    icon: <WandStickerSvg />,
  },
  { id: 'effect', label: 'Effect', ...SKY, icon: <EffectStickerSvg /> },
  {
    id: 'desk_buddy',
    label: 'Desk Buddy',
    fullWidth: true,
    ...PURPLE,
    icon: <DeskBuddyKidMascot />,
  },
];

const TASK_ITEM_MAP = new Map<string, TaskItemConfig>(TASK_ITEMS.map((item) => [item.id, item]));

export const TalGolTaskMenuPanel: React.FC<TalGolTaskMenuPanelProps> = ({
  order,
  onReorder,
  onSelectLayout,
  onOpenSubPanel,
  onNavigateTab,
  onClose,
}) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [scrollThumb, setScrollThumb] = useState({ heightPct: 36, topPct: 0 });
  const [reorderMode, setReorderMode] = useState(false);
  const [localOrder, setLocalOrder] = useState<string[]>(() => normalizeTaskMenuOrder(order));
  const [draggingId, setDraggingId] = useState<string | null>(null);

  const localOrderRef = useRef<string[]>(localOrder);
  localOrderRef.current = localOrder;
  const draggingIdRef = useRef<string | null>(null);
  const dragMovedRef = useRef(false);
  const longPressTimerRef = useRef<number | null>(null);
  const pointerStartRef = useRef<{ x: number; y: number; id: string } | null>(null);
  const activePointerIdRef = useRef<number | null>(null);
  const lastTargetRef = useRef<string | null>(null);

  useEffect(() => {
    if (!draggingIdRef.current) {
      setLocalOrder(normalizeTaskMenuOrder(order));
    }
  }, [order]);

  const orderedItems = useMemo(
    () =>
      localOrder
        .map((id) => TASK_ITEM_MAP.get(id))
        .filter((item): item is TaskItemConfig => Boolean(item)),
    [localOrder]
  );

  const isCustomized = useMemo(() => isTaskMenuOrderCustomized(localOrder), [localOrder]);

  const updateThumb = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 0) {
      setScrollThumb({ heightPct: 100, topPct: 0 });
      return;
    }
    const visibleRatio = Math.max(0.2, Math.min(1, el.clientHeight / el.scrollHeight));
    const heightPct = Math.round(visibleRatio * 100);
    const topPct = Math.round((el.scrollTop / maxScroll) * (100 - heightPct));
    setScrollThumb({ heightPct, topPct });
  }, []);

  useEffect(() => {
    updateThumb();
    window.addEventListener('resize', updateThumb);
    return () => window.removeEventListener('resize', updateThumb);
  }, [updateThumb, orderedItems.length]);

  const clearLongPress = useCallback(() => {
    if (longPressTimerRef.current !== null) {
      window.clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
  }, []);

  const beginDrag = useCallback((id: string) => {
    draggingIdRef.current = id;
    dragMovedRef.current = true;
    lastTargetRef.current = id;
    setDraggingId(id);
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate(14);
      } catch {
        // Ignore unsupported vibration
      }
    }
  }, []);

  const endDrag = useCallback(() => {
    clearLongPress();
    pointerStartRef.current = null;
    activePointerIdRef.current = null;
    lastTargetRef.current = null;
    if (draggingIdRef.current) {
      draggingIdRef.current = null;
      setDraggingId(null);
      const next = [...localOrderRef.current];
      onReorder?.(next);
      window.setTimeout(() => {
        dragMovedRef.current = false;
      }, 60);
    }
  }, [clearLongPress, onReorder]);

  useEffect(() => {
    const handleGlobalMove = (e: PointerEvent) => {
      if (activePointerIdRef.current !== null && e.pointerId !== activePointerIdRef.current) return;
      const start = pointerStartRef.current;

      if (!draggingIdRef.current && start && longPressTimerRef.current !== null) {
        const dx = Math.abs(e.clientX - start.x);
        const dy = Math.abs(e.clientY - start.y);
        if (dx > 8 || dy > 8) {
          clearLongPress();
          pointerStartRef.current = null;
          activePointerIdRef.current = null;
        }
        return;
      }

      const activeDragId = draggingIdRef.current;
      if (!activeDragId) return;

      e.preventDefault();

      // Gentle auto-scroll when dragging near top or bottom edges
      const scroller = scrollRef.current;
      if (scroller) {
        const rect = scroller.getBoundingClientRect();
        if (e.clientY < rect.top + 36) {
          scroller.scrollTop = Math.max(0, scroller.scrollTop - 8);
        } else if (e.clientY > rect.bottom - 36) {
          scroller.scrollTop = scroller.scrollTop + 8;
        }
      }

      const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
      const targetBtn = el?.closest('[data-task-id]') as HTMLElement | null;
      const targetId = targetBtn?.dataset.taskId;
      if (!targetId || targetId === activeDragId || targetId === lastTargetRef.current) {
        return;
      }
      lastTargetRef.current = targetId;
      const next = moveTaskMenuItem(localOrderRef.current, activeDragId, targetId);
      if (next !== localOrderRef.current) {
        localOrderRef.current = next;
        setLocalOrder(next);
      }
    };

    const handleGlobalUp = () => {
      endDrag();
    };

    window.addEventListener('pointermove', handleGlobalMove, { passive: false });
    window.addEventListener('pointerup', handleGlobalUp);
    window.addEventListener('pointercancel', handleGlobalUp);
    return () => {
      window.removeEventListener('pointermove', handleGlobalMove);
      window.removeEventListener('pointerup', handleGlobalUp);
      window.removeEventListener('pointercancel', handleGlobalUp);
      clearLongPress();
    };
  }, [clearLongPress, endDrag]);

  const handleTilePointerDown = (e: React.PointerEvent<HTMLButtonElement>, id: string) => {
    e.stopPropagation();
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    activePointerIdRef.current = e.pointerId;
    pointerStartRef.current = { x: e.clientX, y: e.clientY, id };

    if (reorderMode) {
      dragMovedRef.current = false;
      beginDrag(id);
      return;
    }

    clearLongPress();
    dragMovedRef.current = false;
    longPressTimerRef.current = window.setTimeout(() => {
      longPressTimerRef.current = null;
      if (pointerStartRef.current?.id === id) {
        beginDrag(id);
      }
    }, 220);
  };

  const handleResetOrder = () => {
    const def = [...DEFAULT_TASK_MENU_ORDER];
    localOrderRef.current = def;
    setLocalOrder(def);
    onReorder?.(def);
  };

  const handleAction = (id: TaskMenuActionId) => {
    switch (id) {
      case 'numpad':
        onSelectLayout('numpad');
        return;
      case 'numpad2':
        onSelectLayout('numpadBengali');
        return;
      case 'symbol':
        onSelectLayout('symbol');
        return;
      case 'symbol2':
        onSelectLayout('symbol2');
        return;
      case 'calculator':
        onSelectLayout('calculator');
        return;
      case 'edit':
        onSelectLayout('edit');
        return;
      case 'edit2':
        onSelectLayout('edit2');
        return;
      case 'clipboard':
        onOpenSubPanel('clipboard');
        return;
      case 'ai':
        onOpenSubPanel('ai_studio');
        return;
      case 'themes':
        onClose();
        onNavigateTab('talgol_themes');
        return;
      case 'settings':
        onClose();
        onNavigateTab('settings');
        return;
      case 'layout_studio':
        onClose();
        onNavigateTab('layout_studio');
        return;
      case 'theme_generator':
        onClose();
        onNavigateTab('theme_generator');
        return;
      case 'theme_studio':
        onClose();
        onNavigateTab('talgol_themes');
        return;
      case 'size':
        onClose();
        onNavigateTab('size');
        return;
      case 'backup':
        onClose();
        onNavigateTab('backup');
        return;
      case 'home':
        onClose();
        onNavigateTab('home');
        return;
      case 'effect':
        onClose();
        onNavigateTab('effect');
        return;
      case 'desk_buddy':
        onClose();
        onNavigateTab('desk_buddy');
        return;
    }
  };

  return (
    <div
      data-testid="talgol-task-menu-panel"
      onPointerDown={(e) => e.stopPropagation()}
      className="relative flex flex-col w-full h-full overflow-hidden px-2 pt-1.5 pb-2 select-none"
      style={{
        background:
          'linear-gradient(180deg, #E8F3FF 0%, #EDE9FE 50%, #E0F2FE 100%)',
      }}
    >
      {/* Slim Header Bar: Reorder/Reset controls + Close button */}
      <div className="flex items-center justify-between gap-2 pb-1.5 px-0.5 shrink-0">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="text-[11px] font-extrabold text-indigo-950/85 tracking-tight leading-none whitespace-nowrap">
            {reorderMode ? 'Drag to reorder' : 'Quick Tasks'}
          </span>
          {reorderMode && isCustomized && (
            <button
              type="button"
              data-testid="task-menu-reset-order-btn"
              onClick={handleResetOrder}
              title="Reset order"
              className="h-5 px-1.5 rounded-full bg-white/90 hover:bg-white border border-indigo-200 text-indigo-700 text-[9.5px] font-bold flex items-center gap-0.5 shadow-2xs active:scale-95 transition-transform whitespace-nowrap"
            >
              <RotateCcw className="w-2.5 h-2.5" />
              <span>Reset</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            data-testid="task-menu-reorder-btn"
            onClick={() => setReorderMode((v) => !v)}
            className={`h-5 px-2 rounded-full border text-[9.5px] font-bold flex items-center gap-1 shadow-xs active:scale-95 transition-all whitespace-nowrap ${
              reorderMode
                ? 'bg-indigo-600 border-indigo-700 text-white'
                : 'bg-white/95 hover:bg-white border-indigo-300 text-indigo-800'
            }`}
          >
            {reorderMode ? (
              <>
                <Check className="w-2.5 h-2.5 stroke-[3]" />
                <span>Done</span>
              </>
            ) : (
              <>
                <ArrowUpDown className="w-2.5 h-2.5 stroke-[2.5]" />
                <span>Reorder</span>
              </>
            )}
          </button>
          <button
            type="button"
            data-testid="task-menu-close-btn"
            onClick={onClose}
            aria-label="Close Task Menu"
            className="h-6 min-w-[56px] px-4 rounded-full bg-white/95 hover:bg-white border border-indigo-300 text-slate-800 flex items-center justify-center shadow-xs active:scale-95 transition-transform"
          >
            <X className="w-4 h-4 stroke-[2.6]" />
          </button>
        </div>
      </div>

      {/* Main Row: Vertically Scrollable Grid + Glossy Scrollbar Rail */}
      <div className="flex-1 min-h-0 flex w-full overflow-hidden">
        {/* Vertically Scrollable 2-Column Glossy Pill Grid */}
        <div
          ref={scrollRef}
          onScroll={updateThumb}
          data-testid="task-menu-scroll"
          className={`flex-1 min-w-0 h-full overflow-y-auto no-scrollbar overscroll-y-contain pr-2 pb-1.5 pt-0.5 ${
            draggingId ? 'touch-none' : 'touch-pan-y'
          }`}
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          <div className="grid grid-cols-2 gap-x-2 gap-y-2 pb-1">
            {orderedItems.map((item) => {
              const isDragging = draggingId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-task-id={item.id}
                  data-testid={`task-btn-${item.id}`}
                  onPointerDown={(e) => handleTilePointerDown(e, item.id)}
                  onContextMenu={(e) => {
                    if (reorderMode || draggingId) e.preventDefault();
                  }}
                  onClick={() => {
                    if (dragMovedRef.current || reorderMode) return;
                    handleAction(item.id);
                  }}
                  style={{
                    background: item.gradient,
                    borderColor: isDragging ? '#312E81' : item.border,
                    boxShadow: isDragging
                      ? '0 10px 20px rgba(49,46,129,0.38), inset 0 2px 2px rgba(255,255,255,0.9)'
                      : item.shadow,
                  }}
                  className={`relative rounded-full border-[1.8px] flex items-center gap-2 px-2.5 text-left transition-transform ${
                    reorderMode ? 'cursor-grab active:cursor-grabbing touch-none ring-1 ring-indigo-500/40' : ''
                  } ${isDragging ? 'scale-[1.04] z-30 opacity-95' : 'active:translate-y-0.5 active:brightness-95'} ${
                    item.fullWidth
                      ? 'col-span-2 h-[46px] mt-1 pl-3 pr-3.5 overflow-visible'
                      : 'h-[43px] overflow-hidden'
                  }`}
                >
                  {/* Glossy top highlight sheen */}
                  <span className="pointer-events-none absolute inset-x-3 top-0.5 h-3 rounded-full bg-white/50 blur-[1px]" />

                  <span className="relative z-10 flex items-center justify-center shrink-0">
                    {item.icon}
                  </span>

                  <span
                    className={`relative z-10 flex-1 min-w-0 font-extrabold text-[#0F172A] tracking-tight ${
                      item.fullWidth
                        ? 'text-[14px] text-center pr-2'
                        : item.twoLine
                        ? 'text-[11px] leading-[1.12]'
                        : 'text-[12.5px] leading-none truncate'
                    }`}
                  >
                    {item.label}
                  </span>

                  {reorderMode ? (
                    <GripVertical
                      className="relative z-10 w-4 h-4 shrink-0 text-slate-900/75"
                    />
                  ) : (
                    <ChevronRight
                      className="relative z-10 w-4 h-4 shrink-0 stroke-[3]"
                      style={{ color: item.chevronColor }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Glossy Vertical Scrollbar Track & Thumb (matches reference image) */}
        <div
          aria-hidden="true"
          className="w-2.5 shrink-0 h-full rounded-full bg-white/70 border border-indigo-300/70 p-[1.5px] shadow-inner relative"
        >
          <div
            className="w-full rounded-full transition-[top] duration-75"
            style={{
              height: `${scrollThumb.heightPct}%`,
              position: 'absolute',
              top: `${scrollThumb.topPct}%`,
              left: '1px',
              right: '1px',
              width: 'calc(100% - 2px)',
              background:
                'linear-gradient(90deg, #60A5FA 0%, #4F46E5 55%, #3730A3 100%)',
              boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.65), 0 1px 3px rgba(67,56,202,0.35)',
            }}
          />
        </div>
      </div>
    </div>
  );
};
