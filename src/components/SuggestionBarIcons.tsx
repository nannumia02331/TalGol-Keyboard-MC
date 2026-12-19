import React, { useId } from 'react';
import {
  ColorBackspaceSvg,
  ColorBoltSvg,
  ColorBookmarkSvg,
  ColorCalculatorSvg,
  ColorCameraSvg,
  ColorClearSvg,
  ColorClipboardSvg,
  ColorCopyAllSvg,
  ColorCopySvg,
  ColorCrownSvg,
  ColorCutSvg,
  ColorDeleteLineSvg,
  ColorDeleteParaSvg,
  ColorDeleteWordSvg,
  ColorDiamondSvg,
  ColorDocEndSvg,
  ColorDocStartSvg,
  ColorDownSvg,
  ColorEditPadSvg,
  ColorEmojiSvg,
  ColorEndSvg,
  ColorEnterSvg,
  ColorFloatingSvg,
  ColorForwardDeleteSvg,
  ColorGlobeSvg,
  ColorGridSvg,
  ColorHeartSvg,
  ColorHideKbSvg,
  ColorHomeSvg,
  ColorImePickerSvg,
  ColorKeyboardSvg,
  ColorLayoutPickerSvg,
  ColorLayoutSwitchSvg,
  ColorLeftSvg,
  ColorLineEndSvg,
  ColorLineStartSvg,
  ColorMacroSvg,
  ColorMagicWandSvg,
  ColorMinimizeSvg,
  ColorNextLangSvg,
  ColorNumpadSvg,
  ColorOneHandedSvg,
  ColorPageDownSvg,
  ColorPageUpSvg,
  ColorPaletteSvg,
  ColorParaEndSvg,
  ColorParaStartSvg,
  ColorPasteSvg,
  ColorPhoneSvg,
  ColorPinSvg,
  ColorRedoSvg,
  ColorResizeSvg,
  ColorRightSvg,
  ColorRocketSvg,
  ColorSearchSvg,
  ColorSelectAllSvg,
  ColorSettingsSvg,
  ColorShieldSvg,
  ColorShiftSvg,
  ColorSpaceSvg,
  ColorSparklesSvg,
  ColorStarSvg,
  ColorSymbol2Svg,
  ColorSymbolSvg,
  ColorTabSvg,
  ColorToggleSelSvg,
  ColorTranslateSvg,
  ColorUndoSvg,
  ColorUpSvg,
  ColorVoiceSvg,
  ColorVoiceWaveSvg,
  ColorWordLeftSvg,
  ColorWordRightSvg,
} from './ColorfulToolIcons';
import {
  MonoBackspaceSolidSvg,
  MonoBackspaceSvg,
  MonoBookmarkSvg,
  MonoCalculatorSvg,
  MonoCheckSvg,
  MonoClearSvg,
  MonoClipboardSvg,
  MonoCloseSvg,
  MonoCommandSvg,
  MonoCopyAllSvg,
  MonoCopySvg,
  MonoCutSvg,
  MonoDeleteLineSvg,
  MonoDeleteParaSvg,
  MonoDeleteWordSvg,
  MonoDocEndSvg,
  MonoDocStartSvg,
  MonoDownSvg,
  MonoEditPadSvg,
  MonoEmojiSvg,
  MonoEndSvg,
  MonoEnterBoxSvg,
  MonoEnterSvg,
  MonoEraserSvg,
  MonoEyeOffSvg,
  MonoFloatingSvg,
  MonoFwdDeleteSvg,
  MonoGlobeSvg,
  MonoGridSvg,
  MonoHeartSvg,
  MonoHideKbSvg,
  MonoHomeSvg,
  MonoImePickerSvg,
  MonoLayoutPickerSvg,
  MonoLayoutSwitchSvg,
  MonoLeftSvg,
  MonoLineEndSvg,
  MonoLineStartSvg,
  MonoLockSvg,
  MonoMacroSvg,
  MonoMaximizeSvg,
  MonoMinimizeSvg,
  MonoMoveCursorSvg,
  MonoNextLangSvg,
  MonoNumpadSvg,
  MonoOneHandedSvg,
  MonoPageDownSvg,
  MonoPageUpSvg,
  MonoPaletteSvg,
  MonoParaEndSvg,
  MonoParaStartSvg,
  MonoPasteSvg,
  MonoPhoneSvg,
  MonoPinSvg,
  MonoPlusSvg,
  MonoRedoSvg,
  MonoResizeSvg,
  MonoRightSvg,
  MonoSearchSvg,
  MonoSelectAllSvg,
  MonoSettingsSvg,
  MonoShieldSvg,
  MonoShiftSolidSvg,
  MonoShiftSvg,
  MonoSpaceSvg,
  MonoSparklesSvg,
  MonoStarSvg,
  MonoSymbol2Svg,
  MonoSymbolSvg,
  MonoTabSvg,
  MonoToggleSelSvg,
  MonoTypeSvg,
  MonoUndoSvg,
  MonoUpSvg,
  MonoVoiceSvg,
  MonoVoiceWaveSvg,
  MonoWandSvg,
  MonoWordLeftSvg,
  MonoWordRightSvg,
} from './MonoToolIcons';

interface IconProps {
  className?: string;
  active?: boolean;
}

export const MagicWandSvg: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={`${className} transition-transform duration-200 group-hover:rotate-12 group-hover:scale-110 group-active:scale-90`}
  >
    <defs>
      <linearGradient id="tg-wand" x1="3" y1="21" x2="18" y2="6" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#6366F1" />
        <stop offset="60%" stopColor="#EC4899" />
        <stop offset="100%" stopColor="#FBBF24" />
      </linearGradient>
    </defs>
    <path
      d="M4 20L15.5 8.5"
      stroke="url(#tg-wand)"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    <path
      d="M17.5 3L18.4 5.6L21 6.5L18.4 7.4L17.5 10L16.6 7.4L14 6.5L16.6 5.6L17.5 3Z"
      fill="#FBBF24"
    />
    <circle cx="8" cy="5.5" r="1.3" fill="#38BDF8" className="animate-pulse" />
    <circle cx="19.5" cy="14" r="1.2" fill="#F472B6" className="animate-pulse" />
  </svg>
);

