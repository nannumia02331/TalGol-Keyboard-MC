import React, { useId } from 'react';

interface IconProps {
  className?: string;
}

const useSvgId = (prefix: string) => `${prefix}-${useId().replace(/:/g, '')}`;

/** Rounded vibrant gradient tile wrapper for crisp colorful SVG tool icons */
const GradTile: React.FC<{
  className?: string;
  c1: string;
  c2: string;
  c3?: string;
  prefix: string;
  children: React.ReactNode;
}> = ({ className = 'w-5 h-5', c1, c2, c3, prefix, children }) => {
  const gId = useSvgId(prefix);
  const sId = useSvgId(`${prefix}-shine`);
  return (
    <svg viewBox="0 0 28 28" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={gId} x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={c1} />
          {c3 ? <stop offset="52%" stopColor={c2} /> : null}
          <stop offset="100%" stopColor={c3 ?? c2} />
        </linearGradient>
        <linearGradient id={sId} x1="14" y1="0" x2="14" y2="14" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="1.5" y="1.5" width="25" height="25" rx="7.5" fill={`url(#${gId})`} />
      <rect x="2.5" y="2.5" width="23" height="10" rx="6" fill={`url(#${sId})`} />
      <rect x="1.5" y="1.5" width="25" height="25" rx="7.5" stroke="#FFFFFF" strokeOpacity="0.32" strokeWidth="1" />
      {children}
    </svg>
  );
};

// ===== BASIC =====
export const ColorBackspaceSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#FB7185" c2="#E11D48" prefix="cbks">
    <path d="M10.5 9H21a1.5 1.5 0 0 1 1.5 1.5v7A1.5 1.5 0 0 1 21 19H10.5L5.5 14l5-5Z" fill="#FFF" fillOpacity="0.95" />
    <path d="M13.5 11.8l4.4 4.4M17.9 11.8l-4.4 4.4" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" />
  </GradTile>
);

export const ColorEnterSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#34D399" c2="#059669" prefix="cent">
    <path d="M20 8.5v5a2 2 0 0 1-2 2H9" stroke="#FFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12.2 12.3L8.5 15.5l3.7 3.2" stroke="#FFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </GradTile>
);

export const ColorSpaceSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#60A5FA" c2="#2563EB" prefix="cspc">
    <path d="M6.5 13v3a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5v-3" stroke="#FFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="14" cy="11" r="1.5" fill="#FEF08A" />
  </GradTile>
);

export const ColorShiftSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#818CF8" c2="#4F46E5" prefix="cshf">
    <path d="M14 6.5L6.5 15h4.2v5.5h6.6V15h4.2L14 6.5Z" fill="#FFF" fillOpacity="0.96" />
  </GradTile>
);

export const ColorTabSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#38BDF8" c2="#0284C7" prefix="ctab">
    <path d="M7 14h10.5M14 10l4 4-4 4M21 9.5v9" stroke="#FFF" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
  </GradTile>
);

// ===== EDITING =====
export const ColorUndoSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#FBBF24" c2="#D97706" prefix="cund">
    <path d="M9.5 12.5H16a4.5 4.5 0 1 1 0 9h-2.5" stroke="#FFF" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M12.5 9L8 12.5l4.5 3.5" stroke="#FFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </GradTile>
);

export const ColorRedoSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#FB923C" c2="#EA580C" prefix="cred">
    <path d="M18.5 12.5H12a4.5 4.5 0 1 0 0 9h2.5" stroke="#FFF" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M15.5 9l4.5 3.5-4.5 3.5" stroke="#FFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </GradTile>
);

export const ColorCutSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#F472B6" c2="#DB2777" prefix="ccut">
    <circle cx="9.5" cy="9.5" r="2.6" stroke="#FFF" strokeWidth="2" />
    <circle cx="9.5" cy="18.5" r="2.6" stroke="#FFF" strokeWidth="2" />
    <path d="M11.6 11.2L20.5 19M20.5 9l-8.9 7.8" stroke="#FFF" strokeWidth="2.1" strokeLinecap="round" />
  </GradTile>
);

