import React from 'react';

interface MonoProps {
  className?: string;
}

const Svg: React.FC<MonoProps & { children: React.ReactNode }> = ({
  className = 'w-5 h-5',
  children,
}) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    xmlns="http://www.w3.org/2000/svg"
  >
    {children}
  </svg>
);

// ===== BASIC =====
export const MonoBackspaceSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M9.5 6H20a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 18H9.5L4 12l5.5-6Z" />
    <path d="m12.5 9.5 5 5m0-5-5 5" />
  </Svg>
);

export const MonoBackspaceSolidSvg: React.FC<MonoProps> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className ?? 'w-5 h-5'} fill="currentColor">
    <path d="M9.5 5.5H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9.5a2 2 0 0 1-1.45-.62L2.8 12.6a.85.85 0 0 1 0-1.2l5.25-5.28A2 2 0 0 1 9.5 5.5Zm3.3 4.1a.9.9 0 0 0-1.27 1.27L13.15 12.5l-1.62 1.63a.9.9 0 1 0 1.27 1.27l1.63-1.62 1.62 1.62a.9.9 0 1 0 1.27-1.27L15.7 12.5l1.62-1.63a.9.9 0 0 0-1.27-1.27l-1.62 1.63-1.63-1.63Z" />
  </svg>
);

export const MonoEnterSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M19 5v6a3 3 0 0 1-3 3H5" />
    <path d="m9 10-4 4 4 4" />
  </Svg>
);

export const MonoEnterBoxSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <rect x="3" y="3" width="18" height="18" rx="4" />
    <path d="M16 7.5v4a2 2 0 0 1-2 2H8" />
    <path d="m10.5 11-2.5 2.5 2.5 2.5" />
  </Svg>
);

export const MonoSpaceSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M3 12v3a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3" />
  </Svg>
);

export const MonoShiftSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M12 4 4 13h4.5v6.5h7V13H20L12 4Z" />
  </Svg>
);

export const MonoShiftSolidSvg: React.FC<MonoProps> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className ?? 'w-5 h-5'} fill="currentColor">
    <path d="M12 3.2a1 1 0 0 1 .74.33l8.1 9a1 1 0 0 1-.74 1.67H16.5v5.3a1.5 1.5 0 0 1-1.5 1.5H9a1.5 1.5 0 0 1-1.5-1.5v-5.3H3.9a1 1 0 0 1-.74-1.67l8.1-9A1 1 0 0 1 12 3.2Z" />
  </svg>
);

export const MonoTabSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M4 12h12m-4-4 4 4-4 4M20 6v12" />
  </Svg>
);

// ===== EDITING =====
export const MonoUndoSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M9 14 4 9l5-5" />
    <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" />
  </Svg>
);

export const MonoRedoSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="m15 14 5-5-5-5" />
    <path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13" />
  </Svg>
);

export const MonoCutSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <circle cx="6.5" cy="7" r="2.5" />
    <circle cx="6.5" cy="17" r="2.5" />
    <path d="M8.6 8.8 19.5 18M19.5 6 8.6 15.2" />
  </Svg>
);

export const MonoCopySvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <rect x="9" y="9" width="11" height="12" rx="2" />
    <path d="M5 15V5a2 2 0 0 1 2-2h9" />
  </Svg>
);

export const MonoCopyAllSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <rect x="10" y="10" width="10" height="11" rx="2" />
    <path d="M6.5 17V7.5A1.5 1.5 0 0 1 8 6h8.5" />
    <path d="M3.5 13V4.5A1.5 1.5 0 0 1 5 3h8" />
  </Svg>
);

export const MonoPasteSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <rect x="5" y="5" width="14" height="16" rx="2" />
    <rect x="9" y="3" width="6" height="4" rx="1" />
    <path d="M9 12h6M9 16h4" />
  </Svg>
);

export const MonoSelectAllSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <rect x="4" y="4" width="16" height="16" rx="2.5" strokeDasharray="3 2.5" />
    <path d="m8.5 12.2 2.4 2.4 4.8-5" />
  </Svg>
);

export const MonoToggleSelSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" />
    <rect x="8.5" y="8.5" width="7" height="7" rx="1" fill="currentColor" stroke="none" />
  </Svg>
);

