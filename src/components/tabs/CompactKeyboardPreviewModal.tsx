import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Delete,
  Globe,
  X,
} from 'lucide-react';
import {
  KeyboardKey,
  KeyboardTheme,
  PandoraAnimatedConfig,
  PandoraParticleEffect,
  TalGolState,
} from '../../types/keyboard';
import { resolveLayoutSizeSettings } from '../../utils/customizationScopes';
import { getKeyShapeStylePatch } from '../../utils/keyShapes';
import { KeyIconRenderer } from '../KeyIconRenderer';
import { PandoraAnimatedOverlay } from '../PandoraAnimatedOverlay';
import {
  DewdropClipboardBubbleSvg,
  DewdropEmojiBubbleSvg,
  DewdropGifBubbleSvg,
  DewdropPaletteBubbleSvg,
  DewdropSettingsBubbleSvg,
  DewdropTalGolEmblemSvg,
} from '../SuggestionBarIcons';
import { ThemeBackgroundLayer } from '../ThemeBackgroundLayer';
import { getThemeVariantKeyOverride, SchemeMotifStickerSvg } from '../ThemeVariantRenderers';

interface CompactKeyboardPreviewModalProps {
  open: boolean;
  theme: KeyboardTheme | null;
  particleOverlay?: PandoraParticleEffect;
  alreadyApplied: boolean;
  state: TalGolState;
  activePreviewLayoutId: string;
  previewLayoutIds?: string[];
  onApply: () => void;
  onClose: () => void;
}

