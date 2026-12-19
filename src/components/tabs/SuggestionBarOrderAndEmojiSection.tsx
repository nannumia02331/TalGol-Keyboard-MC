import React, { useEffect, useRef, useState } from 'react';
import {
  Calculator,
  Check,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Eraser,
  Grid,
  GripVertical,
  Home,
  LayoutGrid,
  ListOrdered,
  Mic,
  Palette,
  PenTool,
  Phone,
  Plus,
  RotateCcw,
  Search,
  Smile,
  Sparkles,
  Trash2,
  Upload,
  X,
  Zap,
} from 'lucide-react';
import {
  EditPad2Svg,
  Numpad2BanglaSvg,
  NumpadGridSvg,
  ResizeKeyboardSvg,
  SymbolExtendedSvg,
  SymbolPrimarySvg,
} from '../SuggestionBarIcons';
import { DEFAULT_SUGGESTION_TOOL_ORDER } from '../../data/defaultData';
import {
  CustomSuggestionToolItem,
  EmojiFontPreset,
  SuggestionToolId,
  TalGolState,
} from '../../types/keyboard';
import {
  LongPressActionGroup,
  STUDIO_FUNCTION_KEYS,
  StudioFunctionKeyPreset,
} from '../../data/functionKeyCatalog';
import {
  renderSuggestionCustomToolIcon,
  SUGGESTION_CUSTOM_ICON_OPTIONS,
} from '../SuggestionCustomToolIcon';
import {
  addFunctionKeyToSuggestionBar,
  getEffectiveSuggestionToolOrder,
  isSuggestionToolVisible,
  removeCustomSuggestionTool,
  reorderSuggestionToolIds,
  toggleSuggestionToolVisibility,
} from '../../utils/suggestionToolLogic';
import {
  deleteFontDataFromIdb,
  getEmojiSpriteUrl,
  parseFontUploadFiles,
  registerAndInjectCustomFonts,
  resolveEmojiFontFamily,
} from '../../utils/fontManager';

interface SuggestionBarOrderAndEmojiSectionProps {
  state: TalGolState;
  onUpdateState: (updater: (prev: TalGolState) => TalGolState) => void;
}

const TOOL_META: Record<
  SuggestionToolId,
  { label: string; desc: string; icon: React.ReactNode; badge: string }
> = {
  voice_lang: {
    label: 'Voice Language',
    desc: 'Switch Bangla/English voice recognition language',
    icon: <span className="text-[10px] font-bold">BN</span>,
    badge: 'bg-sky-50 text-sky-700',
  },
  voice_mic: {
    label: 'Voice Input Mic',
    desc: 'Start / stop speech-to-text microphone',
    icon: <Mic className="w-3.5 h-3.5" />,
    badge: 'bg-emerald-50 text-emerald-700',
  },
  voice_eraser: {
    label: 'Voice Text Eraser',
    desc: 'Erase only newly voice-dictated text',
    icon: <Eraser className="w-3.5 h-3.5" />,
    badge: 'bg-rose-50 text-rose-700',
  },
  emoji: {
    label: 'Emoji Panel',
    desc: 'Open full categorized emoji picker',
    icon: <Smile className="w-3.5 h-3.5" />,
    badge: 'bg-amber-50 text-amber-700',
  },
  clipboard: {
    label: 'Clipboard Manager',
    desc: 'View & paste copied clipboard history',
    icon: <ClipboardList className="w-3.5 h-3.5" />,
    badge: 'bg-indigo-50 text-indigo-700',
  },
  numpad: {
    label: 'Numpad Layout',
    desc: 'Switch to number pad layout',
    icon: <NumpadGridSvg className="w-4 h-4" />,
    badge: 'bg-sky-50 text-sky-700',
  },
  numpad2: {
    label: 'Numpad2 Layout',
    desc: 'Switch to Bangla Numpad (Numpad2)',
    icon: <Numpad2BanglaSvg className="w-4 h-4" />,
    badge: 'bg-emerald-50 text-emerald-700',
  },
  symbol: {
    label: 'Symbol Layout',
    desc: 'Switch to primary Symbol layout',
    icon: <SymbolPrimarySvg className="w-4 h-4" />,
    badge: 'bg-amber-50 text-amber-800',
  },
  symbol2: {
    label: 'Symbol2 Layout',
    desc: 'Switch to extended Math & Symbol2',
    icon: <SymbolExtendedSvg className="w-4 h-4" />,
    badge: 'bg-fuchsia-50 text-fuchsia-700',
  },
  phone: {
    label: 'Phone Layout',
    desc: 'Switch to Phone Dialpad layout',
    icon: <Phone className="w-3.5 h-3.5" />,
    badge: 'bg-sky-50 text-sky-700',
  },
  themes: {
    label: 'Quick Themes',
    desc: 'Open live keyboard theme switcher',
    icon: <Palette className="w-3.5 h-3.5" />,
    badge: 'bg-pink-50 text-pink-700',
  },
  calculator: {
    label: 'Calculator',
    desc: 'Open live calculator & math keyboard',
    icon: <Calculator className="w-3.5 h-3.5" />,
    badge: 'bg-teal-50 text-teal-700',
  },
  edit: {
    label: 'Text Edit Pad',
    desc: 'Cursor, copy, paste & select pad',
    icon: <PenTool className="w-3.5 h-3.5" />,
    badge: 'bg-violet-50 text-violet-700',
  },
  edit2: {
    label: 'Text Edit Pad2',
    desc: 'Switch to secondary Edit2 text pad layout',
    icon: <EditPad2Svg className="w-4 h-4" />,
    badge: 'bg-purple-50 text-purple-700',
  },
  layout_picker: {
    label: 'Layout Picker',
    desc: 'Pick among saved custom layouts',
    icon: <Grid className="w-3.5 h-3.5" />,
    badge: 'bg-cyan-50 text-cyan-700',
  },
  shortcuts: {
    label: 'Text Shortcuts',
    desc: 'Insert saved text expansions',
    icon: <Zap className="w-3.5 h-3.5" />,
    badge: 'bg-orange-50 text-orange-700',
  },
  resize: {
    label: 'Resize Keyboard',
    desc: 'Adjust keyboard height, width & font size',
    icon: <ResizeKeyboardSvg className="w-4 h-4" />,
    badge: 'bg-teal-50 text-teal-700',
  },
  home: {
    label: 'App Home Menu',
    desc: 'Return to TalGol Studio settings',
    icon: <Home className="w-3.5 h-3.5" />,
    badge: 'bg-slate-100 text-slate-800',
  },
  ai_studio: {
    label: 'TalGol AI Studio',
    desc: 'Rewrite, translate, reply in 8 tones & AI chat',
    icon: <Sparkles className="w-3.5 h-3.5" />,
    badge: 'bg-violet-100 text-violet-700',
  },
  task_menu: {
    label: 'Task Menu',
    desc: 'Quick scrollable menu for layouts, AI & studio tabs',
    icon: <LayoutGrid className="w-3.5 h-3.5" />,
    badge: 'bg-sky-100 text-sky-700',
  },
};