export const MonoFwdDeleteSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M14.5 6H4a1.5 1.5 0 0 0-1.5 1.5v9A1.5 1.5 0 0 0 4 18h10.5l5.5-6-5.5-6Z" />
    <path d="m7 9.5 5 5m0-5-5 5" />
  </Svg>
);

export const MonoDeleteWordSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M4 7h16M9 7V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5v2" />
    <path d="M6.5 7 7.5 19.5A1.5 1.5 0 0 0 9 21h6a1.5 1.5 0 0 0 1.5-1.5L17.5 7" />
    <path d="M10.5 11v6M13.5 11v6" />
  </Svg>
);

export const MonoDeleteLineSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M4 7h16M4 12h16M4 17h10" />
    <path d="m17 15 4 4m0-4-4 4" />
  </Svg>
);

export const MonoDeleteParaSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M13 5h7M14 5v14M18 5v14M13 5a4 4 0 0 0 0 8h1" />
    <path d="m4 15.5 4 4m0-4-4 4" />
  </Svg>
);

export const MonoClearSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="m15 4 5 5-9.5 9.5H5.5v-5L15 4Z" />
    <path d="M10 18.5h10" />
  </Svg>
);

export const MonoEraserSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="m7 21-4.3-4.3a2 2 0 0 1 0-2.8L13.6 3a2 2 0 0 1 2.8 0l4.6 4.6a2 2 0 0 1 0 2.8L10.4 21H7Z" />
    <path d="m9 9 6 6" />
  </Svg>
);

// ===== NAVIGATION =====
export const MonoLeftSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M19 12H5m6-6-6 6 6 6" />
  </Svg>
);

export const MonoRightSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M5 12h14m-6-6 6 6-6 6" />
  </Svg>
);

export const MonoUpSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M12 19V5m-6 6 6-6 6 6" />
  </Svg>
);

export const MonoDownSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M12 5v14m-6-6 6 6 6-6" />
  </Svg>
);

export const MonoWordLeftSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="m11 17-5-5 5-5M18 17l-5-5 5-5" />
  </Svg>
);

export const MonoWordRightSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="m6 17 5-5-5-5M13 17l5-5-5-5" />
  </Svg>
);

export const MonoHomeSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M5 5v14M20 12H9.5m4.5-4.5L9.5 12l4.5 4.5" />
  </Svg>
);

export const MonoEndSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M19 5v14M4 12h10.5M10 7.5 14.5 12 10 16.5" />
  </Svg>
);

export const MonoLineStartSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M4 5v14M19 12H9m4-4-4 4 4 4" />
  </Svg>
);

export const MonoLineEndSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M20 5v14M5 12h10m-4-4 4 4-4 4" />
  </Svg>
);

export const MonoParaStartSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M5 5h14M12 19V9m-4 4 4-4 4 4" />
  </Svg>
);

export const MonoParaEndSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M5 19h14M12 5v10m-4-4 4 4 4-4" />
  </Svg>
);

export const MonoDocStartSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M4 4h16M12 20V8.5m-4.5 4.5L12 8.5l4.5 4.5" />
    <circle cx="12" cy="4" r="1.3" fill="currentColor" stroke="none" />
  </Svg>
);

export const MonoDocEndSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M4 20h16M12 4v11.5m-4.5-4.5L12 15.5l4.5-4.5" />
    <circle cx="12" cy="20" r="1.3" fill="currentColor" stroke="none" />
  </Svg>
);

export const MonoPageUpSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="m7 11 5-5 5 5M7 18l5-5 5 5" />
  </Svg>
);

export const MonoPageDownSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="m7 6 5 5 5-5M7 13l5 5 5-5" />
  </Svg>
);

export const MonoMoveCursorSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3" />
  </Svg>
);

// ===== PANELS =====
export const MonoEmojiSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="9" cy="10" r="1" fill="currentColor" stroke="none" />
    <circle cx="15" cy="10" r="1" fill="currentColor" stroke="none" />
    <path d="M8.5 14.2a4.5 4.5 0 0 0 7 0" />
  </Svg>
);

export const MonoVoiceSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <rect x="9" y="3" width="6" height="11" rx="3" />
    <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M8.5 21h7" />
  </Svg>
);

export const MonoVoiceWaveSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 10.5v3" />
  </Svg>
);