export const ColorCopySvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#2DD4BF" c2="#0D9488" prefix="ccpy">
    <rect x="6.5" y="6.5" width="10" height="12" rx="2.2" fill="#CCFBF1" fillOpacity="0.55" stroke="#FFF" strokeWidth="1.6" />
    <rect x="11.5" y="9.5" width="10" height="12" rx="2.2" fill="#FFF" stroke="#0F766E" strokeWidth="1" />
  </GradTile>
);

export const ColorCopyAllSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#22D3EE" c2="#0891B2" c3="#0E7490" prefix="ccpa">
    <rect x="5.5" y="5.5" width="9" height="11" rx="2" fill="#CFFAFE" fillOpacity="0.55" />
    <rect x="9.5" y="8.5" width="9" height="11" rx="2" fill="#E0F2FE" fillOpacity="0.82" />
    <rect x="13" y="11" width="9" height="11" rx="2" fill="#FFF" />
    <path d="M15.2 14.5h4.6M15.2 17.5h3.2" stroke="#0891B2" strokeWidth="1.4" strokeLinecap="round" />
  </GradTile>
);

export const ColorPasteSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#A78BFA" c2="#7C3AED" prefix="cpst">
    <rect x="7" y="7.5" width="14" height="14.5" rx="2.5" fill="#FFF" fillOpacity="0.96" />
    <rect x="10.5" y="5.2" width="7" height="4" rx="1.5" fill="#FDE047" />
    <path d="M10.5 13h7M10.5 16.5h5" stroke="#7C3AED" strokeWidth="1.8" strokeLinecap="round" />
  </GradTile>
);

export const ColorSelectAllSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#4ADE80" c2="#16A34A" prefix="csla">
    <rect x="6.5" y="6.5" width="15" height="15" rx="3" stroke="#FFF" strokeWidth="2" strokeDasharray="3 2" />
    <path d="M10.5 14.2l2.4 2.4 4.8-5.1" stroke="#FEF08A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </GradTile>
);

export const ColorToggleSelSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#C084FC" c2="#9333EA" prefix="ctsl">
    <rect x="9" y="9" width="10" height="10" rx="2" fill="#FEF08A" fillOpacity="0.9" />
    <path d="M6.5 11V8a1.5 1.5 0 0 1 1.5-1.5h3M17 6.5h3A1.5 1.5 0 0 1 21.5 8v3M21.5 17v3a1.5 1.5 0 0 1-1.5 1.5h-3M11 21.5H8A1.5 1.5 0 0 1 6.5 20v-3" stroke="#FFF" strokeWidth="1.9" strokeLinecap="round" />
  </GradTile>
);

export const ColorForwardDeleteSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#F97316" c2="#DC2626" prefix="cfdl">
    <path d="M17.5 9H7a1.5 1.5 0 0 0-1.5 1.5v7A1.5 1.5 0 0 0 7 19h10.5l5-5-5-5Z" fill="#FFF" fillOpacity="0.95" />
    <path d="M10.3 11.8l4.4 4.4M14.7 11.8l-4.4 4.4" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" />
  </GradTile>
);

export const ColorDeleteWordSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#F87171" c2="#BE123C" prefix="cdlw">
    <path d="M6.5 10.5h15M10 10.5V8a1.5 1.5 0 0 1 1.5-1.5h5A1.5 1.5 0 0 1 18 8v2.5" stroke="#FFF" strokeWidth="2" strokeLinecap="round" />
    <rect x="8" y="10.5" width="12" height="11" rx="2" fill="#FFF" fillOpacity="0.94" />
    <path d="M12 13.8v4.5M16 13.8v4.5" stroke="#BE123C" strokeWidth="1.8" strokeLinecap="round" />
  </GradTile>
);