export const VibrantClipboardSvg: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={`${className} transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-110 group-active:scale-90`}
  >
    <rect x="5" y="4.5" width="14" height="16.5" rx="3" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.6" />
    <rect x="8.5" y="2.5" width="7" height="3.6" rx="1.6" fill="#0EA5E9" />
    <path d="M8.5 10.5H15.5" stroke="#FB7185" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M8.5 14H14" stroke="#10B981" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M8.5 17.5H12.5" stroke="#6366F1" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const ColorfulEmojiGifSvg: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={`${className} transition-transform duration-200 group-hover:scale-115 group-hover:rotate-6 group-active:scale-90`}
  >
    <defs>
      <linearGradient id="tg-emoji" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FDE047" />
        <stop offset="100%" stopColor="#F97316" />
      </linearGradient>
    </defs>
    <circle cx="12" cy="12" r="9.5" fill="url(#tg-emoji)" stroke="#EA580C" strokeWidth="1.2" />
    <circle cx="8.8" cy="10" r="1.35" fill="#7C2D12" />
    <circle cx="15.2" cy="10" r="1.35" fill="#7C2D12" />
    <path
      d="M8 14C8.9 16 10.3 17 12 17C13.7 17 15.1 16 16 14"
      stroke="#7C2D12"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    <circle cx="19" cy="5" r="2.2" fill="#EC4899" />
  </svg>
);

export const VoiceWaveSvg: React.FC<IconProps> = ({ className = 'w-4 h-4', active = false }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={`${className} transition-transform duration-200 group-hover:scale-110 group-active:scale-90`}
  >
    <defs>
      <linearGradient id="tg-voice" x1="2" y1="4" x2="22" y2="20" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#22D3EE" />
        <stop offset="50%" stopColor="#3B82F6" />
        <stop offset="100%" stopColor="#EC4899" />
      </linearGradient>
    </defs>
    <rect
      x="3"
      y="9"
      width="2.4"
      height="6"
      rx="1.2"
      fill="#22D3EE"
      className={active ? 'animate-pulse' : ''}
    />
    <rect x="7.2" y="5.5" width="2.4" height="13" rx="1.2" fill="url(#tg-voice)" />
    <rect x="11.4" y="3" width="2.6" height="18" rx="1.3" fill="#EC4899" />
    <rect x="15.8" y="6.5" width="2.4" height="11" rx="1.2" fill="#A855F7" />
    <rect x="20" y="9.5" width="2.2" height="5" rx="1.1" fill="#38BDF8" />
  </svg>
);

export const ThemePaletteSvg: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={`${className} transition-transform duration-200 group-hover:rotate-12 group-hover:scale-110`}
  >
    <path
      d="M12 3C6.8 3 3 6.8 3 11.7C3 16 6.2 19 9.5 19C10.9 19 11.4 18 11.4 17.2C11.4 16.4 11.9 15.8 12.8 15.8H15.2C18.5 15.8 21 13.5 21 10.4C21 6 17 3 12 3Z"
      fill="#FDF4FF"
      stroke="#C026D3"
      strokeWidth="1.5"
    />
    <circle cx="7.8" cy="10.2" r="1.6" fill="#EF4444" />
    <circle cx="11.5" cy="7.2" r="1.6" fill="#F59E0B" />
    <circle cx="15.8" cy="8.2" r="1.6" fill="#10B981" />
    <circle cx="16.4" cy="12" r="1.6" fill="#3B82F6" />
  </svg>
);

export const NumpadGridSvg: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={`${className} transition-transform duration-200 group-hover:scale-110`}
  >
    <defs>
      <linearGradient id="tg-np-1" x1="3" y1="3" x2="11" y2="11" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="100%" stopColor="#0284C7" />
      </linearGradient>
      <linearGradient id="tg-np-2" x1="13" y1="3" x2="21" y2="11" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#C084FC" />
        <stop offset="100%" stopColor="#7C3AED" />
      </linearGradient>
    </defs>
    <rect x="3.5" y="3.5" width="7.5" height="7.5" rx="2" fill="url(#tg-np-1)" />
    <rect x="13" y="3.5" width="7.5" height="7.5" rx="2" fill="url(#tg-np-2)" />
    <rect x="3.5" y="13" width="7.5" height="7.5" rx="2" fill="#10B981" />
    <rect x="13" y="13" width="7.5" height="7.5" rx="2" fill="#F59E0B" />
    <path d="M7.3 5.7V8.8M16.7 6H17.4C17.9 6 18.2 6.3 18.2 6.7C18.2 7.2 17.5 7.5 16.7 8.1V8.6H18.4" stroke="#FFFFFF" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="7.25" cy="16.75" r="1.2" fill="#FFFFFF" />
    <circle cx="16.75" cy="16.75" r="1.2" fill="#FFFFFF" />
  </svg>
);

export const Numpad2BanglaSvg: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={`${className} transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3`}
  >
    <defs>
      <linearGradient id="tg-np2-bg" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#10B981" />
        <stop offset="55%" stopColor="#0EA5E9" />
        <stop offset="100%" stopColor="#6366F1" />
      </linearGradient>
    </defs>
    <rect x="2.5" y="3.5" width="19" height="17" rx="4.2" fill="url(#tg-np2-bg)" />
    <rect x="3.8" y="4.8" width="16.4" height="14.4" rx="3" stroke="#ECFDF5" strokeOpacity="0.45" strokeWidth="1" />
    <text
      x="12"
      y="14.5"
      textAnchor="middle"
      fill="#FFFFFF"
      fontSize="8.8"
      fontWeight="800"
      fontFamily="sans-serif"
    >
      ১২৩
    </text>
    <circle cx="19" cy="5.5" r="2.1" fill="#FBBF24" />
  </svg>
);