export const MonoClipboardSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <rect x="5" y="5" width="14" height="16" rx="2" />
    <rect x="9" y="3" width="6" height="3.5" rx="1" />
    <path d="M9 11h6M9 14.5h6M9 18h4" />
  </Svg>
);

export const MonoCalculatorSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <rect x="5" y="3" width="14" height="18" rx="2.5" />
    <rect x="8" y="6" width="8" height="4" rx="0.8" />
    <path d="M8.5 13.5h1M12 13.5h1M15.5 13.5h1M8.5 17h1M12 17h1M15.5 17h1" />
  </Svg>
);

export const MonoPhoneSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M6.5 4h3l1.5 4-2.2 1.8a11 11 0 0 0 5.4 5.4L16 13l4 1.5v3a2.5 2.5 0 0 1-2.7 2.5C9.4 19.3 4.7 14.6 4 6.7A2.5 2.5 0 0 1 6.5 4Z" />
  </Svg>
);

export const MonoEditPadSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M12 20h8M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4L16.5 3.5Z" />
  </Svg>
);

export const MonoNumpadSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <circle cx="6.5" cy="6.5" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="12" cy="6.5" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="17.5" cy="6.5" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="6.5" cy="12" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="17.5" cy="12" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="6.5" cy="17.5" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="12" cy="17.5" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="17.5" cy="17.5" r="1.4" fill="currentColor" stroke="none" />
  </Svg>
);

export const MonoSymbolSvg: React.FC<MonoProps> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className ?? 'w-5 h-5'} fill="none">
    <rect x="2.5" y="4.5" width="19" height="15" rx="3.5" stroke="currentColor" strokeWidth="1.9" />
    <text x="12" y="15.3" textAnchor="middle" fill="currentColor" fontSize="9.2" fontWeight="900" fontFamily="sans-serif">
      ?12
    </text>
  </svg>
);

export const MonoSymbol2Svg: React.FC<MonoProps> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className ?? 'w-5 h-5'} fill="none">
    <rect x="2.5" y="4.5" width="19" height="15" rx="3.5" stroke="currentColor" strokeWidth="1.9" />
    <text x="12" y="15.5" textAnchor="middle" fill="currentColor" fontSize="9.5" fontWeight="900" fontFamily="sans-serif">
      πΩ#
    </text>
  </svg>
);

export const MonoMacroSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M13 2 4.5 13h6.5l-1 9L19.5 10.5H13L13 2Z" />
  </Svg>
);

export const MonoLayoutPickerSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
    <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
    <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
    <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
  </Svg>
);

export const MonoLayoutSwitchSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M4 8h15l-4-4M20 16H5l4 4" />
  </Svg>
);

// ===== SYSTEM =====
export const MonoGlobeSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <circle cx="12" cy="12" r="9" />
    <ellipse cx="12" cy="12" rx="4" ry="9" />
    <path d="M3.5 12h17" />
  </Svg>
);

export const MonoNextLangSvg: React.FC<MonoProps> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className ?? 'w-5 h-5'} fill="none">
    <text x="8" y="13" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="900">ক</text>
    <text x="16.5" y="19" textAnchor="middle" fill="currentColor" fontSize="10.5" fontWeight="900">A</text>
    <path d="M13 6h5m-2-2 2 2-2 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const MonoHideKbSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <rect x="3" y="4" width="18" height="10.5" rx="2" />
    <path d="M7 8h1M11 8h2M16 8h1M8 11.5h8" />
    <path d="m9 18 3 3 3-3" />
  </Svg>
);

export const MonoFloatingSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <rect x="3.5" y="4" width="17" height="16" rx="2.5" strokeDasharray="3 2.5" />
    <rect x="10" y="10" width="9" height="7" rx="1.5" fill="currentColor" stroke="none" />
  </Svg>
);

export const MonoOneHandedSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <rect x="6.5" y="3" width="11" height="18" rx="2.2" />
    <rect x="9" y="11" width="6" height="6" rx="1" fill="currentColor" stroke="none" />
  </Svg>
);

export const MonoResizeSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M4 10V4h6M20 14v6h-6M4.5 4.5l15 15" />
  </Svg>
);