export const ColorDeleteLineSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#FB7185" c2="#9F1239" prefix="cdll">
    <path d="M6.5 9.5h15M6.5 14h15M6.5 18.5h10" stroke="#FFF" strokeOpacity="0.7" strokeWidth="2.1" strokeLinecap="round" />
    <path d="M6 14h16" stroke="#FEF08A" strokeWidth="2.6" strokeLinecap="round" />
    <circle cx="20.5" cy="18.5" r="2.8" fill="#FEF08A" />
  </GradTile>
);

export const ColorDeleteParaSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#E879F9" c2="#BE185D" prefix="cdlp">
    <path d="M12.5 8h8M14 8v12M18 8v12M12.5 8a3.2 3.2 0 1 0 0 6.4" stroke="#FFF" strokeWidth="2.1" strokeLinecap="round" />
    <path d="M6 19.5l4-4M10 19.5l-4-4" stroke="#FEF08A" strokeWidth="2.1" strokeLinecap="round" />
  </GradTile>
);

export const ColorClearSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#FDA4AF" c2="#E11D48" c3="#9F1239" prefix="cclr">
    <path d="M15.8 7.2l5 5-8.5 8.5H7.2v-5l8.6-8.5Z" fill="#FFF" fillOpacity="0.96" />
    <path d="M11 20.7h10.5" stroke="#FEF08A" strokeWidth="2.2" strokeLinecap="round" />
  </GradTile>
);

// ===== NAVIGATION =====
export const ColorLeftSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#2DD4BF" c2="#0F766E" prefix="clft">
    <path d="M20.5 14H8.5M13 9l-5 5 5 5" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </GradTile>
);

export const ColorRightSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#34D399" c2="#047857" prefix="crgt">
    <path d="M7.5 14h12M15 9l5 5-5 5" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </GradTile>
);

export const ColorUpSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#38BDF8" c2="#0369A1" prefix="cupp">
    <path d="M14 20.5V8.5M9 13l5-5 5 5" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </GradTile>
);

export const ColorDownSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#60A5FA" c2="#1D4ED8" prefix="cdwn">
    <path d="M14 7.5v12M9 15l5 5 5-5" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </GradTile>
);

export const ColorWordLeftSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#5EEAD4" c2="#0D9488" prefix="cwlt">
    <path d="M13.5 9l-5 5 5 5M19.5 9l-5 5 5 5" stroke="#FFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </GradTile>
);

export const ColorWordRightSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#6EE7B7" c2="#059669" prefix="cwrt">
    <path d="M8.5 9l5 5-5 5M14.5 9l5 5-5 5" stroke="#FFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </GradTile>
);

export const ColorHomeSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#34D399" c2="#0284C7" prefix="chom">
    <path d="M7 8v12" stroke="#FEF08A" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M21 14H11.5M15.5 9.5L11 14l4.5 4.5" stroke="#FFF" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
  </GradTile>
);

export const ColorEndSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#0EA5E9" c2="#4F46E5" prefix="cend">
    <path d="M21 8v12" stroke="#FEF08A" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M7 14h9.5M12.5 9.5L17 14l-4.5 4.5" stroke="#FFF" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
  </GradTile>
);

export const ColorLineStartSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#10B981" c2="#0F766E" prefix="clst">
    <path d="M6.5 8v12" stroke="#FEF08A" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M21 14H11M14.5 10.5L11 14l3.5 3.5" stroke="#FFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </GradTile>
);

export const ColorLineEndSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#14B8A6" c2="#0369A1" prefix="clen">
    <path d="M21.5 8v12" stroke="#FEF08A" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M7 14h10M13.5 10.5L17 14l-3.5 3.5" stroke="#FFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </GradTile>
);

export const ColorParaStartSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#22C55E" c2="#15803D" prefix="cpst2">
    <path d="M7 7.5h14" stroke="#FEF08A" strokeWidth="2.3" strokeLinecap="round" />
    <path d="M14 21v-9M9.5 15.5L14 11l4.5 4.5" stroke="#FFF" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
  </GradTile>
);