export const SymbolPrimarySvg: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={`${className} transition-transform duration-200 group-hover:scale-110 group-hover:rotate-3`}
  >
    <defs>
      <linearGradient id="tg-sym1-a" x1="2" y1="3" x2="14" y2="15" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="#F43F5E" />
      </linearGradient>
      <linearGradient id="tg-sym1-b" x1="10" y1="9" x2="22" y2="21" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="100%" stopColor="#6366F1" />
      </linearGradient>
    </defs>
    <rect x="3" y="3.5" width="11.5" height="11.5" rx="3" fill="url(#tg-sym1-a)" />
    <rect x="9.5" y="9" width="11.5" height="11.5" rx="3" fill="url(#tg-sym1-b)" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1" />
    <path d="M6.5 9.2H11M8.75 7V11.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M13 13.8H17.5M13 16.4H17.5" stroke="#FEF08A" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const SymbolExtendedSvg: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={`${className} transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6`}
  >
    <defs>
      <linearGradient id="tg-sym2-bg" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#EC4899" />
        <stop offset="50%" stopColor="#A855F7" />
        <stop offset="100%" stopColor="#22D3EE" />
      </linearGradient>
    </defs>
    <rect x="3" y="3.5" width="18" height="17" rx="4.5" fill="url(#tg-sym2-bg)" />
    <path
      d="M8.8 7.5L9.7 9.8L12 10.7L9.7 11.6L8.8 13.9L7.9 11.6L5.6 10.7L7.9 9.8L8.8 7.5Z"
      fill="#FDE047"
    />
    <path
      d="M12.5 11.5H18.5M14.2 11.5V16.8M16.8 11.5V15.6C16.8 16.4 17.4 16.8 18.1 16.6"
      stroke="#FFFFFF"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="17.5" cy="7.2" r="1.3" fill="#67E8F9" />
  </svg>
);

export const ResizeKeyboardSvg: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={`${className} transition-transform duration-200 group-hover:scale-110`}
  >
    <defs>
      <linearGradient id="tg-resize-bg" x1="3" y1="4" x2="21" y2="20" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#14B8A6" />
        <stop offset="100%" stopColor="#0EA5E9" />
      </linearGradient>
    </defs>
    <rect x="3" y="4.5" width="18" height="15" rx="3.2" fill="url(#tg-resize-bg)" fillOpacity="0.22" stroke="url(#tg-resize-bg)" strokeWidth="1.7" />
    <path
      d="M12 7.5V16.5M9.5 10L12 7.5L14.5 10M9.5 14L12 16.5L14.5 14"
      stroke="#2DD4BF"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M6.5 12H17.5M8.6 9.8L6.5 12L8.6 14.2M15.4 9.8L17.5 12L15.4 14.2"
      stroke="#FBBF24"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CalcGemSvg: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={`${className} transition-transform duration-200 group-hover:scale-110`}
  >
    <rect x="4" y="3" width="16" height="18" rx="3.2" fill="#0F172A" stroke="#2DD4BF" strokeWidth="1.6" />
    <rect x="7" y="5.8" width="10" height="3.2" rx="1" fill="#38BDF8" />
    <circle cx="8.5" cy="12.5" r="1.3" fill="#FBBF24" />
    <circle cx="12" cy="12.5" r="1.3" fill="#34D399" />
    <circle cx="15.5" cy="12.5" r="1.3" fill="#F472B6" />
    <rect x="7.5" y="15.5" width="9" height="2.4" rx="1.2" fill="#2DD4BF" />
  </svg>
);

export const EditNibSvg: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={`${className} transition-transform duration-200 group-hover:-rotate-12 group-hover:scale-110`}
  >
    <path d="M4 20L8.5 18.8L19.2 8.1L15.9 4.8L5.2 15.5L4 20Z" fill="#34D399" stroke="#059669" strokeWidth="1.4" />
    <path d="M14.5 6.2L17.8 9.5" stroke="#ECFDF5" strokeWidth="1.8" />
  </svg>
);

export const EditPad2Svg: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={`${className} transition-transform duration-200 group-hover:rotate-6 group-hover:scale-110`}
  >
    <rect x="3" y="4" width="14" height="16" rx="2.8" fill="#F3E8FF" stroke="#9333EA" strokeWidth="1.5" />
    <path d="M6.5 9.5H13.5M6.5 13H11.5M6.5 16.5H10" stroke="#7E22CE" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M13 18.5L15.5 17.8L21 12.3L18.7 10L13.2 15.5L13 18.5Z" fill="#C084FC" stroke="#6B21A8" strokeWidth="1.3" />
    <circle cx="18.2" cy="5.8" r="3.4" fill="#9333EA" />
    <text x="18.2" y="7.5" textAnchor="middle" fill="#FFFFFF" fontSize="5.2" fontWeight="800" fontFamily="sans-serif">
      2
    </text>
  </svg>
);

export const LayoutBlocksSvg: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={`${className} transition-transform duration-200 group-hover:scale-110`}
  >
    <rect x="3.5" y="4.5" width="17" height="5" rx="1.8" fill="#60A5FA" />
    <rect x="3.5" y="11" width="8" height="8.5" rx="2" fill="#F472B6" />
    <rect x="13" y="11" width="7.5" height="8.5" rx="2" fill="#FBBF24" />
  </svg>
);

