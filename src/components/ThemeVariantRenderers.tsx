import React, { useId } from 'react';
import { KeyboardKey, KeyboardTheme, ThemeVariantId } from '../types/keyboard';
import { getNaturePrismaticRimPalette } from '../utils/themePresetBundles';

export type CapybaraStickerRole = 'shift' | 'backspace' | 'symbol' | 'space' | 'enter';

export const CapybaraStickerSvg: React.FC<{
  role: CapybaraStickerRole;
  className?: string;
}> = ({ role, className = 'w-8 h-8' }) => {
  if (role === 'space') {
    return (
      <svg viewBox="0 0 64 32" className={className} aria-hidden="true">
        <path
          d="M14 23 C14 14, 24 11, 36 12 C47 12, 54 16, 54 22 C54 25, 50 26, 44 26 L18 26 C15 26, 14 24.5, 14 23 Z"
          fill="#BD825B"
          stroke="#4E2F1B"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M12 18 C10 13, 14 8, 21 8 C26 8, 29 12, 28 17 C27 21, 21 23, 15 21 Z"
          fill="#C98E66"
          stroke="#4E2F1B"
          strokeWidth="1.8"
        />
        <ellipse cx="22" cy="8.5" rx="2.6" ry="2" fill="#A66B47" stroke="#4E2F1B" strokeWidth="1.5" />
        <path d="M16 14 Q18 15.5 20 14" fill="none" stroke="#4E2F1B" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="13.5" cy="14.5" r="1.2" fill="#4E2F1B" />
        <path
          d="M25.5 10.5 C26.8 12.2, 26.8 13.8, 25.5 13.8 C24.2 13.8, 24.2 12.2, 25.5 10.5 Z"
          fill="#E0F2FE"
          stroke="#4E2F1B"
          strokeWidth="1"
        />
        <ellipse cx="23" cy="25.5" rx="3" ry="1.8" fill="#A66B47" stroke="#4E2F1B" strokeWidth="1.4" />
        <ellipse cx="44" cy="25.5" rx="3" ry="1.8" fill="#A66B47" stroke="#4E2F1B" strokeWidth="1.4" />
      </svg>
    );
  }

  if (role === 'shift') {
    return (
      <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
        <ellipse cx="22" cy="26" rx="11" ry="11.5" fill="#C98F67" stroke="#4E2F1B" strokeWidth="1.8" />
        <path
          d="M13 17 C12 10, 17 6, 24 6.5 C30 7, 33 11, 31 16 C30 19.5, 22 21, 15 19 Z"
          fill="#D49B72"
          stroke="#4E2F1B"
          strokeWidth="1.8"
        />
        <circle cx="26" cy="7.2" r="2.5" fill="#A66B47" stroke="#4E2F1B" strokeWidth="1.5" />
        <circle cx="16.5" cy="8.5" r="2.2" fill="#A66B47" stroke="#4E2F1B" strokeWidth="1.5" />
        <circle cx="19" cy="12.5" r="1.15" fill="#3B2314" />
        <circle cx="14.5" cy="13.8" r="1.4" fill="#3B2314" />
        <path
          d="M18 20 Q23 22.5 28 20 Q27 25.5 22.5 26 Q18.5 25 18 20 Z"
          fill="#BAE6FD"
          stroke="#4E2F1B"
          strokeWidth="1.3"
        />
        <path d="M30 20 Q35 16 33 13" fill="none" stroke="#4E2F1B" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M30 20 Q35 16 33 13" fill="none" stroke="#C98F67" strokeWidth="1.8" strokeLinecap="round" />
        <ellipse cx="17" cy="36.5" rx="3" ry="2" fill="#9E6542" stroke="#4E2F1B" strokeWidth="1.4" />
        <ellipse cx="27" cy="36.5" rx="3" ry="2" fill="#9E6542" stroke="#4E2F1B" strokeWidth="1.4" />
      </svg>
    );
  }

  if (role === 'backspace') {
    return (
      <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
        <path
          d="M15 12 C13 8, 16 4, 20 5 C21.5 3, 25 3, 26.5 5 C30 4.5, 32 8, 29.5 12 Z"
          fill="#FFFFFF"
          stroke="#4E2F1B"
          strokeWidth="1.5"
        />
        <rect x="16" y="10.5" width="12.5" height="3.2" rx="1" fill="#FFFFFF" stroke="#4E2F1B" strokeWidth="1.4" />
        <ellipse cx="22" cy="28" rx="10.5" ry="9.5" fill="#C98F67" stroke="#4E2F1B" strokeWidth="1.7" />
        <ellipse cx="22" cy="18.5" rx="9" ry="6.8" fill="#D49B72" stroke="#4E2F1B" strokeWidth="1.7" />
        <circle cx="15" cy="14" r="2.1" fill="#A66B47" stroke="#4E2F1B" strokeWidth="1.4" />
        <circle cx="29" cy="14" r="2.1" fill="#A66B47" stroke="#4E2F1B" strokeWidth="1.4" />
        <circle cx="19" cy="17.5" r="1.1" fill="#3B2314" />
        <circle cx="25" cy="17.5" r="1.1" fill="#3B2314" />
        <ellipse cx="22" cy="19.5" rx="1.6" ry="1.1" fill="#4E2F1B" />
        <path d="M16 25 H28 L29.5 35.5 Q22 37.5 14.5 35.5 Z" fill="#FFFDF9" stroke="#4E2F1B" strokeWidth="1.4" />
        <path
          d="M22 33 C20 31.2, 18.5 29.8, 19.6 28.6 C20.4 27.7, 21.6 28.2, 22 29 C22.4 28.2, 23.6 27.7, 24.4 28.6 C25.5 29.8, 24 31.2, 22 33 Z"
          fill="#FDA4AF"
        />
        <line x1="10" y1="22" x2="14" y2="28" stroke="#4E2F1B" strokeWidth="1.8" strokeLinecap="round" />
        <rect
          x="7.5"
          y="18"
          width="4.5"
          height="5"
          rx="1"
          transform="rotate(-24 9.5 20.5)"
          fill="#EF4444"
          stroke="#4E2F1B"
          strokeWidth="1.2"
        />
      </svg>
    );
  }

  if (role === 'symbol') {
    return (
      <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
        <path d="M11.5 20 C11.5 10, 32.5 10, 32.5 20" fill="none" stroke="#60A5FA" strokeWidth="3.2" strokeLinecap="round" />
        <ellipse cx="22" cy="29" rx="10" ry="9" fill="#C98F67" stroke="#4E2F1B" strokeWidth="1.7" />
        <ellipse cx="22" cy="19.5" rx="8.8" ry="6.8" fill="#D49B72" stroke="#4E2F1B" strokeWidth="1.7" />
        <circle cx="22" cy="9.5" r="2.8" fill="#F87171" stroke="#4E2F1B" strokeWidth="1.3" />
        <path d="M22 6.8 L23 5" stroke="#15803D" strokeWidth="1.5" strokeLinecap="round" />
        <rect x="9.5" y="16.5" width="4" height="7" rx="2" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="1.2" />
        <rect x="30.5" y="16.5" width="4" height="7" rx="2" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="1.2" />
        <circle cx="18.8" cy="18.5" r="1.1" fill="#3B2314" />
        <circle cx="25.2" cy="18.5" r="1.1" fill="#3B2314" />
        <ellipse cx="22" cy="21" rx="1.6" ry="1.1" fill="#4E2F1B" />
        <ellipse cx="17.5" cy="37" rx="2.6" ry="1.8" fill="#9E6542" stroke="#4E2F1B" strokeWidth="1.3" />
        <ellipse cx="26.5" cy="37" rx="2.6" ry="1.8" fill="#9E6542" stroke="#4E2F1B" strokeWidth="1.3" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
      <ellipse cx="22" cy="27.5" rx="10.5" ry="9.5" fill="#C98F67" stroke="#4E2F1B" strokeWidth="1.7" />
      <ellipse cx="21" cy="18.5" rx="8.8" ry="6.5" fill="#D49B72" stroke="#4E2F1B" strokeWidth="1.7" />
      <path
        d="M12 14 C14 7, 28 7, 31 14 Q26 11.5 21 13 Q16 11.5 12 14 Z"
        fill="#FDE047"
        stroke="#4E2F1B"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M20.5 8.5 L22 5.5" stroke="#CA8A04" strokeWidth="2" strokeLinecap="round" />
      <circle cx="17.5" cy="17.8" r="1.1" fill="#3B2314" />
      <circle cx="23.5" cy="17.8" r="1.1" fill="#3B2314" />
      <ellipse cx="20" cy="19.8" rx="1.5" ry="1.1" fill="#4E2F1B" />
      <ellipse cx="17" cy="36.5" rx="2.6" ry="1.8" fill="#9E6542" stroke="#4E2F1B" strokeWidth="1.3" />
      <ellipse cx="27" cy="36.5" rx="2.6" ry="1.8" fill="#9E6542" stroke="#4E2F1B" strokeWidth="1.3" />
    </svg>
  );
};

export const SchemeMotifStickerSvg: React.FC<{
  variant: ThemeVariantId;
  role: CapybaraStickerRole;
  className?: string;
}> = ({ variant, role, className = 'w-7 h-7' }) => {
  const uid = useId().replace(/:/g, '');
  if (variant === 'capybara_cream') {
    return <CapybaraStickerSvg role={role} className={className} />;
  }

  if (variant === 'arctic_igloo') {
    if (role === 'space') {
      return (
        <svg viewBox="0 0 64 32" className={className} aria-hidden="true">
          <path d="M4 28 Q20 23 32 27 Q48 23 60 28 L60 32 L4 32 Z" fill="#FFFFFF" />
          <path d="M18 28 C18 14, 46 14, 46 28 Z" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="1.5" />
          <path d="M26 28 C26 20, 38 20, 38 28 Z" fill="#93C5FD" stroke="#60A5FA" strokeWidth="1.2" />
          <path d="M20 21 H44 M23 17 H41" stroke="#BAE6FD" strokeWidth="1" />
        </svg>
      );
    }
    if (role === 'shift') {
      // Snowflake
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <g stroke="#E0F2FE" strokeWidth="2.8" strokeLinecap="round">
            <line x1="20" y1="6" x2="20" y2="34" />
            <line x1="8" y1="13" x2="32" y2="27" />
            <line x1="32" y1="13" x2="8" y2="27" />
          </g>
          <circle cx="20" cy="20" r="5" fill="#BAE6FD" />
          <circle cx="18.3" cy="19.5" r="0.9" fill="#1E3A8A" />
          <circle cx="21.7" cy="19.5" r="0.9" fill="#1E3A8A" />
        </svg>
      );
    }
    if (role === 'backspace') {
      // Snowman
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <circle cx="20" cy="26" r="8.5" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.2" />
          <circle cx="20" cy="14" r="6" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.2" />
          <circle cx="18.2" cy="13" r="0.9" fill="#1E293B" />
          <circle cx="21.8" cy="13" r="0.9" fill="#1E293B" />
          <path d="M20 14.5 L25 15.2 L20 16 Z" fill="#F97316" />
        </svg>
      );
    }
    if (role === 'symbol') {
      // Polar bear
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <circle cx="15" cy="12" r="2.6" fill="#FFFFFF" />
          <circle cx="25" cy="12" r="2.6" fill="#FFFFFF" />
          <ellipse cx="20" cy="26" rx="8" ry="9" fill="#FFFFFF" />
          <circle cx="20" cy="16" r="6.5" fill="#FFFFFF" />
          <circle cx="18" cy="15.5" r="0.9" fill="#1E293B" />
          <circle cx="22" cy="15.5" r="0.9" fill="#1E293B" />
          <ellipse cx="20" cy="17.5" rx="1.6" ry="1.1" fill="#334155" />
        </svg>
      );
    }
    // Penguin
    return (
      <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
        <ellipse cx="20" cy="22" rx="10" ry="12" fill="#334155" />
        <ellipse cx="20" cy="24" rx="7" ry="9" fill="#FFFFFF" />
        <circle cx="17.5" cy="17" r="1" fill="#0F172A" />
        <circle cx="22.5" cy="17" r="1" fill="#0F172A" />
        <polygon points="18,19 22,19 20,21.5" fill="#F59E0B" />
      </svg>
    );
  }

  if (variant === 'purple_lanterns') {
    if (role === 'space') {
      return (
        <svg viewBox="0 0 64 28" className={className} aria-hidden="true">
          <path d="M8 4 Q32 14 56 4" fill="none" stroke="#4E2F1B" strokeWidth="1.4" />
          <polygon points="14,6 19,13 23,8" fill="#10B981" />
          <polygon points="27,9 32,16 36,9" fill="#F59E0B" />
          <polygon points="41,8 45,14 50,6" fill="#10B981" />
          <rect x="20" y="12" width="4" height="8" rx="1.5" fill="#FDE047" stroke="#92400E" strokeWidth="1" />
          <rect x="40" y="12" width="4" height="8" rx="1.5" fill="#FDE047" stroke="#92400E" strokeWidth="1" />
        </svg>
      );
    }
    if (role === 'symbol') {
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <path d="M22 9 A7 7 0 1 0 28 20 A5.5 5.5 0 1 1 22 9 Z" fill="#FDE047" />
          <ellipse cx="18" cy="24" rx="9" ry="5" fill="#14B8A6" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
        <rect x="10" y="13" width="16" height="14" rx="3" fill="#FDE68A" stroke="#78350F" strokeWidth="1.3" />
        <path d="M12 13 L18 7 L24 13 Z" fill="#F59E0B" stroke="#78350F" strokeWidth="1.2" />
      </svg>
    );
  }

  if (variant === 'pine_holiday' || variant === 'holly_gloss' || variant === 'velvet_berry') {
    if (role === 'space') {
      if (variant === 'pine_holiday') {
        return (
          <svg viewBox="0 0 64 28" className={className} aria-hidden="true">
            <path d="M6 6 Q32 10 58 6" fill="none" stroke="#1E3529" strokeWidth="1.5" />
            <path d="M15 8 V17 Q15 21 19 20 H21 V15 H18 V8 Z" fill="#EF4444" stroke="#1E3529" strokeWidth="1.1" />
            <path d="M29 9 V18 Q29 22 33 21 H35 V16 H32 V9 Z" fill="#F59E0B" stroke="#1E3529" strokeWidth="1.1" />
            <path d="M43 8 V17 Q43 21 47 20 H49 V15 H46 V8 Z" fill="#10B981" stroke="#1E3529" strokeWidth="1.1" />
          </svg>
        );
      }
      return (
        <span className="text-[11px] font-bold tracking-tight">
          {variant === 'holly_gloss' ? 'Ho Ho Ho!' : 'Merry Holiday'}
        </span>
      );
    }
    if (role === 'shift') {
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <circle cx="18" cy="19" r="8" fill="#FDBA74" />
          <path d="M10 17 Q18 6 26 17 Z" fill="#DC2626" />
          <circle cx="26" cy="13" r="2.2" fill="#FFFFFF" />
          <path d="M12 21 Q18 29 24 21 Z" fill="#FFFFFF" />
        </svg>
      );
    }
    if (role === 'backspace') {
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <path d="M18 9 C13 9, 10 15, 11 22 H25 C26 15, 23 9, 18 9 Z" fill="#FACC15" stroke="#854D0E" strokeWidth="1.2" />
          <circle cx="18" cy="24" r="2.2" fill="#CA8A04" />
          <path d="M14 9 L18 12 L22 9" fill="none" stroke="#EF4444" strokeWidth="2" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
        <polygon points="18,7 10,24 26,24" fill="#16A34A" />
        <rect x="16" y="24" width="4" height="5" fill="#78350F" />
        <circle cx="18" cy="7" r="2" fill="#FACC15" />
      </svg>
    );
  }

  if (variant === 'strawberry_bear') {
    if (role === 'space') {
      return (
        <svg viewBox="0 0 64 28" className={className} aria-hidden="true">
          <circle cx="20" cy="12" r="4" fill="#EC4899" />
          <circle cx="44" cy="12" r="4" fill="#EC4899" />
          <ellipse cx="32" cy="19" rx="14" ry="11" fill="#F43F5E" />
          <ellipse cx="32" cy="22" rx="7" ry="5" fill="#FFE4E6" />
          <ellipse cx="32" cy="20" rx="3" ry="2" fill="#9F1239" />
          <circle cx="26" cy="15" r="1.4" fill="#1F2937" />
          <circle cx="38" cy="15" r="1.4" fill="#1F2937" />
        </svg>
      );
    }
    return null;
  }

  if (variant === 'gingerbread_stitch') {
    if (role === 'space') {
      return <span className="text-[11px] font-bold tracking-tight text-amber-50">Cozy Gingerbread</span>;
    }
    if (role === 'shift') {
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <circle cx="18" cy="11" r="5" fill="#B45309" />
          <rect x="13" y="16" width="10" height="12" rx="3" fill="#B45309" />
          <circle cx="16.5" cy="10.5" r="0.9" fill="#FFFFFF" />
          <circle cx="19.5" cy="10.5" r="0.9" fill="#FFFFFF" />
          <circle cx="18" cy="20" r="1.1" fill="#EF4444" />
        </svg>
      );
    }
    return null;
  }

  if (variant === 'cyber_christmas') {
    if (role === 'space') {
      return <span className="text-[11px] font-bold tracking-wide text-pink-200">Cyber Holiday</span>;
    }
    if (role === 'shift') {
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <circle cx="18" cy="18" r="8" fill="none" stroke="#EC4899" strokeWidth="1.8" />
          <path d="M12 15 Q18 7 24 15" fill="none" stroke="#22D3EE" strokeWidth="1.8" />
          <circle cx="16" cy="18" r="1" fill="#22D3EE" />
          <circle cx="20" cy="18" r="1" fill="#22D3EE" />
        </svg>
      );
    }
    if (role === 'enter') {
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <g stroke="#22D3EE" strokeWidth="1.8" strokeLinecap="round">
            <line x1="18" y1="8" x2="18" y2="28" />
            <line x1="9" y1="13" x2="27" y2="23" />
            <line x1="27" y1="13" x2="9" y2="23" />
          </g>
          <circle cx="18" cy="18" r="3" fill="none" stroke="#EC4899" strokeWidth="1.5" />
        </svg>
      );
    }
    return null;
  }

  if (variant === 'tropical_beach') {
    if (role === 'space') {
      return (
        <svg viewBox="0 0 64 28" className={className} aria-hidden="true">
          <rect x="0" y="0" width="64" height="16" fill="#38BDF8" />
          <rect x="0" y="16" width="64" height="5" fill="#0284C7" />
          <rect x="0" y="21" width="64" height="7" fill="#FDE68A" />
          <circle cx="50" cy="8" r="3.5" fill="#FACC15" />
          <path d="M12 24 Q14 14 13 9" stroke="#78350F" strokeWidth="2.2" fill="none" />
          <path d="M13 9 Q7 7 5 11 M13 9 Q18 6 21 10 M13 9 Q14 4 17 5" stroke="#16A34A" strokeWidth="2" fill="none" />
        </svg>
      );
    }
    return null;
  }

  if (variant === 'lucky_crimson') {
    if (role === 'space') {
      return <span className="text-[11px] font-bold text-amber-950">★ Lucky Gold ★</span>;
    }
    return (
      <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
        <circle cx="18" cy="18" r="9" fill="#FACC15" stroke="#92400E" strokeWidth="1.4" />
        <rect x="15" y="15" width="6" height="6" fill="#B91C1C" />
      </svg>
    );
  }

  if (variant === 'daisy_meadow') {
    if (role === 'space') {
      return (
        <svg viewBox="0 0 64 28" className={className} aria-hidden="true">
          <path d="M10 22 Q16 10 26 14 Q20 22 10 22 Z" fill="#2E6F5E" />
          <path d="M10 22 Q10 11 18 7 Q20 15 10 22 Z" fill="#1E5245" />
        </svg>
      );
    }
    if (role === 'enter') {
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <path d="M8 26 Q18 14 28 10 Q24 24 8 26 Z" fill="#2E6F5E" />
          <path d="M10 25 Q12 13 20 8 Q20 19 10 25 Z" fill="#43967D" />
        </svg>
      );
    }
    return null;
  }

  if (variant === 'mint_cocoa') {
    if (role === 'space') {
      return <span className="text-[11px] font-bold tracking-wide text-white">★ MERRY ★</span>;
    }
    return (
      <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
        <rect x="11" y="14" width="14" height="12" rx="3" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.2" />
        <path d="M25 16 H27.5 A2 2 0 0 1 27.5 22 H25" fill="none" stroke="#DC2626" strokeWidth="2" />
        <ellipse cx="18" cy="14" rx="6" ry="2.2" fill="#FFFBEB" />
      </svg>
    );
  }

  if (variant === 'plaid_cozy') {
    if (role === 'space') {
      return <span className="text-[11px] font-bold italic text-white">Cozy Vibes</span>;
    }
    return (
      <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
        <rect x="10" y="13" width="16" height="14" rx="2.5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1" />
        <line x1="18" y1="13" x2="18" y2="27" stroke="#FACC15" strokeWidth="2.2" />
        <line x1="10" y1="20" x2="26" y2="20" stroke="#FACC15" strokeWidth="2.2" />
      </svg>
    );
  }

  if (variant === 'neon_xmas' || variant === 'evergreen_neon') {
    if (role === 'space') {
      return (
        <span className={`text-[11px] font-bold tracking-wide ${variant === 'neon_xmas' ? 'text-white' : 'text-emerald-200'}`}>
          {variant === 'neon_xmas' ? 'Merry Xmas' : 'Merry Christmas'}
        </span>
      );
    }
    if (role === 'shift') {
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <path d="M10 23 Q18 8 26 23 Z" fill="none" stroke={variant === 'neon_xmas' ? '#EC4899' : '#22C55E'} strokeWidth="2" />
          <circle cx="26" cy="21" r="2.2" fill="#FACC15" />
        </svg>
      );
    }
    if (role === 'enter') {
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <polygon points="18,7 21,14 28,15 23,20 24,27 18,24 12,27 13,20 8,15 15,14" fill="none" stroke="#FACC15" strokeWidth="1.8" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
        <polygon points="18,8 10,26 26,26" fill="none" stroke="#22C55E" strokeWidth="2" />
      </svg>
    );
  }

  if (variant === 'omnom_frog') {
    if (role === 'space') {
      return (
        <svg viewBox="0 0 64 28" className={className} aria-hidden="true">
          <circle cx="32" cy="16" r="10" fill="#84CC16" stroke="#1F2937" strokeWidth="1.6" />
          <circle cx="28" cy="13" r="3" fill="#FFFFFF" stroke="#1F2937" strokeWidth="1.2" />
          <circle cx="36" cy="13" r="3" fill="#FFFFFF" stroke="#1F2937" strokeWidth="1.2" />
          <circle cx="28.5" cy="13" r="1.2" fill="#111827" />
          <circle cx="35.5" cy="13" r="1.2" fill="#111827" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
        <circle cx="18" cy="20" r="10" fill="#84CC16" stroke="#1F2937" strokeWidth="1.5" />
        <circle cx="14.5" cy="16" r="3" fill="#FFFFFF" stroke="#1F2937" strokeWidth="1.2" />
        <circle cx="21.5" cy="16" r="3" fill="#FFFFFF" stroke="#1F2937" strokeWidth="1.2" />
        <circle cx="15" cy="16" r="1.1" fill="#111827" />
        <circle cx="21" cy="16" r="1.1" fill="#111827" />
      </svg>
    );
  }

  if (variant === 'monster_pearl') {
    if (role === 'space') {
      return (
        <svg viewBox="0 0 64 28" className={className} aria-hidden="true">
          <circle cx="32" cy="15" r="10" fill="#84CC16" stroke="#365314" strokeWidth="1.4" />
          <circle cx="32" cy="13" r="4.5" fill="#FFFFFF" />
          <circle cx="32" cy="13" r="2.2" fill="#0F766E" />
          <circle cx="16" cy="17" r="7" fill="#06B6D4" />
          <circle cx="48" cy="17" r="7" fill="#A855F7" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
        <circle cx="18" cy="19" r="9.5" fill={role === 'shift' ? '#38BDF8' : '#84CC16'} stroke="#1E293B" strokeWidth="1.3" />
        <circle cx="18" cy="17" r="3.5" fill="#FFFFFF" />
        <circle cx="18" cy="17" r="1.6" fill="#0F172A" />
      </svg>
    );
  }

  if (variant === 'lime_citrus') {
    if (role === 'space') {
      return (
        <svg viewBox="0 0 64 28" className={className} aria-hidden="true">
          <ellipse cx="32" cy="16" rx="6" ry="9" fill="#22C55E" />
          <circle cx="33" cy="10" r="4.5" fill="#4ADE80" />
          <polygon points="36,9 40,10.5 36,12" fill="#F97316" />
          <circle cx="34.5" cy="9.5" r="1" fill="#111827" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
        <circle cx="18" cy="18" r="10.5" fill="#84CC16" stroke="#FFFFFF" strokeWidth="1.6" />
        <circle cx="18" cy="18" r="7.5" fill="#ECFCCB" />
        <circle cx="18" cy="18" r="1.8" fill="#84CC16" />
      </svg>
    );
  }

  if (variant === 'deep_space') {
    if (role === 'space') {
      return (
        <svg viewBox="0 0 64 28" className={className} aria-hidden="true">
          <ellipse cx="32" cy="14" rx="22" ry="4" fill="none" stroke="#FDE68A" strokeWidth="1.6" />
          <circle cx="32" cy="14" r="6" fill="#090D16" stroke="#F59E0B" strokeWidth="1.4" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
        <circle cx="18" cy="18" r="7" fill="#C4B5FD" stroke="#FFFFFF" strokeWidth="1.4" />
        <ellipse cx="18" cy="18" rx="13" ry="4" fill="none" stroke="#93C5FD" strokeWidth="1.5" transform="rotate(-18 18 18)" />
      </svg>
    );
  }

  if (variant === 'kpop_scrapbook') {
    if (role === 'space') {
      return <span className="text-[11px] font-bold tracking-tight text-pink-500">My K-POP Note</span>;
    }
    return (
      <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
        <polygon points="18,8 21,15 28,15 22,19 24,26 18,22 12,26 14,19 8,15 15,15" fill="#F9A8D4" stroke="#FFFFFF" strokeWidth="1.4" />
      </svg>
    );
  }

  if (variant === 'kpop_galaxy') {
    if (role === 'space') {
      return <span className="text-[11px] font-bold tracking-wide text-indigo-100">Galaxy K-POP</span>;
    }
    return (
      <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
        <path d="M22 10 A7 7 0 1 0 27 22 A5.5 5.5 0 1 1 22 10 Z" fill="#C4B5FD" />
      </svg>
    );
  }

  if (variant === 'kpop_dream') {
    if (role === 'space') {
      return <span className="text-[11px] font-bold tracking-wide text-purple-900">Dream K-POP</span>;
    }
    return (
      <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
        <path d="M18 25 C12 20, 9 15, 13 12 C15.5 10, 18 12, 18 14 C18 12, 20.5 10, 23 12 C27 15, 24 20, 18 25 Z" fill="#C084FC" />
      </svg>
    );
  }

  if (variant === 'kpop_sunny') {
    if (role === 'space') {
      return <span className="text-[11px] font-bold tracking-wide text-amber-800">Sunny K-POP</span>;
    }
    return (
      <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
        <circle cx="18" cy="18" r="7" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.2" />
      </svg>
    );
  }

  if (variant === 'rose_hearts') {
    if (role === 'space') {
      return (
        <svg viewBox="0 0 64 28" className={className} aria-hidden="true">
          <path d="M18 18 C15 15, 13 12, 16 10 C17.5 9, 18 10.5, 18 11 C18 10.5, 18.5 9, 20 10 C23 12, 21 15, 18 18 Z" fill="#FB7185" />
          <path d="M34 21 C29 17, 26 13, 30 10 C32 8.5, 34 10.5, 34 11.5 C34 10.5, 36 8.5, 38 10 C42 13, 39 17, 34 21 Z" fill="#E11D48" />
          <path d="M49 17 C46 14, 45 11, 47.5 9.5 C48.8 8.8, 49 10, 49 10.5 C49 10, 49.2 8.8, 50.5 9.5 C53 11, 52 14, 49 17 Z" fill="#FDA4AF" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
        <path d="M18 25 C12 20, 9 15, 13 12 C15.5 10, 18 12, 18 14 C18 12, 20.5 10, 23 12 C27 15, 24 20, 18 25 Z" fill="#BE123C" />
      </svg>
    );
  }

  if (variant === 'nature_dewdrop_crystal') {
    if (role === 'space') {
      return (
        <svg
          viewBox="0 0 240 44"
          preserveAspectRatio="xMidYMid slice"
          className={className}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`ndc-sp-sky-${uid}`} x1="0%" y1="0%" x2="100%" y2="85%">
              <stop offset="0%" stopColor="#93C5FD" />
              <stop offset="28%" stopColor="#E9D5FF" />
              <stop offset="52%" stopColor="#FBCFE8" />
              <stop offset="76%" stopColor="#FEF08A" />
              <stop offset="100%" stopColor="#BBF7D0" />
            </linearGradient>
            <radialGradient id={`ndc-sp-sun-${uid}`} cx="62%" cy="68%" r="38%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
              <stop offset="45%" stopColor="#FEF08A" stopOpacity="0.68" />
              <stop offset="100%" stopColor="#FDE047" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`ndc-sp-word-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1D4ED8" />
              <stop offset="65%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
          </defs>
          <rect width="240" height="44" fill={`url(#ndc-sp-sky-${uid})`} />
          <rect width="240" height="44" fill={`url(#ndc-sp-sun-${uid})`} />
          {/* Left blue forest silhouette */}
          <path
            d="M0 44 L0 24 Q10 16 18 25 Q26 14 36 26 Q46 19 56 30 Q66 26 76 38 L88 44 Z"
            fill="#3B82F6"
            fillOpacity="0.6"
          />
          <path
            d="M0 44 L0 30 Q8 22 16 30 Q24 20 33 31 Q42 24 51 35 L66 44 Z"
            fill="#1D4ED8"
            fillOpacity="0.72"
          />
          {/* Right sunlit green tree silhouettes */}
          <path
            d="M156 44 Q168 31 178 34 Q188 20 201 27 Q213 14 226 23 Q234 17 240 25 L240 44 Z"
            fill="#4ADE80"
            fillOpacity="0.82"
          />
          <path
            d="M172 44 Q185 33 196 35 Q208 23 220 30 Q230 21 240 29 L240 44 Z"
            fill="#16A34A"
            fillOpacity="0.85"
          />
          {/* Top glass sheen */}
          <rect x="4" y="2" width="232" height="10" rx="5" fill="#FFFFFF" fillOpacity="0.38" />
          {/* Centered — TalGol — / Keyboard */}
          <line x1="68" y1="16" x2="84" y2="16" stroke="#1E3A8A" strokeOpacity="0.7" strokeWidth="1.3" strokeLinecap="round" />
          <line x1="156" y1="16" x2="172" y2="16" stroke="#1E3A8A" strokeOpacity="0.7" strokeWidth="1.3" strokeLinecap="round" />
          <text
            x="120"
            y="21"
            textAnchor="middle"
            fill={`url(#ndc-sp-word-${uid})`}
            fontSize="15.5"
            fontWeight="800"
            fontStyle="italic"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            TalGol
          </text>
          <text
            x="120"
            y="34.5"
            textAnchor="middle"
            fill="#0F172A"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            Keyboard
          </text>
        </svg>
      );
    }
    return null;
  }

  return null;
};

// Symmetrical RGB neon spectrum matching Screenshot 2
const NEON_STOPS: Array<{ pos: number; hex: string }> = [
  { pos: 0.0, hex: '#4F46E5' },
  { pos: 0.14, hex: '#10B981' },
  { pos: 0.34, hex: '#22C55E' },
  { pos: 0.5, hex: '#EAB308' },
  { pos: 0.66, hex: '#22C55E' },
  { pos: 0.84, hex: '#06B6D4' },
  { pos: 1.0, hex: '#6366F1' },
];

function lerpHexColor(hexA: string, hexB: string, t: number): string {
  const a = parseInt(hexA.slice(1), 16);
  const b = parseInt(hexB.slice(1), 16);
  const ar = (a >> 16) & 255;
  const ag = (a >> 8) & 255;
  const ab = a & 255;
  const br = (b >> 16) & 255;
  const bg = (b >> 8) & 255;
  const bb = b & 255;
  const r = Math.round(ar + (br - ar) * t);
  const g = Math.round(ag + (bg - ag) * t);
  const bl = Math.round(ab + (bb - ab) * t);
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${bl
    .toString(16)
    .padStart(2, '0')}`;
}

export function sampleNeonSpectrum(tRaw: number): string {
  const t = Math.max(0, Math.min(1, tRaw));
  for (let i = 0; i < NEON_STOPS.length - 1; i++) {
    const cur = NEON_STOPS[i];
    const next = NEON_STOPS[i + 1];
    if (t >= cur.pos && t <= next.pos) {
      const localT = (t - cur.pos) / Math.max(0.0001, next.pos - cur.pos);
      return lerpHexColor(cur.hex, next.hex, localT);
    }
  }
  return NEON_STOPS[NEON_STOPS.length - 1].hex;
}

export interface ThemeVariantKeyOverride {
  stylePatch: React.CSSProperties;
  stickerVariant?: ThemeVariantId;
  stickerRole?: CapybaraStickerRole;
  isNeonSpacebar?: boolean;
}

export function getThemeVariantKeyOverride(
  theme: KeyboardTheme,
  key: KeyboardKey,
  rowIdx: number,
  keyIdx: number,
  rowLen: number,
  hasCustomKeyImage: boolean,
  isShiftOn: boolean
): ThemeVariantKeyOverride | null {
  if (!theme.themeVariant || theme.disableVariantStickers) {
    return null;
  }

  const isTopDigit =
    key.id.startsWith('numrow-') ||
    (rowIdx === 0 && /^[0-9০-৯]$/.test((key.label || key.singlePress || '').trim()));

  const variant = theme.themeVariant;

  if (variant === 'capybara_cream') {
    if (key.role === 'space') {
      return {
        stylePatch: {
          backgroundColor: theme.specialKeyBgColor || '#CE976E',
          color: theme.specialKeyTextColor || '#FFFFFF',
          border: `1.5px solid ${theme.keyStyle.borderColor || '#855A3C'}`,
          boxShadow: '0 2px 3px rgba(120, 80, 48, 0.22), 0 2px 0 #A8724B',
        },
        stickerVariant: 'capybara_cream',
        stickerRole: 'space',
      };
    }

    if (
      key.role === 'shift' ||
      key.role === 'backspace' ||
      key.role === 'symbol' ||
      key.role === 'enter'
    ) {
      return {
        stylePatch: {
          backgroundColor: isShiftOn ? 'rgba(206, 151, 110, 0.35)' : 'transparent',
          backgroundImage: 'none',
          border: isShiftOn ? '1.5px solid #855A3C' : 'none',
          boxShadow: 'none',
          color: '#4E2F1B',
        },
        stickerVariant: 'capybara_cream',
        stickerRole: key.role,
      };
    }

    if (isTopDigit) {
      return {
        stylePatch: {
          backgroundColor: theme.specialKeyBgColor || '#CE976E',
          color: theme.specialKeyTextColor || '#FFFFFF',
          border: `1.5px solid ${theme.keyStyle.borderColor || '#855A3C'}`,
          boxShadow: '0 2px 3px rgba(120, 80, 48, 0.22), 0 2px 0 #A8724B',
        },
      };
    }
    return null;
  }

  if (variant === 'neon_rgb_edge' && !hasCustomKeyImage) {
    const safeLen = Math.max(1, rowLen);
    const startT = keyIdx / safeLen;
    const endT = (keyIdx + 1) / safeLen;
    const midT = (startT + endT) / 2;

    const leftColor = sampleNeonSpectrum(startT);
    const midColor = sampleNeonSpectrum(midT);
    const rightColor = sampleNeonSpectrum(endT);

    const bottomOuterPink = rowIdx >= 3 && (keyIdx === 0 || keyIdx === safeLen - 1);
    const edgeA = bottomOuterPink && keyIdx === 0 ? '#C026D3' : leftColor;
    const edgeB = bottomOuterPink && keyIdx === safeLen - 1 ? '#A855F7' : rightColor;

    const borderGradient =
      key.role === 'space'
        ? 'linear-gradient(90deg, #06B6D4 0%, #10B981 30%, #84CC16 52%, #10B981 74%, #3B82F6 100%)'
        : `linear-gradient(115deg, ${edgeA} 0%, ${midColor} 50%, ${edgeB} 100%)`;

    return {
      stylePatch: {
        backgroundColor: '#09090D',
        color: isShiftOn ? '#38BDF8' : '#FFFFFF',
        border: '2px solid transparent',
        backgroundImage: `linear-gradient(#09090D, #09090D), ${borderGradient}`,
        backgroundOrigin: 'border-box',
        backgroundClip: 'padding-box, border-box',
        boxShadow: `0 0 8px ${midColor}66, inset 0 0 5px ${midColor}24`,
      },
      isNeonSpacebar: key.role === 'space',
    };
  }

  if (variant === 'cyber_christmas' && !hasCustomKeyImage) {
    const isCornerSpecial =
      key.role === 'shift' || key.role === 'backspace' || key.role === 'symbol' || key.role === 'enter';
    const isSpace = key.role === 'space';
    const ring = isSpace ? '#EC4899' : isCornerSpecial ? '#F43F5E' : '#22D3EE';
    const stickerRole =
      isSpace ? 'space' : key.role === 'shift' ? 'shift' : key.role === 'enter' ? 'enter' : undefined;
    return {
      stylePatch: {
        backgroundColor: isSpace ? '#4A154B' : isCornerSpecial ? '#101226' : theme.keyStyle.backgroundColor,
        color: '#FFFFFF',
        border: `1.5px solid ${ring}`,
        boxShadow: `0 0 8px ${ring}70, inset 0 0 6px ${ring}28`,
      },
      stickerVariant: stickerRole ? 'cyber_christmas' : undefined,
      stickerRole,
    };
  }

  // Number Row highlight across schemes that color top number pills differently from white letter keys
  if (
    isTopDigit &&
    (variant === 'arctic_igloo' ||
      variant === 'purple_lanterns' ||
      variant === 'strawberry_bear' ||
      variant === 'pine_holiday' ||
      variant === 'lavender_sky' ||
      variant === 'pastel_stitch' ||
      variant === 'lucky_crimson' ||
      variant === 'tropical_beach' ||
      variant === 'sunset_slate' ||
      variant === 'daisy_meadow' ||
      variant === 'mint_cocoa' ||
      variant === 'neon_xmas' ||
      variant === 'evergreen_neon' ||
      variant === 'lime_citrus' ||
      variant === 'demon_magenta')
  ) {
    const numColors: Record<string, { bg: string; fg: string; border: string; shadow?: string }> = {
      arctic_igloo: { bg: '#63B3F2', fg: '#FFFFFF', border: '1px solid rgba(255,255,255,0.35)' },
      purple_lanterns: { bg: 'rgba(124, 77, 189, 0.82)', fg: '#FFFFFF', border: '1.5px solid rgba(255,255,255,0.75)' },
      strawberry_bear: { bg: '#F4729E', fg: '#4A1525', border: '1.5px solid rgba(255,255,255,0.85)' },
      pine_holiday: { bg: '#8DAE7F', fg: '#FFFFFF', border: '1px solid rgba(255,255,255,0.25)' },
      lavender_sky: { bg: 'rgba(124, 96, 214, 0.76)', fg: '#FFFFFF', border: '1.5px solid rgba(255,255,255,0.78)' },
      pastel_stitch: { bg: '#DFB2F4', fg: '#FFFFFF', border: '1.5px solid #FFFFFF' },
      lucky_crimson: { bg: '#F59E0B', fg: '#FFFFFF', border: '1px solid rgba(254, 240, 138, 0.5)' },
      tropical_beach: { bg: '#8B5A2B', fg: '#FFFFFF', border: '1.5px solid #5C3A1B' },
      sunset_slate: { bg: 'rgba(88, 108, 102, 0.76)', fg: '#FFFFFF', border: '1.5px solid rgba(255,255,255,0.78)' },
      daisy_meadow: { bg: '#FFE082', fg: '#2D3134', border: '1.5px solid #FFFFFF' },
      mint_cocoa: { bg: '#C94A52', fg: '#FFFFFF', border: '1px solid rgba(255,255,255,0.4)' },
      neon_xmas: {
        bg: 'rgba(18, 22, 54, 0.88)',
        fg: '#FFFFFF',
        border: '1.5px solid #38BDF8',
        shadow: '0 0 8px rgba(56, 189, 248, 0.65)',
      },
      evergreen_neon: {
        bg: 'rgba(38, 12, 16, 0.85)',
        fg: '#FFFFFF',
        border: '1.5px solid #EF4444',
        shadow: '0 0 8px rgba(239, 68, 68, 0.65)',
      },
      lime_citrus: { bg: '#7EC318', fg: '#FFFFFF', border: '1.5px solid rgba(255,255,255,0.85)' },
      demon_magenta: { bg: '#E600D6', fg: '#FFFFFF', border: '1.5px solid #FFFFFF' },
    };
    const cfg = numColors[variant];
    if (cfg) {
      return {
        stylePatch: {
          backgroundColor: cfg.bg,
          color: cfg.fg,
          border: cfg.border,
          ...(cfg.shadow ? { boxShadow: cfg.shadow } : {}),
        },
      };
    }
  }

  // Spacebar / Special Sticker Keys for thematic schemes
  if (key.role === 'space') {
    if (variant === 'arctic_igloo') {
      return {
        stylePatch: { backgroundColor: '#63B3F2', color: '#FFFFFF' },
        stickerVariant: 'arctic_igloo',
        stickerRole: 'space',
      };
    }
    if (variant === 'purple_lanterns') {
      return {
        stylePatch: { backgroundColor: '#F47C98', color: '#FFFFFF' },
        stickerVariant: 'purple_lanterns',
        stickerRole: 'space',
      };
    }
    if (variant === 'strawberry_bear') {
      return {
        stylePatch: { backgroundColor: '#FAD4E1', color: '#9D174D', border: '1.5px solid #FFFFFF' },
        stickerVariant: 'strawberry_bear',
        stickerRole: 'space',
      };
    }
    if (variant === 'pine_holiday') {
      return {
        stylePatch: { backgroundColor: '#8DAE7F', color: '#FFFFFF' },
        stickerVariant: 'pine_holiday',
        stickerRole: 'space',
      };
    }
    if (variant === 'holly_gloss') {
      return {
        stylePatch: {
          backgroundColor: '#FACC15',
          color: '#14532D',
          boxShadow: '0 3px 0 #CA8A04, inset 0 1px 0 rgba(255,255,255,0.6)',
        },
        stickerVariant: 'holly_gloss',
        stickerRole: 'space',
      };
    }
    if (variant === 'velvet_berry') {
      return {
        stylePatch: {
          backgroundColor: '#FFF1F2',
          color: '#BE123C',
          boxShadow: '0 2px 0 #FDA4AF',
        },
        stickerVariant: 'velvet_berry',
        stickerRole: 'space',
      };
    }
    if (variant === 'gingerbread_stitch') {
      return {
        stylePatch: {
          backgroundColor: '#6B3E1E',
          color: '#FFFBEB',
          border: '1.5px dashed rgba(255,255,255,0.85)',
        },
        stickerVariant: 'gingerbread_stitch',
        stickerRole: 'space',
      };
    }
    if (variant === 'tropical_beach') {
      return {
        stylePatch: {
          backgroundColor: '#38BDF8',
          color: '#4E2F1B',
          border: '2px solid #784824',
        },
        stickerVariant: 'tropical_beach',
        stickerRole: 'space',
      };
    }
    if (variant === 'lucky_crimson') {
      return {
        stylePatch: { backgroundColor: '#F59E0B', color: '#451A03' },
        stickerVariant: 'lucky_crimson',
        stickerRole: 'space',
      };
    }
    if (variant === 'daisy_meadow') {
      return {
        stylePatch: { backgroundColor: '#FFD866', color: '#1E5245', border: '1.5px solid #FFFFFF' },
        stickerVariant: 'daisy_meadow',
        stickerRole: 'space',
      };
    }
    if (variant === 'mint_cocoa') {
      return {
        stylePatch: { backgroundColor: '#C94A52', color: '#FFFFFF' },
        stickerVariant: 'mint_cocoa',
        stickerRole: 'space',
      };
    }
    if (variant === 'plaid_cozy') {
      return {
        stylePatch: {
          backgroundColor: '#166534',
          color: '#FFFFFF',
          border: '1.5px solid #14532D',
          boxShadow: '0 3px 0 #052E16',
        },
        stickerVariant: 'plaid_cozy',
        stickerRole: 'space',
      };
    }
    if (variant === 'neon_xmas') {
      return {
        stylePatch: {
          backgroundColor: '#A855F7',
          backgroundImage: 'linear-gradient(90deg, #EC4899 0%, #8B5CF6 100%)',
          color: '#FFFFFF',
          border: '1.5px solid #F9A8D4',
          boxShadow: '0 0 10px rgba(236, 72, 153, 0.55)',
        },
        stickerVariant: 'neon_xmas',
        stickerRole: 'space',
      };
    }
    if (variant === 'evergreen_neon') {
      return {
        stylePatch: {
          backgroundColor: '#06321B',
          color: '#ECFDF5',
          border: '1.5px solid #22C55E',
          boxShadow: '0 0 9px rgba(34, 197, 94, 0.55)',
        },
        stickerVariant: 'evergreen_neon',
        stickerRole: 'space',
      };
    }
    if (variant === 'omnom_frog') {
      return {
        stylePatch: {
          backgroundColor: '#ECFCCB',
          color: '#1A2E05',
          border: '1.5px solid #FFFFFF',
        },
        stickerVariant: 'omnom_frog',
        stickerRole: 'space',
      };
    }
    if (variant === 'monster_pearl') {
      return {
        stylePatch: {
          backgroundColor: '#1E293B',
          color: '#FFFFFF',
          border: '1.5px solid #E2E8F0',
        },
        stickerVariant: 'monster_pearl',
        stickerRole: 'space',
      };
    }
    if (variant === 'lime_citrus') {
      return {
        stylePatch: { backgroundColor: '#7EC318', color: '#FFFFFF', border: '1.5px solid #FFFFFF' },
        stickerVariant: 'lime_citrus',
        stickerRole: 'space',
      };
    }
    if (variant === 'demon_magenta') {
      return {
        stylePatch: {
          backgroundColor: '#9D174D',
          backgroundImage: 'linear-gradient(90deg, #F59E0B 0%, #EC4899 55%, #7C3AED 100%)',
          color: '#FFFFFF',
          border: '1.5px solid #FFFFFF',
        },
      };
    }
    if (variant === 'deep_space') {
      return {
        stylePatch: {
          backgroundColor: '#070B1E',
          color: '#FDE68A',
          border: '1.5px solid rgba(96, 165, 250, 0.78)',
        },
        stickerVariant: 'deep_space',
        stickerRole: 'space',
      };
    }
    if (variant === 'kpop_scrapbook' || variant === 'kpop_galaxy' || variant === 'kpop_dream' || variant === 'kpop_sunny') {
      return {
        stylePatch: {
          backgroundColor: variant === 'kpop_galaxy' ? '#3B0764' : undefined,
        },
        stickerVariant: variant,
        stickerRole: 'space',
      };
    }
    if (variant === 'rose_hearts') {
      return {
        stylePatch: {
          backgroundColor: '#FFF1F2',
          color: '#BE123C',
          border: '1.5px solid #FFFFFF',
        },
        stickerVariant: 'rose_hearts',
        stickerRole: 'space',
      };
    }
  }

  // Corner stickers (Shift, Backspace, Symbol, Enter)
  if (
    key.role === 'shift' ||
    key.role === 'backspace' ||
    key.role === 'symbol' ||
    key.role === 'enter'
  ) {
    if (variant === 'arctic_igloo') {
      return {
        stylePatch: {
          backgroundColor: isShiftOn ? 'rgba(99, 179, 242, 0.35)' : 'transparent',
          backgroundImage: 'none',
          border: 'none',
          boxShadow: 'none',
        },
        stickerVariant: 'arctic_igloo',
        stickerRole: key.role,
      };
    }
    if (variant === 'purple_lanterns') {
      return {
        stylePatch: {
          backgroundColor: isShiftOn ? theme.accentColor : theme.specialKeyBgColor,
          color: '#FFFFFF',
        },
        stickerVariant: 'purple_lanterns',
        stickerRole: key.role,
      };
    }
    if (variant === 'pine_holiday') {
      return {
        stylePatch: {
          backgroundColor: isShiftOn ? theme.accentColor : '#8DAE7F',
          color: '#FFFFFF',
        },
        stickerVariant: 'pine_holiday',
        stickerRole: key.role,
      };
    }
    if (variant === 'holly_gloss' || variant === 'velvet_berry') {
      const cornerBg = variant === 'holly_gloss' ? '#C81E2B' : '#1E6B3A';
      return {
        stylePatch: {
          backgroundColor: isShiftOn ? theme.accentColor : cornerBg,
          color: '#FFFFFF',
        },
        stickerVariant: variant,
        stickerRole: key.role,
      };
    }
    if (variant === 'gingerbread_stitch') {
      return {
        stylePatch: {
          backgroundColor: '#FFFBEB',
          color: '#78350F',
          border: '1.5px solid #B45309',
        },
        stickerVariant: key.role === 'shift' ? 'gingerbread_stitch' : undefined,
        stickerRole: key.role === 'shift' ? 'shift' : undefined,
      };
    }
    if (variant === 'tropical_beach' && (key.role === 'symbol' || key.role === 'enter')) {
      return {
        stylePatch: {
          backgroundColor: '#8B5A2B',
          color: '#FFFFFF',
          border: '1.5px solid #5C3A1B',
        },
      };
    }
    if (variant === 'lucky_crimson') {
      return {
        stylePatch: {
          backgroundColor: '#F59E0B',
          color: '#451A03',
        },
        stickerVariant: 'lucky_crimson',
        stickerRole: key.role,
      };
    }
    if (variant === 'daisy_meadow') {
      return {
        stylePatch: {
          backgroundColor: '#FFFFFF',
          color: '#1E293B',
        },
        stickerVariant: key.role === 'enter' ? 'daisy_meadow' : undefined,
        stickerRole: key.role === 'enter' ? 'enter' : undefined,
      };
    }
    if (variant === 'mint_cocoa') {
      return {
        stylePatch: {
          backgroundColor: 'transparent',
          backgroundImage: 'none',
          border: 'none',
          boxShadow: 'none',
        },
        stickerVariant: 'mint_cocoa',
        stickerRole: key.role,
      };
    }
    if (variant === 'plaid_cozy') {
      return {
        stylePatch: {
          backgroundColor: '#991B1B',
          color: '#FFFFFF',
          border: '1.5px solid #FCA5A5',
        },
        stickerVariant: 'plaid_cozy',
        stickerRole: key.role,
      };
    }
    if (variant === 'neon_xmas' || variant === 'evergreen_neon') {
      const neonRing =
        variant === 'neon_xmas'
          ? key.role === 'shift'
            ? '#22C55E'
            : key.role === 'backspace'
            ? '#38BDF8'
            : '#FACC15'
          : key.role === 'backspace' || key.role === 'enter'
          ? '#EF4444'
          : '#22C55E';
      return {
        stylePatch: {
          backgroundColor: variant === 'neon_xmas' ? '#0D1026' : '#062614',
          color: '#FFFFFF',
          border: `1.5px solid ${neonRing}`,
          boxShadow: `0 0 8px ${neonRing}70`,
        },
        stickerVariant: variant,
        stickerRole: key.role,
      };
    }
    if (variant === 'omnom_frog' || variant === 'lime_citrus') {
      return {
        stylePatch: {
          backgroundColor: 'transparent',
          backgroundImage: 'none',
          border: 'none',
          boxShadow: 'none',
        },
        stickerVariant: variant,
        stickerRole: key.role,
      };
    }
    if (variant === 'monster_pearl' || variant === 'deep_space') {
      return {
        stylePatch: {
          backgroundColor: variant === 'deep_space' ? 'rgba(16, 26, 58, 0.72)' : '#1E293B',
          color: '#FFFFFF',
          border: variant === 'deep_space' ? '1.2px solid rgba(96, 165, 250, 0.72)' : '1.5px solid #E2E8F0',
        },
        stickerVariant: variant,
        stickerRole: key.role,
      };
    }
    if (variant === 'demon_magenta') {
      return {
        stylePatch: {
          backgroundColor: '#E600D6',
          color: '#FFFFFF',
          border: '1.5px solid #FFFFFF',
        },
      };
    }
    if (variant === 'kpop_scrapbook' || variant === 'kpop_galaxy' || variant === 'kpop_dream' || variant === 'kpop_sunny') {
      return {
        stylePatch: {
          backgroundColor: theme.specialKeyBgColor,
        },
        stickerVariant: variant,
        stickerRole: key.role,
      };
    }
    if (variant === 'rose_hearts') {
      const isDarkCorner = key.role === 'backspace' || key.role === 'enter';
      return {
        stylePatch: {
          backgroundColor: isDarkCorner ? '#4C1D95' : '#FFF1F2',
          color: isDarkCorner ? '#FFFFFF' : '#9F1239',
          border: '1.5px solid #FFFFFF',
        },
        stickerVariant: 'rose_hearts',
        stickerRole: key.role,
      };
    }
  }

  if (variant === 'nature_dewdrop_crystal' && !hasCustomKeyImage) {
    const rim = getNaturePrismaticRimPalette(rowIdx, keyIdx, key.role);
    const useRadius =
      !theme.keyShape || theme.keyShape === 'standard'
        ? { borderRadius: `${theme.keyStyle.cornerRadius ?? 14}px` }
        : {};

    if (key.role === 'space') {
      return {
        stylePatch: {
          backgroundColor: 'rgba(219, 242, 255, 0.85)',
          color: '#0F172A',
          ...useRadius,
          border: '2.2px solid transparent',
          backgroundImage: `linear-gradient(180deg, rgba(224,242,254,0.85), rgba(219,234,254,0.75)), linear-gradient(90deg, #38BDF8 0%, #4ADE80 50%, #FACC15 100%)`,
          backgroundOrigin: 'border-box',
          backgroundClip: 'padding-box, border-box',
          boxShadow: `0 3px 12px ${rim.glowColor}, inset 0 1.5px 0 rgba(255,255,255,0.95)`,
          padding: 0,
          overflow: 'hidden',
        },
        stickerVariant: 'nature_dewdrop_crystal',
        stickerRole: 'space',
      };
    }

    if (key.role === 'shift') {
      return {
        stylePatch: {
          backgroundColor: '#0EA5E9',
          color: '#0B192C',
          ...useRadius,
          border: '2px solid rgba(224, 247, 255, 0.96)',
          backgroundImage:
            'linear-gradient(180deg, rgba(165, 243, 252, 0.96) 0%, rgba(14, 165, 233, 0.92) 55%, rgba(2, 132, 199, 0.96) 100%)',
          boxShadow:
            'inset 0 2px 0 rgba(255, 255, 255, 0.92), 0 3px 10px rgba(14, 165, 233, 0.42)',
        },
      };
    }

    if (key.role === 'backspace') {
      return {
        stylePatch: {
          backgroundColor: '#22C55E',
          color: '#0B192C',
          ...useRadius,
          border: '2px solid rgba(236, 253, 245, 0.96)',
          backgroundImage:
            'linear-gradient(180deg, rgba(187, 247, 208, 0.96) 0%, rgba(74, 222, 128, 0.92) 52%, rgba(22, 163, 74, 0.96) 100%)',
          boxShadow:
            'inset 0 2px 0 rgba(255, 255, 255, 0.94), 0 3px 10px rgba(34, 197, 94, 0.44)',
        },
      };
    }

    if (key.role === 'symbol') {
      return {
        stylePatch: {
          backgroundColor: '#0EA5E9',
          color: '#0B192C',
          ...useRadius,
          border: '2px solid rgba(224, 247, 255, 0.96)',
          backgroundImage:
            'linear-gradient(180deg, rgba(125, 211, 252, 0.96) 0%, rgba(14, 165, 233, 0.92) 55%, rgba(3, 105, 161, 0.96) 100%)',
          boxShadow:
            'inset 0 2px 0 rgba(255, 255, 255, 0.92), 0 3px 10px rgba(14, 165, 233, 0.4)',
        },
      };
    }

    if (key.role === 'numpad') {
      return {
        stylePatch: {
          backgroundColor: '#D946EF',
          color: '#0B192C',
          ...useRadius,
          border: '2px solid rgba(253, 244, 255, 0.96)',
          backgroundImage:
            'linear-gradient(180deg, rgba(245, 208, 254, 0.96) 0%, rgba(232, 121, 249, 0.92) 55%, rgba(192, 38, 211, 0.96) 100%)',
          boxShadow:
            'inset 0 2px 0 rgba(255, 255, 255, 0.92), 0 3px 10px rgba(217, 70, 239, 0.42)',
        },
      };
    }

    if (key.role === 'enter') {
      return {
        stylePatch: {
          backgroundColor: '#9333EA',
          color: '#FFFFFF',
          ...useRadius,
          border: '2px solid rgba(245, 243, 255, 0.96)',
          backgroundImage:
            'linear-gradient(180deg, rgba(216, 180, 254, 0.96) 0%, rgba(168, 85, 247, 0.92) 54%, rgba(126, 34, 206, 0.96) 100%)',
          boxShadow:
            'inset 0 2px 0 rgba(255, 255, 255, 0.92), 0 3px 11px rgba(147, 51, 234, 0.46)',
        },
      };
    }

    // Standard character / lang / punctuation crystal glass keys with prismatic rainbow rims
    return {
      stylePatch: {
        backgroundColor: 'rgba(222, 244, 255, 0.72)',
        color: '#0B192C',
        ...useRadius,
        border: '2.2px solid transparent',
        backgroundImage: `linear-gradient(180deg, rgba(245, 251, 255, 0.88) 0%, rgba(194, 232, 255, 0.68) 52%, rgba(226, 245, 255, 0.84) 100%), linear-gradient(135deg, ${rim.edgeStart} 0%, ${rim.edgeMid} 45%, ${rim.edgeEnd} 82%, #FFFFFF 100%)`,
        backgroundOrigin: 'border-box',
        backgroundClip: 'padding-box, border-box',
        boxShadow: `inset 0 2px 0 rgba(255, 255, 255, 0.98), inset 0 -1px 0 rgba(186, 230, 253, 0.82), 0 3px 7px ${rim.glowColor}`,
        textShadow: '0 1px 0 rgba(255, 255, 255, 0.88)',
      },
    };
  }

  return null;
}