export const ColorParaEndSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#06B6D4" c2="#1D4ED8" prefix="cpnd2">
    <path d="M7 20.5h14" stroke="#FEF08A" strokeWidth="2.3" strokeLinecap="round" />
    <path d="M14 7v9M9.5 12.5L14 17l4.5-4.5" stroke="#FFF" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
  </GradTile>
);

export const ColorDocStartSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#38BDF8" c2="#6366F1" prefix="cdst">
    <path d="M7 7h14M14 21V11M9 15l5-5 5 5" stroke="#FFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="14" cy="7" r="1.5" fill="#FEF08A" />
  </GradTile>
);

export const ColorDocEndSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#6366F1" c2="#7C3AED" prefix="cden">
    <path d="M7 21h14M14 7v10M9 13l5 5 5-5" stroke="#FFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="14" cy="21" r="1.5" fill="#FEF08A" />
  </GradTile>
);

export const ColorPageUpSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#2DD4BF" c2="#0284C7" prefix="cpup">
    <path d="M8.5 14l5.5-5.5 5.5 5.5M8.5 20l5.5-5.5 5.5 5.5" stroke="#FFF" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
  </GradTile>
);

export const ColorPageDownSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#38BDF8" c2="#4F46E5" prefix="cpdn">
    <path d="M8.5 8l5.5 5.5L19.5 8M8.5 14l5.5 5.5L19.5 14" stroke="#FFF" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
  </GradTile>
);

// ===== PANELS =====
export const ColorEmojiSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#FDE047" c2="#F59E0B" c3="#EA580C" prefix="cemo">
    <circle cx="14" cy="14" r="8" fill="#FEF08A" stroke="#FFF" strokeWidth="1.2" />
    <circle cx="11.3" cy="12.2" r="1.3" fill="#78350F" />
    <circle cx="16.7" cy="12.2" r="1.3" fill="#78350F" />
    <path d="M10.5 15.8a4.2 4.2 0 0 0 7 0" stroke="#78350F" strokeWidth="1.8" strokeLinecap="round" />
  </GradTile>
);

export const ColorVoiceSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#38BDF8" c2="#0284C7" c3="#1D4ED8" prefix="cvoc">
    <rect x="11" y="6" width="6" height="10" rx="3" fill="#FFF" />
    <path d="M8.2 13.5a5.8 5.8 0 0 0 11.6 0M14 19.3V22M11 22h6" stroke="#FFF" strokeWidth="2" strokeLinecap="round" />
  </GradTile>
);

export const ColorVoiceWaveSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#22D3EE" c2="#8B5CF6" prefix="cvwv">
    <path d="M7.5 12v4M11 9v10M14.5 6.5v15M18 10v8M21.5 12.5v3" stroke="#FFF" strokeWidth="2.3" strokeLinecap="round" />
  </GradTile>
);

export const ColorClipboardSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#60A5FA" c2="#6366F1" prefix="cclb">
    <rect x="7" y="7.5" width="14" height="14.5" rx="2.5" fill="#FFF" />
    <rect x="10.2" y="5" width="7.6" height="4" rx="1.5" fill="#FDE047" />
    <path d="M10 13h8M10 16h8M10 19h5" stroke="#4F46E5" strokeWidth="1.6" strokeLinecap="round" />
  </GradTile>
);

export const ColorCalculatorSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#2DD4BF" c2="#0F766E" prefix="ccal">
    <rect x="7" y="5.5" width="14" height="17" rx="2.6" fill="#FFF" />
    <rect x="9.2" y="7.6" width="9.6" height="4" rx="1" fill="#0F766E" />
    <circle cx="10.6" cy="14.6" r="1.3" fill="#0D9488" />
    <circle cx="14" cy="14.6" r="1.3" fill="#0D9488" />
    <circle cx="17.4" cy="14.6" r="1.3" fill="#F97316" />
    <circle cx="10.6" cy="18.3" r="1.3" fill="#0D9488" />
    <circle cx="14" cy="18.3" r="1.3" fill="#0D9488" />
    <rect x="16.1" y="17" width="2.6" height="2.6" rx="0.8" fill="#F97316" />
  </GradTile>
);