export const AppGearSvg: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={`${className} transition-transform duration-300 group-hover:rotate-90 group-hover:scale-110`}
  >
    <defs>
      <linearGradient id="tg-gear" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="100%" stopColor="#818CF8" />
      </linearGradient>
    </defs>
    <path
      d="M12 8.2A3.8 3.8 0 1 0 12 15.8A3.8 3.8 0 1 0 12 8.2ZM19.4 13.5L21 12L19.4 10.5L19.7 8.3L17.6 7.4L16.9 5.3L14.7 5.6L13.3 3.9L12 5L10.7 3.9L9.3 5.6L7.1 5.3L6.4 7.4L4.3 8.3L4.6 10.5L3 12L4.6 13.5L4.3 15.7L6.4 16.6L7.1 18.7L9.3 18.4L10.7 20.1L12 19L13.3 20.1L14.7 18.4L16.9 18.7L17.6 16.6L19.7 15.7L19.4 13.5Z"
      fill="url(#tg-gear)"
    />
    <circle cx="12" cy="12" r="2.2" fill="#FFFFFF" />
  </svg>
);

export const EraserSparkSvg: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={`${className} transition-transform duration-200 group-hover:-rotate-12 group-hover:scale-110`}
  >
    <path d="M5 15.5L13.5 7L19.5 13L13 19.5H7.5L5 15.5Z" fill="#FDA4AF" stroke="#E11D48" strokeWidth="1.6" />
    <path d="M9.5 11L15.5 17" stroke="#FFF1F2" strokeWidth="1.6" />
    <path d="M6 19.5H19" stroke="#FB7185" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

// ======================== Dewdrop Glass / Nature Theme Tool Icons ========================

export const DewdropTalGolEmblemSvg: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => {
  const uid = useId().replace(/:/g, '');
  const gradId = `tg-emblem-grad-${uid}`;
  const ringId = `tg-emblem-ring-${uid}`;
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={`${className} drop-shadow-[0_2px_6px_rgba(2,132,199,0.4)] shrink-0`}
    >
      <defs>
        <radialGradient id={gradId} cx="30%" cy="25%" r="75%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="35%" stopColor="#2563EB" />
          <stop offset="70%" stopColor="#C026D3" />
          <stop offset="100%" stopColor="#FF6B00" />
        </radialGradient>
        <linearGradient id={ringId} x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#F472B6" stopOpacity="0.95" />
        </linearGradient>
      </defs>
      <circle cx="18" cy="18" r="17" fill="none" stroke={`url(#${ringId})`} strokeWidth="1.8" />
      <circle cx="18" cy="18" r="15" fill={`url(#${gradId})`} />
      <ellipse cx="18" cy="10" rx="9" ry="5" fill="#FFFFFF" fillOpacity="0.45" />
      <path
        d="M10 12.5H26C26 14.5 24 15.5 21.5 15.5H20.5V25C20.5 27 18.5 27 16.5 26.5V15.5H12C10 15.5 10 13.5 10 12.5Z"
        fill="#FFFFFF"
      />
      <path
        d="M21 13C23.5 14 26 17 24.5 21C23 18 21.5 16 21 13Z"
        fill="#FFB703"
      />
    </svg>
  );
};

export const DewdropEmojiBubbleSvg: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => {
  const uid = useId().replace(/:/g, '');
  const bgId = `tg-dew-bg-em-${uid}`;
  const rimId = `tg-dew-rim-em-${uid}`;
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`${className} transition-transform duration-200 group-hover:scale-110`}>
      <defs>
        <radialGradient id={bgId} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#BAE6FD" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.38" />
        </radialGradient>
        <linearGradient id={rimId} x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
          <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#A7F3D0" stopOpacity="0.82" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="14.5" fill={`url(#${bgId})`} stroke={`url(#${rimId})`} strokeWidth="1.9" />
      <ellipse cx="16" cy="8.5" rx="8" ry="4" fill="#FFFFFF" fillOpacity="0.6" />
      <circle cx="11.5" cy="14" r="1.8" fill="#0B192C" />
      <circle cx="20.5" cy="14" r="1.8" fill="#0B192C" />
      <path d="M11 18.5C12.5 21.5 19.5 21.5 21 18.5" stroke="#0B192C" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
};

export const DewdropGifBubbleSvg: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => {
  const uid = useId().replace(/:/g, '');
  const bgId = `tg-dew-bg-gif-${uid}`;
  const rimId = `tg-dew-rim-gif-${uid}`;
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`${className} transition-transform duration-200 group-hover:scale-110`}>
      <defs>
        <radialGradient id={bgId} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#BAE6FD" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.38" />
        </radialGradient>
        <linearGradient id={rimId} x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
          <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#FDE047" stopOpacity="0.78" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="14.5" fill={`url(#${bgId})`} stroke={`url(#${rimId})`} strokeWidth="1.9" />
      <ellipse cx="16" cy="8.5" rx="8" ry="4" fill="#FFFFFF" fillOpacity="0.6" />
      <text x="16" y="19.2" textAnchor="middle" fill="#0B192C" fontSize="9.5" fontWeight="900" letterSpacing="-0.3">
        GIF
      </text>
    </svg>
  );
};

export const DewdropClipboardBubbleSvg: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => {
  const uid = useId().replace(/:/g, '');
  const bgId = `tg-dew-bg-clip-${uid}`;
  const rimId = `tg-dew-rim-clip-${uid}`;
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`${className} transition-transform duration-200 group-hover:scale-110`}>
      <defs>
        <radialGradient id={bgId} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#BAE6FD" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.38" />
        </radialGradient>
        <linearGradient id={rimId} x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
          <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#818CF8" stopOpacity="0.78" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="14.5" fill={`url(#${bgId})`} stroke={`url(#${rimId})`} strokeWidth="1.9" />
      <ellipse cx="16" cy="8.5" rx="8" ry="4" fill="#FFFFFF" fillOpacity="0.6" />
      <rect x="10.5" y="10.5" width="11" height="13.5" rx="2.5" fill="none" stroke="#0B192C" strokeWidth="1.8" />
      <rect x="13.5" y="9" width="5" height="3" rx="1.2" fill="#0284C7" />
      <line x1="14" y1="15" x2="18.5" y2="15" stroke="#0B192C" strokeWidth="1.9" strokeLinecap="round" />
      <line x1="14" y1="18.5" x2="18.5" y2="18.5" stroke="#0B192C" strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="12.5" cy="15" r="0.7" fill="#0B192C" />
      <circle cx="12.5" cy="18.5" r="0.7" fill="#0B192C" />
    </svg>
  );
};

