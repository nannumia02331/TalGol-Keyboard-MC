import React, { useMemo, useState } from 'react';
import { Check, Delete, Globe, RotateCcw, Sparkles, X } from 'lucide-react';
import {
  KeyboardKey,
  KeyboardTheme,
  PandoraAnimatedConfig,
  PandoraParticleEffect,
  TalGolState,
} from '../../types/keyboard';
import { getKeyShapeStylePatch } from '../../utils/keyShapes';
import { KeyIconRenderer } from '../KeyIconRenderer';
import { PandoraAnimatedOverlay } from '../PandoraAnimatedOverlay';
import { ThemeBackgroundLayer } from '../ThemeBackgroundLayer';
import { getThemeVariantKeyOverride, SchemeMotifStickerSvg } from '../ThemeVariantRenderers';

interface ThemeStoreFullScreenPreviewProps {
  open: boolean;
  theme: KeyboardTheme | null;
  particleOverlay?: PandoraParticleEffect;
  modeLabel?: string;
  subtitle?: string;
  alreadyApplied: boolean;
  state: TalGolState;
  activePreviewLayoutId: string;
  onApply: () => void;
  onClose: () => void;
}

export const ThemeStoreFullScreenPreview: React.FC<ThemeStoreFullScreenPreviewProps> = ({
  open,
  theme,
  particleOverlay = 'none',
  modeLabel,
  subtitle,
  alreadyApplied,
  state,
  activePreviewLayoutId,
  onApply,
  onClose,
}) => {
  const [testText, setTestText] = useState('TalGol বাংলা কীবোর্ড থিম লাইভ টেস্ট!');
  const [shiftActive, setShiftActive] = useState(false);
  const [lastTappedKeyId, setLastTappedKeyId] = useState<string | null>(null);
  const [popupLabel, setPopupLabel] = useState<string | null>(null);
  const [typingNonce, setTypingNonce] = useState(0);
  const [selectedTestLayoutId, setSelectedTestLayoutId] = useState(activePreviewLayoutId);

  const testLayout = useMemo(() => {
    return (
      state.layouts.find((l) => l.id === selectedTestLayoutId) ||
      state.layouts.find((l) => l.id === state.settings.defaultLayouts.main) ||
      state.layouts[0]
    );
  }, [state.layouts, selectedTestLayoutId, state.settings.defaultLayouts.main]);

  if (!open || !theme) return null;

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

    if (key.role === 'backspace') {
      setTestText((prev) => Array.from(prev).slice(0, -1).join(''));
      return;
    }
    if (key.role === 'shift') {
      setShiftActive((s) => !s);
      return;
    }
    if (key.role === 'enter') {
      setTestText((prev) => `${prev}\n`);
      return;
    }
    if (key.role === 'space') {
      setTestText((prev) => `${prev} `);
      return;
    }
    if (key.role === 'lang') {
      const idx = state.layouts.findIndex((l) => l.id === testLayout.id);
      const next = state.layouts[(idx + 1) % state.layouts.length];
      if (next) setSelectedTestLayoutId(next.id);
      return;
    }

    const out = shiftActive ? key.shiftOutput || key.label : key.singlePress || key.label;
    if (out) {
      setTestText((prev) => prev + out);
      setPopupLabel(out);
      window.setTimeout(() => {
        setPopupLabel((cur) => (cur === out ? null : cur));
      }, 360);
    }
    if (shiftActive) setShiftActive(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-slate-950/95 text-white backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={`Full-screen preview for ${theme.name}`}
    >
      {/* Top Action Header */}
      <div className="shrink-0 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-slate-900/90 border-b border-white/10">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-base sm:text-lg font-bold text-white truncate">{theme.name}</h2>
            {alreadyApplied && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-300">
                <Check className="w-3.5 h-3.5" />
                Applied &amp; Live
              </span>
            )}
          </div>
          <p className="text-xs text-slate-300 truncate mt-0.5">
            {modeLabel ? `${modeLabel} · ` : ''}
            {subtitle || 'Full-screen live typing tester — নিচে টাইপ করে থিম পরীক্ষা করুন'}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {!alreadyApplied && (
            <button
              type="button"
              onClick={onApply}
              className="min-h-[28px] px-2 py-0.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 shadow-lg transition-colors"
            >
              <Check className="w-4 h-4" />
              Apply Theme
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="min-h-[28px] px-2 py-0.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-1.5 border border-white/15 transition-colors"
          >
            <X className="w-4 h-4" />
            {alreadyApplied ? 'Done' : 'Close Preview'}
          </button>
        </div>
      </div>

      {/* Middle Interactive Test Message Canvas */}
      <div className="flex-1 min-h-0 flex flex-col justify-between max-w-4xl w-full mx-auto px-3 sm:px-6 py-4 gap-3 overflow-y-auto">
        <div className="rounded-2xl bg-slate-900/80 border border-white/15 p-3.5 sm:p-4 space-y-2.5 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-teal-400" />
              <span className="text-xs sm:text-sm font-semibold text-slate-100">
                Interactive Test Box (অ্যাপ্লাইয়ের আগে ও পরে টাইপ করে দেখুন)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={testLayout.id}
                onChange={(e) => setSelectedTestLayoutId(e.target.value)}
                className="min-h-[36px] rounded-xl bg-slate-800 border border-white/20 px-2.5 text-xs font-medium text-white focus:outline-none focus:border-teal-400"
              >
                {state.layouts.slice(0, 8).map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => setTestText('')}
                className="min-h-[26px] px-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 inline-flex items-center gap-1 border border-white/10"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Clear
              </button>
            </div>
          </div>

          <textarea
            rows={3}
            value={testText}
            onChange={(e) => setTestText(e.target.value)}
            placeholder="নিচের কীবোর্ডের কী-গুলোতে চাপ দিয়ে এখানে লেখা পরীক্ষা করুন..."
            className="w-full rounded-xl bg-slate-950/90 border border-white/15 px-3.5 py-2.5 text-sm sm:text-base text-white placeholder-slate-400 focus:outline-none focus:border-teal-400 resize-none"
          />
        </div>

        {/* Full-Width Simulated Theme Keyboard */}
        <div className="relative rounded-2xl overflow-hidden border border-white/20 shadow-[0_24px_64px_rgba(0,0,0,0.65)] select-none">
          <ThemeBackgroundLayer config={theme.defaultBackground} />
          <PandoraAnimatedOverlay config={animConfig} typingBoostNonce={typingNonce} />

          {/* Floating Key Popup Preview */}
          {popupLabel && (
            <div
              className="absolute top-2 left-1/2 -translate-x-1/2 z-30 px-4 py-1.5 rounded-xl font-bold text-lg shadow-2xl border border-white/40 pointer-events-none animate-bounce"
              style={{
                backgroundColor: theme.accentColor,
                color: '#0F172A',
              }}
            >
              {popupLabel}
            </div>
          )}

          {/* Suggestion Bar */}
          <div
            className="relative z-10 h-10 px-3 flex items-center justify-between gap-2 text-xs sm:text-sm font-medium border-b border-white/10"
            style={{
              backgroundColor: theme.suggestionBar.backgroundColor,
              color: theme.suggestionBar.textColor,
            }}
          >
            <div className="flex items-center gap-3 overflow-x-auto no-scrollbar">
              {['বাংলা', 'TalGol', 'ধন্যবাদ', 'সুন্দর', 'বাংলাদেশ'].map((word) => (
                <button
                  key={word}
                  type="button"
                  onClick={() => setTestText((prev) => `${prev}${prev ? ' ' : ''}${word} `)}
                  className="px-1.5 py-1 rounded-lg hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
                >
                  {word}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setTestText((prev) => Array.from(prev).slice(0, -1).join(''))}
              className="p-1.5 rounded-lg hover:bg-white/10 shrink-0"
              aria-label="Backspace"
            >
              <Delete className="w-4 h-4" />
            </button>
          </div>

          {/* Keys Grid */}
          <div
            className="relative z-10 p-2 sm:p-3 space-y-1.5 sm:space-y-2"
            style={{
              paddingLeft: `${state.size.borderKeyGapLeftPx ?? 6}px`,
              paddingRight: `${state.size.borderKeyGapRightPx ?? 6}px`,
              paddingTop: `${state.size.borderKeyGapTopPx ?? 8}px`,
              paddingBottom: `${state.size.borderKeyGapBottomPx ?? 10}px`,
            }}
          >
            {testLayout.rows.map((row, rIdx) => (
              <div
                key={row.id}
                className="flex items-center w-full"
                style={{ gap: `${row.horizontalGap ?? state.size.horizontalGapPx}px` }}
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
                        height: `${Math.max(44, state.size.rowHeightPx)}px`,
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
                      className="relative flex items-center justify-center px-1 text-sm sm:text-base font-semibold transition-transform active:scale-95 overflow-hidden select-none"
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
    </div>
  );
};