export const ColorPhoneSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#4ADE80" c2="#059669" prefix="cphn">
    <path d="M10 6.5h2.5l1.3 3.6-2 1.6a9.5 9.5 0 0 0 4.5 4.5l1.6-2 3.6 1.3V18a2.5 2.5 0 0 1-2.7 2.5C11.4 20 8 16.6 7.5 9.2A2.5 2.5 0 0 1 10 6.5Z" fill="#FFF" />
  </GradTile>
);

export const ColorEditPadSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#C084FC" c2="#7C3AED" prefix="cedp">
    <path d="M16.8 6.8l4.4 4.4-9.8 9.8H7v-4.4l9.8-9.8Z" fill="#FFF" />
    <path d="M14.5 9.1l4.4 4.4" stroke="#7C3AED" strokeWidth="1.6" />
  </GradTile>
);

export const ColorNumpadSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#38BDF8" c2="#2563EB" prefix="cnmp">
    <circle cx="9.2" cy="9" r="1.9" fill="#FFF" />
    <circle cx="14" cy="9" r="1.9" fill="#FEF08A" />
    <circle cx="18.8" cy="9" r="1.9" fill="#FFF" />
    <circle cx="9.2" cy="14" r="1.9" fill="#FFF" />
    <circle cx="14" cy="14" r="1.9" fill="#FFF" />
    <circle cx="18.8" cy="14" r="1.9" fill="#FEF08A" />
    <circle cx="9.2" cy="19" r="1.9" fill="#FEF08A" />
    <circle cx="14" cy="19" r="1.9" fill="#FFF" />
    <circle cx="18.8" cy="19" r="1.9" fill="#FFF" />
  </GradTile>
);

export const ColorSymbolSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#FBBF24" c2="#EA580C" prefix="csym">
    <text x="14" y="18.2" textAnchor="middle" fill="#FFF" fontSize="12" fontWeight="900" fontFamily="sans-serif">
      ?12
    </text>
  </GradTile>
);

export const ColorSymbol2Svg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#F472B6" c2="#9333EA" prefix="csy2">
    <text x="14" y="18.5" textAnchor="middle" fill="#FFF" fontSize="11.5" fontWeight="900" fontFamily="sans-serif">
      πΩ#
    </text>
  </GradTile>
);

export const ColorMacroSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#FDE047" c2="#F97316" prefix="cmac">
    <path d="M15.8 5.8L7.5 15.2h5.8l-1.3 7 8.5-9.8h-5.8l1.1-6.6Z" fill="#FFF" stroke="#EA580C" strokeWidth="0.6" strokeLinejoin="round" />
  </GradTile>
);

export const ColorLayoutPickerSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#818CF8" c2="#A855F7" prefix="clpk">
    <rect x="6.5" y="6.5" width="6.5" height="6.5" rx="1.8" fill="#FEF08A" />
    <rect x="15" y="6.5" width="6.5" height="6.5" rx="1.8" fill="#FFF" />
    <rect x="6.5" y="15" width="6.5" height="6.5" rx="1.8" fill="#FFF" />
    <rect x="15" y="15" width="6.5" height="6.5" rx="1.8" fill="#67E8F9" />
  </GradTile>
);

export const ColorLayoutSwitchSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#34D399" c2="#0EA5E9" prefix="clsw">
    <path d="M7.5 10.5h12l-3-3M20.5 17.5h-12l3 3" stroke="#FFF" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
  </GradTile>
);