export const CompactKeyboardPreviewModal: React.FC<CompactKeyboardPreviewModalProps> = ({
  open,
  theme,
  particleOverlay = 'none',
  alreadyApplied,
  state,
  activePreviewLayoutId,
  previewLayoutIds,
  onApply,
  onClose,
}) => {
  const [shiftActive, setShiftActive] = useState(false);
  const [lastTappedKeyId, setLastTappedKeyId] = useState<string | null>(null);
  const [popupLabel, setPopupLabel] = useState<string | null>(null);
  const [typingNonce, setTypingNonce] = useState(0);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const swipeTrackRef = useRef<HTMLDivElement | null>(null);

  const previewLayouts = useMemo(() => {
    const requestedIds =
      previewLayoutIds && previewLayoutIds.length > 0
        ? previewLayoutIds
        : [activePreviewLayoutId || state.settings.defaultLayouts.main || state.layouts[0]?.id];

    const resolved = requestedIds
      .map((id) => state.layouts.find((l) => l.id === id))
      .filter((l): l is NonNullable<typeof l> => Boolean(l));

    if (resolved.length > 0) return resolved;

    const fallback =
      state.layouts.find((l) => l.id === activePreviewLayoutId) ||
      state.layouts.find((l) => l.id === state.settings.defaultLayouts.main) ||
      state.layouts[0];
    return fallback ? [fallback] : [];
  }, [
    previewLayoutIds,
    state.layouts,
    activePreviewLayoutId,
    state.settings.defaultLayouts.main,
  ]);

  useEffect(() => {
    if (!open) return;
    setActiveSlideIndex(0);
    setShiftActive(false);
    setPopupLabel(null);
    if (swipeTrackRef.current) {
      swipeTrackRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  }, [open, theme?.id, previewLayouts.length]);

  if (!open || !theme || previewLayouts.length === 0) return null;

  const safeSlideIndex = Math.min(activeSlideIndex, previewLayouts.length - 1);
  const currentSlideLayout = previewLayouts[safeSlideIndex];

  const scrollToSlide = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(previewLayouts.length - 1, nextIdx));
    setActiveSlideIndex(clamped);
    const el = swipeTrackRef.current;
    if (el) {
      el.scrollTo({
        left: clamped * el.clientWidth,
        behavior: 'smooth',
      });
    }
  };

  const handleTrackScroll = () => {
    const el = swipeTrackRef.current;
    if (!el || el.clientWidth <= 0) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    const clamped = Math.max(0, Math.min(previewLayouts.length - 1, idx));
    if (clamped !== activeSlideIndex) {
      setActiveSlideIndex(clamped);
    }
  };

  const animConfig: PandoraAnimatedConfig = {
    enabled: particleOverlay !== 'none',
    presetId: theme.id,
    particleOverlay,
    intensity: 82,
    speed: 1.1,
    reactiveBoost: true,
    keyShimmerWave: particleOverlay !== 'none',
    borderPulse: particleOverlay !== 'none',
    autoCycleEnabled: false,
    autoCycleSeconds: 20,
  };

  const depth3d = theme.keyStyle.keyDepth3dPx ?? 0;

  const handleTestKeyTap = (key: KeyboardKey) => {
    setLastTappedKeyId(key.id);
    setTypingNonce((n) => n + 1);
    window.setTimeout(() => {
      setLastTappedKeyId((cur) => (cur === key.id ? null : cur));
    }, 180);

    if (key.role === 'shift') {
      setShiftActive((s) => !s);
      return;
    }
    if (key.role === 'lang') {
      if (previewLayouts.length > 1) {
        scrollToSlide((safeSlideIndex + 1) % previewLayouts.length);
      }
      return;
    }

    const out = shiftActive ? key.shiftOutput || key.label : key.singlePress || key.label;
    if (out && key.role !== 'space' && key.role !== 'backspace' && key.role !== 'enter') {
      setPopupLabel(out);
      window.setTimeout(() => {
        setPopupLabel((cur) => (cur === out ? null : cur));
      }, 320);
    }
    if (shiftActive) setShiftActive(false);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/75 backdrop-blur-sm p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label={`Keyboard preview for ${theme.name}`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl flex flex-col items-center gap-3"
      >
        {/* Active Layout Indicator & Multi-Layout Swipe Controls */}
        <div className="w-full flex items-center justify-between gap-2 px-1 text-white">
          <div className="min-w-0 flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-lg bg-white/15 border border-white/20 text-[11px] font-bold truncate">
              {currentSlideLayout.name}
            </span>
            {previewLayouts.length > 1 && (
              <span className="text-[11px] font-semibold text-sky-200 whitespace-nowrap">
                {safeSlideIndex + 1} / {previewLayouts.length} · Swipe horizontally
              </span>
            )}
          </div>

          {previewLayouts.length > 1 && (
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                aria-label="Previous layout preview"
                onClick={() => scrollToSlide(safeSlideIndex - 1)}
                disabled={safeSlideIndex === 0}
                className="w-7 h-7 rounded-lg bg-white/15 hover:bg-white/25 disabled:opacity-35 border border-white/20 flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next layout preview"
                onClick={() => scrollToSlide(safeSlideIndex + 1)}
                disabled={safeSlideIndex === previewLayouts.length - 1}
                className="w-7 h-7 rounded-lg bg-white/15 hover:bg-white/25 disabled:opacity-35 border border-white/20 flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Horizontal Swipeable Keyboard Carousel */}
        <div
          ref={swipeTrackRef}
          data-testid="theme-preview-swipe-track"
          onScroll={handleTrackScroll}
          className="w-full flex overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar rounded-2xl"
        >
          {previewLayouts.map((slideLayout) => {
            const slideSize = resolveLayoutSizeSettings(state, slideLayout.id);
            return (
              <div
                key={slideLayout.id}
                data-layout-id={slideLayout.id}
                className="w-full shrink-0 snap-center"
              >
                <div className="w-full relative rounded-2xl overflow-hidden border border-white/25 shadow-[0_24px_60px_rgba(0,0,0,0.6)] select-none">
                  <ThemeBackgroundLayer config={theme.defaultBackground} />
                  <PandoraAnimatedOverlay config={animConfig} typingBoostNonce={typingNonce} />

                  {popupLabel && (
                    <div
                      className="absolute top-2 left-1/2 -translate-x-1/2 z-30 px-3.5 py-1 rounded-xl font-bold text-base shadow-xl border border-white/40 pointer-events-none"
                      style={{
                        backgroundColor: theme.accentColor,
                        color: '#0F172A',
                      }}
                    >
                      {popupLabel}
                    </div>
                  )}

                  {/* Suggestion Bar / Dual Toolbar Preview */}
                  {theme.recommendedTopShape === 'dual_toolbar_bar' ? (
                    <div className="relative z-10 px-2 pt-2 space-y-1.5">
                      <div
                        className="px-2.5 py-1 rounded-full flex items-center justify-between gap-2 border border-white/90"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(228,247,255,0.90) 0%, rgba(160,222,255,0.80) 55%, rgba(212,243,255,0.88) 100%)',
                          boxShadow:
                            'inset 0 1.5px 0 rgba(255,255,255,0.96), 0 4px 10px rgba(14,165,233,0.22)',
                        }}
                      >
                        <div className="flex items-center gap-1.5">
                          <DewdropTalGolEmblemSvg className="w-7 h-7" />
                          <div className="flex flex-col leading-none">
                            <span className="text-[13px] font-extrabold italic bg-gradient-to-r from-blue-700 to-orange-500 bg-clip-text text-transparent">
                              TalGol
                            </span>
                            <span className="text-[8.5px] font-bold text-slate-900 -mt-0.5">Keyboard</span>
                          </div>
                          <span className="w-[1.5px] h-5 bg-sky-900/35 rounded-full mx-1" aria-hidden="true" />
                        </div>
                        <div className="flex items-center gap-1.5">
                          <DewdropEmojiBubbleSvg className="w-6 h-6" />
                          <DewdropGifBubbleSvg className="w-6 h-6" />
                          <DewdropClipboardBubbleSvg className="w-6 h-6" />
                          <DewdropPaletteBubbleSvg className="w-6 h-6" />
                          <DewdropSettingsBubbleSvg className="w-6 h-6" />
                        </div>
                      </div>
                      <div
                        className="h-9 px-2 rounded-full flex items-center justify-between gap-2 text-xs font-bold border border-white/90 text-slate-900"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(224,245,255,0.88) 0%, rgba(145,214,252,0.80) 55%, rgba(210,242,255,0.90) 100%)',
                          boxShadow:
                            'inset 0 1.5px 0 rgba(255,255,255,0.96), 0 4px 10px rgba(14,165,233,0.20)',
                        }}
                      >
                        <span className="w-6 h-6 rounded-full bg-gradient-to-b from-violet-300 to-violet-600 border border-white/80 flex items-center justify-center shrink-0">
                          <ChevronRight className="w-3.5 h-3.5 text-white" />
                        </span>
                        <div className="flex-1 flex items-center justify-evenly overflow-x-auto no-scrollbar">
                          {['বাংলা', 'ভালো', 'সুন্দর', 'সবাই'].map((word, idx) => (
                            <React.Fragment key={word}>
                              {idx > 0 && <span className="h-3.5 w-[1px] bg-sky-900/35 shrink-0" />}
                              <span className="px-2 whitespace-nowrap">{word}</span>
                            </React.Fragment>
                          ))}
                        </div>
                        <span className="w-6 h-6 rounded-full bg-gradient-to-b from-sky-300 to-blue-600 border border-white/80 flex items-center justify-center shrink-0">
                          <ChevronDown className="w-3.5 h-3.5 text-white" />
                        </span>
                      </div>
                    </div>
                  ) : theme.recommendedTopShape === 'single_dewdrop_bar' ? (
                    <div className="relative z-10 px-2 pt-2">
                      <div
                        className="h-10 px-2.5 rounded-full flex items-center justify-between gap-2 text-xs font-bold border border-white/90 text-slate-900"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(228,247,255,0.92) 0%, rgba(160,222,255,0.84) 55%, rgba(212,243,255,0.90) 100%)',
                          boxShadow:
                            'inset 0 1.5px 0 rgba(255,255,255,0.96), 0 4px 10px rgba(14,165,233,0.22)',
                        }}
                      >
                        <div className="flex items-center gap-1.5 shrink-0">
                          <DewdropTalGolEmblemSvg className="w-6 h-6" />
                          <span className="w-[1px] h-4 bg-sky-900/35 rounded-full" />
                        </div>
                        <div className="flex-1 flex items-center justify-evenly overflow-x-auto no-scrollbar">
                          {['বাংলা', 'ভালো', 'সুন্দর'].map((word, idx) => (
                            <React.Fragment key={word}>
                              {idx > 0 && <span className="h-3.5 w-[1px] bg-sky-900/35 shrink-0" />}
                              <span className="px-1.5 whitespace-nowrap">{word}</span>
                            </React.Fragment>
                          ))}
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <DewdropEmojiBubbleSvg className="w-5 h-5" />
                          <DewdropSettingsBubbleSvg className="w-5 h-5" />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div
                      className="relative z-10 h-9 px-3 flex items-center justify-between gap-2 text-xs font-medium border-b border-white/10"
                      style={{
                        backgroundColor: theme.suggestionBar.backgroundColor,
                        color: theme.suggestionBar.textColor,
                      }}
                    >
                      <div className="flex items-center gap-3 overflow-x-auto no-scrollbar">
                        {['বাংলা', 'TalGol', 'ধন্যবাদ', 'সুন্দর'].map((word) => (
                          <span key={word} className="px-2 py-0.5 whitespace-nowrap shrink-0">
                            {word}
                          </span>
                        ))}
                      </div>
                      <Delete className="w-3.5 h-3.5 opacity-80 shrink-0" />
                    </div>
                  )}

                  {/* Interactive Keys Grid */}
                  <div
                    className="relative z-10 p-2"
                    style={{
                      paddingLeft: `${slideSize.borderKeyGapLeftPx ?? 6}px`,
                      paddingRight: `${slideSize.borderKeyGapRightPx ?? 6}px`,
                      paddingTop: `${slideSize.borderKeyGapTopPx ?? 8}px`,
                      paddingBottom: `${
                        theme.themeVariant === 'nature_dewdrop_crystal'
                          ? Math.max(22, slideSize.borderKeyGapBottomPx ?? 10)
                          : slideSize.borderKeyGapBottomPx ?? 10
                      }px`,
                    }}
                  >
                    {slideLayout.rows.map((row, rIdx) => (
                      <div
                        key={row.id}
                        className="flex items-center w-full"
                        style={{
                          gap: `${row.horizontalGap ?? slideSize.horizontalGapPx}px`,
                          marginBottom:
                            rIdx < slideLayout.rows.length - 1
                              ? `${row.verticalGap ?? slideSize.verticalGapPx}px`
                              : 0,
                        }}
                      >
                        {row.keys.map((key, kIdx) => {
                          const isSpecial = key.role && key.role !== 'char';
                          const isEnter = key.role === 'enter';
                          const isPressed = lastTappedKeyId === key.id;
                          const shapePatch = getKeyShapeStylePatch(
                            theme.keyShape,
                            theme.keyStyle,
                            theme.accentColor,
                            key,
                            isPressed
                          );
                          const variant = getThemeVariantKeyOverride(
                            theme,
                            key,
                            rIdx,
                            kIdx,
                            row.keys.length,
                            false,
                            false
                          );

                          const bg = isEnter
                            ? theme.accentColor
                            : isSpecial
                            ? theme.specialKeyBgColor
                            : theme.keyStyle.backgroundColor;
                          const fg = isEnter
                            ? '#FFFFFF'
                            : isSpecial
                            ? theme.specialKeyTextColor
                            : theme.keyStyle.textColor;

                          const useGrad = !isEnter && !isSpecial && theme.keyStyle.useGradient;
                          const backgroundCss = useGrad
                            ? `linear-gradient(${theme.keyStyle.gradientAngle ?? 150}deg, ${
                                theme.keyStyle.gradientFrom || bg
                              }, ${theme.keyStyle.gradientTo || bg})`
                            : undefined;

                          return (
                            <button
                              key={key.id}
                              type="button"
                              onClick={() => handleTestKeyTap(key)}
                              style={{
                                flex: `${key.width ?? 1} 1 0%`,
                                height: `${Math.max(40, row.heightPx ?? slideSize.rowHeightPx)}px`,
                                backgroundColor: backgroundCss ? undefined : bg,
                                backgroundImage: backgroundCss,
                                color: fg,
                                borderRadius: shapePatch.borderRadius,
                                clipPath: shapePatch.clipPath,
                                border: theme.keyStyle.borderWidth
                                  ? `${theme.keyStyle.borderWidth}px solid ${
                                      theme.keyStyle.borderColor || 'rgba(255,255,255,0.22)'
                                    }`
                                  : undefined,
                                backdropFilter: theme.keyStyle.backdropBlurPx
                                  ? `blur(${theme.keyStyle.backdropBlurPx}px)`
                                  : undefined,
                                boxShadow: depth3d
                                  ? `0 ${depth3d}px 0 ${theme.keyStyle.keyDepthColor || '#0F172A'}, 0 4px ${
                                      theme.keyStyle.shadowRadius
                                    }px ${theme.keyStyle.shadowColor}`
                                  : `0 2px ${theme.keyStyle.shadowRadius}px ${theme.keyStyle.shadowColor}`,
                                transform: isPressed ? 'scale(0.94) translateY(2px)' : undefined,
                                ...(variant?.stylePatch ?? {}),
                              }}
                              className="relative flex items-center justify-center px-1 text-sm font-semibold transition-transform active:scale-95 overflow-hidden select-none"
                            >
                              {variant?.stickerVariant && variant?.stickerRole ? (
                                <SchemeMotifStickerSvg
                                  variant={variant.stickerVariant}
                                  role={variant.stickerRole}
                                  className={
                                    variant.stickerVariant === 'nature_dewdrop_crystal' &&
                                    variant.stickerRole === 'space'
                                      ? 'w-full h-full'
                                      : variant.stickerRole === 'space'
                                      ? 'w-14 h-5'
                                      : 'w-6 h-6'
                                  }
                                />
                              ) : variant?.isNeonSpacebar ? (
                                <span className="w-10 h-[2px] rounded-full bg-white/40 block" />
                              ) : (
                                <>
                                  {(key.iconName || key.iconData || key.iconStyleId) &&
                                    key.iconScale === 'full_cover' && (
                                      <span className="absolute inset-0 z-[5] w-full h-full flex items-center justify-center pointer-events-none overflow-hidden">
                                        <KeyIconRenderer
                                          iconFormat={key.iconFormat}
                                          iconStyleId={key.iconStyleId}
                                          iconName={key.iconName}
                                          iconData={key.iconData}
                                          iconScale={key.iconScale}
                                          iconSizeScale={key.iconSizeScale}
                                          iconOffsetX={key.iconOffsetX}
                                          iconOffsetY={key.iconOffsetY}
                                          iconAlpha={key.iconAlpha}
                                          className="w-full h-full"
                                        />
                                      </span>
                                    )}
                                  <span className="relative z-10 flex items-center justify-center gap-1 truncate">
                                    {(key.iconName || key.iconData || key.iconStyleId) &&
                                      key.iconScale !== 'full_cover' && (
                                        <KeyIconRenderer
                                          iconFormat={key.iconFormat}
                                          iconStyleId={key.iconStyleId}
                                          iconName={key.iconName}
                                          iconData={key.iconData}
                                          iconScale={key.iconScale}
                                          iconSizeScale={key.iconSizeScale}
                                          iconOffsetX={key.iconOffsetX}
                                          iconOffsetY={key.iconOffsetY}
                                          iconAlpha={key.iconAlpha}
                                          className="w-4 h-4 shrink-0"
                                        />
                                      )}
                                    {key.role === 'lang' && !key.iconName && !key.iconData ? (
                                      <Globe className="w-4 h-4" />
                                    ) : (
                                      <span className="truncate">
                                        {shiftActive && (key.shiftLabel || key.shiftOutput)
                                          ? key.shiftLabel || key.shiftOutput
                                          : key.label}
                                      </span>
                                    )}
                                  </span>
                                </>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pagination Dots when multiple layouts are selected */}
        {previewLayouts.length > 1 && (
          <div className="flex items-center justify-center gap-1.5 flex-wrap">
            {previewLayouts.map((lay, idx) => (
              <button
                key={lay.id}
                type="button"
                aria-label={`Preview layout ${lay.name}`}
                onClick={() => scrollToSlide(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === safeSlideIndex
                    ? 'w-6 bg-teal-400'
                    : 'w-2 bg-white/35 hover:bg-white/60'
                }`}
              />
            ))}
          </div>
        )}

        {/* Apply Button Directly Below Keyboard */}
        <div className="flex items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={onApply}
            className="min-h-[28px] px-2.5 py-1 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm inline-flex items-center gap-2 shadow-xl transition-colors"
          >
            <Check className="w-4 h-4" />
            {alreadyApplied ? 'Applied' : 'Apply'}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="min-h-[28px] px-2 py-1 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm inline-flex items-center gap-1.5 border border-white/20 transition-colors"
          >
            <X className="w-4 h-4" />
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