const EMOJI_PRESETS: Array<{
  id: Exclude<EmojiFontPreset, 'custom'>;
  title: string;
  subtitle: string;
}> = [
  { id: 'system', title: 'System Emoji', subtitle: 'Android / System default emoji font' },
  { id: 'noto_3d', title: 'Noto 3D', subtitle: '3D glossy Google Noto animated look' },
  { id: 'openmoji', title: 'OpenMoji', subtitle: 'Clean open-source outline vector emojis' },
  { id: 'noto_color', title: 'Noto Color Emoji', subtitle: 'Classic Google Noto Color font' },
];

const SAMPLE_EMOJIS = ['😀', '🥰', '🤣', '🥹', '🫶', '❤️', '🔥', '🎉', '🇧🇩', '🚀', '✨', '🦋'];

export const SuggestionBarOrderAndEmojiSection: React.FC<
  SuggestionBarOrderAndEmojiSectionProps
> = ({ state, onUpdateState }) => {
  const { settings } = state;
  const customFonts = state.customFonts ?? [];
  const customTools: CustomSuggestionToolItem[] = settings.customSuggestionTools ?? [];
  const hiddenTools: string[] = settings.hiddenSuggestionTools ?? [];
  const currentOrder = getEffectiveSuggestionToolOrder(settings.suggestionToolOrder, customTools);

  const emojiFontPreset = settings.emojiFontPreset ?? 'system';
  const customEmojiFontId = settings.customEmojiFontId ?? '';

  const emojiFontFileRef = useRef<HTMLInputElement | null>(null);
  const rowRefs = useRef<Array<HTMLDivElement | null>>([]);
  const activeDragIdxRef = useRef<number | null>(null);
  const justDraggedRef = useRef(false);
  const latestOrderRef = useRef<SuggestionToolId[]>(currentOrder);
  latestOrderRef.current = currentOrder;
  const scrollLockCleanupRef = useRef<(() => void) | null>(null);

  const [fontNotice, setFontNotice] = useState<string | null>(null);
  const [failedSprites, setFailedSprites] = useState<Record<string, boolean>>({});
  const [orderOpen, setOrderOpen] = useState(false);
  const [emojiFontOpen, setEmojiFontOpen] = useState(false);

  // Custom tool addition modal state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedPresetId, setSelectedPresetId] = useState<string>(
    STUDIO_FUNCTION_KEYS.find((p) => p.id === 'undo')?.id || 'undo'
  );
  const [selectedIconId, setSelectedIconId] = useState<string>('undo');
  const [iconStyleFilter, setIconStyleFilter] = useState<'all' | 'color' | 'mono'>('all');
  const [fnSearchQuery, setFnSearchQuery] = useState('');
  const [draggedIdx, setDraggedIdx] = useState<number | null>(null);
  const [selectedForSwipeId, setSelectedForSwipeId] = useState<SuggestionToolId | null>(null);

  const lockPageScroll = () => {
    if (typeof document === 'undefined' || scrollLockCleanupRef.current) return;
    const docEl = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = docEl.style.overflow;
    const prevHtmlOverscroll = docEl.style.overscrollBehavior;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyTouchAction = body.style.touchAction;

    docEl.style.overflow = 'hidden';
    docEl.style.overscrollBehavior = 'contain';
    body.style.overflow = 'hidden';
    body.style.touchAction = 'none';

    const preventTouchMove = (ev: TouchEvent) => {
      if (ev.cancelable) ev.preventDefault();
    };
    const onBlurUnlock = () => {
      activeDragIdxRef.current = null;
      setDraggedIdx(null);
      unlockPageScroll();
    };
    window.addEventListener('touchmove', preventTouchMove, { passive: false });
    window.addEventListener('blur', onBlurUnlock);

    scrollLockCleanupRef.current = () => {
      docEl.style.overflow = prevHtmlOverflow;
      docEl.style.overscrollBehavior = prevHtmlOverscroll;
      body.style.overflow = prevBodyOverflow;
      body.style.touchAction = prevBodyTouchAction;
      window.removeEventListener('touchmove', preventTouchMove);
      window.removeEventListener('blur', onBlurUnlock);
      scrollLockCleanupRef.current = null;
    };
  };

  const unlockPageScroll = () => {
    scrollLockCleanupRef.current?.();
  };

  useEffect(() => {
    return () => {
      unlockPageScroll();
    };
  }, []);

  useEffect(() => {
    if (!orderOpen) {
      unlockPageScroll();
      activeDragIdxRef.current = null;
      setDraggedIdx(null);
      setSelectedForSwipeId(null);
    }
  }, [orderOpen]);

  const resolveToolMeta = (toolId: SuggestionToolId) => {
    if (TOOL_META[toolId]) {
      return { ...TOOL_META[toolId], isCustom: false };
    }
    const custom = customTools.find((c) => c.id === toolId);
    if (custom) {
      return {
        label: custom.label,
        desc: custom.role ? `Role: ${custom.role}` : 'Function Key tool',
        icon: renderSuggestionCustomToolIcon(custom.iconId, 'w-4 h-4'),
        badge: 'bg-emerald-50 text-emerald-700',
        isCustom: true,
      };
    }
    return {
      label: toolId,
      desc: 'Tool',
      icon: <Zap className="w-3.5 h-3.5" />,
      badge: 'bg-slate-100 text-slate-700',
      isCustom: false,
    };
  };

  const startPointerDrag = (e: React.PointerEvent, idx: number, toolId: SuggestionToolId) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.preventDefault();
    e.stopPropagation();

    lockPageScroll();
    activeDragIdxRef.current = idx;
    setDraggedIdx(idx);
    setSelectedForSwipeId(toolId);

    const handlePointerMove = (moveEvt: PointerEvent) => {
      const currentIdx = activeDragIdxRef.current;
      if (currentIdx === null) return;

      const y = moveEvt.clientY;
      let targetIdx = currentIdx;
      for (let i = 0; i < latestOrderRef.current.length; i++) {
        const el = rowRefs.current[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const midY = rect.top + rect.height / 2;
        if (i < currentIdx && y < midY) {
          targetIdx = i;
          break;
        }
        if (i > currentIdx && y > midY) {
          targetIdx = i;
        }
      }

      if (targetIdx !== currentIdx) {
        const next = reorderSuggestionToolIds(latestOrderRef.current, currentIdx, targetIdx);
        latestOrderRef.current = next;
        activeDragIdxRef.current = targetIdx;
        setDraggedIdx(targetIdx);
        onUpdateState((prev) => ({
          ...prev,
          settings: { ...prev.settings, suggestionToolOrder: next },
        }));
      }
    };

    const finishDrag = () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', finishDrag);
      window.removeEventListener('pointercancel', finishDrag);
      justDraggedRef.current = true;
      window.requestAnimationFrame(() => {
        justDraggedRef.current = false;
      });
      activeDragIdxRef.current = null;
      setDraggedIdx(null);
      setSelectedForSwipeId(null);
      unlockPageScroll();
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', finishDrag);
    window.addEventListener('pointercancel', finishDrag);
  };

  const resetOrder = () => {
    onUpdateState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        suggestionToolOrder: DEFAULT_SUGGESTION_TOOL_ORDER,
        hiddenSuggestionTools: [],
      },
    }));
  };

  const handleAddCustomTool = () => {
    const preset = STUDIO_FUNCTION_KEYS.find((p) => p.id === selectedPresetId);
    if (!preset) return;
    const { nextOrder, nextCustomTools, nextHiddenTools } = addFunctionKeyToSuggestionBar({
      order: currentOrder,
      customTools,
      hiddenTools,
      preset,
      iconId: selectedIconId,
    });
    onUpdateState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        suggestionToolOrder: nextOrder,
        customSuggestionTools: nextCustomTools,
        hiddenSuggestionTools: nextHiddenTools,
      },
    }));
    setIsAddModalOpen(false);
  };

  const handleDeleteCustomTool = (toolId: string) => {
    const { nextOrder, nextCustomTools, nextHiddenTools } = removeCustomSuggestionTool({
      order: currentOrder,
      customTools,
      hiddenTools,
      toolId,
    });
    onUpdateState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        suggestionToolOrder: nextOrder,
        customSuggestionTools: nextCustomTools,
        hiddenSuggestionTools: nextHiddenTools,
      },
    }));
  };

  const filteredPresets = STUDIO_FUNCTION_KEYS.filter((p) => {
    if (!fnSearchQuery.trim()) return true;
    const q = fnSearchQuery.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.label.toLowerCase().includes(q) ||
      p.group.toLowerCase().includes(q) ||
      (p.tapAction ?? '').toLowerCase().includes(q)
    );
  });

  const handleEmojiFontUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    try {
      const parsed = await parseFontUploadFiles(files);
      if (parsed.length === 0) {
        setFontNotice('ফন্ট ফাইল (.ttf, .otf, .woff, .zip) পাওয়া যায়নি');
        return;
      }
      const nextFonts = [...customFonts, ...parsed];
      await registerAndInjectCustomFonts(nextFonts);
      onUpdateState((prev) => ({
        ...prev,
        customFonts: [...(prev.customFonts ?? []), ...parsed],
        settings: {
          ...prev.settings,
          emojiFontPreset: 'custom',
          customEmojiFontId: parsed[0].id,
        },
      }));
      setFontNotice(`${parsed.length}টি ফন্ট ইমপোর্ট ও ইমোজি ফন্ট হিসেবে সেট হয়েছে`);
    } catch {
      setFontNotice('ফন্ট ফাইল পড়তে সমস্যা হয়েছে');
    } finally {
      e.target.value = '';
    }
  };

  const resolvedPreviewFont = resolveEmojiFontFamily(
    emojiFontPreset,
    customEmojiFontId,
    customFonts
  );

  return (
    <>
      {/* 1. Suggestion Bar Icon Ordering */}
      <div className="bg-cyan-50/45 border border-cyan-200 rounded-2xl shadow-xs overflow-hidden transition-colors">
        <button
          type="button"
          onClick={() => setOrderOpen((v) => !v)}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-cyan-50/90 to-white hover:bg-cyan-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-teal-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <ListOrdered className="w-5 h-5" />
            </div>
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              Suggestion Bar Icon Order
            </h2>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 border border-cyan-200/80 text-cyan-800 text-[11px] font-semibold shrink-0">
            <span>{orderOpen ? 'Hide' : 'Show'}</span>
            {orderOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </button>

        {orderOpen && (
          <div className="p-4 sm:p-6 border-t border-cyan-100 bg-white/75 space-y-4">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={resetOrder}
                className="px-2.5 py-1 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Default Order
              </button>
            </div>

            {/* Live Left-to-Right Order Preview Strip */}
            <div className="rounded-xl bg-slate-900 px-3 py-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {currentOrder
                .filter((toolId) => isSuggestionToolVisible(toolId, hiddenTools))
                .map((toolId) => {
                  const meta = resolveToolMeta(toolId);
                  return (
                    <div
                      key={toolId}
                      className="w-7 h-7 rounded-lg bg-white/10 text-white flex items-center justify-center shrink-0"
                      title={meta.label}
                    >
                      {meta.icon}
                    </div>
                  );
                })}
            </div>

            <div
              data-testid="suggestion-order-list"
              data-dragging={draggedIdx !== null ? 'true' : 'false'}
              className="space-y-2"
            >
              {currentOrder.map((toolId, idx) => {
                const meta = resolveToolMeta(toolId);
                const isVisible = isSuggestionToolVisible(toolId, hiddenTools);
                const isSelectedForSwipe = selectedForSwipeId === toolId;
                const isDraggingThis = draggedIdx === idx;
                return (
                  <div
                    key={toolId}
                    ref={(el) => {
                      rowRefs.current[idx] = el;
                    }}
                    onClick={() => {
                      if (justDraggedRef.current) return;
                      setSelectedForSwipeId((cur) => (cur === toolId ? null : toolId));
                    }}
                    onPointerDown={(e) => {
                      if (isSelectedForSwipe) {
                        startPointerDrag(e, idx, toolId);
                      }
                    }}
                    style={isSelectedForSwipe || isDraggingThis ? { touchAction: 'none' } : undefined}
                    className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border transition-colors ${
                      isSelectedForSwipe || isDraggingThis ? '' : 'touch-pan-y'
                    } ${
                      isVisible
                        ? 'border-slate-200 bg-white shadow-xs'
                        : 'border-slate-200/60 bg-slate-100/70 opacity-60'
                    } ${
                      isDraggingThis
                        ? 'ring-2 ring-cyan-500 bg-cyan-50/75 shadow-md scale-[0.99] select-none'
                        : isSelectedForSwipe
                        ? 'ring-2 ring-cyan-400 bg-cyan-50/40 select-none'
                        : ''
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <button
                        type="button"
                        data-testid="suggestion-drag-handle"
                        onPointerDown={(e) => startPointerDrag(e, idx, toolId)}
                        onClick={(e) => e.stopPropagation()}
                        style={{ touchAction: 'none' }}
                        className={`touch-none select-none cursor-grab active:cursor-grabbing p-1.5 -ml-1 rounded-lg border transition-colors ${
                          isDraggingThis || isSelectedForSwipe
                            ? 'bg-cyan-100 border-cyan-300 text-cyan-800'
                            : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-cyan-700 hover:bg-cyan-50'
                        }`}
                        title="Hold & swipe up or down to reorder"
                        aria-label={`Drag to reorder ${meta.label}`}
                      >
                        <GripVertical className="w-4 h-4" />
                      </button>
                      <span className="text-[11px] font-mono font-bold text-slate-400 w-4 shrink-0">
                        {idx + 1}
                      </span>
                      <div
                        className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${meta.badge}`}
                      >
                        {meta.icon}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-slate-900 truncate flex items-center gap-1.5">
                          <span className="truncate">{meta.label}</span>
                          {isSelectedForSwipe && (
                            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-cyan-600 text-white shrink-0">
                              Swipe ↕
                            </span>
                          )}
                        </div>
                        <div className="text-[10px] text-slate-500 truncate hidden sm:block">
                          {meta.desc}
                        </div>
                      </div>
                    </div>

                    <div
                      className="flex items-center gap-1.5 shrink-0"
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={(e) => e.stopPropagation()}
                    >
                      {meta.isCustom && (
                        <button
                          type="button"
                          onClick={() => handleDeleteCustomTool(toolId)}
                          className="w-7 h-7 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-600 flex items-center justify-center"
                          title="Delete custom tool"
                          aria-label={`Delete custom tool ${meta.label}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}

                      {/* Checkbox on the right side */}
                      <label
                        className="flex items-center gap-1.5 ml-1 px-2 py-1 rounded-lg bg-slate-50 hover:bg-slate-100 cursor-pointer border border-slate-200/80 select-none"
                        title={isVisible ? 'Hide from suggestion bar' : 'Show in suggestion bar'}
                      >
                        <input
                          type="checkbox"
                          data-testid="suggestion-tool-checkbox"
                          checked={isVisible}
                          onChange={() => {
                            const nextHidden = toggleSuggestionToolVisibility(hiddenTools, toolId);
                            onUpdateState((prev) => ({
                              ...prev,
                              settings: { ...prev.settings, hiddenSuggestionTools: nextHidden },
                            }));
                          }}
                          className="w-4 h-4 rounded text-cyan-600 focus:ring-cyan-500 border-slate-300"
                        />
                        <span className="text-[11px] font-semibold text-slate-700">
                          {isVisible ? 'Show' : 'Hide'}
                        </span>
                      </label>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Add Icon Button */}
            <div className="pt-2">
              <button
                type="button"
                data-testid="add-suggestion-icon-button"
                onClick={() => setIsAddModalOpen(true)}
                className="w-full py-2.5 px-4 rounded-xl border border-dashed border-cyan-400 bg-cyan-50/60 hover:bg-cyan-100 text-cyan-900 text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-xs"
              >
                <Plus className="w-4 h-4" />
                Add Icon (Layout Editor Studio Function Keys)
              </button>
            </div>
          </div>
        )}

        {/* Add Function Key Tool Modal */}
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden border border-slate-200">
              <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-cyan-600 text-white flex items-center justify-center">
                    <Plus className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Add Tool to Suggestion Bar</h3>
                    <p className="text-[11px] text-slate-500">Pick a Studio Function Key &amp; choose an icon</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="w-8 h-8 rounded-lg hover:bg-slate-200 flex items-center justify-center text-slate-500"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 overflow-y-auto space-y-4 flex-1">
                {/* 1. Pick Function Key */}
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1.5">
                    1. Choose Function Key from Layout Editor Studio
                  </label>
                  <div className="relative mb-2">
                    <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search functions (e.g. Undo, Enter, Copy)..."
                      value={fnSearchQuery}
                      onChange={(e) => setFnSearchQuery(e.target.value)}
                      className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-cyan-500"
                    />
                  </div>
                  <div
                    data-testid="settings-function-key-list"
                    className="max-h-56 overflow-y-auto border border-indigo-200/90 rounded-2xl bg-white p-2 space-y-2 shadow-inner"
                  >
                    {(['Basic', 'Editing', 'Navigation', 'Panels', 'System'] as LongPressActionGroup[]).map(
                      (grp) => {
                        const groupItems = filteredPresets.filter((p) => p.group === grp);
                        if (groupItems.length === 0) return null;
                        const grpStyle =
                          grp === 'Basic'
                            ? {
                                pill: 'bg-slate-200 text-slate-800 border-slate-300',
                                row: 'bg-slate-50/85 hover:bg-slate-100 text-slate-900 border-slate-200/80',
                                activeRow:
                                  'bg-gradient-to-r from-slate-700 to-slate-800 text-white border-slate-900 shadow-sm',
                                dot: 'bg-slate-500',
                              }
                            : grp === 'Editing'
                            ? {
                                pill: 'bg-amber-100 text-amber-900 border-amber-300',
                                row: 'bg-amber-50/75 hover:bg-amber-100/90 text-slate-900 border-amber-200/80',
                                activeRow:
                                  'bg-gradient-to-r from-amber-500 to-orange-500 text-white border-amber-600 shadow-sm',
                                dot: 'bg-amber-500',
                              }
                            : grp === 'Navigation'
                            ? {
                                pill: 'bg-emerald-100 text-emerald-900 border-emerald-300',
                                row: 'bg-emerald-50/75 hover:bg-emerald-100/90 text-slate-900 border-emerald-200/80',
                                activeRow:
                                  'bg-gradient-to-r from-emerald-600 to-teal-600 text-white border-emerald-700 shadow-sm',
                                dot: 'bg-emerald-500',
                              }
                            : grp === 'Panels'
                            ? {
                                pill: 'bg-violet-100 text-violet-900 border-violet-300',
                                row: 'bg-violet-50/75 hover:bg-violet-100/90 text-slate-900 border-violet-200/80',
                                activeRow:
                                  'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white border-violet-700 shadow-sm',
                                dot: 'bg-violet-500',
                              }
                            : {
                                pill: 'bg-sky-100 text-sky-900 border-sky-300',
                                row: 'bg-sky-50/75 hover:bg-sky-100/90 text-slate-900 border-sky-200/80',
                                activeRow:
                                  'bg-gradient-to-r from-sky-600 to-indigo-600 text-white border-sky-700 shadow-sm',
                                dot: 'bg-sky-500',
                              };
                        return (
                          <div key={grp} className="space-y-1">
                            <div className="flex items-center gap-1.5 px-1 pt-0.5">
                              <span
                                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[9px] font-extrabold uppercase tracking-wider ${grpStyle.pill}`}
                              >
                                <span className={`w-1.5 h-1.5 rounded-full ${grpStyle.dot}`} />
                                {grp}
                              </span>
                              <span className="h-px flex-1 bg-slate-100" />
                              <span className="text-[9px] font-bold text-slate-400">
                                {groupItems.length}
                              </span>
                            </div>
                            <div className="grid grid-cols-2 gap-1">
                              {groupItems.map((preset) => {
                                const isSelected = preset.id === selectedPresetId;
                                return (
                                  <button
                                    key={preset.id}
                                    type="button"
                                    onClick={() => {
                                      setSelectedPresetId(preset.id);
                                      if (
                                        SUGGESTION_CUSTOM_ICON_OPTIONS.some(
                                          (opt) => opt.id === preset.iconName
                                        )
                                      ) {
                                        setSelectedIconId(preset.iconName);
                                      }
                                    }}
                                    className={`px-2 py-1.5 rounded-xl border text-left flex items-center gap-1.5 text-[10px] font-bold whitespace-nowrap overflow-hidden transition-all ${
                                      isSelected ? grpStyle.activeRow : grpStyle.row
                                    }`}
                                  >
                                    <span className="shrink-0 w-4 h-4 flex items-center justify-center">
                                      {renderSuggestionCustomToolIcon(preset.iconName, 'w-4 h-4')}
                                    </span>
                                    <span className="truncate flex-1">{preset.title}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        );
                      }
                    )}
                    {filteredPresets.length === 0 && (
                      <div className="py-5 text-center text-[11px] text-slate-400">
                        কোনো Function Key পাওয়া যায়নি
                      </div>
                    )}
                  </div>
                </div>

                {/* 2. Choose Icon */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <label className="text-xs font-bold text-slate-800">
                      2. Choose Tool Icon
                    </label>
                    <div className="flex items-center gap-1 p-0.5 rounded-lg bg-slate-100 border border-slate-200">
                      {([
                        { id: 'all', label: `All (${SUGGESTION_CUSTOM_ICON_OPTIONS.length})` },
                        {
                          id: 'color',
                          label: `Color (${SUGGESTION_CUSTOM_ICON_OPTIONS.filter((o) => o.style !== 'mono').length})`,
                        },
                        {
                          id: 'mono',
                          label: `B&W (${SUGGESTION_CUSTOM_ICON_OPTIONS.filter((o) => o.style === 'mono').length})`,
                        },
                      ] as const).map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          data-testid={`icon-filter-${tab.id}`}
                          onClick={() => setIconStyleFilter(tab.id)}
                          className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition-colors ${
                            iconStyleFilter === tab.id
                              ? tab.id === 'mono'
                                ? 'bg-slate-900 text-white shadow-2xs'
                                : 'bg-white text-cyan-700 shadow-2xs'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div
                    data-testid="choose-tool-icon-grid"
                    className="grid grid-cols-5 sm:grid-cols-7 gap-2 p-2.5 border border-slate-200 rounded-2xl bg-gradient-to-br from-slate-50 to-indigo-50/35 max-h-48 overflow-y-auto"
                  >
                    {SUGGESTION_CUSTOM_ICON_OPTIONS.filter((opt) =>
                      iconStyleFilter === 'all'
                        ? true
                        : iconStyleFilter === 'mono'
                        ? opt.style === 'mono'
                        : opt.style !== 'mono'
                    ).map((iconOpt) => {
                      const isSelected = iconOpt.id === selectedIconId;
                      const isMono = iconOpt.style === 'mono';
                      return (
                        <button
                          key={iconOpt.id}
                          type="button"
                          onClick={() => setSelectedIconId(iconOpt.id)}
                          title={iconOpt.label}
                          className={`h-11 rounded-xl flex items-center justify-center transition-all ${
                            isSelected
                              ? isMono
                                ? 'bg-slate-900 text-white ring-2 ring-slate-500 scale-105 shadow-sm'
                                : 'bg-cyan-50 ring-2 ring-cyan-500 scale-105 shadow-sm'
                              : isMono
                              ? 'bg-white border border-slate-300/90 text-slate-900 hover:bg-slate-100 hover:border-slate-500 hover:scale-105 shadow-2xs'
                              : 'bg-white border border-slate-200/80 hover:border-cyan-300 hover:scale-105 shadow-2xs'
                          }`}
                        >
                          {iconOpt.render('w-6 h-6')}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="p-3 border-t border-slate-200 bg-slate-50 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleAddCustomTool}
                  className="px-4 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm"
                >
                  <Check className="w-3.5 h-3.5" />
                  Add to Suggestion Bar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 2. Emoji Font Selector & Custom Font Importer */}
      <div className="bg-fuchsia-50/45 border border-fuchsia-200 rounded-2xl shadow-xs overflow-hidden transition-colors">
        <button
          type="button"
          onClick={() => setEmojiFontOpen((v) => !v)}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-fuchsia-50/90 to-white hover:bg-fuchsia-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-fuchsia-500 to-pink-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Smile className="w-5 h-5" />
            </div>
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              Emoji Font &amp; Style
            </h2>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 border border-fuchsia-200/80 text-fuchsia-800 text-[11px] font-semibold shrink-0">
            <span>{emojiFontOpen ? 'Hide' : 'Show'}</span>
            {emojiFontOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </button>

        {emojiFontOpen && (
          <div className="p-4 sm:p-6 border-t border-fuchsia-100 bg-white/75 space-y-4">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => emojiFontFileRef.current?.click()}
                className="px-2 py-0.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5 shrink-0"
              >
                <Upload className="w-3.5 h-3.5" />
                Add Font (.ttf / .otf / .zip)
              </button>
              <input
                ref={emojiFontFileRef}
                type="file"
                accept=".ttf,.otf,.woff,.woff2,.zip"
                multiple
                onChange={handleEmojiFontUpload}
                className="hidden"
              />
            </div>

        {fontNotice && (
          <div className="text-xs font-medium text-teal-800 bg-teal-50 border border-teal-200 rounded-xl px-3 py-2 flex items-center justify-between gap-2">
            <span>{fontNotice}</span>
            <button
              type="button"
              onClick={() => setFontNotice(null)}
              className="text-teal-700 font-bold px-1"
            >
              ✕
            </button>
          </div>
        )}

        {/* Preset Emoji Style Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {EMOJI_PRESETS.map((preset) => {
            const active = emojiFontPreset === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  setFailedSprites({});
                  onUpdateState((prev) => ({
                    ...prev,
                    settings: { ...prev.settings, emojiFontPreset: preset.id },
                  }));
                }}
                className={`p-3 rounded-xl border text-left transition-all flex items-center justify-between gap-2 ${
                  active
                    ? 'border-teal-600 bg-teal-50/70 ring-1 ring-teal-500/30'
                    : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                }`}
              >
                <div className="text-xs font-bold text-slate-900 truncate">{preset.title}</div>
                {active && (
                  <span className="w-5 h-5 rounded-full bg-teal-600 text-white flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Uploaded Custom Font Files */}
        {customFonts.length > 0 && (
          <div className="space-y-2">
            <div className="text-xs font-semibold text-slate-700">
              Imported Custom Font Files ({customFonts.length})
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {customFonts.map((font) => {
                const isUsedForEmoji =
                  emojiFontPreset === 'custom' && customEmojiFontId === font.id;
                return (
                  <div
                    key={font.id}
                    className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl border ${
                      isUsedForEmoji
                        ? 'border-teal-600 bg-teal-50/70'
                        : 'border-slate-200 bg-slate-50'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateState((prev) => ({
                          ...prev,
                          settings: {
                            ...prev.settings,
                            emojiFontPreset: 'custom',
                            customEmojiFontId: font.id,
                          },
                        }))
                      }
                      className="flex-1 min-w-0 text-left"
                    >
                      <div className="text-xs font-bold text-slate-900 truncate">{font.name}</div>
                      <div className="text-[10px] text-slate-500 uppercase truncate">
                        .{font.format} · {font.fileName}
                      </div>
                    </button>
                    <div className="flex items-center gap-1 shrink-0">
                      {isUsedForEmoji && (
                        <span className="text-[10px] font-bold text-teal-700 bg-teal-100 px-2 py-0.5 rounded">
                          Active
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={async () => {
                          await deleteFontDataFromIdb(font.id);
                          onUpdateState((prev) => {
                            const remaining = (prev.customFonts ?? []).filter(
                              (f) => f.id !== font.id
                            );
                            const wasSelected = prev.settings.customEmojiFontId === font.id;
                            return {
                              ...prev,
                              customFonts: remaining,
                              settings: {
                                ...prev.settings,
                                emojiFontPreset: wasSelected
                                  ? 'system'
                                  : prev.settings.emojiFontPreset,
                                customEmojiFontId: wasSelected
                                  ? ''
                                  : prev.settings.customEmojiFontId,
                              },
                            };
                          });
                        }}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600"
                        title="Remove custom font"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Live Emoji Style Preview */}
        <div className="rounded-xl bg-slate-900 p-3 space-y-2">
          <div className="flex items-center justify-between text-[11px] text-slate-300">
            <span>Live Emoji Font Preview</span>
            <span className="font-semibold text-teal-300">
              {emojiFontPreset === 'custom'
                ? customFonts.find((f) => f.id === customEmojiFontId)?.name || 'Custom Font'
                : EMOJI_PRESETS.find((p) => p.id === emojiFontPreset)?.title}
            </span>
          </div>
          <div className="grid grid-cols-6 sm:grid-cols-12 gap-1.5">
            {SAMPLE_EMOJIS.map((em) => {
              const spriteUrl = getEmojiSpriteUrl(em, emojiFontPreset);
              const showImg = spriteUrl && !failedSprites[`${emojiFontPreset}:${em}`];
              return (
                <div
                  key={em}
                  className="h-10 rounded-lg bg-white/10 flex items-center justify-center text-2xl select-none"
                  style={{
                    fontFamily: resolvedPreviewFont,
                    filter:
                      emojiFontPreset === 'noto_3d'
                        ? 'drop-shadow(0 2px 3px rgba(0,0,0,0.45)) saturate(1.15)'
                        : undefined,
                  }}
                >
                  {showImg ? (
                    <img
                      src={spriteUrl}
                      alt={em}
                      loading="lazy"
                      className="w-7 h-7 object-contain"
                      onError={() =>
                        setFailedSprites((prev) => ({
                          ...prev,
                          [`${emojiFontPreset}:${em}`]: true,
                        }))
                      }
                    />
                  ) : (
                    em
                  )}
                </div>
              );
            })}
          </div>
        </div>
          </div>
        )}
      </div>
    </>
  );
};