// ===== SYSTEM =====
export const ColorGlobeSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#38BDF8" c2="#10B981" prefix="cglb">
    <circle cx="14" cy="14" r="7.5" stroke="#FFF" strokeWidth="1.9" />
    <ellipse cx="14" cy="14" rx="3.4" ry="7.5" stroke="#FEF08A" strokeWidth="1.6" />
    <path d="M6.8 14h14.4" stroke="#FFF" strokeWidth="1.7" />
  </GradTile>
);

export const ColorNextLangSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#60A5FA" c2="#7C3AED" prefix="cnxl">
    <text x="10.2" y="15" textAnchor="middle" fill="#FEF08A" fontSize="11" fontWeight="900">ক</text>
    <text x="18.2" y="20" textAnchor="middle" fill="#FFF" fontSize="10.5" fontWeight="900">A</text>
  </GradTile>
);

export const ColorHideKbSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#94A3B8" c2="#475569" prefix="chkb">
    <rect x="6" y="7" width="16" height="9" rx="2" fill="#FFF" fillOpacity="0.92" />
    <path d="M9 10h2M13 10h2M17 10h2M10 13h8" stroke="#475569" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M11 19l3 3 3-3" stroke="#FEF08A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </GradTile>
);

export const ColorFloatingSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#22D3EE" c2="#4F46E5" prefix="cflt">
    <rect x="6.5" y="6.5" width="15" height="15" rx="2.6" stroke="#FFF" strokeWidth="1.8" strokeDasharray="3 2" />
    <rect x="11" y="11" width="9" height="7" rx="1.8" fill="#FEF08A" />
  </GradTile>
);

export const ColorOneHandedSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#F472B6" c2="#6366F1" prefix="cohd">
    <rect x="8.5" y="5.5" width="11" height="17" rx="2.5" fill="#FFF" />
    <rect x="10.3" y="12.5" width="7.4" height="7" rx="1.2" fill="#6366F1" />
    <circle cx="14" cy="20.7" r="0.9" fill="#0F172A" />
  </GradTile>
);

export const ColorResizeSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#FBBF24" c2="#0EA5E9" prefix="crsz">
    <path d="M7.5 14V7.5H14M20.5 14v6.5H14M8.5 8.5l11 11" stroke="#FFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </GradTile>
);

export const ColorImePickerSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#3B82F6" c2="#06B6D4" prefix="cime">
    <rect x="5.5" y="8" width="17" height="12" rx="2.5" fill="#FFF" />
    <path d="M8.5 11.5h2M13 11.5h2M17.5 11.5h2M8.5 14.5h2M13 14.5h2M17.5 14.5h2M10 17.5h8" stroke="#0284C7" strokeWidth="1.6" strokeLinecap="round" />
  </GradTile>
);

export const ColorSettingsSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#64748B" c2="#0EA5E9" prefix="cset">
    <circle cx="14" cy="14" r="4.2" fill="#FFF" />
    <path d="M14 6.5v2.2M14 19.3v2.2M6.5 14h2.2M19.3 14h2.2M8.7 8.7l1.6 1.6M17.7 17.7l1.6 1.6M19.3 8.7l-1.6 1.6M10.3 17.7l-1.6 1.6" stroke="#FFF" strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="14" cy="14" r="1.9" fill="#0284C7" />
  </GradTile>
);

// ===== EXTRA COLORFUL AI / UTILITY / DECORATIVE =====
export const ColorSparklesSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#10B981" c2="#06B6D4" c3="#6366F1" prefix="cspk">
    <path d="M14 6l1.7 5.3L21 13l-5.3 1.7L14 20l-1.7-5.3L7 13l5.3-1.7L14 6Z" fill="#FFF" />
    <circle cx="19.5" cy="8" r="1.5" fill="#FEF08A" />
  </GradTile>
);

export const ColorMagicWandSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#A855F7" c2="#EC4899" prefix="cmgw">
    <path d="M7.5 20.5L18 10" stroke="#FFF" strokeWidth="2.7" strokeLinecap="round" />
    <path d="M18.5 6l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2L15.5 9l2.2-.8L18.5 6Z" fill="#FEF08A" />
    <circle cx="9.5" cy="9.5" r="1.4" fill="#67E8F9" />
  </GradTile>
);