export const DewdropPaletteBubbleSvg: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => {
  const uid = useId().replace(/:/g, '');
  const bgId = `tg-dew-bg-pal-${uid}`;
  const rimId = `tg-dew-rim-pal-${uid}`;
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`${className} transition-transform duration-200 group-hover:scale-110`}>
      <defs>
        <radialGradient id={bgId} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#BAE6FD" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.38" />
        </radialGradient>
        <linearGradient id={rimId} x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
          <stop offset="50%" stopColor="#F472B6" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#FBBF24" stopOpacity="0.78" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="14.5" fill={`url(#${bgId})`} stroke={`url(#${rimId})`} strokeWidth="1.9" />
      <ellipse cx="16" cy="8.5" rx="8" ry="4" fill="#FFFFFF" fillOpacity="0.6" />
      <path
        d="M16 10C11.5 10 9 13 9 17C9 20.5 11.5 22.5 14.5 22.5C15.8 22.5 16.5 21.8 17.5 21.8C18.5 21.8 19 22.5 20.5 22.5C22.5 22.5 24 20.5 24 17C24 13 20.5 10 16 10Z"
        fill="#0B192C"
      />
      <circle cx="12.5" cy="14" r="1.2" fill="#F472B6" />
      <circle cx="16" cy="13" r="1.2" fill="#FBBF24" />
      <circle cx="19.5" cy="14" r="1.2" fill="#38BDF8" />
      <circle cx="14" cy="17.5" r="1.2" fill="#34D399" />
      <circle cx="19.5" cy="18" r="1.4" fill="#FFFFFF" />
    </svg>
  );
};

export const DewdropSettingsBubbleSvg: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => {
  const uid = useId().replace(/:/g, '');
  const bgId = `tg-dew-bg-set-${uid}`;
  const rimId = `tg-dew-rim-set-${uid}`;
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`${className} transition-transform duration-300 group-hover:rotate-45`}>
      <defs>
        <radialGradient id={bgId} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#BAE6FD" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.38" />
        </radialGradient>
        <linearGradient id={rimId} x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
          <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#4ADE80" stopOpacity="0.78" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="14.5" fill={`url(#${bgId})`} stroke={`url(#${rimId})`} strokeWidth="1.9" />
      <ellipse cx="16" cy="8.5" rx="8" ry="4" fill="#FFFFFF" fillOpacity="0.6" />
      <path
        d="M16 12.8A3.2 3.2 0 1 0 16 19.2A3.2 3.2 0 1 0 16 12.8ZM21.8 16.8L22.8 15.6L21.8 14.4L22 12.8L20.4 12.1L19.9 10.5L18.3 10.7L17.2 9.5L16.2 10.3L15.2 9.5L14.1 10.7L12.5 10.5L12 12.1L10.4 12.8L10.6 14.4L9.6 15.6L10.6 16.8L10.4 18.4L12 19.1L12.5 20.7L14.1 20.5L15.2 21.7L16.2 20.9L17.2 21.7L18.3 20.5L19.9 20.7L20.4 19.1L22 18.4L21.8 16.8Z"
        fill="#0B192C"
      />
      <circle cx="16" cy="16" r="1.8" fill="#FFFFFF" />
    </svg>
  );
};

export interface CustomToolIconOption {
  id: string;
  label: string;
  style?: 'color' | 'mono';
  render: (className?: string) => React.ReactNode;
}