export const MonoImePickerSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <rect x="3" y="5.5" width="18" height="13" rx="2.2" />
    <path d="M7 9.5h1.5M11.2 9.5h1.6M15.5 9.5H17M7 13h1.5M11.2 13h1.6M15.5 13H17M8.5 16h7" />
  </Svg>
);

export const MonoSettingsSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <circle cx="12" cy="12" r="3.2" />
    <path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8" />
  </Svg>
);

// ===== EXTRA B&W UTILITY =====
export const MonoSparklesSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9L12 3Z" />
    <path d="M19 16v3M17.5 17.5h3" />
  </Svg>
);

export const MonoWandSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M4 20 15.5 8.5M15 3v3M13.5 4.5h3M19.5 8v2.5M18.2 9.2h2.6" />
  </Svg>
);

export const MonoSearchSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4.5 4.5" />
  </Svg>
);

export const MonoStarSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="m12 3 2.8 5.7 6.2.9-4.5 4.3 1.1 6.2L12 17.2 6.4 20.1l1.1-6.2L3 9.6l6.2-.9L12 3Z" />
  </Svg>
);

export const MonoHeartSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M12 20s-7.5-4.6-7.5-10a4.2 4.2 0 0 1 7.5-2.5A4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z" />
  </Svg>
);

export const MonoBookmarkSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M6.5 4h11a1 1 0 0 1 1 1v15.5l-6.5-4-6.5 4V5a1 1 0 0 1 1-1Z" />
  </Svg>
);

export const MonoPinSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10Z" />
    <circle cx="12" cy="11" r="2.2" />
  </Svg>
);

export const MonoPaletteSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M12 3a9 9 0 1 0 0 18h1.2a2.2 2.2 0 0 0 1.6-3.7c-.4-.4-.5-1.1-.1-1.6.4-.5 1-.7 1.7-.7H18a3 3 0 0 0 3-3c0-4.9-4-9-9-9Z" />
    <circle cx="8" cy="10.5" r="1" fill="currentColor" stroke="none" />
    <circle cx="11.5" cy="7.5" r="1" fill="currentColor" stroke="none" />
    <circle cx="15.5" cy="9" r="1" fill="currentColor" stroke="none" />
  </Svg>
);

export const MonoShieldSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M12 3 5 6v5.5c0 4.5 3 8.1 7 9.5 4-1.4 7-5 7-9.5V6l-7-3Z" />
    <path d="m9 12 2 2 4-4" />
  </Svg>
);

export const MonoLockSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <rect x="5.5" y="10.5" width="13" height="10" rx="2" />
    <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
  </Svg>
);

export const MonoEyeOffSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8" />
    <path d="M9.9 5.2A9.7 9.7 0 0 1 12 5c5 0 9 7 9 7a16 16 0 0 1-3 3.7M6.6 6.6C4.4 8.2 3 12 3 12s4 7 9 7c1.4 0 2.7-.3 3.9-.8" />
  </Svg>
);

export const MonoCheckSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Svg>
);

export const MonoCloseSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="m6 6 12 12M18 6 6 18" />
  </Svg>
);

export const MonoPlusSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M12 5v14M5 12h14" />
  </Svg>
);

export const MonoGridSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <rect x="4" y="4" width="4" height="4" rx="0.8" />
    <rect x="10" y="4" width="4" height="4" rx="0.8" />
    <rect x="16" y="4" width="4" height="4" rx="0.8" />
    <rect x="4" y="10" width="4" height="4" rx="0.8" />
    <rect x="10" y="10" width="4" height="4" rx="0.8" />
    <rect x="16" y="10" width="4" height="4" rx="0.8" />
    <rect x="4" y="16" width="4" height="4" rx="0.8" />
    <rect x="10" y="16" width="4" height="4" rx="0.8" />
    <rect x="16" y="16" width="4" height="4" rx="0.8" />
  </Svg>
);

export const MonoMinimizeSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M10 4v6H4M14 20v-6h6M9.5 9.5 4 4M14.5 14.5 20 20" />
  </Svg>
);

export const MonoMaximizeSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
  </Svg>
);

export const MonoCommandSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 0 0 0-6Z" />
  </Svg>
);

export const MonoTypeSvg: React.FC<MonoProps> = ({ className }) => (
  <Svg className={className}>
    <path d="M4 7V4h16v3M12 4v16M9 20h6" />
  </Svg>
);