export const ColorStarSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#FDE047" c2="#F97316" prefix="cstr">
    <path d="M14 6.2l2.3 4.8 5.2.7-3.8 3.6.9 5.2-4.6-2.5-4.6 2.5.9-5.2-3.8-3.6 5.2-.7L14 6.2Z" fill="#FFF" />
  </GradTile>
);

export const ColorHeartSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#FB7185" c2="#E11D48" prefix="chrt">
    <path d="M14 20.5s-6.5-4-6.5-8.4a3.6 3.6 0 0 1 6.5-2.1 3.6 3.6 0 0 1 6.5 2.1c0 4.4-6.5 8.4-6.5 8.4Z" fill="#FFF" />
  </GradTile>
);

export const ColorBookmarkSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#F59E0B" c2="#DC2626" prefix="cbmk">
    <path d="M9 6.5h10a1 1 0 0 1 1 1V21l-6-3.8L8 21V7.5a1 1 0 0 1 1-1Z" fill="#FFF" />
  </GradTile>
);

export const ColorSearchSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#38BDF8" c2="#6366F1" prefix="csrc">
    <circle cx="12.5" cy="12.5" r="4.8" stroke="#FFF" strokeWidth="2.3" />
    <path d="M16.2 16.2L21 21" stroke="#FEF08A" strokeWidth="2.6" strokeLinecap="round" />
  </GradTile>
);

export const ColorPaletteSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#EC4899" c2="#8B5CF6" c3="#06B6D4" prefix="cplt">
    <circle cx="14" cy="14" r="7.5" fill="#FFF" fillOpacity="0.95" />
    <circle cx="11" cy="11" r="1.5" fill="#EF4444" />
    <circle cx="15.8" cy="10.2" r="1.5" fill="#F59E0B" />
    <circle cx="18" cy="14.5" r="1.5" fill="#10B981" />
    <circle cx="13.5" cy="18" r="1.5" fill="#3B82F6" />
  </GradTile>
);

export const ColorRocketSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#F97316" c2="#EC4899" prefix="crkt">
    <path d="M14 5.8c3.2 2.4 4.4 6.2 3.8 10.2l-3.8 3.2-3.8-3.2c-.6-4 .6-7.8 3.8-10.2Z" fill="#FFF" />
    <circle cx="14" cy="11.5" r="1.6" fill="#0EA5E9" />
    <path d="M12 19.2l2 3.2 2-3.2" fill="#FEF08A" />
  </GradTile>
);

export const ColorShieldSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#2DD4BF" c2="#2563EB" prefix="cshd">
    <path d="M14 5.8l7 2.8v5.2c0 4.2-2.9 7.3-7 8.4-4.1-1.1-7-4.2-7-8.4V8.6l7-2.8Z" fill="#FFF" fillOpacity="0.96" />
    <path d="M11 14l2.1 2.1 4.2-4.2" stroke="#0284C7" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
  </GradTile>
);

export const ColorDiamondSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#67E8F9" c2="#2563EB" c3="#7C3AED" prefix="cdmd">
    <path d="M9.2 8h9.6l3.2 4.5L14 21 6 12.5 9.2 8Z" fill="#FFF" fillOpacity="0.96" />
    <path d="M6 12.5h16M14 21l-3.2-8.5L14 8l3.2 4.5L14 21Z" stroke="#38BDF8" strokeWidth="1" strokeOpacity="0.7" />
  </GradTile>
);

export const ColorTranslateSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#0EA5E9" c2="#10B981" prefix="ctrn">
    <rect x="6" y="6.5" width="9" height="9" rx="2" fill="#FFF" />
    <rect x="13" y="12.5" width="9" height="9" rx="2" fill="#FEF08A" />
    <text x="10.5" y="13.5" textAnchor="middle" fill="#0284C7" fontSize="7.2" fontWeight="900">A</text>
    <text x="17.5" y="19.5" textAnchor="middle" fill="#047857" fontSize="7.5" fontWeight="900">অ</text>
  </GradTile>
);