export const SUGGESTION_CUSTOM_ICON_OPTIONS: CustomToolIconOption[] = [
  // Basic keys
  { id: 'backspace', label: 'Backspace', render: (c = 'w-5 h-5') => <ColorBackspaceSvg className={c} /> },
  { id: 'enter', label: 'Enter', render: (c = 'w-5 h-5') => <ColorEnterSvg className={c} /> },
  { id: 'space', label: 'Spacebar', render: (c = 'w-5 h-5') => <ColorSpaceSvg className={c} /> },
  { id: 'shift', label: 'Shift', render: (c = 'w-5 h-5') => <ColorShiftSvg className={c} /> },
  { id: 'tab', label: 'Tab', render: (c = 'w-5 h-5') => <ColorTabSvg className={c} /> },
  // Editing
  { id: 'undo', label: 'Undo', render: (c = 'w-5 h-5') => <ColorUndoSvg className={c} /> },
  { id: 'redo', label: 'Redo', render: (c = 'w-5 h-5') => <ColorRedoSvg className={c} /> },
  { id: 'cut', label: 'Cut', render: (c = 'w-5 h-5') => <ColorCutSvg className={c} /> },
  { id: 'copy', label: 'Copy', render: (c = 'w-5 h-5') => <ColorCopySvg className={c} /> },
  { id: 'copy_all', label: 'Copy All', render: (c = 'w-5 h-5') => <ColorCopyAllSvg className={c} /> },
  { id: 'paste', label: 'Paste', render: (c = 'w-5 h-5') => <ColorPasteSvg className={c} /> },
  { id: 'select_all', label: 'Select All', render: (c = 'w-5 h-5') => <ColorSelectAllSvg className={c} /> },
  { id: 'toggle_sel', label: 'Select', render: (c = 'w-5 h-5') => <ColorToggleSelSvg className={c} /> },
  { id: 'forward_delete', label: 'Fwd Delete', render: (c = 'w-5 h-5') => <ColorForwardDeleteSvg className={c} /> },
  { id: 'delete_all', label: 'Delete All', render: (c = 'w-5 h-5') => <ColorDeleteWordSvg className={c} /> },
  { id: 'delete_line', label: 'Delete Line', render: (c = 'w-5 h-5') => <ColorDeleteLineSvg className={c} /> },
  { id: 'delete_para', label: 'Delete Para', render: (c = 'w-5 h-5') => <ColorDeleteParaSvg className={c} /> },
  { id: 'clear', label: 'Clear', render: (c = 'w-5 h-5') => <ColorClearSvg className={c} /> },
  // Navigation
  { id: 'left', label: 'Left', render: (c = 'w-5 h-5') => <ColorLeftSvg className={c} /> },
  { id: 'right', label: 'Right', render: (c = 'w-5 h-5') => <ColorRightSvg className={c} /> },
  { id: 'up', label: 'Up', render: (c = 'w-5 h-5') => <ColorUpSvg className={c} /> },
  { id: 'down', label: 'Down', render: (c = 'w-5 h-5') => <ColorDownSvg className={c} /> },
  { id: 'word_left', label: 'Word Left', render: (c = 'w-5 h-5') => <ColorWordLeftSvg className={c} /> },
  { id: 'word_right', label: 'Word Right', render: (c = 'w-5 h-5') => <ColorWordRightSvg className={c} /> },
  { id: 'home', label: 'Home', render: (c = 'w-5 h-5') => <ColorHomeSvg className={c} /> },
  { id: 'end', label: 'End', render: (c = 'w-5 h-5') => <ColorEndSvg className={c} /> },
  { id: 'line_start', label: 'Line Start', render: (c = 'w-5 h-5') => <ColorLineStartSvg className={c} /> },
  { id: 'line_end', label: 'Line End', render: (c = 'w-5 h-5') => <ColorLineEndSvg className={c} /> },
  { id: 'para_start', label: 'Para Start', render: (c = 'w-5 h-5') => <ColorParaStartSvg className={c} /> },
  { id: 'para_end', label: 'Para End', render: (c = 'w-5 h-5') => <ColorParaEndSvg className={c} /> },
  { id: 'doc_start', label: 'Doc Start', render: (c = 'w-5 h-5') => <ColorDocStartSvg className={c} /> },
  { id: 'doc_end', label: 'Doc End', render: (c = 'w-5 h-5') => <ColorDocEndSvg className={c} /> },
  { id: 'page_up', label: 'Page Up', render: (c = 'w-5 h-5') => <ColorPageUpSvg className={c} /> },
  { id: 'page_down', label: 'Page Down', render: (c = 'w-5 h-5') => <ColorPageDownSvg className={c} /> },
  // Panels
  { id: 'emoji', label: 'Emoji', render: (c = 'w-5 h-5') => <ColorEmojiSvg className={c} /> },
  { id: 'voice', label: 'Voice Mic', render: (c = 'w-5 h-5') => <ColorVoiceSvg className={c} /> },
  { id: 'voice_wave', label: 'Voice Wave', render: (c = 'w-5 h-5') => <ColorVoiceWaveSvg className={c} /> },
  { id: 'clipboard', label: 'Clipboard', render: (c = 'w-5 h-5') => <ColorClipboardSvg className={c} /> },
  { id: 'calculator', label: 'Calculator', render: (c = 'w-5 h-5') => <ColorCalculatorSvg className={c} /> },
  { id: 'phone', label: 'Phone Pad', render: (c = 'w-5 h-5') => <ColorPhoneSvg className={c} /> },
  { id: 'edit_pad', label: 'Edit Pad', render: (c = 'w-5 h-5') => <ColorEditPadSvg className={c} /> },
  { id: 'edit_pad2', label: 'Edit Pad 2', render: (c = 'w-5 h-5') => <EditPad2Svg className={c} /> },
  { id: 'numpad', label: 'Numpad', render: (c = 'w-5 h-5') => <ColorNumpadSvg className={c} /> },
  { id: 'numpad2', label: 'Numpad 2', render: (c = 'w-5 h-5') => <Numpad2BanglaSvg className={c} /> },
  { id: 'symbol', label: 'Symbol', render: (c = 'w-5 h-5') => <ColorSymbolSvg className={c} /> },
  { id: 'symbol2', label: 'Symbol 2', render: (c = 'w-5 h-5') => <ColorSymbol2Svg className={c} /> },
  { id: 'shortcuts', label: 'Shortcuts', render: (c = 'w-5 h-5') => <ColorMacroSvg className={c} /> },
  { id: 'layout_picker', label: 'Layouts', render: (c = 'w-5 h-5') => <ColorLayoutPickerSvg className={c} /> },
  { id: 'layout_switcher', label: 'Switch', render: (c = 'w-5 h-5') => <ColorLayoutSwitchSvg className={c} /> },
  // System
  { id: 'globe', label: 'Lang Globe', render: (c = 'w-5 h-5') => <ColorGlobeSvg className={c} /> },
  { id: 'next_lang', label: 'Next Lang', render: (c = 'w-5 h-5') => <ColorNextLangSvg className={c} /> },
  { id: 'translate', label: 'Translate', render: (c = 'w-5 h-5') => <ColorTranslateSvg className={c} /> },
  { id: 'hide_kb', label: 'Hide KB', render: (c = 'w-5 h-5') => <ColorHideKbSvg className={c} /> },
  { id: 'floating', label: 'Floating', render: (c = 'w-5 h-5') => <ColorFloatingSvg className={c} /> },
  { id: 'one_handed', label: '1-Hand', render: (c = 'w-5 h-5') => <ColorOneHandedSvg className={c} /> },
  { id: 'resize', label: 'Resize', render: (c = 'w-5 h-5') => <ColorResizeSvg className={c} /> },
  { id: 'ime_picker', label: 'IME Picker', render: (c = 'w-5 h-5') => <ColorImePickerSvg className={c} /> },
  { id: 'settings', label: 'Settings', render: (c = 'w-5 h-5') => <ColorSettingsSvg className={c} /> },
  // Bonus colorful icons
  { id: 'sparkles', label: 'AI Sparkles', render: (c = 'w-5 h-5') => <ColorSparklesSvg className={c} /> },
  { id: 'magic_wand', label: 'Smart Wand', render: (c = 'w-5 h-5') => <ColorMagicWandSvg className={c} /> },
  { id: 'palette', label: 'Themes', render: (c = 'w-5 h-5') => <ColorPaletteSvg className={c} /> },
  { id: 'bolt', label: 'Quick Bolt', render: (c = 'w-5 h-5') => <ColorBoltSvg className={c} /> },
  { id: 'star', label: 'Star', render: (c = 'w-5 h-5') => <ColorStarSvg className={c} /> },
  { id: 'crown', label: 'Crown', render: (c = 'w-5 h-5') => <ColorCrownSvg className={c} /> },
  { id: 'heart', label: 'Heart', render: (c = 'w-5 h-5') => <ColorHeartSvg className={c} /> },
  { id: 'bookmark', label: 'Bookmark', render: (c = 'w-5 h-5') => <ColorBookmarkSvg className={c} /> },
  { id: 'search', label: 'Search', render: (c = 'w-5 h-5') => <ColorSearchSvg className={c} /> },
  { id: 'rocket', label: 'Rocket', render: (c = 'w-5 h-5') => <ColorRocketSvg className={c} /> },
  { id: 'shield', label: 'Shield', render: (c = 'w-5 h-5') => <ColorShieldSvg className={c} /> },
  { id: 'diamond', label: 'Diamond', render: (c = 'w-5 h-5') => <ColorDiamondSvg className={c} /> },
  { id: 'camera', label: 'Camera', render: (c = 'w-5 h-5') => <ColorCameraSvg className={c} /> },
  { id: 'pin', label: 'Pin', render: (c = 'w-5 h-5') => <ColorPinSvg className={c} /> },
  { id: 'grid', label: 'Grid', render: (c = 'w-5 h-5') => <ColorGridSvg className={c} /> },
  { id: 'keyboard', label: 'Keyboard', render: (c = 'w-5 h-5') => <ColorKeyboardSvg className={c} /> },
  { id: 'minimize', label: 'Compact', render: (c = 'w-5 h-5') => <ColorMinimizeSvg className={c} /> },
  { id: 'numpad_classic', label: 'Num Classic', render: (c = 'w-5 h-5') => <NumpadGridSvg className={c} /> },
  { id: 'symbol_classic', label: 'Sym Classic', render: (c = 'w-5 h-5') => <SymbolPrimarySvg className={c} /> },
  { id: 'symbol2_classic', label: 'Sym2 Classic', render: (c = 'w-5 h-5') => <SymbolExtendedSvg className={c} /> },
  { id: 'layout_classic', label: 'Layout Grid', render: (c = 'w-5 h-5') => <LayoutBlocksSvg className={c} /> },
  { id: 'resize_classic', label: 'Resize Alt', render: (c = 'w-5 h-5') => <ResizeKeyboardSvg className={c} /> },
  // ===== BLACK & WHITE (MONOCHROME) SVG ICONS =====
  { id: 'mono_backspace', label: 'Backspace (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoBackspaceSvg className={c} /> },
  { id: 'mono_backspace_solid', label: 'Backspace Solid', style: 'mono', render: (c = 'w-5 h-5') => <MonoBackspaceSolidSvg className={c} /> },
  { id: 'mono_enter', label: 'Enter (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoEnterSvg className={c} /> },
  { id: 'mono_enter_box', label: 'Enter Box', style: 'mono', render: (c = 'w-5 h-5') => <MonoEnterBoxSvg className={c} /> },
  { id: 'mono_space', label: 'Spacebar (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoSpaceSvg className={c} /> },
  { id: 'mono_shift', label: 'Shift (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoShiftSvg className={c} /> },
  { id: 'mono_shift_solid', label: 'Shift Solid', style: 'mono', render: (c = 'w-5 h-5') => <MonoShiftSolidSvg className={c} /> },
  { id: 'mono_tab', label: 'Tab (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoTabSvg className={c} /> },
  { id: 'mono_undo', label: 'Undo (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoUndoSvg className={c} /> },
  { id: 'mono_redo', label: 'Redo (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoRedoSvg className={c} /> },
  { id: 'mono_cut', label: 'Cut (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoCutSvg className={c} /> },
  { id: 'mono_copy', label: 'Copy (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoCopySvg className={c} /> },
  { id: 'mono_copy_all', label: 'Copy All (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoCopyAllSvg className={c} /> },
  { id: 'mono_paste', label: 'Paste (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoPasteSvg className={c} /> },
  { id: 'mono_select_all', label: 'Select All (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoSelectAllSvg className={c} /> },
  { id: 'mono_toggle_sel', label: 'Select (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoToggleSelSvg className={c} /> },
  { id: 'mono_forward_delete', label: 'Fwd Delete (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoFwdDeleteSvg className={c} /> },
  { id: 'mono_delete_word', label: 'Del Word (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoDeleteWordSvg className={c} /> },
  { id: 'mono_delete_line', label: 'Del Line (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoDeleteLineSvg className={c} /> },
  { id: 'mono_delete_para', label: 'Del Para (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoDeleteParaSvg className={c} /> },
  { id: 'mono_clear', label: 'Clear (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoClearSvg className={c} /> },
  { id: 'mono_eraser', label: 'Eraser (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoEraserSvg className={c} /> },
  { id: 'mono_left', label: 'Left (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoLeftSvg className={c} /> },
  { id: 'mono_right', label: 'Right (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoRightSvg className={c} /> },
  { id: 'mono_up', label: 'Up (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoUpSvg className={c} /> },
  { id: 'mono_down', label: 'Down (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoDownSvg className={c} /> },
  { id: 'mono_word_left', label: 'Word Left (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoWordLeftSvg className={c} /> },
  { id: 'mono_word_right', label: 'Word Right (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoWordRightSvg className={c} /> },
  { id: 'mono_home', label: 'Home (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoHomeSvg className={c} /> },
  { id: 'mono_end', label: 'End (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoEndSvg className={c} /> },
  { id: 'mono_line_start', label: 'Line Start (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoLineStartSvg className={c} /> },
  { id: 'mono_line_end', label: 'Line End (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoLineEndSvg className={c} /> },
  { id: 'mono_para_start', label: 'Para Start (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoParaStartSvg className={c} /> },
  { id: 'mono_para_end', label: 'Para End (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoParaEndSvg className={c} /> },
  { id: 'mono_doc_start', label: 'Doc Start (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoDocStartSvg className={c} /> },
  { id: 'mono_doc_end', label: 'Doc End (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoDocEndSvg className={c} /> },
  { id: 'mono_page_up', label: 'Page Up (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoPageUpSvg className={c} /> },
  { id: 'mono_page_down', label: 'Page Down (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoPageDownSvg className={c} /> },
  { id: 'mono_move_cursor', label: 'Move Cursor (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoMoveCursorSvg className={c} /> },
  { id: 'mono_emoji', label: 'Emoji (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoEmojiSvg className={c} /> },
  { id: 'mono_voice', label: 'Voice Mic (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoVoiceSvg className={c} /> },
  { id: 'mono_voice_wave', label: 'Voice Wave (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoVoiceWaveSvg className={c} /> },
  { id: 'mono_clipboard', label: 'Clipboard (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoClipboardSvg className={c} /> },
  { id: 'mono_calculator', label: 'Calculator (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoCalculatorSvg className={c} /> },
  { id: 'mono_phone', label: 'Phone Pad (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoPhoneSvg className={c} /> },
  { id: 'mono_edit_pad', label: 'Edit Pad (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoEditPadSvg className={c} /> },
  { id: 'mono_numpad', label: 'Numpad (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoNumpadSvg className={c} /> },
  { id: 'mono_symbol', label: 'Symbol (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoSymbolSvg className={c} /> },
  { id: 'mono_symbol2', label: 'Symbol 2 (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoSymbol2Svg className={c} /> },
  { id: 'mono_macro', label: 'Shortcuts (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoMacroSvg className={c} /> },
  { id: 'mono_layout_picker', label: 'Layouts (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoLayoutPickerSvg className={c} /> },
  { id: 'mono_layout_switcher', label: 'Switch (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoLayoutSwitchSvg className={c} /> },
  { id: 'mono_globe', label: 'Lang Globe (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoGlobeSvg className={c} /> },
  { id: 'mono_next_lang', label: 'Next Lang (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoNextLangSvg className={c} /> },
  { id: 'mono_hide_kb', label: 'Hide KB (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoHideKbSvg className={c} /> },
  { id: 'mono_floating', label: 'Floating (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoFloatingSvg className={c} /> },
  { id: 'mono_one_handed', label: '1-Hand (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoOneHandedSvg className={c} /> },
  { id: 'mono_resize', label: 'Resize (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoResizeSvg className={c} /> },
  { id: 'mono_ime_picker', label: 'IME Picker (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoImePickerSvg className={c} /> },
  { id: 'mono_settings', label: 'Settings (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoSettingsSvg className={c} /> },
  { id: 'mono_sparkles', label: 'Sparkles (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoSparklesSvg className={c} /> },
  { id: 'mono_wand', label: 'Magic Wand (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoWandSvg className={c} /> },
  { id: 'mono_search', label: 'Search (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoSearchSvg className={c} /> },
  { id: 'mono_star', label: 'Star (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoStarSvg className={c} /> },
  { id: 'mono_heart', label: 'Heart (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoHeartSvg className={c} /> },
  { id: 'mono_bookmark', label: 'Bookmark (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoBookmarkSvg className={c} /> },
  { id: 'mono_pin', label: 'Pin (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoPinSvg className={c} /> },
  { id: 'mono_palette', label: 'Palette (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoPaletteSvg className={c} /> },
  { id: 'mono_shield', label: 'Shield (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoShieldSvg className={c} /> },
  { id: 'mono_lock', label: 'Lock (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoLockSvg className={c} /> },
  { id: 'mono_eye_off', label: 'Hide Text (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoEyeOffSvg className={c} /> },
  { id: 'mono_check', label: 'Check (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoCheckSvg className={c} /> },
  { id: 'mono_close', label: 'Close (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoCloseSvg className={c} /> },
  { id: 'mono_plus', label: 'Plus (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoPlusSvg className={c} /> },
  { id: 'mono_grid', label: 'Grid (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoGridSvg className={c} /> },
  { id: 'mono_minimize', label: 'Minimize (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoMinimizeSvg className={c} /> },
  { id: 'mono_maximize', label: 'Maximize (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoMaximizeSvg className={c} /> },
  { id: 'mono_command', label: 'Command (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoCommandSvg className={c} /> },
  { id: 'mono_type', label: 'Text Font (B&W)', style: 'mono', render: (c = 'w-5 h-5') => <MonoTypeSvg className={c} /> },
];

export function renderSuggestionCustomToolIcon(
  iconId: string | undefined,
  className = 'w-5 h-5'
): React.ReactNode {
  const found = SUGGESTION_CUSTOM_ICON_OPTIONS.find((opt) => opt.id === iconId);
  if (found) return found.render(className);
  return <ColorBoltSvg className={className} />;
}