export const ColorBoltSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#0EA5E9" c2="#7C3AED" prefix="cblt">
    <path d="M15.5 6L8 15h5.2l-1 7 8-9.5H15L15.5 6Z" fill="#FEF08A" />
  </GradTile>
);

export const ColorCameraSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#EC4899" c2="#F97316" prefix="ccam">
    <rect x="6" y="9" width="16" height="11.5" rx="2.6" fill="#FFF" />
    <path d="M10.5 9l1.2-2.2h4.6L17.5 9" fill="#FFF" />
    <circle cx="14" cy="14.7" r="3.4" fill="#0EA5E9" stroke="#F472B6" strokeWidth="1.2" />
  </GradTile>
);

export const ColorPinSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#FB7185" c2="#9333EA" prefix="cpin">
    <path d="M14 21.5s-5.5-5-5.5-9.2a5.5 5.5 0 1 1 11 0c0 4.2-5.5 9.2-5.5 9.2Z" fill="#FFF" />
    <circle cx="14" cy="12" r="2.2" fill="#E11D48" />
  </GradTile>
);

export const ColorGridSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#06B6D4" c2="#2563EB" prefix="cgrd">
    <rect x="6.5" y="6.5" width="4.2" height="4.2" rx="1" fill="#FEF08A" />
    <rect x="11.9" y="6.5" width="4.2" height="4.2" rx="1" fill="#FFF" />
    <rect x="17.3" y="6.5" width="4.2" height="4.2" rx="1" fill="#67E8F9" />
    <rect x="6.5" y="11.9" width="4.2" height="4.2" rx="1" fill="#FFF" />
    <rect x="11.9" y="11.9" width="4.2" height="4.2" rx="1" fill="#FDE047" />
    <rect x="17.3" y="11.9" width="4.2" height="4.2" rx="1" fill="#FFF" />
    <rect x="6.5" y="17.3" width="4.2" height="4.2" rx="1" fill="#FBCFE8" />
    <rect x="11.9" y="17.3" width="4.2" height="4.2" rx="1" fill="#FFF" />
    <rect x="17.3" y="17.3" width="4.2" height="4.2" rx="1" fill="#A7F3D0" />
  </GradTile>
);

export const ColorKeyboardSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#4F46E5" c2="#0EA5E9" prefix="ckbd">
    <rect x="5.5" y="8" width="17" height="12" rx="2.4" fill="#FFF" />
    <rect x="7.8" y="10.4" width="2.4" height="2" rx="0.5" fill="#6366F1" />
    <rect x="11.2" y="10.4" width="2.4" height="2" rx="0.5" fill="#0EA5E9" />
    <rect x="14.6" y="10.4" width="2.4" height="2" rx="0.5" fill="#10B981" />
    <rect x="18" y="10.4" width="2.2" height="2" rx="0.5" fill="#F59E0B" />
    <rect x="9.5" y="14.5" width="9" height="2.4" rx="0.8" fill="#4F46E5" />
  </GradTile>
);

export const ColorMinimizeSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#A855F7" c2="#0284C7" prefix="cmnz">
    <path d="M12 7v5H7M16 21v-5h5M11.5 11.5L7 7M16.5 16.5L21 21" stroke="#FFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </GradTile>
);

export const ColorCrownSvg: React.FC<IconProps> = ({ className }) => (
  <GradTile className={className} c1="#FDE047" c2="#F59E0B" c3="#D97706" prefix="ccrn">
    <path d="M6.5 19L8 9.5l4.2 3.8L14 7.5l1.8 5.8L20 9.5 21.5 19h-15Z" fill="#FFF" />
    <rect x="7" y="19.8" width="14" height="2" rx="1" fill="#FEF08A" />
  </GradTile>
);
