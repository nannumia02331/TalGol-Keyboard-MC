import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUp,
  ArrowUpDown,
  Calculator,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  CornerDownLeft,
  Delete,
  Eraser,
  Globe,
  Grid,
  GripHorizontal,
  GripVertical,
  Hash,
  Keyboard as KeyboardIcon,
  LayoutGrid,
  Lock,
  Maximize2,
  Mic,
  MicOff,
  Minimize2,
  Move,
  Palette,
  PenTool,
  Phone,
  Redo2,
  RotateCcw,
  Search,
  Settings,
  Smile,
  Sparkles,
  Trash2,
  Type,
  Undo2,
  Unlock,
  Upload,
  X,
  Zap,
} from 'lucide-react';
import {
  DEFAULT_KEYBOARD_GESTURES,
  DEFAULT_NUMBER_ROW_KEYS,
  DEFAULT_PANDORA_ANIMATED_CONFIG,
  DEFAULT_SUGGESTION_BAR_CONFIG,
  DEFAULT_SUGGESTION_TOOL_ORDER,
  DEFAULT_TEXT_EDITING_ROW_KEYS,
  DEFAULT_TOOLBAR_OUTLINE_CONFIG,
} from '../data/defaultData';
import {
  ALL_EMOJIS,
  EMOJI_CATEGORIES,
  EmojiCategoryId,
  RECENT_EMOJI_STORAGE_KEY,
} from '../data/emojiCatalog';
import {
  CustomFontAsset,
  CustomSuggestionToolItem,
  EffectSettings,
  GestureDirection,
  HomeTab,
  KeyGestureSlot,
  KeyboardKey,
  KeyboardLayout,
  LayoutBackgroundConfig,
  LongPressAction,
  PandoraAnimatedConfig,
  PopupStickerStyle,
  PressEffectType,
  SuggestionBarConfig,
  SuggestionToolId,
  TalGolState,
} from '../types/keyboard';
import {
  getNativeImeConnection,
  startNativeAndroidVoice,
  stopNativeAndroidVoice,
} from '../utils/androidBridge';
import { resolveSuggestionBarVisuals } from '../data/suggestionThemes';
import {
  getEmojiSpriteUrl,
  resolveEmojiFontFamily,
  resolveKeyFontFamily,
} from '../utils/fontManager';
import { getKeyImageObjectStyle } from '../utils/keyImageScale';
import {
  getKeyShapeStylePatch,
  getPopupAnimationClass,
  getPopupPresentationConfig,
  resolveEffectivePopupShape,
} from '../utils/keyShapes';
import { resolveKeyCustomDesignStyle } from '../utils/keyXmlParser';
import {
  createNextTapState,
  MultiTapHistoryEntry,
  parseTriggerTokens,
  resolveContextualKeyOutput,
  resolveTapWithConditionPriority,
} from '../utils/multiTapLogic';
import {
  evaluateMathExpression,
  extractTrailingMathExpression,
  formatCalculatorInput,
} from '../utils/calculatorLogic';
import { applySmartVoiceFormatting, mergeAiVoiceHubConfig } from '../utils/aiVoiceHub';
import { AiTypingTarget, TalGolAiStudioPanel } from './TalGolAiStudioPanel';
import { TalGolTaskMenuPanel } from './TalGolTaskMenuPanel';
import {
  getEffectiveSuggestionToolOrder,
  isSuggestionToolVisible,
} from '../utils/suggestionToolLogic';
import {
  deleteCurrentLine,
  deleteCurrentParagraph,
  moveCursorLineEnd,
  moveCursorLineStart,
  moveCursorPage,
  moveCursorParagraphEnd,
  moveCursorParagraphStart,
} from '../utils/textCursorActions';
import { renderSuggestionCustomToolIcon } from './SuggestionCustomToolIcon';
import {
  playBuddyCueSound,
  playBuiltInSound,
  playEffectCueSound,
  playKeySound,
  playSpacebarWordMelody,
  playTransitionSound,
  playVoiceCueSound,
} from '../utils/soundEngine';
import { extractTrailingTypedWordForMelody } from '../utils/spacebarMelody';
import {
  getNextLanguageLayout,
  isBengaliIndicatorLayout,
  isMainLanguageLayout,
  loadLastLanguageLayoutId,
  reorderLayoutsByIds,
  resolveLayoutIndicatorColor,
  resolvePreferredMainLayoutId,
  resolveSpacebarSwipeAction,
  saveLastLanguageLayoutId,
  switchWithinLayoutCategory,
} from '../utils/languageLayoutSwitch';
import { formatLongPressActionLabel } from '../data/functionKeyCatalog';
import {
  buildSamplePreviewPoints,
  getSpacebarAquariumPreset,
  KeyHopPoint,
  mergeKeyHopTrailConfig,
  mergeSpacebarAquariumConfig,
} from '../utils/spacebarHopEffects';
import { ActiveHopRun, KeyHopTrailOverlay } from './KeyHopTrailOverlay';
import { SpacebarAquariumLayer } from './SpacebarAquariumLayer';
import {
  matchSceneRuleForKeyPress,
  mergeKeyboardSceneEffectsConfig,
} from '../utils/keyboardSceneEffects';
import {
  ActiveKeyboardScene,
  KeyboardSceneOverlay,
} from './KeyboardSceneOverlay';
import { extractTrailingWordCandidate } from '../utils/userDictionary';
import { transliterateBanglishToBengali } from '../utils/banglishTransliterator';
import {
  addUserBanglishWord,
  addUserDictionaryWord,
  isBanglishWordInDictionarySync,
  isWordInDictionarySync,
  onSuggestionDbReady,
  preloadSuggestionDatabases,
  queryWordSuggestionsSync,
  SuggestionLang,
} from '../utils/wordSuggestionEngine';
import {
  applyLayoutKeyModifyingRules,
  applyLayoutReplacingModule,
} from '../utils/layoutRules';
import {
  BuddyFunctionalReaction,
  BuddyIdleSubState,
  DeskBuddyRenderer,
  isWideGamerBuddy,
  normalizeBuddyId,
} from './DeskBuddyRenderer';
import { KeyIconRenderer } from './KeyIconRenderer';
import { KeyPressBurstOverlay } from './KeyPressBurstOverlay';
import { KeyboardTopOutlineEffect } from './KeyboardTopOutlineEffect';
import { PandoraAnimatedOverlay } from './PandoraAnimatedOverlay';
import { PANDORA_ANIMATED_PRESETS } from './tabs/PandoraAnimatedTab';
import {
  hasLayoutSizeFontOverride,
  resolveEffectiveKeyPressEffect,
  resolveKeyPressAnimation,
  resolveLayoutEffectTiming,
  resolveLayoutSizeSettings,
  resolveLayoutSoundSettings,
  updateScopedSizeSettings,
} from '../utils/customizationScopes';
import {
  AppGearSvg,
  CalcGemSvg,
  ColorfulEmojiGifSvg,
  DewdropClipboardBubbleSvg,
  DewdropEmojiBubbleSvg,
  DewdropGifBubbleSvg,
  DewdropPaletteBubbleSvg,
  DewdropSettingsBubbleSvg,
  DewdropTalGolEmblemSvg,
  EditNibSvg,
  EditPad2Svg,
  EraserSparkSvg,
  LayoutBlocksSvg,
  MagicWandSvg,
  Numpad2BanglaSvg,
  NumpadGridSvg,
  ResizeKeyboardSvg,
  SymbolExtendedSvg,
  SymbolPrimarySvg,
  ThemePaletteSvg,
  VibrantClipboardSvg,
  VoiceWaveSvg,
} from './SuggestionBarIcons';
import { ThemeBackgroundLayer } from './ThemeBackgroundLayer';
import { getThemeVariantKeyOverride, SchemeMotifStickerSvg } from './ThemeVariantRenderers';

const POPUP_STICKER_EMOJI_MAP: Record<PopupStickerStyle, string> = {
  heart: '💖',
  star: '⭐',
  flower: '🌸',
  bubble: '🫧',
  emoji: '😄',
  coin: '🪙',
  butterfly: '🦋',
  cloud: '☁️',
  candy: '🍬',
  magic: '🪄',
  rocket: '🚀',
  firework: '🎆',
  duck: '🐥',
  mushroom: '🍄',
  lightning: '⚡',
  rainbow: '🌈',
  character: '🧸',
  confetti: '🎉',
  music: '🎵',
  diamond: '💎',
};

const POPUP_STICKER_KEYS = Object.keys(POPUP_STICKER_EMOJI_MAP) as PopupStickerStyle[];

interface LiveKeyboardEmulatorProps {
  state: TalGolState;
  activePreviewLayoutId?: string;
  onChangeActivePreviewLayout?: (layoutId: string) => void;
  onNavigateTab: (tab: HomeTab) => void;
  onUpdateState: (updater: (prev: TalGolState) => TalGolState) => void;
  selectedKeyForSizing?: string | null;
  onSelectKeyForSizing?: (keyId: string) => void;
  imeOnlyMode?: boolean;
}

interface SpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionResultEvent) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface SpeechRecognitionResultEvent {
  resultIndex: number;
  results: {
    length: number;
    [idx: number]: {
      isFinal: boolean;
      [alt: number]: { transcript: string };
    };
  };
}

interface VoiceRange {
  start: number;
  end: number;
  value: string;
}

function resolveSuggestionFont(
  spec: string | undefined,
  customFonts: CustomFontAsset[]
): string | undefined {
  if (!spec || !spec.trim()) return undefined;
  if (spec.startsWith('__custom__:')) {
    const id = spec.slice('__custom__:'.length);
    const asset = customFonts.find((f) => f.id === id);
    if (asset) {
      return `'${asset.family}', 'Plus Jakarta Sans', 'Hind Siliguri', sans-serif`;
    }
  }
  return spec;
}

function reconcileVoiceRanges(
  ranges: VoiceRange[],
  editStart: number,
  editEnd: number,
  insertedLen: number
): VoiceRange[] {
  if (ranges.length === 0) return ranges;
  const delta = insertedLen - (editEnd - editStart);
  const next: VoiceRange[] = [];
  for (const r of ranges) {
    if (editEnd <= r.start) {
      next.push({ start: r.start + delta, end: r.end + delta, value: r.value });
    } else if (editStart >= r.end) {
      next.push(r);
    } else if (
      insertedLen === 0 &&
      editStart >= r.start &&
      editEnd === r.end &&
      editStart > r.start
    ) {
      const keepLen = editStart - r.start;
      next.push({ start: r.start, end: editStart, value: r.value.slice(0, keepLen) });
    }
  }
  return next;
}

const CLIPBOARD_STORAGE_KEY = 'talgol_clipboard_history_v1';

function getContrastTextColor(colorStr?: string): string {
  if (!colorStr) return '#FFFFFF';
  const hexMatch = colorStr.trim().match(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/);
  let r = 15;
  let g = 23;
  let b = 42;
  if (hexMatch) {
    const raw = hexMatch[1];
    const full =
      raw.length === 3
        ? raw[0] + raw[0] + raw[1] + raw[1] + raw[2] + raw[2]
        : raw;
    r = parseInt(full.slice(0, 2), 16);
    g = parseInt(full.slice(2, 4), 16);
    b = parseInt(full.slice(4, 6), 16);
  } else {
    const rgbMatch = colorStr.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
    if (rgbMatch) {
      r = Number(rgbMatch[1]);
      g = Number(rgbMatch[2]);
      b = Number(rgbMatch[3]);
    } else {
      return '#FFFFFF';
    }
  }
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.62 ? '#111827' : '#FFFFFF';
}

export const LiveKeyboardEmulator: React.FC<LiveKeyboardEmulatorProps> = memo(({
  state,
  activePreviewLayoutId,
  onChangeActivePreviewLayout,
  onNavigateTab,
  onUpdateState,
  selectedKeyForSizing,
  onSelectKeyForSizing,
  imeOnlyMode = false,
}) => {
  const [text, setText] = useState(imeOnlyMode ? '' : 'TalGol বাংলা ');
  const [cursor, setCursor] = useState(imeOnlyMode ? 0 : 'TalGol বাংলা '.length);
  const [selectionAnchor, setSelectionAnchor] = useState<number | null>(null);
  const [selectionMode, setSelectionMode] = useState(false);
  const [layoutPickerReorderMode, setLayoutPickerReorderMode] = useState(false);
  const [draggedLayoutId, setDraggedLayoutId] = useState<string | null>(null);
  const [dragOverLayoutId, setDragOverLayoutId] = useState<string | null>(null);
  const layoutDragMovedRef = useRef(false);
  const layoutDragStartRef = useRef<{ id: string; x: number; y: number } | null>(null);
  const [undoStack, setUndoStack] = useState<string[]>([]);
  const [redoStack, setRedoStack] = useState<string[]>([]);
  const [clipboard, setClipboard] = useState<string[]>(() => {
    try {
      const nativeRaw = imeOnlyMode ? getNativeImeConnection()?.getClipboardHistory?.() : null;
      if (nativeRaw) {
        const parsed = JSON.parse(nativeRaw);
        if (Array.isArray(parsed)) return parsed.filter((x): x is string => typeof x === 'string' && x.trim().length > 0);
      }
      const saved = typeof window !== 'undefined' ? window.localStorage.getItem(CLIPBOARD_STORAGE_KEY) : null;
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed.filter((x): x is string => typeof x === 'string' && x.trim().length > 0);
      }
    } catch {
      // fallback below
    }
    return ['TalGol Keyboard', 'রামনাথের ভিটা গাইবান্ধা।'];
  });
  const [lockedClipboardItems, setLockedClipboardItems] = useState<string[]>(() => {
    try {
      const saved = typeof window !== 'undefined' ? window.localStorage.getItem('talgol_clipboard_locked_v1') : null;
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed.filter((x): x is string => typeof x === 'string');
      }
    } catch {
      // ignore
    }
    return [];
  });
  const [selectedClipItem, setSelectedClipItem] = useState<string | null>(null);
  const [clipDeleteAfterInsert, setClipDeleteAfterInsert] = useState(false);
  const [clipEnterAfterInsert, setClipEnterAfterInsert] = useState(false);
  const [clipSpaceAfterInsert, setClipSpaceAfterInsert] = useState(false);
  const [clipCommaAfterInsert, setClipCommaAfterInsert] = useState(false);
  const [clipTextAfterInsert, setClipTextAfterInsert] = useState(false);
  const [clipCustomAfterText, setClipCustomAfterText] = useState('।');
  const [clipImportOpen, setClipImportOpen] = useState(false);
  const [clipImportDraft, setClipImportDraft] = useState('');
  const clipFileInputRef = useRef<HTMLInputElement | null>(null);

  const [currentLayoutId, setCurrentLayoutId] = useState<string>(
    activePreviewLayoutId || state.settings.defaultLayouts.main
  );
  const lastLanguageLayoutIdRef = useRef<string>(
    resolvePreferredMainLayoutId(
      state.layouts,
      loadLastLanguageLayoutId(),
      state.settings.defaultLayouts.main
    )
  );
  const [shiftOnce, setShiftOnce] = useState(false);
  const [capsLock, setCapsLock] = useState(false);
  const [keyboardHidden, setKeyboardHidden] = useState(false);

  // Panels opened from keyboard actions / suggestion bar
  const [activeSubPanel, setActiveSubPanel] = useState<
    | 'none'
    | 'emoji'
    | 'clipboard'
    | 'shortcuts'
    | 'layout_picker'
    | 'ime_picker'
    | 'ai_studio'
    | 'task_menu'
  >('none');
  const [aiTypingMode, setAiTypingMode] = useState<'none' | AiTypingTarget>('none');
  const aiTypingModeRef = useRef<'none' | AiTypingTarget>('none');
  aiTypingModeRef.current = aiTypingMode;
  const [aiPromptDraft, setAiPromptDraft] = useState('');
  const [aiChatDraft, setAiChatDraft] = useState('');
  const [aiAutoRunAction, setAiAutoRunAction] = useState<AiTypingTarget | null>(null);
  useEffect(() => {
    if (activeSubPanel !== 'ai_studio' && aiTypingMode !== 'none') {
      setAiTypingMode('none');
    }
  }, [activeSubPanel, aiTypingMode]);
  const [emojiCategory, setEmojiCategory] = useState<EmojiCategoryId>('smileys');
  const [emojiSearch, setEmojiSearch] = useState('');
  const [emojiAllLimit, setEmojiAllLimit] = useState(140);
  const [failedEmojiSprites, setFailedEmojiSprites] = useState<Record<string, boolean>>({});
  const [recentEmojis, setRecentEmojis] = useState<string[]>(() => {
    try {
      const saved =
        typeof window !== 'undefined'
          ? window.localStorage.getItem(RECENT_EMOJI_STORAGE_KEY)
          : null;
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.filter((x): x is string => typeof x === 'string' && x.length > 0);
        }
      }
    } catch {
      // ignore
    }
    return ['😀', '🥰', '🤣', '🫶', '❤️', '🔥', '🎉', '🇧🇩', '🙏', '👍', '✨', '😊'];
  });

  // Suggestion bar expanded tools vs hidden while typing
  const [toolsVisible, setToolsVisible] = useState(false);

  // Voice input state (renders strictly inside suggestion bar)
  const [isListening, setIsListening] = useState(false);
  const [voiceInterim, setVoiceInterim] = useState('');
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [voiceRms, setVoiceRms] = useState(0);
  const [voiceRanges, setVoiceRanges] = useState<VoiceRange[]>([]);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const simVoiceTimerRef = useRef<number | null>(null);
  const textRef = useRef(text);
  const cursorRef = useRef(cursor);
  cursorRef.current = cursor;
  const selectionAnchorRef = useRef(selectionAnchor);
  selectionAnchorRef.current = selectionAnchor;
  const selectionModeRef = useRef(selectionMode);
  selectionModeRef.current = selectionMode;
  const isProgrammaticSelectionRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const w = window as unknown as {
      __talgolSelectionModeChanged?: (active: boolean) => void;
    };
    const prev = w.__talgolSelectionModeChanged;
    w.__talgolSelectionModeChanged = (active: boolean) => {
      selectionModeRef.current = Boolean(active);
      setSelectionMode(Boolean(active));
      if (!active) {
        selectionAnchorRef.current = null;
        setSelectionAnchor(null);
      }
      prev?.(active);
    };
    return () => {
      w.__talgolSelectionModeChanged = prev;
    };
  }, []);
  const insertStringRef = useRef<(str: string, replaceBeforeCount?: number, isVoice?: boolean) => void>(() => {});
  const keyGesturePointerRef = useRef<{
    keyId: string;
    pointerId: number;
    startX: number;
    startY: number;
    lastStepX: number;
    spaceSwiped: boolean;
    longPressActivated: boolean;
    longPressSwipeUsed: boolean;
    captured: boolean;
  } | null>(null);
  const deskBarGestureRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    lastX: number;
    lastY: number;
  } | null>(null);

  // Key interaction state
  const [pressedKeyId, setPressedKeyId] = useState<string | null>(null);
  const burstNonceRef = useRef(0);
  const [burstKeyState, setBurstKeyState] = useState<{
    id: string;
    effect: PressEffectType;
    nonce: number;
  } | null>(null);
  const [pressWaveOrigin, setPressWaveOrigin] = useState<{
    xPct: number;
    yPct: number;
    rowIdx: number;
    keyIdx: number;
    effect: PressEffectType;
    id: number;
  } | null>(null);
  const [popupKey, setPopupKey] = useState<{
    id: string;
    label: string;
    sticker?: string;
  } | null>(null);
  const [trailPoints, setTrailPoints] = useState<Array<{ x: number; y: number; t: number }>>([]);
  const [isPointerDownMatrix, setIsPointerDownMatrix] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [pendingAddWord, setPendingAddWord] = useState<{
    word: string;
    bangla?: string;
    lang: SuggestionLang;
  } | null>(null);
  const [banglishAddDraft, setBanglishAddDraft] = useState<{
    banglish: string;
    bangla: string;
  } | null>(null);
  const [banglishPanelActiveField, setBanglishPanelActiveField] = useState<'bangla' | 'banglish'>(
    'bangla'
  );
  const banglishAddDraftRef = useRef(banglishAddDraft);
  banglishAddDraftRef.current = banglishAddDraft;
  const banglishPanelActiveFieldRef = useRef(banglishPanelActiveField);
  banglishPanelActiveFieldRef.current = banglishPanelActiveField;
  const banglishDraftCursorRef = useRef<number>(0);
  const banglishDraftAnchorRef = useRef<number | null>(null);
  const banglishPanelBnInputRef = useRef<HTMLInputElement | null>(null);
  const banglishPanelEnInputRef = useRef<HTMLInputElement | null>(null);
  const resolvedLayoutLangRef = useRef<'bn' | 'en'>('en');
  const [melodyPulse, setMelodyPulse] = useState<{ count: number; nonce: number } | null>(null);
  const melodyPulseTimerRef = useRef<number | null>(null);
  const pressedWordKeysRef = useRef<KeyHopPoint[]>([]);
  const lastSpacebarPosRef = useRef<KeyHopPoint>({ xPct: 50, yPct: 86, label: 'space' });
  const hopRunSeqRef = useRef(0);
  const [activeHopRun, setActiveHopRun] = useState<ActiveHopRun | null>(null);
  const [activePondJump, setActivePondJump] = useState<ActiveHopRun | null>(null);
  const hopClearTimerRef = useRef<number | null>(null);
  const pondClearTimerRef = useRef<number | null>(null);
  const sceneSeqRef = useRef(0);
  const [activeScene, setActiveScene] = useState<ActiveKeyboardScene | null>(null);
  const sceneClearTimerRef = useRef<number | null>(null);
  const [activePondKeyId, setActivePondKeyId] = useState<string | null>(null);
  const [resizeInlineOpen, setResizeInlineOpen] = useState(false);
  const [dbReadyTick, setDbReadyTick] = useState(0);
  const matrixRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const keyboardBoxRef = useRef<HTMLDivElement | null>(null);

  const [floatingRect, setFloatingRect] = useState({
    x: state.settings.floatingX ?? 16,
    y: state.settings.floatingY ?? 110,
    width: state.settings.floatingWidthPx ?? 320,
    heightScale: state.settings.floatingHeightScale ?? 1,
  });
  const floatingRectRef = useRef(floatingRect);
  floatingRectRef.current = floatingRect;

  useEffect(() => {
    setFloatingRect({
      x: state.settings.floatingX ?? 16,
      y: state.settings.floatingY ?? 110,
      width: state.settings.floatingWidthPx ?? 320,
      heightScale: state.settings.floatingHeightScale ?? 1,
    });
  }, [
    state.settings.floatingX,
    state.settings.floatingY,
    state.settings.floatingWidthPx,
    state.settings.floatingHeightScale,
  ]);

  useEffect(() => {
    if (!state.effect.spacebarAquarium?.typeKeyPond) {
      setActivePondKeyId(null);
    }
  }, [state.effect.spacebarAquarium?.typeKeyPond]);

  useEffect(() => {
    return () => {
      if (sceneClearTimerRef.current) {
        window.clearTimeout(sceneClearTimerRef.current);
      }
    };
  }, []);

  const triggerKeyboardSceneForKey = useCallback(
    (key: KeyboardKey, layoutId: string) => {
      const cfg = mergeKeyboardSceneEffectsConfig(state.effect.keyboardSceneEffects);
      const matched = matchSceneRuleForKeyPress(cfg, layoutId, key);
      if (!matched) return;
      const nonce = ++sceneSeqRef.current;
      const dur = Math.max(200, Math.min(4000, matched.durationMs || 1600));
      setActiveScene({ nonce, sceneId: matched.sceneId, durationMs: dur });
      if (sceneClearTimerRef.current) {
        window.clearTimeout(sceneClearTimerRef.current);
      }
      sceneClearTimerRef.current = window.setTimeout(() => {
        setActiveScene((prev) => (prev?.nonce === nonce ? null : prev));
      }, dur + 80);
    },
    [state.effect.keyboardSceneEffects]
  );

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const lastTapRef = useRef<MultiTapHistoryEntry | null>(null);
  const calcJustEvaluatedRef = useRef<boolean>(false);
  const lastShiftTapRef = useRef<number>(0);
  const longPressTimerRef = useRef<number | null>(null);
  const spaceLongPressSwipeTimerRef = useRef<number | null>(null);
  const backspaceRepeatRef = useRef<number | null>(null);
  const longPressTriggeredRef = useRef<boolean>(false);

  // Animated Suggestion Bar & Pandora Animated State
  const [tappedSuggestionWord, setTappedSuggestionWord] = useState<string | null>(null);
  const [typingBoostNonce, setTypingBoostNonce] = useState(0);
  const lastPressedPosRef = useRef<{ xPct: number; yPct: number }>({ xPct: 50, yPct: 50 });
  const lastContextualOriginRef = useRef<{ key: KeyboardKey; insertedText: string } | null>(null);
  const recentOriginEntriesRef = useRef<
    Array<{ key: KeyboardKey; insertedText: string; startIdx: number }>
  >([]);

  const pandoraCfg: PandoraAnimatedConfig = {
    ...DEFAULT_PANDORA_ANIMATED_CONFIG,
    ...(state.effect.pandoraAnimated ?? {}),
  };

  useEffect(() => {
    if (!pandoraCfg.enabled || !pandoraCfg.autoCycleEnabled) return;
    const intervalMs = Math.max(8, pandoraCfg.autoCycleSeconds || 18) * 1000;
    const timer = window.setInterval(() => {
      onUpdateState((prev) => {
        const cur = prev.effect.pandoraAnimated ?? DEFAULT_PANDORA_ANIMATED_CONFIG;
        if (!cur.enabled || !cur.autoCycleEnabled) return prev;
        const curIdx = PANDORA_ANIMATED_PRESETS.findIndex((p) => p.id === cur.presetId);
        const nextPreset = PANDORA_ANIMATED_PRESETS[(curIdx + 1) % PANDORA_ANIMATED_PRESETS.length];
        const baseTheme =
          prev.themes.find((t) => t.id === prev.activeThemeId) ?? prev.themes[0];
        const animatedThemeId = `pandora_anim_${nextPreset.id}`;
        const builtTheme = {
          ...baseTheme,
          id: animatedThemeId,
          name: `${nextPreset.name} · Animated`,
          source: 'custom' as const,
          accentColor: nextPreset.accentColor,
          defaultBackground: nextPreset.livePreset
            ? {
                type: 'live_wallpaper' as const,
                solidColor: nextPreset.gradientFrom,
                gradientFrom: nextPreset.gradientFrom,
                gradientTo: nextPreset.gradientTo,
                gradientAngle: 135,
                livePreset: nextPreset.livePreset,
              }
            : {
                type: 'animation' as const,
                solidColor: nextPreset.gradientFrom,
                gradientFrom: nextPreset.gradientFrom,
                gradientTo: nextPreset.gradientTo,
                gradientAngle: 135,
                animationStyle: 'aurora' as const,
              },
          perLayoutBackgrounds: {},
          keyStyle: {
            ...baseTheme.keyStyle,
            backgroundColor: nextPreset.keyBg,
            textColor: nextPreset.keyText,
            borderWidth: 1,
            borderColor: `${nextPreset.accentColor}55`,
            glossy: true,
          },
        };
        const exists = prev.themes.some((t) => t.id === animatedThemeId);
        const nextThemes = exists
          ? prev.themes.map((t) => (t.id === animatedThemeId ? builtTheme : t))
          : [builtTheme, ...prev.themes];
        return {
          ...prev,
          themes: nextThemes,
          activeThemeId: animatedThemeId,
          effect: {
            ...prev.effect,
            pressEffectEnabled: true,
            pressEffect: nextPreset.pressEffect,
            toolbarOutline: {
              ...DEFAULT_TOOLBAR_OUTLINE_CONFIG,
              ...(prev.effect.toolbarOutline ?? {}),
              enabled: true,
              style: nextPreset.outlineStyle,
              primaryColor: nextPreset.accentColor,
            },
            suggestionBarConfig: {
              ...DEFAULT_SUGGESTION_BAR_CONFIG,
              ...(prev.effect.suggestionBarConfig ?? {}),
              themeId: nextPreset.sugThemeId,
            },
            pandoraAnimated: {
              ...cur,
              presetId: nextPreset.id,
              particleOverlay: nextPreset.particleOverlay,
            },
          },
        };
      });
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [pandoraCfg.enabled, pandoraCfg.autoCycleEnabled, pandoraCfg.autoCycleSeconds, onUpdateState]);

  const triggerReactiveTypingBoost = useCallback(
    (isGoodbye = false) => {
      if (pandoraCfg.enabled && pandoraCfg.reactiveBoost && !isGoodbye) {
        setTypingBoostNonce((n) => n + 1);
      }
    },
    [pandoraCfg.enabled, pandoraCfg.reactiveBoost]
  );

  // Live Keyboard-Reactive Desk Buddy State
  const [isBuddyTyping, setIsBuddyTyping] = useState<boolean>(false);
  const [buddyTypingSpeed, setBuddyTypingSpeed] = useState<number>(3);
  const [buddyTypingZone, setBuddyTypingZone] = useState<'left' | 'center' | 'right'>('center');
  const [buddyTypingXPct, setBuddyTypingXPct] = useState<number>(50);
  const buddyTypingXPctRef = useRef<number>(50);
  const [buddyIdleSubState, setBuddyIdleSubState] = useState<BuddyIdleSubState>('calm');
  const [buddyFunctionalReaction, setBuddyFunctionalReaction] = useState<BuddyFunctionalReaction>('none');
  const [buddyActiveActivity, setBuddyActiveActivity] = useState<import('../types/keyboard').DeskBuddyAction>('idle');
  const [dynamicBuddyPos, setDynamicBuddyPos] = useState<'left' | 'center' | 'right'>('center');
  const typingKeyTimesRef = useRef<number[]>([]);
  const stopTypingTimeoutRef = useRef<number | null>(null);
  const reactionTimeoutRef = useRef<number | null>(null);
  const activityTimeoutRef = useRef<number | null>(null);
  const lastTrailPtRef = useRef<{ x: number; y: number; t: number } | null>(null);
  const pendingTrailPtRef = useRef<{ x: number; y: number; t: number } | null>(null);
  const trailRafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (stopTypingTimeoutRef.current) window.clearTimeout(stopTypingTimeoutRef.current);
      if (reactionTimeoutRef.current) window.clearTimeout(reactionTimeoutRef.current);
      if (activityTimeoutRef.current) window.clearTimeout(activityTimeoutRef.current);
      if (trailRafRef.current) window.cancelAnimationFrame(trailRafRef.current);
    };
  }, []);

  const sugBarBuddyConfig = state.effect.suggestionBarConfig ?? DEFAULT_SUGGESTION_BAR_CONFIG;

  // Extra activities interval timer (triggers randomly between typing pauses)
  useEffect(() => {
    if (
      sugBarBuddyConfig.buddyEnabled === false ||
      sugBarBuddyConfig.buddyExtraActivitiesEnabled === false ||
      !sugBarBuddyConfig.buddySelectedActivities ||
      sugBarBuddyConfig.buddySelectedActivities.length === 0
    ) {
      return;
    }
    const baseSec = Math.max(5, Math.min(60, sugBarBuddyConfig.buddyActivityIntervalSec ?? 14));
    let timer: number | null = null;

    const scheduleNext = () => {
      const variance =
        sugBarBuddyConfig.buddyRandomActivityDuration !== false ? Math.random() * 0.6 - 0.3 : 0;
      const delayMs = Math.max(3500, Math.round(baseSec * (1 + variance) * 1000));

      timer = window.setTimeout(() => {
        if (!isBuddyTyping && sugBarBuddyConfig.buddySelectedActivities?.length) {
          const acts = sugBarBuddyConfig.buddySelectedActivities;
          const chosen = acts[Math.floor(Math.random() * acts.length)];
          setBuddyActiveActivity(chosen);
          playBuddyCueSound(
            sugBarBuddyConfig.buddySoundEnabled,
            resolveLayoutSoundSettings(state, activePreviewLayoutId || state.settings.defaultLayouts.main),
            'activity'
          );
          if (activityTimeoutRef.current) window.clearTimeout(activityTimeoutRef.current);
          activityTimeoutRef.current = window.setTimeout(() => {
            setBuddyActiveActivity('idle');
          }, 3400);
        }
        scheduleNext();
      }, delayMs);
    };

    scheduleNext();

    return () => {
      if (timer) window.clearTimeout(timer);
      if (activityTimeoutRef.current) window.clearTimeout(activityTimeoutRef.current);
    };
  }, [
    sugBarBuddyConfig.buddyEnabled,
    sugBarBuddyConfig.buddyExtraActivitiesEnabled,
    sugBarBuddyConfig.buddySelectedActivities,
    sugBarBuddyConfig.buddyActivityIntervalSec,
    sugBarBuddyConfig.buddyRandomActivityDuration,
    sugBarBuddyConfig.buddySoundEnabled,
    isBuddyTyping,
    state,
    activePreviewLayoutId,
  ]);

  // Dynamic Position Change Timer
  useEffect(() => {
    if (sugBarBuddyConfig.buddyPosition !== 'dynamic_random') return;
    const intervalSec = Math.max(2, Math.min(20, sugBarBuddyConfig.buddyPositionChangeSec ?? 6));
    const timer = window.setInterval(() => {
      setDynamicBuddyPos((prev) => (prev === 'left' ? 'center' : prev === 'center' ? 'right' : 'left'));
    }, intervalSec * 1000);
    return () => window.clearInterval(timer);
  }, [sugBarBuddyConfig.buddyPosition, sugBarBuddyConfig.buddyPositionChangeSec]);

  useEffect(() => {
    if (activePreviewLayoutId && state.layouts.some((l) => l.id === activePreviewLayoutId)) {
      setCurrentLayoutId(activePreviewLayoutId);
    }
  }, [activePreviewLayoutId, state.layouts]);

  const activeLayout: KeyboardLayout = useMemo(() => {
    return (
      state.layouts.find((l) => l.id === currentLayoutId) ||
      state.layouts.find((l) => l.id === state.settings.defaultLayouts.main) ||
      state.layouts[0]
    );
  }, [state.layouts, currentLayoutId, state.settings.defaultLayouts.main]);

  useEffect(() => {
    if (isMainLanguageLayout(activeLayout)) {
      lastLanguageLayoutIdRef.current = activeLayout.id;
    }
  }, [activeLayout]);

  const effectiveSize = useMemo(
    () => resolveLayoutSizeSettings(state, activeLayout.id),
    [state, activeLayout.id]
  );
  const effectiveSound = useMemo(
    () => resolveLayoutSoundSettings(state, activeLayout.id),
    [state, activeLayout.id]
  );
  const effectiveFxTiming = useMemo(
    () => resolveLayoutEffectTiming(state.effect, activeLayout.id),
    [state.effect, activeLayout.id]
  );
  const hasLayoutFontOverride = useMemo(
    () => hasLayoutSizeFontOverride(state, activeLayout.id),
    [state, activeLayout.id]
  );

  // Smooth Keyboard Show & Layout Change Transitions + Sounds
  const transitionDurationMs = Math.max(80, Math.min(600, state.settings.transitionDurationMs ?? 260));
  const keyboardShowTransition = state.settings.keyboardShowTransition ?? 'spring_rise';
  const layoutChangeTransition = state.settings.layoutChangeTransition ?? 'soft_fade';
  const [showAnimActive, setShowAnimActive] = useState(false);
  const [layoutAnimActive, setLayoutAnimActive] = useState(false);
  const [layoutSlideDir, setLayoutSlideDir] = useState<1 | -1>(1);
  const showAnimTimerRef = useRef<number | null>(null);
  const layoutAnimTimerRef = useRef<number | null>(null);
  const mountedAtRef = useRef<number>(Date.now());
  const lastImeFocusAtRef = useRef<number>(0);
  const prevLayoutIdRef = useRef<string>(activeLayout.id);
  const transitionSoundRef = useRef(state.settings.transitionSound);
  transitionSoundRef.current = state.settings.transitionSound;
  const customSoundsRef = useRef(state.customSounds);
  customSoundsRef.current = state.customSounds;
  const customTransitionSoundIdRef = useRef(state.settings.customTransitionSoundId);
  customTransitionSoundIdRef.current = state.settings.customTransitionSoundId;
  const soundSettingsRef = useRef(effectiveSound);
  soundSettingsRef.current = effectiveSound;
  const durationRef = useRef(transitionDurationMs);
  durationRef.current = transitionDurationMs;
  const showTrTypeRef = useRef(keyboardShowTransition);
  showTrTypeRef.current = keyboardShowTransition;
  const layoutTrTypeRef = useRef(layoutChangeTransition);
  layoutTrTypeRef.current = layoutChangeTransition;

  useEffect(() => {
    return () => {
      if (melodyPulseTimerRef.current) {
        window.clearTimeout(melodyPulseTimerRef.current);
        melodyPulseTimerRef.current = null;
      }
      if (hopClearTimerRef.current) {
        window.clearTimeout(hopClearTimerRef.current);
        hopClearTimerRef.current = null;
      }
      if (pondClearTimerRef.current) {
        window.clearTimeout(pondClearTimerRef.current);
        pondClearTimerRef.current = null;
      }
    };
  }, []);

  const triggerSpacebarWordMelody = useCallback(
    (beforeText: string): number => {
      if (!state.effect.spacebarMelody?.enabled) return 0;
      const word = extractTrailingTypedWordForMelody(beforeText);
      if (!word) return 0;
      const playedCount = playSpacebarWordMelody(
        word,
        state.effect.spacebarMelody,
        effectiveSound,
        false
      );
      if (playedCount > 0) {
        if (melodyPulseTimerRef.current) {
          window.clearTimeout(melodyPulseTimerRef.current);
        }
        setMelodyPulse((prev) => ({
          count: playedCount,
          nonce: (prev?.nonce ?? 0) + 1,
        }));
        melodyPulseTimerRef.current = window.setTimeout(() => {
          setMelodyPulse(null);
          melodyPulseTimerRef.current = null;
        }, 900);
      }
      return playedCount;
    },
    [effectiveSound, state.effect.spacebarMelody]
  );

  const clearPendingAddWord = useCallback(() => {
    setPendingAddWord((curr) => (curr ? null : curr));
  }, []);

  const checkUnknownWordOnSpace = useCallback(
    (beforeText: string): boolean => {
      if (
        activeLayout.transliterationMode === 'banglish' ||
        activeLayout.id === 'layout-bn-banglish'
      ) {
        setPendingAddWord((curr) => (curr ? null : curr));
        return false;
      }
      const candidate = extractTrailingWordCandidate(beforeText, resolvedLayoutLangRef.current);
      if (candidate && !isWordInDictionarySync(candidate.lang, candidate.word)) {
        setPendingAddWord(candidate);
        return true;
      }
      setPendingAddWord((curr) => (curr ? null : curr));
      return false;
    },
    [activeLayout.id, activeLayout.transliterationMode]
  );

  const triggerSpacebarHopEffects = useCallback(
    (beforeText: string) => {
      const hopCfg = mergeKeyHopTrailConfig(state.effect.keyHopTrail);
      const pondCfg = mergeSpacebarAquariumConfig(state.effect.spacebarAquarium);
      const shouldHop = hopCfg.enabled;
      const shouldPondJump = pondCfg.enabled && pondCfg.jumpOnSpace;

      const captured = pressedWordKeysRef.current.slice(-20);
      pressedWordKeysRef.current = [];
      if (!shouldHop && !shouldPondJump) return;

      let points: KeyHopPoint[] = captured;
      if (points.length === 0) {
        const trailing = extractTrailingTypedWordForMelody(beforeText);
        if (!trailing) return;
        // Map typed characters to real layout key positions when available, else QWERTY preview coords
        const chars = Array.from(trailing).slice(-14);
        const mapped: KeyHopPoint[] = [];
        const rows = activeLayout.rows;
        const rowCount = Math.max(1, rows.length);
        for (const ch of chars) {
          let found: KeyHopPoint | null = null;
          const lower = ch.toLowerCase();
          for (let rIdx = 0; rIdx < rows.length; rIdx++) {
            const keys = rows[rIdx].keys;
            for (let kIdx = 0; kIdx < keys.length; kIdx++) {
              const k = keys[kIdx];
              const match =
                k.singlePress?.toLowerCase() === lower ||
                k.label?.toLowerCase() === lower ||
                k.doublePress?.toLowerCase() === lower ||
                k.shiftOutput?.toLowerCase() === lower;
              if (match) {
                found = {
                  xPct: Math.max(5, Math.min(95, ((kIdx + 0.5) / Math.max(1, keys.length)) * 100)),
                  yPct: Math.max(8, Math.min(88, ((rIdx + 0.5) / rowCount) * 86)),
                  label: ch,
                  keyId: k.id,
                };
                break;
              }
            }
            if (found) break;
          }
          if (found) mapped.push(found);
        }
        points = mapped.length > 0 ? mapped : buildSamplePreviewPoints(trailing);
      }
      if (points.length === 0) return;

      const spacePt = lastSpacebarPosRef.current;

      if (shouldHop) {
        hopRunSeqRef.current += 1;
        setActiveHopRun({
          id: hopRunSeqRef.current,
          points,
          variant: hopCfg.variant,
          speed: hopCfg.speed,
          size: hopCfg.size,
        });
        if (hopClearTimerRef.current) window.clearTimeout(hopClearTimerRef.current);
        hopClearTimerRef.current = window.setTimeout(() => {
          setActiveHopRun(null);
          hopClearTimerRef.current = null;
        }, 1050);
      }

      if (shouldPondJump) {
        const pondPreset = getSpacebarAquariumPreset(pondCfg.variant);
        hopRunSeqRef.current += 1;
        setActivePondJump({
          id: hopRunSeqRef.current,
          startPoint: spacePt,
          points,
          variant: pondPreset.jumperVariant,
          speed: 'fast',
          size: pondCfg.size,
          fishPalette: pondPreset.fishPalettes[hopRunSeqRef.current % pondPreset.fishPalettes.length],
          fishPalettes: pondPreset.fishPalettes,
          together: Boolean(pondCfg.together),
        });
        if (pondClearTimerRef.current) window.clearTimeout(pondClearTimerRef.current);
        pondClearTimerRef.current = window.setTimeout(() => {
          setActivePondJump(null);
          pondClearTimerRef.current = null;
        }, 1050);
      }
    },
    [activeLayout.rows, state.effect.keyHopTrail, state.effect.spacebarAquarium]
  );

  const triggerShowTransition = useCallback((playAudio: boolean) => {
    if (showAnimTimerRef.current) {
      window.clearTimeout(showAnimTimerRef.current);
      showAnimTimerRef.current = null;
    }
    if (showTrTypeRef.current !== 'none') {
      setShowAnimActive(false);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setShowAnimActive(true);
        });
      });
      showAnimTimerRef.current = window.setTimeout(() => {
        setShowAnimActive(false);
      }, durationRef.current + 60);
    }
    if (playAudio) {
      playTransitionSound(
        transitionSoundRef.current,
        soundSettingsRef.current,
        'show',
        customSoundsRef.current,
        customTransitionSoundIdRef.current
      );
    }
  }, []);

  const triggerLayoutTransition = useCallback((playAudio: boolean, dir: 1 | -1 = 1) => {
    if (layoutAnimTimerRef.current) {
      window.clearTimeout(layoutAnimTimerRef.current);
      layoutAnimTimerRef.current = null;
    }
    setLayoutSlideDir(dir);
    if (layoutTrTypeRef.current !== 'none') {
      setLayoutAnimActive(false);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setLayoutAnimActive(true);
        });
      });
      layoutAnimTimerRef.current = window.setTimeout(() => {
        setLayoutAnimActive(false);
      }, durationRef.current + 60);
    }
    if (playAudio) {
      playTransitionSound(
        transitionSoundRef.current,
        soundSettingsRef.current,
        'layout',
        customSoundsRef.current,
        customTransitionSoundIdRef.current
      );
    }
  }, []);

  useEffect(() => {
    if (imeOnlyMode) {
      triggerShowTransition(false);
    }
    const onShowPreview = () => {
      setKeyboardHidden(false);
      triggerShowTransition(true);
    };
    const onLayoutPreview = () => {
      triggerLayoutTransition(true, 1);
    };
    window.addEventListener('talgol:preview-show-transition', onShowPreview);
    window.addEventListener('talgol:preview-layout-transition', onLayoutPreview);
    return () => {
      window.removeEventListener('talgol:preview-show-transition', onShowPreview);
      window.removeEventListener('talgol:preview-layout-transition', onLayoutPreview);
      if (showAnimTimerRef.current) window.clearTimeout(showAnimTimerRef.current);
      if (layoutAnimTimerRef.current) window.clearTimeout(layoutAnimTimerRef.current);
    };
  }, [imeOnlyMode, triggerShowTransition, triggerLayoutTransition]);

  useEffect(() => {
    if (!imeOnlyMode) return;
    const onImeFocus = () => {
      const now = Date.now();
      if (now - lastImeFocusAtRef.current < 160) return;
      lastImeFocusAtRef.current = now;
      triggerShowTransition(true);
    };
    window.addEventListener('focus', onImeFocus);
    return () => window.removeEventListener('focus', onImeFocus);
  }, [imeOnlyMode, triggerShowTransition]);

  useEffect(() => {
    if (prevLayoutIdRef.current !== activeLayout.id) {
      const prevIdx = state.layouts.findIndex((l) => l.id === prevLayoutIdRef.current);
      const nextIdx = state.layouts.findIndex((l) => l.id === activeLayout.id);
      const dir: 1 | -1 = prevIdx >= 0 && nextIdx >= 0 && nextIdx < prevIdx ? -1 : 1;
      prevLayoutIdRef.current = activeLayout.id;
      const shouldPlayAudio = Date.now() - mountedAtRef.current > 450;
      triggerLayoutTransition(shouldPlayAudio, dir);
    }
  }, [activeLayout.id, state.layouts, triggerLayoutTransition]);

  const activeTheme = useMemo(() => {
    const layoutCustomThemeId =
      state.settings.layoutThemeMap?.[activeLayout.id] || activeLayout.themeId;
    if (layoutCustomThemeId) {
      const found = state.themes.find((t) => t.id === layoutCustomThemeId);
      if (found) return found;
    }
    return state.themes.find((t) => t.id === state.activeThemeId) || state.themes[0];
  }, [state.themes, state.activeThemeId, state.settings.layoutThemeMap, activeLayout]);

  const resolvedBackground: LayoutBackgroundConfig = useMemo(() => {
    return (
      activeTheme.perLayoutBackgrounds[activeLayout.id] ||
      activeTheme.perLayoutBackgrounds[activeLayout.category] ||
      activeTheme.defaultBackground
    );
  }, [activeTheme, activeLayout]);

  useEffect(() => {
    preloadSuggestionDatabases();
    return onSuggestionDbReady(() => setDbReadyTick((n) => n + 1));
  }, []);

  const renderedRows = useMemo(() => {
    const extra: KeyboardLayout['rows'] = [];
    if (
      state.settings.showTextEditingRow &&
      activeLayout.category !== 'phone' &&
      activeLayout.category !== 'edit'
    ) {
      const editKeys = state.settings.textEditingRowKeys ?? DEFAULT_TEXT_EDITING_ROW_KEYS;
      if (editKeys.length > 0) {
        const editH = Math.max(
          24,
          Math.min(
            72,
            state.settings.textEditingRowHeightPx ?? Math.round(effectiveSize.rowHeightPx * 0.76)
          )
        );
        extra.push({
          id: '__extra_edit_row__',
          heightPx: editH,
          keys: editKeys,
        });
      }
    }
    if (state.settings.showNumberRow && activeLayout.category === 'custom') {
      const numKeys = state.settings.numberRowKeys ?? DEFAULT_NUMBER_ROW_KEYS;
      if (numKeys.length > 0) {
        const numH = Math.max(
          24,
          Math.min(
            72,
            state.settings.numberRowHeightPx ?? Math.round(effectiveSize.rowHeightPx * 0.82)
          )
        );
        extra.push({
          id: '__extra_num_row__',
          heightPx: numH,
          keys: numKeys,
        });
      }
    }
    return [...extra, ...activeLayout.rows];
  }, [
    state.settings.showTextEditingRow,
    state.settings.textEditingRowKeys,
    state.settings.textEditingRowHeightPx,
    state.settings.showNumberRow,
    state.settings.numberRowKeys,
    state.settings.numberRowHeightPx,
    effectiveSize.rowHeightPx,
    activeLayout.category,
    activeLayout.rows,
  ]);

  const showToast = useCallback((msg: string) => {
    setStatusNotice(msg);
    window.setTimeout(() => {
      setStatusNotice((curr) => (curr === msg ? null : curr));
    }, 2000);
  }, []);

  const persistClipboardList = useCallback((list: string[]) => {
    try {
      window.localStorage.setItem(CLIPBOARD_STORAGE_KEY, JSON.stringify(list));
    } catch {
      // ignore storage quota
    }
  }, []);

  const pushClipboardItem = useCallback(
    (raw: string) => {
      if (!raw || !raw.trim()) return;
      setClipboard((prev) => {
        const next = [raw, ...prev.filter((x) => x !== raw)].slice(0, 30);
        persistClipboardList(next);
        return next;
      });
      getNativeImeConnection()?.addClipboardItem?.(raw);
    },
    [persistClipboardList]
  );

  const persistLockedClipboard = useCallback((list: string[]) => {
    try {
      window.localStorage.setItem('talgol_clipboard_locked_v1', JSON.stringify(list));
    } catch {
      // ignore
    }
  }, []);

  const toggleLockClipboardItem = useCallback(
    (item: string) => {
      setLockedClipboardItems((prev) => {
        const exists = prev.includes(item);
        const next = exists ? prev.filter((x) => x !== item) : [...prev, item];
        persistLockedClipboard(next);
        showToast(exists ? 'Unlocked clipboard item' : 'Locked clipboard item');
        return next;
      });
    },
    [persistLockedClipboard, showToast]
  );

  const removeClipboardItem = useCallback(
    (item: string, force = false) => {
      if (!force && lockedClipboardItems.includes(item)) {
        showToast('Locked item — unlock first');
        return;
      }
      setClipboard((prev) => {
        const next = prev.filter((x) => x !== item);
        persistClipboardList(next);
        return next;
      });
      setSelectedClipItem((curr) => (curr === item ? null : curr));
      getNativeImeConnection()?.deleteClipboardItem?.(item);
    },
    [lockedClipboardItems, persistClipboardList, showToast]
  );

  const clearClipboardAll = useCallback(() => {
    setClipboard((prev) => {
      const preserved = prev.filter((x) => lockedClipboardItems.includes(x));
      persistClipboardList(preserved);
      if (preserved.length === 0) {
        getNativeImeConnection()?.clearClipboardHistory?.();
      }
      showToast(
        preserved.length > 0
          ? `Cleared unlocked items (${preserved.length} locked kept)`
          : 'Cleared clipboard'
      );
      return preserved;
    });
    setSelectedClipItem(null);
  }, [lockedClipboardItems, persistClipboardList, showToast]);

  const refreshClipboardHistory = useCallback(() => {
    const conn = getNativeImeConnection();
    if (conn?.getClipboardHistory) {
      try {
        const raw = conn.getClipboardHistory();
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const clean = parsed.filter((x): x is string => typeof x === 'string' && x.trim().length > 0);
          setClipboard(clean);
          persistClipboardList(clean);
          return;
        }
      } catch {
        // ignore parse errors
      }
    }
    if (!imeOnlyMode && typeof navigator !== 'undefined' && navigator.clipboard?.readText) {
      navigator.clipboard
        .readText()
        .then((clipText) => {
          if (clipText && clipText.trim()) {
            setClipboard((prev) => {
              if (prev[0] === clipText) return prev;
              const next = [clipText, ...prev.filter((x) => x !== clipText)].slice(0, 30);
              persistClipboardList(next);
              return next;
            });
          }
        })
        .catch(() => {});
    }
  }, [imeOnlyMode, persistClipboardList]);

  useEffect(() => {
    window.__talgolClipboardUpdated = (historyJson: string) => {
      try {
        const parsed = JSON.parse(historyJson);
        if (Array.isArray(parsed)) {
          const clean = parsed.filter((x): x is string => typeof x === 'string' && x.trim().length > 0);
          setClipboard(clean);
          persistClipboardList(clean);
        }
      } catch {
        // ignore
      }
    };
    refreshClipboardHistory();
    window.addEventListener('focus', refreshClipboardHistory);
    document.addEventListener('visibilitychange', refreshClipboardHistory);
    return () => {
      delete window.__talgolClipboardUpdated;
      window.removeEventListener('focus', refreshClipboardHistory);
      document.removeEventListener('visibilitychange', refreshClipboardHistory);
    };
  }, [persistClipboardList, refreshClipboardHistory]);

  const commitTextChange = useCallback(
    (newText: string, newCursor: number, recordUndo = true) => {
      if (recordUndo) {
        setUndoStack((prev) => [...prev.slice(-30), textRef.current]);
        setRedoStack([]);
      }
      textRef.current = newText;
      setText(newText);
      const clamped = Math.max(0, Math.min(newText.length, newCursor));
      cursorRef.current = clamped;
      setCursor(clamped);
      requestAnimationFrame(() => {
        const ta = textareaRef.current;
        if (ta) {
          if (!imeOnlyMode && document.activeElement !== ta) {
            ta.focus({ preventScroll: true });
          }
          if (!imeOnlyMode || document.activeElement === ta) {
            ta.setSelectionRange(clamped, clamped);
          }
        }
      });
    },
    [imeOnlyMode]
  );

  const applyCursorMove = useCallback((nextPos: number, prevPos?: number) => {
    const activeBanglishDraft = banglishAddDraftRef.current;
    if (activeBanglishDraft) {
      const field = banglishPanelActiveFieldRef.current;
      const curVal = activeBanglishDraft[field];
      const clampedDraft = Math.max(0, Math.min(curVal.length, nextPos));
      const originDraft = prevPos ?? banglishDraftCursorRef.current;
      if (selectionModeRef.current) {
        if (banglishDraftAnchorRef.current === null) {
          banglishDraftAnchorRef.current = originDraft;
        }
      } else {
        banglishDraftAnchorRef.current = null;
      }
      banglishDraftCursorRef.current = clampedDraft;
      requestAnimationFrame(() => {
        const inp =
          field === 'bangla' ? banglishPanelBnInputRef.current : banglishPanelEnInputRef.current;
        if (!inp) return;
        isProgrammaticSelectionRef.current = true;
        const activeMode = selectionModeRef.current;
        const anchor = banglishDraftAnchorRef.current;
        const s = activeMode && anchor !== null ? Math.min(anchor, clampedDraft) : clampedDraft;
        const e = activeMode && anchor !== null ? Math.max(anchor, clampedDraft) : clampedDraft;
        const dir: 'forward' | 'backward' =
          activeMode && anchor !== null && clampedDraft < anchor ? 'backward' : 'forward';
        inp.setSelectionRange(s, e, dir);
        requestAnimationFrame(() => {
          isProgrammaticSelectionRef.current = false;
        });
      });
      return;
    }

    const clamped = Math.max(0, Math.min(textRef.current.length, nextPos));
    const origin = prevPos ?? cursorRef.current;
    if (selectionModeRef.current) {
      if (selectionAnchorRef.current === null) {
        selectionAnchorRef.current = origin;
        setSelectionAnchor(origin);
      }
    } else if (selectionAnchorRef.current !== null) {
      selectionAnchorRef.current = null;
      setSelectionAnchor(null);
    }
    cursorRef.current = clamped;
    setCursor(clamped);
    requestAnimationFrame(() => {
      const ta = textareaRef.current;
      if (!ta) return;
      isProgrammaticSelectionRef.current = true;
      ta.focus({ preventScroll: true });
      const activeMode = selectionModeRef.current;
      const anchor = selectionAnchorRef.current;
      const s = activeMode && anchor !== null ? Math.min(anchor, clamped) : clamped;
      const e = activeMode && anchor !== null ? Math.max(anchor, clamped) : clamped;
      const dir: 'forward' | 'backward' =
        activeMode && anchor !== null && clamped < anchor ? 'backward' : 'forward';
      ta.setSelectionRange(s, e, dir);
      requestAnimationFrame(() => {
        isProgrammaticSelectionRef.current = false;
      });
    });
  }, []);

  const moveCursorByStep = useCallback(
    (delta: -1 | 1) => {
      if (banglishAddDraftRef.current) {
        const prevDraftPos = banglishDraftCursorRef.current;
        applyCursorMove(prevDraftPos + delta, prevDraftPos);
        return;
      }
      const nativeConn = imeOnlyMode ? getNativeImeConnection() : null;
      if (nativeConn?.performEditAction) {
        nativeConn.performEditAction(delta < 0 ? 'Left' : 'Right');
      }
      const prevPos = cursorRef.current;
      applyCursorMove(prevPos + delta, prevPos);
    },
    [applyCursorMove, imeOnlyMode]
  );

  // Apply multi-character combination rules & ChangeTo rules for the active layout
  const applyCombinationRules = useCallback(
    (fullText: string, curPos: number): { text: string; cursor: number } => {
      const layoutRules = state.rules
        .filter((r) => r.enabled && r.layoutId === activeLayout.id && r.inputs.length >= 2)
        .sort((a, b) => b.inputs.join('').length - a.inputs.join('').length);

      let before = fullText.slice(0, curPos);
      const after = fullText.slice(curPos);
      let changed = false;

      for (const rule of layoutRules) {
        const seq = rule.inputs.join('');
        if (seq && before.endsWith(seq)) {
          before = before.slice(0, before.length - seq.length) + rule.output;
          changed = true;
          break;
        }
      }

      const changeRules = (state.changeToRules ?? [])
        .filter((r) => r.enabled && (!r.layoutId || r.layoutId === activeLayout.id) && r.from)
        .sort((a, b) => b.from.length - a.from.length);

      for (const cr of changeRules) {
        if (before.endsWith(cr.from)) {
          before = before.slice(0, before.length - cr.from.length) + cr.to;
          changed = true;
          break;
        }
      }

      if (changed) {
        return {
          text: before + after,
          cursor: before.length,
        };
      }
      return { text: fullText, cursor: curPos };
    },
    [state.rules, state.changeToRules, activeLayout.id]
  );

  const insertStringAtCursor = useCallback(
    (str: string, replaceBeforeCount = 0, isVoice = false) => {
      const activeAiTarget = aiTypingModeRef.current;
      if (activeAiTarget !== 'none') {
        if (str === '\n') {
          setAiTypingMode('none');
          setAiAutoRunAction(activeAiTarget);
          return;
        }
        const applyChunk = (prev: string) => {
          const base =
            replaceBeforeCount > 0
              ? prev.slice(0, Math.max(0, prev.length - replaceBeforeCount))
              : prev;
          return base + str;
        };
        if (activeAiTarget === 'prompt') setAiPromptDraft(applyChunk);
        else setAiChatDraft(applyChunk);
        if (!isVoice) triggerReactiveTypingBoost(false);
        return;
      }

      const activeBanglishDraft = banglishAddDraftRef.current;
      if (activeBanglishDraft) {
        const field = banglishPanelActiveFieldRef.current;
        if (str === '\n') {
          const en = activeBanglishDraft.banglish.trim();
          const bn = activeBanglishDraft.bangla.trim();
          if (en && bn) {
            const added = addUserBanglishWord(en, bn);
            setBanglishAddDraft(null);
            if (added) {
              showToast(`"${en} ➽ ${bn}" banglish database এ যুক্ত হয়েছে`);
            }
          }
          return;
        }
        const curVal = activeBanglishDraft[field];
        const curPos = Math.max(0, Math.min(curVal.length, banglishDraftCursorRef.current));
        const curAnchor = banglishDraftAnchorRef.current;
        const selStart =
          curAnchor !== null
            ? Math.min(curAnchor, curPos)
            : Math.max(0, curPos - replaceBeforeCount);
        const selEnd = curAnchor !== null ? Math.max(curAnchor, curPos) : curPos;
        const rawBefore = curVal.slice(0, selStart);
        const rawAfter = curVal.slice(selEnd);
        const combined = rawBefore + str + rawAfter;
        let nextCursor = selStart + str.length;
        let finalFieldText = combined;

        if (!isVoice) {
          const ruled = applyCombinationRules(combined, nextCursor);
          if (ruled.text !== combined) {
            finalFieldText = ruled.text;
            nextCursor = ruled.cursor;
          }
          if (activeLayout.keyModifyingRules) {
            const modified = applyLayoutKeyModifyingRules(
              finalFieldText,
              nextCursor,
              activeLayout.keyModifyingRules
            );
            if (modified.text !== finalFieldText) {
              finalFieldText = modified.text;
              nextCursor = modified.cursor;
            }
          }
          if (activeLayout.replacingModule) {
            const replaced = applyLayoutReplacingModule(
              finalFieldText,
              nextCursor,
              activeLayout.replacingModule,
              str
            );
            if (replaced.text !== finalFieldText) {
              finalFieldText = replaced.text;
              nextCursor = replaced.cursor;
            }
          }
          triggerReactiveTypingBoost(false);
        }

        banglishDraftAnchorRef.current = null;
        banglishDraftCursorRef.current = nextCursor;
        setBanglishAddDraft((curr) => (curr ? { ...curr, [field]: finalFieldText } : curr));
        requestAnimationFrame(() => {
          const inp =
            field === 'bangla' ? banglishPanelBnInputRef.current : banglishPanelEnInputRef.current;
          if (inp) {
            isProgrammaticSelectionRef.current = true;
            inp.setSelectionRange(nextCursor, nextCursor);
            requestAnimationFrame(() => {
              isProgrammaticSelectionRef.current = false;
            });
          }
        });
        return;
      }

      const curText = textRef.current;
      const curPos = cursorRef.current;
      const curAnchor = selectionAnchorRef.current;
      const selStart =
        curAnchor !== null ? Math.min(curAnchor, curPos) : Math.max(0, curPos - replaceBeforeCount);
      const selEnd = curAnchor !== null ? Math.max(curAnchor, curPos) : curPos;

      const prevBefore = curText.slice(0, curPos);
      const rawBefore = curText.slice(0, selStart);
      const rawAfter = curText.slice(selEnd);
      const combined = rawBefore + str + rawAfter;
      let nextCursor = selStart + str.length;
      let finalText = combined;

      if (isVoice) {
        setVoiceRanges((prev) => [
          ...prev,
          { start: selStart, end: selStart + str.length, value: str },
        ]);
      } else {
        // Apply multi-character key rules + per-layout Key Modifying Rules + Replacing Module
        const ruled = applyCombinationRules(combined, nextCursor);
        if (ruled.text !== combined) {
          finalText = ruled.text;
          nextCursor = ruled.cursor;
        }
        if (activeLayout.keyModifyingRules) {
          const modified = applyLayoutKeyModifyingRules(
            finalText,
            nextCursor,
            activeLayout.keyModifyingRules
          );
          if (modified.text !== finalText) {
            finalText = modified.text;
            nextCursor = modified.cursor;
          }
        }
        if (activeLayout.replacingModule) {
          const replaced = applyLayoutReplacingModule(
            finalText,
            nextCursor,
            activeLayout.replacingModule,
            str
          );
          if (replaced.text !== finalText) {
            finalText = replaced.text;
            nextCursor = replaced.cursor;
          }
        }
        setVoiceRanges((prev) =>
          reconcileVoiceRanges(prev, selStart, selEnd, finalText.length - rawBefore.length - rawAfter.length)
        );
      }

      if (imeOnlyMode) {
        const conn = getNativeImeConnection();
        if (conn) {
          if (replaceBeforeCount > 0 && prevBefore.length < replaceBeforeCount) {
            if (conn.replaceText) {
              conn.replaceText(replaceBeforeCount, str);
            } else {
              conn.deleteSurrounding?.(replaceBeforeCount, 0);
              if (str) conn.commitText?.(str);
            }
          } else {
            const newBefore = finalText.slice(0, nextCursor);
            let commonPrefixLen = 0;
            const maxCheck = Math.min(prevBefore.length, newBefore.length);
            while (commonPrefixLen < maxCheck && prevBefore[commonPrefixLen] === newBefore[commonPrefixLen]) {
              commonPrefixLen++;
            }
            const deleteCount = prevBefore.length - commonPrefixLen;
            const commitChunk = newBefore.slice(commonPrefixLen);
            if (deleteCount > 0 && conn.replaceText) {
              conn.replaceText(deleteCount, commitChunk);
            } else if (deleteCount > 0 && conn.deleteSurrounding) {
              conn.deleteSurrounding(deleteCount, 0);
              if (commitChunk) conn.commitText?.(commitChunk);
            } else if (commitChunk) {
              conn.commitText?.(commitChunk);
            }
          }
        }
      }

      if (!isVoice) {
        triggerReactiveTypingBoost(false);
      }

      selectionAnchorRef.current = null;
      setSelectionAnchor(null);
      commitTextChange(finalText, nextCursor);
    },
    [
      activeLayout.keyModifyingRules,
      activeLayout.replacingModule,
      applyCombinationRules,
      commitTextChange,
      imeOnlyMode,
      triggerReactiveTypingBoost,
    ]
  );

  const deleteOneChar = useCallback(
    (forward = false) => {
      setPendingAddWord((curr) => (curr ? null : curr));
      const activeAiTarget = aiTypingModeRef.current;
      if (activeAiTarget !== 'none') {
        if (!forward) {
          const trimLast = (prev: string) => {
            const chars = Array.from(prev);
            chars.pop();
            return chars.join('');
          };
          if (activeAiTarget === 'prompt') setAiPromptDraft(trimLast);
          else setAiChatDraft(trimLast);
        }
        return;
      }

      const activeBanglishDraft = banglishAddDraftRef.current;
      if (activeBanglishDraft) {
        const field = banglishPanelActiveFieldRef.current;
        const curVal = activeBanglishDraft[field];
        const curPos = Math.max(0, Math.min(curVal.length, banglishDraftCursorRef.current));
        const curAnchor = banglishDraftAnchorRef.current;
        let nextVal = curVal;
        let nextCursor = curPos;
        if (curAnchor !== null && curAnchor !== curPos) {
          const s = Math.min(curAnchor, curPos);
          const e = Math.max(curAnchor, curPos);
          nextVal = curVal.slice(0, s) + curVal.slice(e);
          nextCursor = s;
        } else if (forward) {
          if (curPos >= curVal.length) return;
          nextVal = curVal.slice(0, curPos) + curVal.slice(curPos + 1);
          nextCursor = curPos;
        } else {
          if (curPos <= 0) return;
          const chars = Array.from(curVal.slice(0, curPos));
          const removed = chars.pop() ?? '';
          nextVal = chars.join('') + curVal.slice(curPos);
          nextCursor = curPos - removed.length;
        }
        banglishDraftAnchorRef.current = null;
        banglishDraftCursorRef.current = nextCursor;
        setBanglishAddDraft((curr) => (curr ? { ...curr, [field]: nextVal } : curr));
        requestAnimationFrame(() => {
          const inp =
            field === 'bangla' ? banglishPanelBnInputRef.current : banglishPanelEnInputRef.current;
          if (inp) {
            isProgrammaticSelectionRef.current = true;
            inp.setSelectionRange(nextCursor, nextCursor);
            requestAnimationFrame(() => {
              isProgrammaticSelectionRef.current = false;
            });
          }
        });
        return;
      }

      const curText = textRef.current;
      const curPos = cursorRef.current;
      const curAnchor = selectionAnchorRef.current;

      if (imeOnlyMode) {
        const conn = getNativeImeConnection();
        if (conn) {
          if (forward) {
            conn.deleteSurrounding?.(0, 1);
          } else {
            const chars = Array.from(curText.slice(0, curPos));
            const removed = chars.pop() ?? '';
            conn.deleteSurrounding?.(Math.max(1, removed.length), 0);
          }
        }
      }
      if (curAnchor !== null && curAnchor !== curPos) {
        const s = Math.min(curAnchor, curPos);
        const e = Math.max(curAnchor, curPos);
        const next = curText.slice(0, s) + curText.slice(e);
        setVoiceRanges((prev) => reconcileVoiceRanges(prev, s, e, 0));
        selectionAnchorRef.current = null;
        setSelectionAnchor(null);
        commitTextChange(next, s);
        return;
      }
      if (forward) {
        if (curPos >= curText.length) return;
        const next = curText.slice(0, curPos) + curText.slice(curPos + 1);
        setVoiceRanges((prev) => reconcileVoiceRanges(prev, curPos, curPos + 1, 0));
        commitTextChange(next, curPos);
      } else {
        if (curPos <= 0) return;
        const chars = Array.from(curText.slice(0, curPos));
        const removed = chars.pop() ?? '';
        const newBefore = chars.join('');
        const next = newBefore + curText.slice(curPos);
        const delStart = curPos - removed.length;
        setVoiceRanges((prev) => reconcileVoiceRanges(prev, delStart, curPos, 0));
        commitTextChange(next, delStart);
      }
    },
    [commitTextChange, imeOnlyMode]
  );

  useEffect(() => {
    textRef.current = text;
    insertStringRef.current = insertStringAtCursor;
  }, [text, insertStringAtCursor]);

  // Built-in Bengali & English Voice Input Engine (Web Speech API + Native Android SpeechRecognizer)
  const stopVoiceInput = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
      recognitionRef.current = null;
    }
    if (simVoiceTimerRef.current) {
      window.clearTimeout(simVoiceTimerRef.current);
      simVoiceTimerRef.current = null;
    }
    stopNativeAndroidVoice();
    setIsListening(false);
    setVoiceInterim('');
    setVoiceRms(0);
  }, []);

  useEffect(() => {
    window.__talgolVoicePartial = (partialText: string) => {
      setVoiceError(null);
      setVoiceInterim(partialText || '');
    };
    window.__talgolVoiceResult = (finalText: string) => {
      const clean = (finalText || '').trim();
      if (clean) {
        const nativeBefore = imeOnlyMode
          ? getNativeImeConnection()?.getTextBeforeCursor?.(32)
          : undefined;
        const curText =
          typeof nativeBefore === 'string' && nativeBefore.length > 0
            ? nativeBefore
            : textRef.current;
        const prefix = curText && !curText.endsWith(' ') && !curText.endsWith('\n') ? ' ' : '';
        insertStringRef.current(`${prefix}${clean} `, 0, true);
      }
      setVoiceInterim('');
      setVoiceError(null);
      setIsListening(false);
      setVoiceRms(0);
    };
    window.__talgolVoiceError = (msg: string) => {
      setVoiceError(msg || 'ভয়েস ইনপুট পাওয়া যায়নি');
      setVoiceInterim('');
      setIsListening(false);
      setVoiceRms(0);
    };
    window.__talgolVoiceEnd = () => {
      setIsListening(false);
      setVoiceInterim('');
      setVoiceRms(0);
    };
    window.__talgolVoiceRms = (db: number) => {
      setVoiceRms(Math.max(0, Math.min(10, db)));
    };
    return () => {
      delete window.__talgolVoicePartial;
      delete window.__talgolVoiceResult;
      delete window.__talgolVoiceError;
      delete window.__talgolVoiceEnd;
      delete window.__talgolVoiceRms;
    };
  }, [imeOnlyMode]);

  const startVoiceInput = useCallback(() => {
    if (isListening) {
      stopVoiceInput();
      return;
    }

    playVoiceCueSound(effectiveSound, 'start');
    // Start a fresh voice dictation session so eraser deletes ONLY newly dictated words
    setVoiceRanges([]);
    setVoiceError(null);
    setVoiceInterim('');
    setIsListening(true);

    // 1. Native Android APK SpeechRecognizer bridge (works reliably in WebView & IME)
    if (startNativeAndroidVoice(state.settings.voiceLang)) {
      return;
    }

    // 2. Web Speech API in modern browsers
    const w = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    const SpeechRec = w.SpeechRecognition || w.webkitSpeechRecognition;

    if (!SpeechRec) {
      setIsListening(false);
      setVoiceError('এই ব্রাউজারে Voice API সাপোর্ট নেই (Chrome / TalGol APK ব্যবহার করুন)');
      return;
    }

    try {
      const rec = new SpeechRec();
      rec.lang = state.settings.voiceLang;
      rec.continuous = true;
      rec.interimResults = true;

      rec.onresult = (event) => {
        let interim = '';
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const res = event.results[i];
          const chunk = res[0]?.transcript ?? '';
          if (res.isFinal) {
            finalTranscript += chunk;
          } else {
            interim += chunk;
          }
        }
        setVoiceError(null);
        setVoiceInterim(interim);
        if (finalTranscript.trim()) {
          const curText = textRef.current;
          const prefix = curText && !curText.endsWith(' ') && !curText.endsWith('\n') ? ' ' : '';
          const hubSmart = state.settings.aiVoiceHub?.smartFormatting;
          const hubLang = state.settings.aiVoiceHub?.voiceLanguage ?? state.settings.voiceLang;
          const formatted = hubSmart
            ? applySmartVoiceFormatting(finalTranscript.trim(), hubLang)
            : finalTranscript.trim();
          insertStringRef.current(`${prefix}${formatted} `, 0, true);
          setVoiceInterim('');
        }
      };

      rec.onerror = (ev?: unknown) => {
        const errCode = (ev as { error?: string } | undefined)?.error;
        let msg = 'ভয়েস ইনপুট চালু করা যায়নি, আবার চেষ্টা করুন';
        if (errCode === 'not-allowed' || errCode === 'service-not-allowed') {
          msg = 'মাইক্রোফোন অনুমতি দিন (Site Settings > Microphone)';
        } else if (errCode === 'no-speech') {
          msg = 'কোনো কথা শোনা যায়নি, আবার বলুন';
        } else if (errCode === 'audio-capture') {
          msg = 'মাইক্রোফোন পাওয়া যায়নি';
        } else if (errCode === 'network') {
          msg = 'ভয়েস শনাক্তকরণের জন্য ইন্টারনেট সংযোগ প্রয়োজন';
        }
        setVoiceError(msg);
        setIsListening(false);
        setVoiceInterim('');
      };

      rec.onend = () => {
        setIsListening(false);
        setVoiceInterim('');
      };

      recognitionRef.current = rec;
      rec.start();
    } catch {
      setIsListening(false);
      setVoiceError('মাইক্রোফোন চালু করা যায়নি');
    }
  }, [
    isListening,
    stopVoiceInput,
    effectiveSound,
    state.settings.voiceLang,
    state.settings.aiVoiceHub?.smartFormatting,
    state.settings.aiVoiceHub?.voiceLanguage,
  ]);

  const eraseVoiceTypedText = useCallback(() => {
    playVoiceCueSound(effectiveSound, 'erase');
    if (isListening) {
      stopVoiceInput();
    }

    if (voiceRanges.length === 0) {
      showToast('নতুন ভয়েস লেখা নেই');
      return;
    }

    const newestFirst = [...voiceRanges].reverse();

    if (imeOnlyMode) {
      const conn = getNativeImeConnection();
      if (conn?.deleteVoiceChunks) {
        conn.deleteVoiceChunks(JSON.stringify(newestFirst.map((r) => r.value)));
      } else if (conn?.deleteSurrounding) {
        const totalLen = newestFirst.reduce((acc, r) => acc + r.value.length, 0);
        if (totalLen > 0) conn.deleteSurrounding(totalLen, 0);
      }
    }

    // Remove ONLY the exact recorded voice-inserted segments; never touch earlier text
    let updated = text;
    let nextCursorPos = cursor;
    for (const range of newestFirst) {
      const safeStart = Math.max(0, Math.min(updated.length, range.start));
      const safeEnd = Math.max(safeStart, Math.min(updated.length, range.end));
      if (updated.slice(safeStart, safeEnd) === range.value) {
        updated = updated.slice(0, safeStart) + updated.slice(safeEnd);
        if (nextCursorPos > safeStart) {
          nextCursorPos = Math.max(safeStart, nextCursorPos - range.value.length);
        }
      } else {
        // Tight local search only within +/- 6 chars of recorded range so earlier text is never touched
        const windowStart = Math.max(0, safeStart - 6);
        const windowEnd = Math.min(updated.length, safeEnd + 6);
        const localSlice = updated.slice(windowStart, windowEnd);
        let relIdx = localSlice.lastIndexOf(range.value);
        let matchLen = range.value.length;
        if (relIdx < 0 && range.value.trim()) {
          const trimmed = range.value.trim();
          relIdx = localSlice.lastIndexOf(trimmed);
          matchLen = trimmed.length;
        }
        if (relIdx >= 0) {
          const absIdx = windowStart + relIdx;
          updated = updated.slice(0, absIdx) + updated.slice(absIdx + matchLen);
          if (nextCursorPos > absIdx) {
            nextCursorPos = Math.max(absIdx, nextCursorPos - matchLen);
          }
        }
      }
    }

    setVoiceRanges([]);
    setVoiceInterim('');
    setVoiceError(null);
    commitTextChange(updated, nextCursorPos);
    showToast('নতুন ভয়েস লেখা মুছে ফেলা হয়েছে');
  }, [
    voiceRanges,
    text,
    cursor,
    isListening,
    stopVoiceInput,
    imeOnlyMode,
    commitTextChange,
    effectiveSound,
    showToast,
  ]);

  const switchLayoutByCategory = useCallback(
    (
      category:
        | 'main'
        | 'numpad'
        | 'numpadBengali'
        | 'symbol'
        | 'symbol2'
        | 'phone'
        | 'calculator'
        | 'edit'
        | 'edit2'
        | 'macro'
        | 'layoutSwitcher'
    ) => {
      setPendingAddWord((curr) => (curr ? null : curr));
      setActiveSubPanel('none');
      if (
        category === 'calculator' ||
        category === 'edit' ||
        category === 'edit2' ||
        category === 'macro' ||
        category === 'numpad' ||
        category === 'numpadBengali' ||
        category === 'phone'
      ) {
        setToolsVisible(false);
      }
      const targetId =
        category === 'main'
          ? resolvePreferredMainLayoutId(
              state.layouts,
              lastLanguageLayoutIdRef.current || loadLastLanguageLayoutId(),
              state.settings.defaultLayouts.main
            )
          : category === 'layoutSwitcher'
          ? state.settings.defaultLayouts.themeSwitcher ||
            state.settings.defaultLayouts.layoutSwitcher
          : category === 'numpadBengali'
          ? state.settings.defaultLayouts.numpad2 || state.settings.defaultLayouts.numpadBengali
          : category === 'edit2'
          ? state.settings.defaultLayouts.edit2 || 'layout-edit2-default'
          : state.settings.defaultLayouts[category];
      const found =
        (targetId && state.layouts.find((l) => l.id === targetId)) ||
        (category === 'numpadBengali'
          ? state.layouts.find((l) => l.subCategory === 'numpad_bengali')
          : category === 'symbol2'
          ? state.layouts.find((l) => l.subCategory === 'symbol_2')
          : category === 'edit2'
          ? state.layouts.find((l) => l.subCategory === 'edit_2' || l.id === 'layout-edit2-default') ||
            state.layouts.find((l) => l.category === 'edit')
          : category === 'edit'
          ? state.layouts.find((l) => l.category === 'edit' && l.subCategory !== 'edit_2') ||
            state.layouts.find((l) => l.category === 'edit')
          : category === 'layoutSwitcher'
          ? state.layouts.find((l) => l.subCategory === 'layout_switcher')
          : state.layouts.find((l) => l.category === category));
      if (found) {
        setCurrentLayoutId(found.id);
        onChangeActivePreviewLayout?.(found.id);
      }
    },
    [state.settings.defaultLayouts, state.layouts, onChangeActivePreviewLayout]
  );

  const executeAction = useCallback(
    (action: LongPressAction, explicitTargetLayoutId?: string) => {
      if (action === 'None') return;
      if (action !== 'Spacebar') {
        setPendingAddWord((curr) => (curr ? null : curr));
      }
      if (explicitTargetLayoutId) {
        const directLayout = state.layouts.find((l) => l.id === explicitTargetLayoutId);
        if (directLayout) {
          if (isMainLanguageLayout(directLayout)) {
            lastLanguageLayoutIdRef.current = directLayout.id;
            saveLastLanguageLayoutId(directLayout.id);
          }
          setActiveSubPanel('none');
          setCurrentLayoutId(directLayout.id);
          onChangeActivePreviewLayout?.(directLayout.id);
          return;
        }
      }
      const nativeConn = imeOnlyMode ? getNativeImeConnection() : null;

      switch (action) {
        case 'Tab':
          insertStringAtCursor('\t');
          break;
        case 'Backspace':
          calcJustEvaluatedRef.current = false;
          deleteOneChar(false);
          break;
        case 'Enter':
          calcJustEvaluatedRef.current = false;
          insertStringAtCursor('\n');
          break;
        case 'Spacebar': {
          calcJustEvaluatedRef.current = false;
          const nativeBefore = imeOnlyMode
            ? getNativeImeConnection()?.getTextBeforeCursor?.(64)
            : undefined;
          const beforeText =
            imeOnlyMode && typeof nativeBefore === 'string'
              ? nativeBefore
              : textRef.current.slice(0, cursorRef.current);
          triggerSpacebarWordMelody(beforeText);
          triggerSpacebarHopEffects(beforeText);
          const isBanglishActive =
            activeLayout.transliterationMode === 'banglish' ||
            activeLayout.id === 'layout-bn-banglish';
          if (isBanglishActive) {
            const m = beforeText.match(/([a-zA-Z]+)$/);
            if (m && m[1]) {
              const rawBanglish = m[1];
              const converted = queryWordSuggestionsSync('banglish', rawBanglish, false, 1)[0];
              const isUnknownBanglish =
                state.settings.showSuggestionBar &&
                activeSubPanel === 'none' &&
                activeLayout.category !== 'calculator' &&
                rawBanglish.length >= 2 &&
                !isBanglishWordInDictionarySync(rawBanglish);
              if (isUnknownBanglish) {
                setPendingAddWord({
                  word: rawBanglish,
                  bangla:
                    converted && converted !== rawBanglish
                      ? converted
                      : transliterateBanglishToBengali(rawBanglish),
                  lang: 'banglish',
                });
              } else {
                clearPendingAddWord();
              }
              if (converted && converted !== rawBanglish) {
                insertStringAtCursor(converted + ' ', rawBanglish.length);
                break;
              }
              insertStringAtCursor(' ');
              break;
            }
          }
          if (state.settings.showSuggestionBar && activeSubPanel === 'none' && activeLayout.category !== 'calculator') {
            checkUnknownWordOnSpace(beforeText);
          } else {
            clearPendingAddWord();
          }
          insertStringAtCursor(' ');
          break;
        }
        case 'Shift':
          setShiftOnce((prev) => !prev);
          break;
        case 'Symbol switch':
        case 'Open symbol 1':
          if (activeLayout.category === 'symbol') {
            switchLayoutByCategory('main');
          } else {
            switchLayoutByCategory('symbol');
          }
          break;
        case 'Open symbol 2':
          switchLayoutByCategory('symbol2');
          break;
        case 'numpad toggle':
        case 'Open numpad':
          if (activeLayout.category === 'numpad') {
            switchLayoutByCategory('main');
          } else {
            switchLayoutByCategory('numpad');
          }
          break;
        case 'Open numpad 2':
          switchLayoutByCategory('numpadBengali');
          break;
        case 'Open text editing':
          if (activeLayout.category === 'edit') {
            switchLayoutByCategory('main');
          } else {
            switchLayoutByCategory('edit');
          }
          break;
        case 'Open text editing 2':
          if (activeLayout.category === 'edit' && activeLayout.subCategory === 'edit_2') {
            switchLayoutByCategory('main');
          } else {
            switchLayoutByCategory('edit2');
          }
          break;
        case 'Open macro':
          if (activeLayout.category === 'custom' && activeLayout.subCategory === 'macro') {
            switchLayoutByCategory('main');
          } else {
            switchLayoutByCategory('macro');
          }
          break;
        case 'Open calculator':
          if (activeLayout.category === 'calculator') {
            switchLayoutByCategory('main');
          } else {
            switchLayoutByCategory('calculator');
          }
          break;
        case 'Open phone':
          if (activeLayout.category === 'phone') {
            switchLayoutByCategory('main');
          } else {
            switchLayoutByCategory('phone');
          }
          break;
        case 'Undo':
          if (nativeConn?.performEditAction) {
            nativeConn.performEditAction('Undo');
          } else if (undoStack.length > 0) {
            const prev = undoStack[undoStack.length - 1];
            setRedoStack((r) => [...r, text]);
            setUndoStack((u) => u.slice(0, -1));
            setText(prev);
            setCursor(prev.length);
          }
          break;
        case 'Redo':
          if (nativeConn?.performEditAction) {
            nativeConn.performEditAction('Redo');
          } else if (redoStack.length > 0) {
            const next = redoStack[redoStack.length - 1];
            setUndoStack((u) => [...u, text]);
            setRedoStack((r) => r.slice(0, -1));
            setText(next);
            setCursor(next.length);
          }
          break;
        case 'Cut': {
          if (nativeConn?.performEditAction) {
            nativeConn.performEditAction('Cut');
            window.setTimeout(refreshClipboardHistory, 180);
          } else {
            const ta = textareaRef.current;
            const domStart = ta?.selectionStart ?? cursor;
            const domEnd = ta?.selectionEnd ?? cursor;
            const hasDomSel = domEnd > domStart;
            const s = hasDomSel
              ? domStart
              : selectionAnchor !== null && selectionAnchor !== cursor
              ? Math.min(selectionAnchor, cursor)
              : 0;
            const e = hasDomSel
              ? domEnd
              : selectionAnchor !== null && selectionAnchor !== cursor
              ? Math.max(selectionAnchor, cursor)
              : text.length;
            const selected = text.slice(s, e);
            if (selected) {
              pushClipboardItem(selected);
              navigator.clipboard?.writeText(selected).catch(() => {});
              setSelectionAnchor(null);
              commitTextChange(text.slice(0, s) + text.slice(e), s);
            }
          }
          showToast('Cut to clipboard');
          break;
        }
        case 'Copy': {
          if (nativeConn?.performEditAction) {
            nativeConn.performEditAction('Copy');
            window.setTimeout(refreshClipboardHistory, 180);
          } else {
            const ta = textareaRef.current;
            const domStart = ta?.selectionStart ?? cursor;
            const domEnd = ta?.selectionEnd ?? cursor;
            const toCopy =
              domEnd > domStart
                ? text.slice(domStart, domEnd)
                : selectionAnchor !== null && selectionAnchor !== cursor
                ? text.slice(Math.min(selectionAnchor, cursor), Math.max(selectionAnchor, cursor))
                : text;
            if (toCopy) {
              pushClipboardItem(toCopy);
              navigator.clipboard?.writeText(toCopy).catch(() => {});
              showToast('Copied');
            }
          }
          break;
        }
        case 'Copy all':
          if (nativeConn?.performEditAction) {
            nativeConn.performEditAction('Copy all');
            window.setTimeout(refreshClipboardHistory, 200);
          } else if (text) {
            pushClipboardItem(text);
            navigator.clipboard?.writeText(text).catch(() => {});
            showToast('Copied all text');
          }
          break;
        case 'Paste': {
          if (nativeConn?.performEditAction) {
            nativeConn.performEditAction('Paste');
          } else {
            const clip = clipboard[0];
            if (clip) insertStringAtCursor(clip);
          }
          break;
        }
        case 'Select all':
          if (nativeConn?.performEditAction) {
            nativeConn.performEditAction('Select all');
          } else {
            setSelectionAnchor(0);
            setCursor(text.length);
            requestAnimationFrame(() => {
              textareaRef.current?.focus({ preventScroll: true });
              textareaRef.current?.setSelectionRange(0, text.length);
            });
          }
          break;
        case 'Forward delete':
          deleteOneChar(true);
          break;
        case 'Delete next word': {
          if (nativeConn?.performEditAction) {
            nativeConn.performEditAction('Delete next word');
          }
          const curText = textRef.current;
          const curPos = cursorRef.current;
          if (curPos < curText.length) {
            let i = curPos;
            if (curText[i] === '\n') {
              i += 1;
            } else {
              while (i < curText.length && curText[i] !== '\n' && /\s/.test(curText[i])) i += 1;
              while (i < curText.length && !/\s/.test(curText[i])) i += 1;
            }
            if (i > curPos) {
              setSelectionAnchor(null);
              commitTextChange(curText.slice(0, curPos) + curText.slice(i), curPos);
            }
          }
          break;
        }
        case 'Delete prev word': {
          if (nativeConn?.performEditAction) {
            nativeConn.performEditAction('Delete prev word');
          }
          const curText = textRef.current;
          const curPos = cursorRef.current;
          if (curPos > 0) {
            let i = curPos;
            if (curText[i - 1] === '\n') {
              i -= 1;
            } else {
              while (i > 0 && curText[i - 1] !== '\n' && /\s/.test(curText[i - 1])) i -= 1;
              while (i > 0 && !/\s/.test(curText[i - 1])) i -= 1;
            }
            if (i < curPos) {
              setSelectionAnchor(null);
              commitTextChange(curText.slice(0, i) + curText.slice(curPos), i);
            }
          }
          break;
        }
        case 'Delete line': {
          if (nativeConn?.performEditAction) {
            nativeConn.performEditAction('Delete line');
          }
          const res = deleteCurrentLine(textRef.current, cursorRef.current);
          if (res.changed) {
            setSelectionAnchor(null);
            commitTextChange(res.text, res.cursor);
          }
          break;
        }
        case 'Delete paragraph': {
          if (nativeConn?.performEditAction) {
            nativeConn.performEditAction('Delete paragraph');
          }
          const res = deleteCurrentParagraph(textRef.current, cursorRef.current);
          if (res.changed) {
            setSelectionAnchor(null);
            commitTextChange(res.text, res.cursor);
          }
          break;
        }
        case 'Clear':
        case 'delete all':
          if (banglishAddDraftRef.current) {
            const field = banglishPanelActiveFieldRef.current;
            banglishDraftAnchorRef.current = null;
            banglishDraftCursorRef.current = 0;
            setBanglishAddDraft((curr) => (curr ? { ...curr, [field]: '' } : curr));
            break;
          }
          if (nativeConn?.performEditAction) {
            nativeConn.performEditAction('delete all');
          }
          setSelectionAnchor(null);
          setVoiceRanges([]);
          commitTextChange('', 0);
          break;
        case 'Toggle selection': {
          const next = !selectionModeRef.current;
          selectionModeRef.current = next;
          setSelectionMode(next);
          if (banglishAddDraftRef.current) {
            if (next) {
              const field = banglishPanelActiveFieldRef.current;
              const inp =
                field === 'bangla'
                  ? banglishPanelBnInputRef.current
                  : banglishPanelEnInputRef.current;
              const livePos = inp
                ? inp.selectionDirection === 'backward'
                  ? inp.selectionStart ?? banglishDraftCursorRef.current
                  : inp.selectionEnd ?? banglishDraftCursorRef.current
                : banglishDraftCursorRef.current;
              const anchorPos = Math.max(
                0,
                Math.min(banglishAddDraftRef.current[field].length, livePos)
              );
              banglishDraftCursorRef.current = anchorPos;
              banglishDraftAnchorRef.current = anchorPos;
            } else {
              banglishDraftAnchorRef.current = null;
            }
            showToast(next ? 'Selection Mode ON' : 'Selection Mode OFF');
            break;
          }
          if (nativeConn?.performEditAction) {
            nativeConn.performEditAction(next ? 'Toggle selection ON' : 'Toggle selection OFF');
          }
          if (next) {
            const ta = !imeOnlyMode ? textareaRef.current : null;
            const livePos = ta
              ? ta.selectionDirection === 'backward'
                ? ta.selectionStart ?? cursorRef.current
                : ta.selectionEnd ?? cursorRef.current
              : cursorRef.current;
            const anchorPos = Math.max(0, Math.min(textRef.current.length, livePos));
            cursorRef.current = anchorPos;
            setCursor(anchorPos);
            selectionAnchorRef.current = anchorPos;
            setSelectionAnchor(anchorPos);
          } else {
            selectionAnchorRef.current = null;
            setSelectionAnchor(null);
          }
          showToast(next ? 'Selection Mode ON' : 'Selection Mode OFF');
          break;
        }
        case 'Left': {
          if (banglishAddDraftRef.current) {
            const prevPos = banglishDraftCursorRef.current;
            applyCursorMove(prevPos - 1, prevPos);
            break;
          }
          if (nativeConn?.performEditAction) {
            nativeConn.performEditAction('Left');
          }
          const prevPos = cursorRef.current;
          applyCursorMove(prevPos - 1, prevPos);
          break;
        }
        case 'Right': {
          if (banglishAddDraftRef.current) {
            const prevPos = banglishDraftCursorRef.current;
            applyCursorMove(prevPos + 1, prevPos);
            break;
          }
          if (nativeConn?.performEditAction) {
            nativeConn.performEditAction('Right');
          }
          const prevPos = cursorRef.current;
          applyCursorMove(prevPos + 1, prevPos);
          break;
        }
        case 'Up': {
          if (nativeConn?.performEditAction) {
            nativeConn.performEditAction('Up');
          }
          applyCursorMove(0, cursorRef.current);
          break;
        }
        case 'Down': {
          if (nativeConn?.performEditAction) {
            nativeConn.performEditAction('Down');
          }
          applyCursorMove(textRef.current.length, cursorRef.current);
          break;
        }
        case 'Move HOME':
          if (nativeConn?.performEditAction) {
            nativeConn.performEditAction('Move HOME');
          }
          applyCursorMove(0, cursorRef.current);
          break;
        case 'Move END':
          if (nativeConn?.performEditAction) {
            nativeConn.performEditAction('Move END');
          }
          applyCursorMove(textRef.current.length, cursorRef.current);
          break;
        case 'Word left': {
          if (nativeConn?.performEditAction) {
            nativeConn.performEditAction('Word left');
          }
          const curText = textRef.current;
          const prevPos = cursorRef.current;
          let i = prevPos;
          while (i > 0 && /\s/.test(curText[i - 1])) i -= 1;
          while (i > 0 && !/\s/.test(curText[i - 1])) i -= 1;
          applyCursorMove(i, prevPos);
          break;
        }
        case 'Word right': {
          if (nativeConn?.performEditAction) {
            nativeConn.performEditAction('Word right');
          }
          const curText = textRef.current;
          const prevPos = cursorRef.current;
          let i = prevPos;
          while (i < curText.length && /\s/.test(curText[i])) i += 1;
          while (i < curText.length && !/\s/.test(curText[i])) i += 1;
          applyCursorMove(i, prevPos);
          break;
        }
        case 'Cursor move line start':
        case 'Cursor move line end':
        case 'Cursor move paragraph start':
        case 'Cursor move paragraph end':
        case 'Cursor move document start':
        case 'Cursor move document end':
        case 'Cursor move page up':
        case 'Cursor move page down': {
          if (nativeConn?.performEditAction) {
            nativeConn.performEditAction(action);
          }
          const curText = textRef.current;
          const curPos = cursorRef.current;
          let nextPos = curPos;
          if (action === 'Cursor move line start') nextPos = moveCursorLineStart(curText, curPos);
          else if (action === 'Cursor move line end') nextPos = moveCursorLineEnd(curText, curPos);
          else if (action === 'Cursor move paragraph start') nextPos = moveCursorParagraphStart(curText, curPos);
          else if (action === 'Cursor move paragraph end') nextPos = moveCursorParagraphEnd(curText, curPos);
          else if (action === 'Cursor move document start') nextPos = 0;
          else if (action === 'Cursor move document end') nextPos = curText.length;
          else if (action === 'Cursor move page up') nextPos = moveCursorPage(curText, curPos, 'up');
          else if (action === 'Cursor move page down') nextPos = moveCursorPage(curText, curPos, 'down');
          applyCursorMove(nextPos, curPos);
          break;
        }
        case 'Hide keyboard':
          triggerReactiveTypingBoost(true);
          if (nativeConn?.hideKeyboard) {
            nativeConn.hideKeyboard();
          } else {
            setKeyboardHidden(true);
          }
          break;
        case 'Open Clipboard':
          refreshClipboardHistory();
          setActiveSubPanel((p) => (p === 'clipboard' ? 'none' : 'clipboard'));
          break;
        case 'Voice input':
          startVoiceInput();
          break;
        case 'Open emoji':
          setActiveSubPanel((p) => (p === 'emoji' ? 'none' : 'emoji'));
          break;
        case 'TOGGLE_FLOATING':
          onUpdateState((prev) => ({
            ...prev,
            settings: { ...prev.settings, floatingMode: !prev.settings.floatingMode },
          }));
          showToast('Toggled Floating Mode');
          break;
        case 'TOGGLE_ONE_HANDED':
          onUpdateState((prev) => {
            const nextMode =
              prev.settings.oneHandedMode === 'off'
                ? 'right'
                : prev.settings.oneHandedMode === 'right'
                ? 'left'
                : 'off';
            return {
              ...prev,
              settings: { ...prev.settings, oneHandedMode: nextMode },
            };
          });
          break;
        case 'TOGGLE_RESIZE':
          setResizeInlineOpen((r) => !r);
          break;
        case 'SWITCH_NEXT_LANG': {
          const next = getNextLanguageLayout(state.layouts, activeLayout.id, {
            savedLastLangId: lastLanguageLayoutIdRef.current || loadLastLanguageLayoutId(),
            preferredDefaultMainId: state.settings.defaultLayouts.main,
          });
          if (next) {
            if (isMainLanguageLayout(next)) {
              lastLanguageLayoutIdRef.current = next.id;
              saveLastLanguageLayoutId(next.id);
            }
            setCurrentLayoutId(next.id);
            onChangeActivePreviewLayout?.(next.id);
            showToast(`Switched to ${next.name}`);
          }
          break;
        }
        case 'Lang globe': {
          if (!isMainLanguageLayout(activeLayout)) {
            switchLayoutByCategory('main');
          } else {
            const next = getNextLanguageLayout(state.layouts, activeLayout.id, {
              savedLastLangId: lastLanguageLayoutIdRef.current || loadLastLanguageLayoutId(),
              preferredDefaultMainId: state.settings.defaultLayouts.main,
            });
            if (next) {
              if (isMainLanguageLayout(next)) {
                lastLanguageLayoutIdRef.current = next.id;
                saveLastLanguageLayoutId(next.id);
              }
              setCurrentLayoutId(next.id);
              onChangeActivePreviewLayout?.(next.id);
              showToast(`Switched to ${next.name}`);
            }
          }
          break;
        }
        case 'Open layout picker':
          setActiveSubPanel((p) => (p === 'layout_picker' ? 'none' : 'layout_picker'));
          break;
        case 'Open layout switcher': {
          const result = switchWithinLayoutCategory(
            state.layouts,
            activeLayout.id,
            state.settings.defaultLayouts
          );
          if (result) {
            const { nextLayout, updatedDefaultLayouts } = result;
            onUpdateState((prev) => ({
              ...prev,
              settings: {
                ...prev.settings,
                defaultLayouts: {
                  ...prev.settings.defaultLayouts,
                  ...updatedDefaultLayouts,
                },
              },
            }));
            if (isMainLanguageLayout(nextLayout)) {
              lastLanguageLayoutIdRef.current = nextLayout.id;
              saveLastLanguageLayoutId(nextLayout.id);
            }
            setCurrentLayoutId(nextLayout.id);
            onChangeActivePreviewLayout?.(nextLayout.id);
            showToast(`Switched to ${nextLayout.name} (Default)`);
          } else {
            showToast(`No other layout in this category`);
            setActiveSubPanel((p) => (p === 'layout_picker' ? 'none' : 'layout_picker'));
          }
          break;
        }
        case 'IME picker':
          if (nativeConn?.switchNextIme) {
            nativeConn.switchNextIme();
          } else {
            setActiveSubPanel((p) => (p === 'ime_picker' ? 'none' : 'ime_picker'));
          }
          break;
        case 'OPEN_SETTINGS':
          onNavigateTab('home');
          break;
        case 'Open text shortcuts':
          setActiveSubPanel((p) => (p === 'shortcuts' ? 'none' : 'shortcuts'));
          break;
      }
    },
    [
      activeLayout,
      activeSubPanel,
      applyCursorMove,
      checkUnknownWordOnSpace,
      clearPendingAddWord,
      clipboard,
      commitTextChange,
      cursor,
      deleteOneChar,
      imeOnlyMode,
      insertStringAtCursor,
      onChangeActivePreviewLayout,
      onNavigateTab,
      onUpdateState,
      pushClipboardItem,
      redoStack,
      refreshClipboardHistory,
      selectionAnchor,
      showToast,
      startVoiceInput,
      state.layouts,
      state.settings.defaultLayouts,
      state.settings.showSuggestionBar,
      switchLayoutByCategory,
      text,
      triggerSpacebarHopEffects,
      triggerSpacebarWordMelody,
      undoStack,
    ]
  );

  const executeCustomSuggestionTool = useCallback(
    (item: CustomSuggestionToolItem) => {
      if (item.tapAction && item.tapAction !== 'None') {
        executeAction(item.tapAction as Parameters<typeof executeAction>[0]);
        return;
      }
      switch (item.role) {
        case 'enter':
          insertStringAtCursor(item.singlePress || '\n');
          break;
        case 'backspace':
          deleteOneChar(false);
          break;
        case 'shift':
          setShiftOnce((prev) => !prev);
          break;
        case 'space':
          insertStringAtCursor(item.singlePress || ' ');
          break;
        case 'symbol':
          executeAction('Symbol switch');
          break;
        case 'numpad':
          executeAction('numpad toggle');
          break;
        case 'lang':
          executeAction('SWITCH_NEXT_LANG');
          break;
        default:
          if (item.singlePress) {
            insertStringAtCursor(item.singlePress);
          }
          break;
      }
    },
    [deleteOneChar, executeAction, insertStringAtCursor]
  );

  const handleKeyTap = useCallback(
    (key: KeyboardKey) => {
      onSelectKeyForSizing?.(key.id);

      // Immediately clear any pending add-word prompt as soon as user starts typing/acting
      if (key.role !== 'space') {
        clearPendingAddWord();
      }

      // Auto-hide suggestion toolbar while typing non-space characters
      if (key.role !== 'space' && state.settings.hideToolsWhileTyping && toolsVisible && !isListening) {
        setToolsVisible(false);
      }

      // Compute trailing text before cursor for Spacebar word melody
      let spaceBeforeText = '';
      let spaceMelodyCount = 0;
      if (key.role === 'space') {
        const draft = banglishAddDraftRef.current;
        if (draft) {
          const fieldText = draft[banglishPanelActiveFieldRef.current];
          spaceBeforeText = fieldText.slice(
            0,
            Math.min(fieldText.length, banglishDraftCursorRef.current)
          );
        } else {
          const nativeBefore = imeOnlyMode
            ? getNativeImeConnection()?.getTextBeforeCursor?.(64)
            : undefined;
          spaceBeforeText =
            imeOnlyMode && typeof nativeBefore === 'string'
              ? nativeBefore
              : text.slice(0, cursor);
        }
        spaceMelodyCount = triggerSpacebarWordMelody(spaceBeforeText);
      }

      // Play sound (per-key theme sound > layout/global per-key sound > theme sound > layout/global default)
      // Skip regular click sound on Spacebar when the musical word melody played.
      if (spaceMelodyCount === 0) {
        const perKeyThemeSound = activeTheme.perKeyStyles?.[key.id]?.tapSoundId;
        playKeySound(
          effectiveSound,
          state.customSounds,
          key.id,
          perKeyThemeSound || activeTheme.keyStyle.tapSoundId
        );
      }

      // Haptic simulation
      if (state.settings.hapticFeedback && navigator.vibrate) {
        navigator.vibrate(Math.max(5, Math.round(state.settings.hapticStrength / 3)));
      }

      // Role handling
      if (key.role === 'shift') {
        const now = Date.now();
        if (state.ruleSettings.doubleTapShiftCapsLock && now - lastShiftTapRef.current <= state.ruleSettings.doublePressDelayMs) {
          setCapsLock((prev) => !prev);
          setShiftOnce(false);
          lastShiftTapRef.current = 0;
        } else {
          if (capsLock) {
            setCapsLock(false);
            setShiftOnce(false);
          } else {
            setShiftOnce((prev) => !prev);
          }
          lastShiftTapRef.current = now;
        }
        return;
      }

      if (key.role === 'backspace') {
        calcJustEvaluatedRef.current = false;
        lastContextualOriginRef.current = null;
        recentOriginEntriesRef.current = [];
        triggerReactiveTypingBoost(false);
        deleteOneChar(false);
        return;
      }

      if (key.role === 'enter') {
        calcJustEvaluatedRef.current = false;
        lastContextualOriginRef.current = null;
        recentOriginEntriesRef.current = [];
        triggerReactiveTypingBoost(false);
        insertStringAtCursor(key.singlePress || '\n');
        return;
      }

      if (key.role === 'space') {
        lastContextualOriginRef.current = null;
        recentOriginEntriesRef.current = [];
        triggerReactiveTypingBoost(false);
        const beforeText = spaceBeforeText;
        const lastTypedChar = beforeText.slice(-1);

        let spaceOutput: string | null = null;
        if (lastTypedChar) {
          for (const row of activeLayout.rows) {
            for (const rowKey of row.keys) {
              if (
                rowKey.behavior?.onSpaceAfter &&
                (rowKey.singlePress === lastTypedChar ||
                  rowKey.doublePress === lastTypedChar ||
                  rowKey.triplePress === lastTypedChar ||
                  rowKey.shiftOutput === lastTypedChar)
              ) {
                spaceOutput = rowKey.behavior.onSpaceAfter;
                break;
              }
            }
            if (spaceOutput !== null) break;
          }
        }
        if (spaceOutput === null && key.behavior) {
          const ctxSpace = resolveContextualKeyOutput(key, beforeText, activeLayout.charClasses, 1, false);
          spaceOutput = ctxSpace ? ctxSpace.output : null;
        }
        const isBanglishActive =
          activeLayout.transliterationMode === 'banglish' ||
          activeLayout.id === 'layout-bn-banglish';
        if (isBanglishActive && !banglishAddDraftRef.current && (spaceOutput === null || spaceOutput === ' ')) {
          const m = beforeText.match(/([a-zA-Z]+)$/);
          if (m && m[1]) {
            const rawBanglish = m[1];
            const converted = queryWordSuggestionsSync('banglish', rawBanglish, false, 1)[0];
            const isUnknownBanglish =
              state.settings.showSuggestionBar &&
              !isListening &&
              activeSubPanel === 'none' &&
              activeLayout.category !== 'calculator' &&
              rawBanglish.length >= 2 &&
              !isBanglishWordInDictionarySync(rawBanglish);
            if (isUnknownBanglish) {
              setPendingAddWord({
                word: rawBanglish,
                bangla:
                  converted && converted !== rawBanglish
                    ? converted
                    : transliterateBanglishToBengali(rawBanglish),
                lang: 'banglish',
              });
            } else {
              clearPendingAddWord();
            }
            triggerSpacebarHopEffects(beforeText);
            if (converted && converted !== rawBanglish) {
              insertStringAtCursor(converted + ' ', rawBanglish.length);
            } else {
              insertStringAtCursor(spaceOutput ?? (key.singlePress || ' '));
            }
            if (
              state.settings.showSuggestionBar &&
              !isListening &&
              activeSubPanel === 'none' &&
              !isUnknownBanglish
            ) {
              setToolsVisible(true);
            }
            return;
          }
        }
        const shouldPromptAddWord =
          !banglishAddDraftRef.current &&
          state.settings.showSuggestionBar &&
          !isListening &&
          activeSubPanel === 'none' &&
          activeLayout.category !== 'calculator'
            ? checkUnknownWordOnSpace(beforeText)
            : (clearPendingAddWord(), false);
        triggerSpacebarHopEffects(beforeText);
        insertStringAtCursor(spaceOutput ?? (key.singlePress || ' '));
        if (
          state.settings.showSuggestionBar &&
          !isListening &&
          activeSubPanel === 'none' &&
          !shouldPromptAddWord
        ) {
          setToolsVisible(true);
        }
        return;
      }

      if (key.role === 'symbol') {
        executeAction('Symbol switch');
        return;
      }

      if (key.role === 'numpad') {
        executeAction('numpad toggle');
        return;
      }

      if (key.role === 'lang') {
        if (!isMainLanguageLayout(activeLayout)) {
          switchLayoutByCategory('main');
        } else {
          executeAction('SWITCH_NEXT_LANG');
        }
        return;
      }

      // Calculator '=' and smart '( )' parenthesis handling
      if (
        activeLayout.category === 'calculator' &&
        (key.id === 'calc-eq' || key.singlePress === '=' || key.label === '=')
      ) {
        const expr = extractTrailingMathExpression(text.slice(0, cursor));
        const res = expr ? evaluateMathExpression(expr) : null;
        if (res !== null) {
          insertStringAtCursor(` = ${res}`);
          calcJustEvaluatedRef.current = true;
        } else {
          insertStringAtCursor('=');
          calcJustEvaluatedRef.current = false;
        }
        return;
      }

      if (
        activeLayout.category === 'calculator' &&
        (key.id === 'calc-lp' || key.singlePress === '()')
      ) {
        const beforeNow = text.slice(0, cursor);
        const expr = extractTrailingMathExpression(beforeNow);
        const openCount = (expr.match(/\(/g) || []).length;
        const closeCount = (expr.match(/\)/g) || []).length;
        const lastChar = expr.slice(-1);
        const shouldClose = openCount > closeCount && /[0-9%)]/.test(lastChar);
        const rawParen = shouldClose ? ')' : '(';
        const formatted = formatCalculatorInput(beforeNow, rawParen, calcJustEvaluatedRef.current);
        calcJustEvaluatedRef.current = false;
        insertStringAtCursor(formatted.text);
        return;
      }

      if (key.role === 'action') {
        const tapToRun = key.tapAction && key.tapAction !== 'None' ? key.tapAction : key.longPressAction;
        if (tapToRun && tapToRun !== 'None') {
          executeAction(tapToRun);
          return;
        }
      }

      if (key.tapAction && key.tapAction !== 'None') {
        executeAction(key.tapAction);
        return;
      }

      // Multi-tap output calculation with Condition (Single/Double/Triple) prioritized before Normal outputs
      const now = Date.now();
      const windowMs = Math.max(
        state.ruleSettings.doublePressDelayMs,
        effectiveSize.doubleTripleTapWindowMs
      );
      const isShiftActive = shiftOnce || capsLock;
      const prev = lastTapRef.current;

      const activeDraft = banglishAddDraftRef.current;
      let beforeTextForRules = '';
      if (activeDraft) {
        const draftVal = activeDraft[banglishPanelActiveFieldRef.current];
        beforeTextForRules = draftVal.slice(
          0,
          Math.min(draftVal.length, banglishDraftCursorRef.current)
        );
      } else {
        const nativeBeforeForRules = imeOnlyMode
          ? getNativeImeConnection()?.getTextBeforeCursor?.(64)
          : undefined;
        beforeTextForRules =
          imeOnlyMode && typeof nativeBeforeForRules === 'string'
            ? nativeBeforeForRules
            : text.slice(0, cursor);
      }

      const resolvedTap = resolveTapWithConditionPriority({
        key,
        prev,
        now,
        windowMs,
        isShiftActive,
        beforeTextForRules,
        charClasses: activeLayout.charClasses,
      });
      let output = resolvedTap.output;
      let replaceCount = resolvedTap.replaceCount;
      const {
        nextTapCount,
        hasMultiTap,
        addedContextReplace,
        seqBaseBeforeText,
      } = resolvedTap;

      // Check beforeNextCharRules across offset 0 (immediate), offset 1 (1 char later), offset 2 (2 chars later)
      let fusedFromPrevRule = false;
      if (nextTapCount === 1 && output) {
        const candidates = [
          output,
          key.singlePress,
          isShiftActive ? key.shiftOutput : '',
          key.label,
        ].filter((c): c is string => Boolean(c));

        const recentOrigins = recentOriginEntriesRef.current;
        for (let idx = recentOrigins.length - 1; idx >= 0; idx -= 1) {
          const entry = recentOrigins[idx];
          const rules = entry.key.behavior?.beforeNextCharRules;
          if (!rules || !rules.length) continue;

          const startIdx = entry.startIdx;
          const endOfOrigin = startIdx + entry.insertedText.length;
          if (endOfOrigin > beforeTextForRules.length) continue;
          const actualOriginSlice = beforeTextForRules.slice(startIdx, endOfOrigin);
          if (actualOriginSlice !== entry.insertedText) continue;

          const gapSlice = beforeTextForRules.slice(endOfOrigin);
          const gapCharCount = Array.from(gapSlice).length;
          if (gapCharCount > 2) continue;

          const matchedRule = rules.find((r) => {
            if (!r.nextChars || r.output === undefined || r.output === '') return false;
            const ruleOffset = r.offset ?? 0;
            if (ruleOffset !== gapCharCount) return false;
            const tokens = parseTriggerTokens(r.nextChars);
            return tokens.some((t) => candidates.includes(t));
          });

          if (matchedRule) {
            if (matchedRule.matchMode === 'replace_origin_only' && gapCharCount > 0) {
              output = `${matchedRule.output}${gapSlice}${output}`;
            } else {
              output = matchedRule.output;
            }
            replaceCount = entry.insertedText.length + gapSlice.length;
            fusedFromPrevRule = true;
            break;
          }
        }

        if (!fusedFromPrevRule && beforeTextForRules.length > 0) {
          const prevChar = beforeTextForRules.slice(-1);
          for (const row of activeLayout.rows) {
            for (const rowKey of row.keys) {
              if (
                rowKey.behavior?.beforeNextCharRules?.length &&
                (rowKey.singlePress === prevChar ||
                  rowKey.shiftOutput === prevChar ||
                  rowKey.doublePress === prevChar)
              ) {
                const matchedRule = rowKey.behavior.beforeNextCharRules.find((r) => {
                  if (!r.nextChars || r.output === undefined || r.output === '') return false;
                  if ((r.offset ?? 0) !== 0) return false;
                  const tokens = parseTriggerTokens(r.nextChars);
                  return tokens.some((t) => candidates.includes(t));
                });
                if (matchedRule) {
                  output = matchedRule.output;
                  replaceCount = prevChar.length;
                  fusedFromPrevRule = true;
                  break;
                }
              }
            }
            if (fusedFromPrevRule) break;
          }
        }
      }

      if (output || replaceCount > 0) {
        triggerReactiveTypingBoost(false);
        const insertedStartIdx = Math.max(0, beforeTextForRules.length - replaceCount);
        let finalOutput = output;
        if (activeLayout.category === 'calculator' && replaceCount === 0 && output) {
          const calcFmt = formatCalculatorInput(
            beforeTextForRules,
            output,
            calcJustEvaluatedRef.current
          );
          finalOutput = calcFmt.text;
          calcJustEvaluatedRef.current = false;
        }
        insertStringAtCursor(finalOutput, replaceCount, false);
        lastContextualOriginRef.current =
          !fusedFromPrevRule &&
          output &&
          nextTapCount === 1 &&
          key.behavior?.beforeNextCharRules?.some((r) => r.nextChars && r.output)
            ? { key, insertedText: output }
            : null;
        if (!fusedFromPrevRule && output && nextTapCount === 1) {
          const nextRecent = [
            ...recentOriginEntriesRef.current.filter((e) => e.startIdx < insertedStartIdx),
            { key, insertedText: output, startIdx: insertedStartIdx },
          ].slice(-6);
          recentOriginEntriesRef.current = nextRecent;
        } else {
          recentOriginEntriesRef.current = [];
        }
      }

      if (output || hasMultiTap) {
        const nextInsertedLen =
          replaceCount === 0 && nextTapCount > 1 && prev
            ? prev.insertedLen + output.length
            : output.length;
        lastTapRef.current = createNextTapState({
          keyId: key.id,
          now,
          nextTapCount,
          outputLength: nextInsertedLen,
          fusedFromPrevRule,
          addedContextReplace,
          seqBaseBeforeText,
        });
      }

      if (shiftOnce && !capsLock && (output.length > 0 || !hasMultiTap)) {
        setShiftOnce(false);
      }
    },
    [
      onSelectKeyForSizing,
      state.settings.hideToolsWhileTyping,
      state.settings.showSuggestionBar,
      state.settings.hapticFeedback,
      state.settings.hapticStrength,
      state.sound,
      state.customSounds,
      state.ruleSettings.doubleTapShiftCapsLock,
      state.ruleSettings.doublePressDelayMs,
      state.size.doubleTripleTapWindowMs,
      toolsVisible,
      isListening,
      activeSubPanel,
      activeTheme.keyStyle.tapSoundId,
      activeTheme.perKeyStyles,
      activeLayout.rows,
      activeLayout.charClasses,
      imeOnlyMode,
      capsLock,
      deleteOneChar,
      executeAction,
      activeLayout.category,
      switchLayoutByCategory,
      shiftOnce,
      text,
      cursor,
      effectiveSound,
      insertStringAtCursor,
      triggerReactiveTypingBoost,
      triggerSpacebarHopEffects,
      triggerSpacebarWordMelody,
      checkUnknownWordOnSpace,
      clearPendingAddWord,
    ]
  );

  const gestureIndex = useMemo(() => {
    const exactMap = new Map<string, Partial<Record<GestureDirection, KeyGestureSlot>>>();
    const labelMap = new Map<string, Partial<Record<GestureDirection, KeyGestureSlot>>>();
    if (state.settings.keyboardGesturesEnabled === false) {
      return { exactMap, labelMap };
    }
    const bindings = state.settings.keyboardGestures ?? DEFAULT_KEYBOARD_GESTURES;
    const dirs: GestureDirection[] = ['up', 'down', 'left', 'right'];
    const isSlotActive = (slot?: KeyGestureSlot): slot is KeyGestureSlot =>
      Boolean(slot && ((slot.action && slot.action !== 'None') || (slot.customText && slot.customText.length > 0)));

    for (const b of bindings) {
      const validDirs: Partial<Record<GestureDirection, KeyGestureSlot>> = {};
      let any = false;
      for (const d of dirs) {
        if (isSlotActive(b[d])) {
          validDirs[d] = b[d];
          any = true;
        }
      }
      if (!any) continue;

      if (b.layoutId === activeLayout.id) {
        exactMap.set(b.keyId, validDirs);
      }
      if (b.matchByLabel !== false) {
        const normLabel = (b.keyLabel || '').trim().toLowerCase();
        if (normLabel) {
          const existing = labelMap.get(normLabel) ?? {};
          for (const d of dirs) {
            if (validDirs[d] && !existing[d]) {
              existing[d] = validDirs[d];
            }
          }
          labelMap.set(normLabel, existing);
        }
      }
    }
    return { exactMap, labelMap };
  }, [state.settings.keyboardGesturesEnabled, state.settings.keyboardGestures, activeLayout.id]);

  const resolveKeyGestureSlot = useCallback(
    (key: KeyboardKey, dir: GestureDirection): KeyGestureSlot | null => {
      if (state.settings.keyboardGesturesEnabled === false) return null;
      const exactSlot = gestureIndex.exactMap.get(key.id)?.[dir];
      if (exactSlot) return exactSlot;
      const keyLabelNorm = (key.label || '').trim().toLowerCase();
      if (keyLabelNorm) {
        return gestureIndex.labelMap.get(keyLabelNorm)?.[dir] ?? null;
      }
      return null;
    },
    [state.settings.keyboardGesturesEnabled, gestureIndex]
  );

  const hasAnyKeyGesture = useCallback(
    (key: KeyboardKey): boolean => {
      if (state.settings.keyboardGesturesEnabled === false) return false;
      if (gestureIndex.exactMap.has(key.id)) return true;
      const keyLabelNorm = (key.label || '').trim().toLowerCase();
      return keyLabelNorm ? gestureIndex.labelMap.has(keyLabelNorm) : false;
    },
    [state.settings.keyboardGesturesEnabled, gestureIndex]
  );

  const clearPointerTimers = () => {
    if (longPressTimerRef.current) {
      window.clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
    if (spaceLongPressSwipeTimerRef.current) {
      window.clearTimeout(spaceLongPressSwipeTimerRef.current);
      spaceLongPressSwipeTimerRef.current = null;
    }
    if (backspaceRepeatRef.current) {
      window.clearInterval(backspaceRepeatRef.current);
      backspaceRepeatRef.current = null;
    }
  };

  const handleKeyPointerDown = (
    key: KeyboardKey,
    e: React.PointerEvent<HTMLButtonElement>,
    isScrollableEditRow = false,
    rowIdx = 0,
    keyIdx = 0
  ) => {
    setPressedKeyId(key.id);
    if (state.effect.spacebarAquarium?.typeKeyPond) {
      setActivePondKeyId(key.id);
    }
    triggerKeyboardSceneForKey(key, activeLayout.id);

    const matrixEl = matrixRef.current;
    let computedPos: { xPct: number; yPct: number } | undefined;
    if (matrixEl) {
      const mRect = matrixEl.getBoundingClientRect();
      const kRect = e.currentTarget.getBoundingClientRect();
      if (mRect.width > 0 && mRect.height > 0) {
        const xPct = Math.max(
          4,
          Math.min(96, ((kRect.left + kRect.width / 2 - mRect.left) / mRect.width) * 100)
        );
        const yPct = Math.max(
          6,
          Math.min(94, ((kRect.top + kRect.height / 2 - mRect.top) / mRect.height) * 100)
        );
        computedPos = { xPct, yPct };
        lastPressedPosRef.current = computedPos;
        if (key.role === 'space') {
          lastSpacebarPosRef.current = { xPct, yPct, label: 'space', keyId: key.id };
        } else if (key.role === 'backspace') {
          pressedWordKeysRef.current.pop();
        } else if (key.role === 'enter') {
          pressedWordKeysRef.current = [];
        } else if (
          key.role === 'char' ||
          (!key.role && (key.singlePress || key.label))
        ) {
          pressedWordKeysRef.current.push({
            xPct,
            yPct,
            label: key.label || key.singlePress,
            keyId: key.id,
          });
          if (pressedWordKeysRef.current.length > 20) {
            pressedWordKeysRef.current.shift();
          }
        }
      }
    }

    triggerReactiveTypingBoost(false);

    // Reactive Desk Buddy Typing & Feedback
    const now = Date.now();
    typingKeyTimesRef.current.push(now);
    if (typingKeyTimesRef.current.length > 5) typingKeyTimesRef.current.shift();
    if (typingKeyTimesRef.current.length >= 2) {
      const span = now - typingKeyTimesRef.current[0];
      if (span > 0) {
        const cps = Math.max(1, Math.min(10, Math.round((typingKeyTimesRef.current.length / (span / 1000)) * 10) / 10));
        setBuddyTypingSpeed(cps);
      }
    }
    if (computedPos) {
      if (computedPos.xPct < 46) setBuddyTypingZone('left');
      else if (computedPos.xPct > 54) setBuddyTypingZone('right');
      else setBuddyTypingZone('center');

      if (Math.abs(computedPos.xPct - buddyTypingXPctRef.current) >= 1.5) {
        buddyTypingXPctRef.current = computedPos.xPct;
        setBuddyTypingXPct(computedPos.xPct);
      }
    }
    setIsBuddyTyping(true);
    setBuddyActiveActivity('idle');

    if (stopTypingTimeoutRef.current) window.clearTimeout(stopTypingTimeoutRef.current);
    stopTypingTimeoutRef.current = window.setTimeout(() => {
      setIsBuddyTyping(false);
      const idles: BuddyIdleSubState[] = ['calm', 'coffee', 'music'];
      const nextIdle = idles[Math.floor(Math.random() * idles.length)];
      setBuddyIdleSubState(nextIdle);
    }, 420);

    let funcReact: BuddyFunctionalReaction = 'none';
    if (key.role === 'enter') funcReact = 'enter';
    else if (key.role === 'space') funcReact = 'space';
    else if (key.role === 'backspace') funcReact = 'backspace';
    else if (key.role === 'shift') funcReact = 'shift';
    else if (key.role === 'numpad' || key.label === '123') funcReact = 'numpad';
    else if (key.tapAction === 'Open text editing' || key.role === 'action') funcReact = 'edit';
    else if (key.role === 'symbol') funcReact = 'symbol';

    if (funcReact !== 'none') {
      setBuddyFunctionalReaction(funcReact);
      playBuddyCueSound(sugBarBuddyConfig.buddySoundEnabled, effectiveSound, funcReact);
      if (reactionTimeoutRef.current) window.clearTimeout(reactionTimeoutRef.current);
      reactionTimeoutRef.current = window.setTimeout(() => {
        setBuddyFunctionalReaction('none');
      }, 850);
    }

    const effectivePressFx = resolveEffectiveKeyPressEffect(
      state.effect,
      activeLayout.id,
      key.id,
      key.role
    );
    const fxSpeed = Math.max(0.4, Math.min(2.5, effectiveFxTiming.effectSpeed));
    const effectiveDurMs = Math.max(140, Math.round(effectiveFxTiming.animationDurationMs / fxSpeed));
    if (effectivePressFx !== 'none') {
      const nextBurstNonce = ++burstNonceRef.current;
      setBurstKeyState({ id: key.id, effect: effectivePressFx, nonce: nextBurstNonce });
      playEffectCueSound(state.effect.effectSoundEnabled, effectiveSound);
      window.setTimeout(
        () => setBurstKeyState((r) => (r?.nonce === nextBurstNonce ? null : r)),
        Math.max(380, effectiveDurMs + 260)
      );

      if (computedPos) {
        const waveId = Date.now() + Math.random();
        setPressWaveOrigin({
          xPct: computedPos.xPct,
          yPct: computedPos.yPct,
          rowIdx,
          keyIdx,
          effect: effectivePressFx,
          id: waveId,
        });
        window.setTimeout(
          () => setPressWaveOrigin((prev) => (prev?.id === waveId ? null : prev)),
          Math.max(360, effectiveDurMs + 280)
        );
      }
    }

    if (state.settings.keyPopupPreview && state.effect.popupEffect !== 'none' && key.role !== 'space') {
      const chosenStickerKey: PopupStickerStyle | undefined = state.effect.randomPopupEnabled
        ? POPUP_STICKER_KEYS[Math.floor(Math.random() * POPUP_STICKER_KEYS.length)]
        : state.effect.popupStickerStyle;
      setPopupKey({
        id: key.id,
        label: (shiftOnce || capsLock) && key.shiftOutput ? key.shiftOutput : key.label,
        sticker: chosenStickerKey ? POPUP_STICKER_EMOJI_MAP[chosenStickerKey] : undefined,
      });
    }

    let captured = false;
    if (!isScrollableEditRow) {
      try {
        e.currentTarget.setPointerCapture?.(e.pointerId);
        captured = true;
      } catch {
        captured = false;
      }
    }

    keyGesturePointerRef.current = {
      keyId: key.id,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastStepX: e.clientX,
      spaceSwiped: false,
      longPressActivated: false,
      longPressSwipeUsed: false,
      captured,
    };

    longPressTriggeredRef.current = false;

    if (key.role === 'space' && state.settings.spacebarLongPressSwipeEnabled !== false) {
      const armDelay = Math.max(160, Math.min(340, Math.round(state.ruleSettings.longPressDelayMs * 0.72)));
      spaceLongPressSwipeTimerRef.current = window.setTimeout(() => {
        if (keyGesturePointerRef.current?.keyId === key.id) {
          keyGesturePointerRef.current.longPressActivated = true;
        }
      }, armDelay);
    }

    if (key.role === 'backspace' && (state.ruleSettings.repeatBackspaceHold || key.longPressRepeat)) {
      const repeatMs = Math.max(20, Math.min(400, state.ruleSettings.repeatKeyDelayMs ?? 78));
      longPressTimerRef.current = window.setTimeout(() => {
        longPressTriggeredRef.current = true;
        backspaceRepeatRef.current = window.setInterval(() => {
          deleteOneChar(false);
          playKeySound(effectiveSound, state.customSounds, key.id, activeTheme.keyStyle.tapSoundId);
        }, repeatMs);
      }, state.ruleSettings.longPressDelayMs);
      return;
    }

    const isShiftOnPress = shiftOnce || capsLock;
    const lpKeep =
      (isShiftOnPress
        ? key.shiftBehavior?.longPressKeepOutput
        : key.behavior?.longPressKeepOutput) ?? key.longPressOutput;
    const lpReplacePrev =
      (isShiftOnPress
        ? key.shiftBehavior?.longPressReplacePrevOutput
        : key.behavior?.longPressReplacePrevOutput) ?? key.longPressReplacePrevOutput;

    if ((key.longPressAction && key.longPressAction !== 'None') || lpKeep || lpReplacePrev) {
      longPressTimerRef.current = window.setTimeout(() => {
        longPressTriggeredRef.current = true;
        const triggerOnce = () => {
          if (lpReplacePrev && (!key.longPressAction || key.longPressAction === 'None')) {
            const curBefore = textRef.current.slice(0, cursorRef.current);
            const chars = Array.from(curBefore);
            const prevChar = chars.pop() ?? '';
            insertStringAtCursor(lpReplacePrev, prevChar.length);
          } else if (lpKeep && (!key.longPressAction || key.longPressAction === 'None')) {
            insertStringAtCursor(lpKeep);
          } else if (key.longPressAction && key.longPressAction !== 'None') {
            executeAction(key.longPressAction, key.longPressTargetLayoutId);
          }
        };
        triggerOnce();
        if (key.longPressRepeat) {
          const repeatMs = Math.max(20, Math.min(400, state.ruleSettings.repeatKeyDelayMs ?? 78));
          backspaceRepeatRef.current = window.setInterval(() => {
            triggerOnce();
          }, repeatMs);
        }
        setPopupKey(null);
      }, state.ruleSettings.longPressDelayMs);
    }
  };

  const handleKeyPointerMove = (
    key: KeyboardKey,
    e: React.PointerEvent<HTMLButtonElement>
  ) => {
    const g = keyGesturePointerRef.current;
    if (!g || g.keyId !== key.id || g.pointerId !== e.pointerId) return;

    const dx = e.clientX - g.startX;
    const dy = e.clientY - g.startY;
    const dist = Math.hypot(dx, dy);

    if (dist > 10) {
      clearPointerTimers();
    }

    // 1. Spacebar horizontal swipe & long-press swipe (Cursor move or Language change)
    if (key.role === 'space') {
      const swipeOn =
        state.settings.spacebarSwipeEnabled ?? state.settings.spacebarCursorSwipe !== false;
      const lpSwipeOn = state.settings.spacebarLongPressSwipeEnabled !== false;
      const useLongPressMode = lpSwipeOn && g.longPressActivated;
      if (useLongPressMode || swipeOn) {
        if (!g.spaceSwiped && Math.abs(dx) >= 12 && Math.abs(dx) >= Math.abs(dy) * 0.85) {
          const swipeDir: 'left' | 'right' = dx < 0 ? 'left' : 'right';
          const activeAction = resolveSpacebarSwipeAction(
            state.settings,
            useLongPressMode,
            swipeDir
          );
          g.spaceSwiped = true;
          g.lastStepX = e.clientX;
          if (activeAction === 'change_language' || activeAction === 'SWITCH_NEXT_LANG') {
            g.longPressSwipeUsed = true;
            const nextLayout = getNextLanguageLayout(state.layouts, activeLayout.id, {
              savedLastLangId: lastLanguageLayoutIdRef.current || loadLastLanguageLayoutId(),
              preferredDefaultMainId: state.settings.defaultLayouts.main,
              preferredEnglishId: state.settings.defaultLayouts.english,
              togglePairOnly: true,
            });
            if (nextLayout) {
              if (isMainLanguageLayout(nextLayout)) {
                lastLanguageLayoutIdRef.current = nextLayout.id;
                saveLastLanguageLayoutId(nextLayout.id);
              }
              setCurrentLayoutId(nextLayout.id);
              onChangeActivePreviewLayout?.(nextLayout.id);
              showToast(`Switched to ${nextLayout.name}`);
            }
            setPopupKey({ id: key.id, label: '🌐 ভাষা বদল' });
          } else if (activeAction === 'cursor') {
            const stepDir: -1 | 1 = dx > 0 ? 1 : -1;
            moveCursorByStep(stepDir);
            setPopupKey({ id: key.id, label: stepDir > 0 ? 'Cursor →' : '← Cursor' });
          } else if (activeAction !== 'None') {
            g.longPressSwipeUsed = true;
            executeAction(activeAction as LongPressAction);
            const arrow = swipeDir === 'left' ? '←' : '→';
            setPopupKey({
              id: key.id,
              label: `${arrow} ${formatLongPressActionLabel(activeAction as LongPressAction)}`,
            });
          } else {
            g.longPressSwipeUsed = true;
          }
          return;
        }
        if (g.spaceSwiped && !g.longPressSwipeUsed) {
          const swipeDir: 'left' | 'right' = dx < 0 ? 'left' : 'right';
          const activeAction = resolveSpacebarSwipeAction(
            state.settings,
            useLongPressMode,
            swipeDir
          );
          if (activeAction !== 'cursor') return;
          const stepPx = 14;
          while (e.clientX - g.lastStepX >= stepPx) {
            g.lastStepX += stepPx;
            moveCursorByStep(1);
            setPopupKey({ id: key.id, label: 'Cursor →' });
          }
          while (e.clientX - g.lastStepX <= -stepPx) {
            g.lastStepX -= stepPx;
            moveCursorByStep(-1);
            setPopupKey({ id: key.id, label: '← Cursor' });
          }
        }
        return;
      }
    }

    // 2. Per-key 4-direction gesture live preview
    if (state.settings.keyboardGesturesEnabled !== false && dist >= 22) {
      const dir: GestureDirection =
        Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up';
      const slot = resolveKeyGestureSlot(key, dir);
      if (slot) {
        const arrow = dir === 'up' ? '↑' : dir === 'down' ? '↓' : dir === 'left' ? '←' : '→';
        const label =
          slot.action && slot.action !== 'None' ? slot.action : slot.customText || '';
        setPopupKey({ id: key.id, label: `${arrow} ${label}` });
      } else if (dist >= 28) {
        setPopupKey(null);
      }
    }
  };

  const handleKeyPointerUp = (
    key: KeyboardKey,
    e: React.PointerEvent<HTMLButtonElement>
  ) => {
    clearPointerTimers();
    const g = keyGesturePointerRef.current;
    keyGesturePointerRef.current = null;
    if (g?.captured) {
      try {
        if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        // ignore
      }
    }
    setPressedKeyId(null);
    setPopupKey(null);

    if (longPressTriggeredRef.current) return;

    if (g && g.keyId === key.id) {
      if (g.spaceSwiped) {
        return;
      }
      const dx = e.clientX - g.startX;
      const dy = e.clientY - g.startY;
      const dist = Math.hypot(dx, dy);

      if (dist >= 24 && state.settings.keyboardGesturesEnabled !== false) {
        const dir: GestureDirection =
          Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up';
        const slot = resolveKeyGestureSlot(key, dir);
        if (slot) {
          playKeySound(effectiveSound, state.customSounds, key.id, activeTheme.keyStyle.tapSoundId);
          if (slot.action && slot.action !== 'None') {
            executeAction(slot.action);
          } else if (slot.customText) {
            insertStringAtCursor(slot.customText);
          }
          return;
        }
        if (dist >= 36) {
          return;
        }
      }
    }

    handleKeyTap(key);
  };

  const handleKeyPointerCancel = (e: React.PointerEvent<HTMLButtonElement>) => {
    clearPointerTimers();
    const g = keyGesturePointerRef.current;
    keyGesturePointerRef.current = null;
    if (g?.captured) {
      try {
        if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        // ignore
      }
    }
    setPressedKeyId(null);
    setPopupKey(null);
  };

  const handleKeyPointerLeave = () => {
    if (keyGesturePointerRef.current?.captured) return;
    clearPointerTimers();
    setPressedKeyId(null);
    setPopupKey(null);
  };

  const isBanglishLayout =
    activeLayout.transliterationMode === 'banglish' ||
    activeLayout.id === 'layout-bn-banglish';

  const resolvedLayoutLang: 'bn' | 'en' = useMemo(() => {
    if (activeLayout.languageTag === 'bn') return 'bn';
    if (activeLayout.languageTag === 'en') return 'en';
    const hasBangla = activeLayout.rows.some((r) =>
      r.keys.some((k) => /[\u0980-\u09FF]/.test(k.singlePress || k.label))
    );
    return hasBangla ? 'bn' : 'en';
  }, [activeLayout]);
  resolvedLayoutLangRef.current = resolvedLayoutLang;

  const suggestionQueryLang: SuggestionLang = isBanglishLayout
    ? 'banglish'
    : resolvedLayoutLang;

  const currentTypedWord = useMemo(() => {
    if (activeSubPanel !== 'none' || activeLayout.category === 'calculator') {
      return '';
    }
    if (banglishAddDraft) {
      const val = banglishAddDraft[banglishPanelActiveField];
      const beforeDraft = val.slice(0, Math.min(val.length, banglishDraftCursorRef.current));
      const match = beforeDraft.match(/([^\s\n.,!?;:()"'[\]{}]+)$/);
      return match ? match[1] : '';
    }
    let before = text.slice(0, cursor);
    if (imeOnlyMode) {
      const nativeBefore = getNativeImeConnection()?.getTextBeforeCursor?.(64);
      if (typeof nativeBefore === 'string') {
        before = nativeBefore;
      }
    }
    const match = before.match(/([^\s\n.,!?;:()"'[\]{}]+)$/);
    return match ? match[1] : '';
  }, [
    text,
    cursor,
    imeOnlyMode,
    activeSubPanel,
    activeLayout.category,
    banglishAddDraft,
    banglishPanelActiveField,
  ]);

  const suggestions = useMemo(() => {
    void dbReadyTick;
    return queryWordSuggestionsSync(
      suggestionQueryLang,
      currentTypedWord,
      suggestionQueryLang === 'en' && state.settings.guessMissingLetters !== false,
      12
    );
  }, [
    dbReadyTick,
    suggestionQueryLang,
    currentTypedWord,
    state.settings.guessMissingLetters,
  ]);

  const liveCalcState = useMemo(() => {
    if (activeLayout.category !== 'calculator') return null;
    const expr = extractTrailingMathExpression(text.slice(0, cursor));
    if (!expr) return { expr: '', result: null as string | null };
    return { expr, result: evaluateMathExpression(expr) };
  }, [activeLayout.category, text, cursor]);

  const getStageSize = useCallback(() => {
    if (imeOnlyMode) {
      return {
        width: typeof window !== 'undefined' ? window.innerWidth : 360,
        height: typeof window !== 'undefined' ? window.innerHeight : 640,
      };
    }
    const stageEl = stageRef.current;
    if (stageEl) {
      return {
        width: stageEl.clientWidth || 380,
        height: stageEl.clientHeight || 340,
      };
    }
    return { width: 380, height: 340 };
  }, [imeOnlyMode]);

  const syncFloatingToAndroid = useCallback(() => {
    if (!imeOnlyMode) return;
    const conn = getNativeImeConnection();
    if (!conn) return;
    if (!state.settings.floatingMode || keyboardHidden) {
      conn.setFloatingBounds?.(false, 0, 0, 0, 0, window.innerWidth, window.innerHeight);
      if (!keyboardHidden && !state.settings.floatingMode && conn.setDockedHeight) {
        const box = keyboardBoxRef.current;
        if (box) {
          const extraBar = resizeInlineOpen ? 128 : 0;
          conn.setDockedHeight(box.offsetHeight + extraBar, window.innerHeight);
        }
      }
      return;
    }
    const box = keyboardBoxRef.current;
    if (!box) return;
    const r = box.getBoundingClientRect();
    conn.setFloatingBounds?.(
      true,
      r.left,
      r.top,
      r.right,
      r.bottom,
      window.innerWidth,
      window.innerHeight
    );
  }, [imeOnlyMode, state.settings.floatingMode, keyboardHidden, resizeInlineOpen]);

  useEffect(() => {
    if (!imeOnlyMode) return;
    const id = requestAnimationFrame(() => syncFloatingToAndroid());
    const box = keyboardBoxRef.current;
    let ro: ResizeObserver | null = null;
    if (box && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => {
        syncFloatingToAndroid();
      });
      ro.observe(box);
    }
    return () => {
      cancelAnimationFrame(id);
      ro?.disconnect();
    };
  }, [
    imeOnlyMode,
    syncFloatingToAndroid,
    floatingRect,
    activeLayout.id,
    effectiveSize,
    state.settings.showSuggestionBar,
    state.settings.showNumberRow,
    state.settings.showTextEditingRow,
    state.effect.suggestionBarConfig,
  ]);

  // Clamp floating keyboard inside available bounds when floating mode turns on or window resizes
  useEffect(() => {
    if (!state.settings.floatingMode) return;
    const clampToBounds = () => {
      const stage = getStageSize();
      const boxH = keyboardBoxRef.current?.offsetHeight ?? 270;
      setFloatingRect((prev) => {
        const w = Math.max(220, Math.min(Math.min(480, stage.width - 8), prev.width));
        const x = Math.max(0, Math.min(Math.max(0, stage.width - w), prev.x));
        const maxY = Math.max(0, stage.height - boxH);
        // Keep floating keyboard in the lower half by default so the input field stays visible above
        const minSafeY = imeOnlyMode ? Math.round(stage.height * 0.32) : 0;
        const clampedRawY = prev.y < minSafeY ? Math.max(minSafeY, maxY - 12) : prev.y;
        const y = Math.max(0, Math.min(maxY, clampedRawY));
        if (w === prev.width && x === prev.x && y === prev.y) return prev;
        return { ...prev, width: w, x, y };
      });
    };
    const raf = requestAnimationFrame(clampToBounds);
    window.addEventListener('resize', clampToBounds);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', clampToBounds);
    };
  }, [state.settings.floatingMode, getStageSize, imeOnlyMode]);

  const startFloatingInteraction = useCallback(
    (
      mode: 'move' | 'resize-right' | 'resize-left' | 'resize-bottom' | 'resize-corner',
      e: React.PointerEvent<HTMLElement>
    ) => {
      e.preventDefault();
      e.stopPropagation();
      const startX = e.clientX;
      const startY = e.clientY;
      const initial = { ...floatingRectRef.current };
      const stage = getStageSize();
      const boxH = keyboardBoxRef.current?.offsetHeight ?? 270;

      const onMove = (ev: PointerEvent) => {
        const dx = ev.clientX - startX;
        const dy = ev.clientY - startY;
        const maxW = Math.min(480, Math.max(240, stage.width - 8));

        setFloatingRect(() => {
          let nextX = initial.x;
          let nextY = initial.y;
          let nextW = initial.width;
          let nextHScale = initial.heightScale;

          if (mode === 'move') {
            nextX = Math.max(0, Math.min(Math.max(0, stage.width - initial.width), initial.x + dx));
            nextY = Math.max(0, Math.min(Math.max(0, stage.height - boxH), initial.y + dy));
          } else {
            if (mode === 'resize-right' || mode === 'resize-corner') {
              nextW = Math.max(220, Math.min(maxW, Math.round(initial.width + dx)));
              nextX = Math.max(0, Math.min(Math.max(0, stage.width - nextW), initial.x));
            }
            if (mode === 'resize-left') {
              const candidateW = Math.max(220, Math.min(maxW, Math.round(initial.width - dx)));
              const deltaW = candidateW - initial.width;
              nextW = candidateW;
              nextX = Math.max(0, Math.min(Math.max(0, stage.width - nextW), initial.x - deltaW));
            }
            if (mode === 'resize-bottom' || mode === 'resize-corner') {
              nextHScale = Math.max(0.68, Math.min(1.55, Number((initial.heightScale + dy / 220).toFixed(2))));
            }
          }

          return { x: nextX, y: nextY, width: nextW, heightScale: nextHScale };
        });

        if (imeOnlyMode) {
          requestAnimationFrame(() => syncFloatingToAndroid());
        }
      };

      const onUp = () => {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
        const finalRect = floatingRectRef.current;
        onUpdateState((prev) => ({
          ...prev,
          settings: {
            ...prev.settings,
            floatingX: Math.round(finalRect.x),
            floatingY: Math.round(finalRect.y),
            floatingWidthPx: Math.round(finalRect.width),
            floatingHeightScale: Number(finalRect.heightScale.toFixed(2)),
          },
        }));
        if (imeOnlyMode) {
          requestAnimationFrame(() => syncFloatingToAndroid());
        }
      };

      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
    },
    [getStageSize, imeOnlyMode, onUpdateState, syncFloatingToAndroid]
  );

  const handleMatrixPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!state.effect.swipeTrailEnabled || !isPointerDownMatrix || !matrixRef.current) return;
    const rect = matrixRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const now = Date.now();
    const last = lastTrailPtRef.current;
    if (last) {
      const dx = x - last.x;
      const dy = y - last.y;
      if (dx * dx + dy * dy < 36 && now - last.t < 24) return;
    }
    const pt = { x, y, t: now };
    lastTrailPtRef.current = pt;
    pendingTrailPtRef.current = pt;
    if (!trailRafRef.current) {
      trailRafRef.current = requestAnimationFrame(() => {
        trailRafRef.current = null;
        const latest = pendingTrailPtRef.current;
        if (!latest) return;
        const cutoff = latest.t - 280;
        setTrailPoints((prev) => [...prev.filter((p) => p.t > cutoff), latest]);
      });
    }
  };

  const iconStrokeClass =
    activeTheme.suggestionBar.iconStyle === 'outline'
      ? 'stroke-[2.2]'
      : activeTheme.suggestionBar.iconStyle === 'minimal'
      ? 'stroke-[1.5]'
      : 'stroke-[1.85]';

  const containerWidthClass = state.settings.floatingMode
    ? 'rounded-2xl shadow-2xl border border-white/25'
    : state.settings.oneHandedMode === 'left'
    ? 'w-[86%] mr-auto rounded-r-2xl'
    : state.settings.oneHandedMode === 'right'
    ? 'w-[86%] ml-auto rounded-l-2xl'
    : 'w-full rounded-2xl';

  const innerContainerWidthClass = imeOnlyMode
    ? state.settings.floatingMode
      ? 'rounded-2xl shadow-2xl border border-white/25'
      : state.settings.oneHandedMode === 'left'
      ? 'w-[86%] mr-auto rounded-r-2xl'
      : state.settings.oneHandedMode === 'right'
      ? 'w-[86%] ml-auto rounded-l-2xl'
      : 'w-full'
    : containerWidthClass;

  const activeHeightScale = state.settings.floatingMode ? floatingRect.heightScale : 1;

  return (
    <div
      className={
        imeOnlyMode
          ? 'w-full flex flex-col'
          : 'bg-white border border-slate-200 rounded-3xl p-4 sm:p-5 flex flex-col gap-4 sticky top-4'
      }
    >
      {/* Sandbox Header */}
      {!imeOnlyMode && (
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Live TalGol Preview</h3>
            <p className="text-xs text-slate-500">
              {activeLayout.name} · {capsLock ? 'CAPS LOCK' : shiftOnce ? 'Shift' : activeLayout.category}
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => switchLayoutByCategory('main')}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                isMainLanguageLayout(activeLayout)
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Main
            </button>
            <button
              type="button"
              onClick={() => switchLayoutByCategory('numpad')}
              className={`px-2 py-1 rounded-lg text-xs font-medium transition-colors ${
                activeLayout.category === 'numpad'
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              123
            </button>
            <button
              type="button"
              onClick={() => switchLayoutByCategory('calculator')}
              className={`px-2 py-1 rounded-lg text-xs font-medium transition-colors ${
                activeLayout.category === 'calculator'
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Calc
            </button>
            <button
              type="button"
              onClick={() => switchLayoutByCategory('edit')}
              className={`px-2 py-1 rounded-lg text-xs font-medium transition-colors ${
                activeLayout.category === 'edit'
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Edit
            </button>
          </div>
        </div>
      )}

      {/* Live Text Input Box */}
      {!imeOnlyMode && (
        <div className="relative">
          <textarea
            ref={textareaRef}
            value={text}
            onChange={(e) => {
              const nextVal = e.target.value;
              const nextCaret = e.target.selectionStart ?? nextVal.length;
              const prevVal = textRef.current;
              const typedSingleSpace =
                nextVal.length === prevVal.length + 1 &&
                nextCaret > 0 &&
                nextVal[nextCaret - 1] === ' ';
              textRef.current = nextVal;
              cursorRef.current = nextCaret;
              setText(nextVal);
              setCursor(nextCaret);
              if (
                typedSingleSpace &&
                state.settings.showSuggestionBar &&
                activeSubPanel === 'none' &&
                activeLayout.category !== 'calculator'
              ) {
                checkUnknownWordOnSpace(nextVal.slice(0, nextCaret - 1));
              } else {
                clearPendingAddWord();
              }
            }}
            onSelect={(e) => {
              if (isProgrammaticSelectionRef.current) return;
              const target = e.currentTarget;
              const start = target.selectionStart ?? 0;
              const end = target.selectionEnd ?? start;
              const activePos = target.selectionDirection === 'backward' ? start : end;
              cursorRef.current = activePos;
              setCursor(activePos);
            }}
            onCopy={(e) => {
              const ta = e.currentTarget;
              const s = ta.selectionStart ?? 0;
              const end = ta.selectionEnd ?? 0;
              const copied = end > s ? ta.value.slice(s, end) : window.getSelection()?.toString() || '';
              if (copied) pushClipboardItem(copied);
            }}
            onCut={(e) => {
              const ta = e.currentTarget;
              const s = ta.selectionStart ?? 0;
              const end = ta.selectionEnd ?? 0;
              const cutStr = end > s ? ta.value.slice(s, end) : window.getSelection()?.toString() || '';
              if (cutStr) pushClipboardItem(cutStr);
            }}
            rows={3}
            placeholder="এখানে টাইপ করুন বা ভয়েস ইনপুট ব্যবহার করুন..."
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600 resize-none font-medium"
          />
          {statusNotice && (
            <div className="absolute bottom-2.5 right-2.5 bg-slate-900/90 text-white text-[11px] px-2.5 py-1 rounded-lg pointer-events-none">
              {statusNotice}
            </div>
          )}
        </div>
      )}

      {/* Inline Resize Bar when TOGGLE_RESIZE is active */}
      {resizeInlineOpen && (
        <div className="bg-slate-900/95 border border-teal-500/40 text-white rounded-xl p-2.5 space-y-2 text-[11px] shadow-lg">
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-teal-300 flex items-center gap-1.5">
              <Maximize2 className="w-3.5 h-3.5" />
              Keyboard Resize
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  onUpdateState((prev) => {
                    const nextPerLayout = { ...(prev.perLayoutSizes ?? {}) };
                    if (nextPerLayout[activeLayout.id]) {
                      const { fontSizePx: _fp, ...sizeRest } = nextPerLayout[activeLayout.id];
                      if (Object.keys(sizeRest).length === 0) {
                        delete nextPerLayout[activeLayout.id];
                      } else {
                        nextPerLayout[activeLayout.id] = sizeRest;
                      }
                    }
                    return {
                      ...prev,
                      size: {
                        ...prev.size,
                        rowHeightPx: 48,
                        keyWidthScale: 100,
                        fontSizePx: 17,
                      },
                      perLayoutSizes: nextPerLayout,
                      themes: prev.themes.map((t) => {
                        if (t.id !== prev.activeThemeId) return t;
                        const clearedPerKey = t.perKeyStyles
                          ? Object.fromEntries(
                              Object.entries(t.perKeyStyles).map(([kId, st]) => {
                                const { fontSize: _f, ...rest } = st;
                                return [kId, rest];
                              })
                            )
                          : undefined;
                        return {
                          ...t,
                          keyStyle: { ...t.keyStyle, fontSize: 17 },
                          ...(clearedPerKey ? { perKeyStyles: clearedPerKey } : {}),
                        };
                      }),
                      layouts: prev.layouts.map((l) =>
                        l.id === activeLayout.id
                          ? {
                              ...l,
                              rows: l.rows.map((r) => {
                                const { heightPx: _rh, ...rowRest } = r;
                                return {
                                  ...rowRest,
                                  keys: r.keys.map((k) => {
                                    if (k.heightPx === undefined && k.fontSizePx === undefined) return k;
                                    const { heightPx: _kh, fontSizePx: _kf, ...keyRest } = k;
                                    return keyRest;
                                  }),
                                };
                              }),
                            }
                          : l
                      ),
                    };
                  });
                }}
                className="px-2 py-1 bg-white/10 hover:bg-white/20 text-slate-200 rounded-md font-medium flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
              <button
                type="button"
                onClick={() => setResizeInlineOpen(false)}
                className="px-2.5 py-1 bg-teal-600 hover:bg-teal-500 text-white rounded-md font-semibold"
              >
                Done
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-1.5">
            <div className="flex items-center gap-2">
              <span className="w-20 text-slate-300 font-medium shrink-0">
                Height: <strong className="text-white">{effectiveSize.rowHeightPx}px</strong>
              </span>
              <input
                type="range"
                min={34}
                max={74}
                value={effectiveSize.rowHeightPx}
                onChange={(e) => {
                  const nextHeight = Number(e.target.value);
                  onUpdateState((prev) => {
                    const useSingle = Boolean(prev.perLayoutSizes?.[activeLayout.id]);
                    const updated = updateScopedSizeSettings(
                      prev,
                      useSingle ? 'single' : 'all',
                      activeLayout.id,
                      { rowHeightPx: nextHeight }
                    );
                    return {
                      ...updated,
                      layouts: updated.layouts.map((l) =>
                        l.id === activeLayout.id
                          ? {
                              ...l,
                              rows: l.rows.map((r) => ({
                                ...r,
                                heightPx: nextHeight,
                                keys: r.keys.map((k) => {
                                  if (k.heightPx === undefined) return k;
                                  const { heightPx: _omitted, ...rest } = k;
                                  return rest;
                                }),
                              })),
                            }
                          : l
                      ),
                    };
                  });
                }}
                className="flex-1 accent-teal-400"
              />
            </div>

            <div className="flex items-center gap-2">
              <span className="w-20 text-slate-300 font-medium shrink-0">
                Width: <strong className="text-white">{effectiveSize.keyWidthScale ?? 100}%</strong>
              </span>
              <input
                type="range"
                min={70}
                max={100}
                value={effectiveSize.keyWidthScale ?? 100}
                onChange={(e) => {
                  const nextWidth = Number(e.target.value);
                  onUpdateState((prev) => {
                    const useSingle = Boolean(prev.perLayoutSizes?.[activeLayout.id]);
                    return updateScopedSizeSettings(
                      prev,
                      useSingle ? 'single' : 'all',
                      activeLayout.id,
                      { keyWidthScale: nextWidth }
                    );
                  });
                }}
                className="flex-1 accent-sky-400"
              />
            </div>

            {(() => {
              const displayedFontPx = Math.max(
                11,
                Math.min(
                  32,
                  hasLayoutFontOverride
                    ? effectiveSize.fontSizePx
                    : activeTheme.keyStyle.fontSize ?? effectiveSize.fontSizePx
                )
              );
              return (
                <div className="flex items-center gap-2">
                  <span className="w-20 text-slate-300 font-medium shrink-0">
                    Font: <strong data-testid="resize-font-value" className="text-white">{displayedFontPx}px</strong>
                  </span>
                  <input
                    type="range"
                    data-testid="resize-font-slider"
                    min={11}
                    max={32}
                    value={displayedFontPx}
                    onChange={(e) => {
                      const nextFont = Number(e.target.value);
                      onUpdateState((prev) => {
                        const useSingle = Boolean(prev.perLayoutSizes?.[activeLayout.id]);
                        const next = updateScopedSizeSettings(
                          prev,
                          useSingle ? 'single' : 'all',
                          activeLayout.id,
                          { fontSizePx: nextFont }
                        );
                        if (useSingle) {
                          return next;
                        }
                        return {
                          ...next,
                          themes: next.themes.map((t) => {
                            if (t.id !== next.activeThemeId) return t;
                            const nextPerKey = t.perKeyStyles
                              ? Object.fromEntries(
                                  Object.entries(t.perKeyStyles).map(([kId, st]) => {
                                    if (st.fontSize === undefined) return [kId, st];
                                    const { fontSize: _f, ...rest } = st;
                                    return [kId, rest];
                                  })
                                )
                              : undefined;
                            return {
                              ...t,
                              keyStyle: { ...t.keyStyle, fontSize: nextFont },
                              ...(nextPerKey ? { perKeyStyles: nextPerKey } : {}),
                            };
                          }),
                          layouts: next.layouts.map((l) =>
                            l.id === activeLayout.id
                              ? {
                                  ...l,
                                  rows: l.rows.map((r) => ({
                                    ...r,
                                    keys: r.keys.map((k) => {
                                      if (k.fontSizePx === undefined) return k;
                                      const { fontSizePx: _kf, ...rest } = k;
                                      return rest;
                                    }),
                                  })),
                                }
                              : l
                          ),
                        };
                      });
                    }}
                    className="flex-1 accent-amber-400"
                  />
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* Hidden Keyboard Restore Bar */}
      {keyboardHidden ? (
        <button
          type="button"
          onClick={() => {
            setKeyboardHidden(false);
            triggerShowTransition(true);
          }}
          className="w-full py-3 rounded-2xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors"
        >
          Show TalGol Keyboard
        </button>
      ) : (
        <>
          {state.settings.floatingMode && !imeOnlyMode && (
            <div className="flex items-center justify-between px-1 text-[11px] text-slate-500">
              <span>Floating Canvas · ড্র্যাগ করে সরান এবং কোণা/পাশ টেনে ছোট-বড় করুন</span>
              <span className="font-mono-tabular shrink-0 ml-2">
                {Math.round(floatingRect.width)}px × {Math.round(floatingRect.heightScale * 100)}%
              </span>
            </div>
          )}
          <div
            ref={stageRef}
            className={
              state.settings.floatingMode
                ? imeOnlyMode
                  ? 'fixed inset-0 pointer-events-none z-40'
                  : 'relative w-full h-[360px] rounded-2xl bg-slate-100/80 border border-dashed border-slate-300 overflow-hidden'
                : 'relative w-full'
            }
          >
            {/* Banglish Directory Panel positioned directly above the keyboard's top border */}
            {banglishAddDraft && (
              <div
                role="dialog"
                aria-label="Add to Banglish Dictionary"
                data-testid="banglish-directory-panel"
                onPointerDown={(e) => e.stopPropagation()}
                style={
                  state.settings.floatingMode
                    ? {
                        position: 'absolute',
                        left: `${Math.max(4, floatingRect.x)}px`,
                        top: `${Math.max(4, floatingRect.y - 168)}px`,
                        width: `${Math.max(280, floatingRect.width)}px`,
                      }
                    : undefined
                }
                className={`${
                  state.settings.floatingMode
                    ? 'z-50 pointer-events-auto'
                    : 'relative z-40 mb-2 pointer-events-auto'
                } rounded-2xl bg-white border border-teal-300 shadow-lg p-3 space-y-2.5`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <h3 className="text-xs font-bold text-slate-900 truncate">
                      Banglish Directory Panel
                    </h3>
                    <span className="text-[10px] font-semibold text-teal-700 bg-teal-50 border border-teal-200 rounded-md px-1.5 py-0.5 shrink-0">
                      {banglishPanelActiveField === 'bangla'
                        ? 'Keyboard ▸ Bangla'
                        : 'Keyboard ▸ Banglish'}
                    </span>
                  </div>
                  <button
                    type="button"
                    aria-label="Close Banglish directory panel"
                    onClick={() => setBanglishAddDraft(null)}
                    className="w-6 h-6 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center shrink-0"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-end gap-2">
                  <label className="block min-w-0">
                    <span className="text-[10px] font-bold text-slate-700 block mb-0.5">
                      Banglish Word
                    </span>
                    <input
                      ref={banglishPanelEnInputRef}
                      type="text"
                      data-testid="banglish-panel-en-input"
                      value={banglishAddDraft.banglish}
                      onFocus={(e) => {
                        setBanglishPanelActiveField('banglish');
                        banglishPanelActiveFieldRef.current = 'banglish';
                        banglishDraftCursorRef.current =
                          e.currentTarget.selectionStart ?? e.currentTarget.value.length;
                      }}
                      onClick={(e) => {
                        setBanglishPanelActiveField('banglish');
                        banglishPanelActiveFieldRef.current = 'banglish';
                        banglishDraftCursorRef.current =
                          e.currentTarget.selectionStart ?? e.currentTarget.value.length;
                      }}
                      onSelect={(e) => {
                        if (isProgrammaticSelectionRef.current) return;
                        if (banglishPanelActiveFieldRef.current === 'banglish') {
                          banglishDraftCursorRef.current =
                            e.currentTarget.selectionEnd ?? e.currentTarget.value.length;
                        }
                      }}
                      onChange={(e) => {
                        const nextVal = e.target.value;
                        const nextCaret = e.target.selectionStart ?? nextVal.length;
                        banglishPanelActiveFieldRef.current = 'banglish';
                        banglishDraftCursorRef.current = nextCaret;
                        setBanglishAddDraft((curr) =>
                          curr ? { ...curr, banglish: nextVal } : curr
                        );
                      }}
                      placeholder="kokhonoi"
                      className={`w-full rounded-xl border px-2.5 py-1.5 text-xs font-semibold text-slate-900 focus:outline-none ${
                        banglishPanelActiveField === 'banglish'
                          ? 'border-teal-600 bg-white ring-2 ring-teal-500/20'
                          : 'border-slate-300 bg-slate-50'
                      }`}
                    />
                  </label>

                  <span
                    aria-hidden="true"
                    className="pb-1.5 text-base font-bold text-teal-600 select-none"
                  >
                    ➽
                  </span>

                  <label className="block min-w-0">
                    <span className="text-[10px] font-bold text-slate-700 block mb-0.5">
                      Bangla Word
                    </span>
                    <input
                      ref={banglishPanelBnInputRef}
                      type="text"
                      data-testid="banglish-panel-bn-input"
                      value={banglishAddDraft.bangla}
                      onFocus={(e) => {
                        setBanglishPanelActiveField('bangla');
                        banglishPanelActiveFieldRef.current = 'bangla';
                        banglishDraftCursorRef.current =
                          e.currentTarget.selectionStart ?? e.currentTarget.value.length;
                      }}
                      onClick={(e) => {
                        setBanglishPanelActiveField('bangla');
                        banglishPanelActiveFieldRef.current = 'bangla';
                        banglishDraftCursorRef.current =
                          e.currentTarget.selectionStart ?? e.currentTarget.value.length;
                      }}
                      onSelect={(e) => {
                        if (isProgrammaticSelectionRef.current) return;
                        if (banglishPanelActiveFieldRef.current === 'bangla') {
                          banglishDraftCursorRef.current =
                            e.currentTarget.selectionEnd ?? e.currentTarget.value.length;
                        }
                      }}
                      onChange={(e) => {
                        const nextVal = e.target.value;
                        const nextCaret = e.target.selectionStart ?? nextVal.length;
                        banglishPanelActiveFieldRef.current = 'bangla';
                        banglishDraftCursorRef.current = nextCaret;
                        setBanglishAddDraft((curr) =>
                          curr ? { ...curr, bangla: nextVal } : curr
                        );
                      }}
                      placeholder="কখনোই"
                      className={`w-full rounded-xl border px-2.5 py-1.5 text-xs font-bold text-teal-950 focus:outline-none ${
                        banglishPanelActiveField === 'bangla'
                          ? 'border-teal-600 bg-teal-50/40 ring-2 ring-teal-500/25'
                          : 'border-teal-300 bg-teal-50/50'
                      }`}
                    />
                  </label>
                </div>

                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    data-testid="banglish-panel-cancel-btn"
                    onClick={() => setBanglishAddDraft(null)}
                    className="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    data-testid="banglish-panel-add-btn"
                    disabled={
                      !banglishAddDraft.banglish.trim() || !banglishAddDraft.bangla.trim()
                    }
                    onClick={() => {
                      const en = banglishAddDraft.banglish.trim();
                      const bn = banglishAddDraft.bangla.trim();
                      if (!en || !bn) return;
                      const added = addUserBanglishWord(en, bn);
                      setBanglishAddDraft(null);
                      if (added) {
                        showToast(`"${en} ➽ ${bn}" banglish database এ যুক্ত হয়েছে`);
                      } else {
                        showToast(`সঠিক Banglish ও Bangla শব্দ লিখুন`);
                      }
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white text-xs font-bold transition-colors shadow-xs"
                  >
                    Add
                  </button>
                </div>
              </div>
            )}

          {(() => {
            const topShape = state.effect.keyboardTopShape ?? 'rounded';
            const outlineCfg = {
              ...DEFAULT_TOOLBAR_OUTLINE_CONFIG,
              ...(state.effect.toolbarOutline ?? {}),
            };
            const isDualToolbarTop = topShape === 'dual_toolbar_bar';
            const isSingleDewdropTop = topShape === 'single_dewdrop_bar';
            const isDetachedTop =
              topShape === 'pill_gap' ||
              topShape === 'twin_pods' ||
              topShape === 'floating_ribbon' ||
              topShape === 'notch_capsule';
            const topGapPx = Math.max(2, Math.min(20, state.effect.topShapeGapPx ?? 8));
            const topSideInsetPx = Math.max(0, Math.min(40, state.effect.topShapeSideInsetPx ?? 8));
            const topRadiusPx = Math.max(6, Math.min(30, state.effect.topShapeRadiusPx ?? 22));
            const matrixRadiusPx = Math.max(4, Math.min(28, state.effect.topShapeMatrixRadiusPx ?? 18));
            const useAccentRim = state.effect.topShapeAccentRim !== false;
            const useGlassTint = state.effect.topShapeGlassTint !== false;
            const dockedWidthPct = Math.max(70, Math.min(100, effectiveSize.keyWidthScale ?? 100));

            const outerShapeClass = state.settings.floatingMode
              ? 'rounded-2xl shadow-2xl border border-white/20'
              : isDetachedTop
              ? 'bg-transparent overflow-visible'
              : isDualToolbarTop || isSingleDewdropTop
              ? 'rounded-t-[20px] overflow-hidden'
              : topShape === 'crown_arch' || topShape === 'scallop_lace'
              ? 'rounded-t-[44px] overflow-hidden'
              : topShape === 'rounded'
              ? 'rounded-t-[26px] overflow-hidden'
              : topShape === 'stepped_terrace' || topShape === 'wave_crest'
              ? 'rounded-t-2xl overflow-hidden'
              : topShape === 'double_bezel'
              ? 'ring-1 ring-inset ring-white/25 overflow-hidden'
              : 'overflow-hidden';

            const chamferOuterStyle: React.CSSProperties =
              !state.settings.floatingMode && topShape === 'bevel_hex'
                ? {
                    clipPath:
                      'polygon(18px 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 0 100%, 0 18px)',
                  }
                : !state.settings.floatingMode && topShape === 'stepped_terrace'
                ? {
                    clipPath:
                      'polygon(22px 0, calc(100% - 22px) 0, calc(100% - 22px) 22px, 100% 22px, 100% 100%, 0 100%, 0 22px, 22px 22px)',
                  }
                : !state.settings.floatingMode && topShape === 'concave_dip'
                ? {
                    clipPath:
                      'polygon(0 0, 28% 0, 42% 8px, 58% 8px, 72% 0, 100% 0, 100% 100%, 0 100%)',
                  }
                : !state.settings.floatingMode && topShape === 'bracket_wing'
                ? {
                    clipPath:
                      'polygon(0 0, 26% 0, 32% 10px, 68% 10px, 74% 0, 100% 0, calc(100% - 8px) 24px, calc(100% - 8px) 100%, 8px 100%, 8px 24px)',
                  }
                : !state.settings.floatingMode && topShape === 'scallop_lace'
                ? {
                    clipPath:
                      'polygon(0 12px, 6% 4px, 12.5% 0, 19% 4px, 25% 11px, 31% 4px, 37.5% 0, 44% 4px, 50% 11px, 56% 4px, 62.5% 0, 69% 4px, 75% 11px, 81% 4px, 87.5% 0, 94% 4px, 100% 12px, 100% 100%, 0 100%)',
                  }
                : !state.settings.floatingMode && topShape === 'cathedral_arch'
                ? {
                    clipPath:
                      'polygon(0 20px, 14% 9px, 32% 3px, 50% 0, 68% 3px, 86% 9px, 100% 20px, 100% 100%, 0 100%)',
                  }
                : !state.settings.floatingMode && topShape === 'chevron_crown'
                ? {
                    clipPath:
                      'polygon(0 12px, 34% 12px, 50% 0, 66% 12px, 100% 12px, 100% 100%, 0 100%)',
                  }
                : !state.settings.floatingMode && topShape === 'wave_crest'
                ? {
                    clipPath:
                      'polygon(0 12px, 10% 4px, 22% 1px, 35% 6px, 48% 12px, 62% 7px, 76% 1px, 89% 5px, 100% 12px, 100% 100%, 0 100%)',
                  }
                : !state.settings.floatingMode && topShape === 'double_bezel'
                ? {
                    clipPath:
                      'polygon(14px 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 0 100%, 0 14px)',
                  }
                : {};

            return (
          <div
            ref={keyboardBoxRef}
            className={`relative select-none pointer-events-auto ${outerShapeClass} ${innerContainerWidthClass} ${
              showAnimActive && keyboardShowTransition !== 'none'
                ? `animate-talgol-kb-${keyboardShowTransition}`
                : ''
            }`}
            style={{
              ...((state.settings.floatingMode
                ? {
                    position: 'absolute',
                    left: `${floatingRect.x}px`,
                    top: `${floatingRect.y}px`,
                    width: `${floatingRect.width}px`,
                  }
                : state.settings.oneHandedMode === 'off' && dockedWidthPct < 100
                ? {
                    width: `${dockedWidthPct}%`,
                    marginInline: 'auto',
                  }
                : {}) as React.CSSProperties),
              paddingTop: `${effectiveSize.paddingTopPx ?? 0}px`,
              paddingBottom: `${effectiveSize.marginBottomPx}px`,
              paddingLeft: `${effectiveSize.marginLeftPx}px`,
              paddingRight: `${effectiveSize.marginRightPx}px`,
              '--talgol-tr-duration': `${transitionDurationMs}ms`,
              '--talgol-kb-show-dur': `${transitionDurationMs}ms`,
              ...chamferOuterStyle,
            } as React.CSSProperties}
          >
            {/* Theme Background Layer & Pandora Animated Live Overlay */}
            {!isDetachedTop && (
              <>
                <ThemeBackgroundLayer config={resolvedBackground} />
                {pandoraCfg.enabled && (
                  <PandoraAnimatedOverlay
                    config={pandoraCfg}
                    typingBoostNonce={typingBoostNonce}
                  />
                )}
              </>
            )}

            {/* Animated Top Border when Suggestion Bar is hidden */}
            {!state.settings.showSuggestionBar && outlineCfg.enabled && (
              <KeyboardTopOutlineEffect config={outlineCfg} topShape={topShape} />
            )}

            {/* Floating Mode Top Drag & Size Controls Bar */}
            {state.settings.floatingMode && (
              <div className="relative z-20 h-6 px-2 bg-slate-950/75 backdrop-blur-md text-white flex items-center justify-between gap-2 border-b border-white/10">
                <div
                  onPointerDown={(e) => startFloatingInteraction('move', e)}
                  className="flex-1 h-full flex items-center gap-1.5 cursor-grab active:cursor-grabbing touch-none"
                  title="ড্র্যাগ করে যেকোনো জায়গায় সরান"
                >
                  <Move className="w-3 h-3 text-teal-400 shrink-0" />
                  <GripHorizontal className="w-3.5 h-3.5 opacity-80 shrink-0" />
                  <span className="text-[10px] font-semibold tracking-tight opacity-85 truncate">
                    Move · {Math.round(floatingRect.width)}×{Math.round(floatingRect.heightScale * 100)}%
                  </span>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    data-testid="floating-reset-btn"
                    onClick={() => {
                      const stage = getStageSize();
                      const boxH = keyboardBoxRef.current?.offsetHeight ?? 270;
                      const safeY = imeOnlyMode
                        ? Math.max(Math.round(stage.height * 0.35), stage.height - boxH - 20)
                        : 48;
                      const reset = { x: 16, y: Math.max(0, safeY), width: 320, heightScale: 1 };
                      setFloatingRect(reset);
                      onUpdateState((prev) => ({
                        ...prev,
                        settings: {
                          ...prev.settings,
                          floatingX: reset.x,
                          floatingY: reset.y,
                          floatingWidthPx: reset.width,
                          floatingHeightScale: reset.heightScale,
                        },
                      }));
                    }}
                    className="w-5 h-5 rounded hover:bg-white/15 flex items-center justify-center"
                    title="Reset Position & Size"
                  >
                    <RotateCcw className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    data-testid="floating-dock-btn"
                    onClick={() => {
                      const reset = { x: 16, y: imeOnlyMode ? 180 : 48, width: 320, heightScale: 1 };
                      setFloatingRect(reset);
                      if (imeOnlyMode) {
                        const conn = getNativeImeConnection();
                        conn?.setFloatingBounds?.(
                          false,
                          0,
                          0,
                          0,
                          0,
                          window.innerWidth,
                          window.innerHeight
                        );
                      }
                      onUpdateState((prev) => ({
                        ...prev,
                        settings: {
                          ...prev.settings,
                          floatingMode: false,
                          floatingX: reset.x,
                          floatingY: reset.y,
                          floatingWidthPx: reset.width,
                          floatingHeightScale: reset.heightScale,
                        },
                      }));
                      showToast('Floating Mode Off (Docked)');
                    }}
                    className="h-5 px-2 rounded bg-teal-500/90 hover:bg-teal-400 text-slate-950 text-[10px] font-bold flex items-center gap-1"
                    title="Exit Floating Mode & Dock Keyboard"
                  >
                    <Minimize2 className="w-3 h-3" />
                    <span>Dock</span>
                  </button>
                </div>
              </div>
            )}

            {/* Live Keyboard-Reactive Desk Buddy Bar (Rendered Above Keyboard Outline) */}
            {(() => {
              const buddyConfig = state.effect.suggestionBarConfig ?? DEFAULT_SUGGESTION_BAR_CONFIG;
              const buddyEnabled = buddyConfig.buddyEnabled !== false;
              const allSlots =
                buddyConfig.buddySlots && buddyConfig.buddySlots.length > 0
                  ? buddyConfig.buddySlots
                  : [
                      {
                        id: (buddyConfig.buddy as import('../types/keyboard').DeskBuddyId) || 'talgol_photo_boy',
                        enabled: true,
                        outfit: buddyConfig.buddyOutfit || 'none',
                        outfitColor: buddyConfig.buddyOutfitColor || '#7C3AED',
                        primaryColor: buddyConfig.buddyColor || '#38BDF8',
                        hatEnabled: buddyConfig.buddyHatEnabled || false,
                        hat: buddyConfig.buddyAccessory || 'cap',
                        hatColor: buddyConfig.buddyHatColor || '#F59E0B',
                        glassesEnabled: buddyConfig.buddyGlassesEnabled || false,
                        glassesStyle: buddyConfig.buddyGlassesStyle || 'cool_shades',
                        glassesColor: buddyConfig.buddyGlassesColor || '#0F172A',
                        extraAccessory: buddyConfig.buddyExtraAccessory || 'none',
                        animationPreset: buddyConfig.buddyAnimationPreset || 'auto_smart',
                      },
                    ];
              const activeSlots = allSlots.filter((s) => s.enabled !== false).slice(0, 3);
              if (!buddyEnabled || activeSlots.length === 0 || buddyConfig.buddyPlacement === 'beside') {
                return null;
              }

              const hasWideGamer = activeSlots.some((s) =>
                isWideGamerBuddy(normalizeBuddyId(s.id))
              );
              const deskBarH = Math.max(
                hasWideGamer ? 44 : 28,
                Math.min(110, buddyConfig.buddyHeightPx ?? 48)
              );
              const scaleFactor = buddyConfig.buddySizeScale ?? 1;
              const renderedBuddyH = Math.max(24, Math.round(deskBarH * scaleFactor));
              const renderedBuddyW = Math.max(
                hasWideGamer ? 96 : 44,
                Math.round((buddyConfig.buddyWidthPx ?? 92) * scaleFactor)
              );
              const alignmentClass =
                buddyConfig.buddyPosition === 'left'
                  ? 'justify-start pl-4'
                  : buddyConfig.buddyPosition === 'right'
                  ? 'justify-end pr-4'
                  : buddyConfig.buddyPosition === 'dynamic_random'
                  ? dynamicBuddyPos === 'left'
                    ? 'justify-start pl-6'
                    : dynamicBuddyPos === 'right'
                    ? 'justify-end pr-6'
                    : 'justify-center'
                  : 'justify-center';

              return (
                <div
                  className={`relative z-20 w-full flex items-end ${alignmentClass} overflow-visible transition-all duration-300 pointer-events-none select-none`}
                  style={{
                    height: `${deskBarH}px`,
                    marginBottom: `${buddyConfig.buddyOffsetAboveOutlinePx ?? 0}px`,
                  }}
                >
                  <div className="flex items-end gap-2.5 px-3 overflow-visible">
                    {activeSlots.map((slot, sIdx) => (
                      <DeskBuddyRenderer
                        key={`above-slot-${sIdx}-${slot.id}`}
                        buddyId={slot.id}
                        sizePx={renderedBuddyH}
                        widthPx={renderedBuddyW}
                        primaryColor={slot.primaryColor}
                        outfit={slot.outfit}
                        outfitColor={slot.outfitColor}
                        hatEnabled={slot.hatEnabled}
                        hat={slot.hat}
                        hatColor={slot.hatColor}
                        glassesEnabled={slot.glassesEnabled}
                        glassesStyle={slot.glassesStyle}
                        glassesColor={slot.glassesColor}
                        isTyping={isBuddyTyping}
                        typingSpeedCps={buddyTypingSpeed}
                        typingZone={buddyTypingZone}
                        typingXPct={buddyTypingXPct}
                        idleSubState={buddyIdleSubState}
                        functionalReaction={buddyFunctionalReaction}
                        activeActivity={buddyActiveActivity}
                        animationSpeed={buddyConfig.buddyAnimationSpeed ?? 1}
                      />
                    ))}
                  </div>
                </div>
              );
            })()}

            {/* Dual Top Toolbar Capsule (Upper bar shows TalGol emblem + ALL keyboard tools; lower bar shows suggestions) */}
            {isDualToolbarTop && activeSubPanel !== 'ai_studio' && activeSubPanel !== 'task_menu' && (() => {
              const orderedTools = getEffectiveSuggestionToolOrder(
                state.settings.suggestionToolOrder,
                state.settings.customSuggestionTools
              ).filter((id) =>
                isSuggestionToolVisible(id, state.settings.hiddenSuggestionTools)
              );
              const dewBubbleClass =
                'group w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 transition-transform active:scale-90 border border-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_2px_6px_rgba(14,165,233,0.22)]';
              const dewBubbleBg: React.CSSProperties = {
                background:
                  'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.92) 0%, rgba(186,230,253,0.68) 60%, rgba(56,189,248,0.42) 100%)',
              };
              return (
              <div
                className="relative z-10 mx-1.5 mt-1.5 mb-1.5 px-2 sm:px-2.5 py-1 rounded-full flex items-center gap-1.5"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(228, 247, 255, 0.90) 0%, rgba(160, 222, 255, 0.80) 52%, rgba(212, 243, 255, 0.88) 100%)',
                  border: '1.6px solid rgba(255, 255, 255, 0.94)',
                  boxShadow:
                    'inset 0 1.5px 0 rgba(255, 255, 255, 0.96), inset 0 -1.5px 0 rgba(56, 189, 248, 0.62), 0 4px 12px rgba(14, 165, 233, 0.24)',
                  backdropFilter: 'blur(14px) saturate(155%)',
                  WebkitBackdropFilter: 'blur(14px) saturate(155%)',
                }}
              >
                <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
                  <button
                    type="button"
                    aria-label="TalGol Keyboard Home"
                    onClick={() => {
                      if (activeSubPanel !== 'none' || activeLayout.category !== 'custom') {
                        setActiveSubPanel('none');
                        setToolsVisible(false);
                        if (activeLayout.category !== 'custom') {
                          switchLayoutByCategory('main');
                        }
                      } else if (!imeOnlyMode) {
                        onNavigateTab('home');
                      }
                    }}
                    className="group flex items-center gap-1 sm:gap-1.5 text-left rounded-full pr-0.5 transition-transform active:scale-95"
                    title="TalGol Keyboard"
                  >
                    <DewdropTalGolEmblemSvg className="w-7 h-7 sm:w-8 sm:h-8" />
                    <div className="hidden sm:flex flex-col leading-none">
                      <span className="text-[13px] font-extrabold italic tracking-tight bg-gradient-to-r from-blue-700 via-indigo-600 to-orange-500 bg-clip-text text-transparent drop-shadow-[0_1px_0_rgba(255,255,255,0.8)]">
                        TalGol
                      </span>
                      <span className="text-[9px] font-bold text-slate-900 tracking-tight -mt-0.5">
                        Keyboard
                      </span>
                    </div>
                  </button>
                  <span
                    className="w-[1.5px] h-5 sm:h-6 bg-blue-950/35 rounded-full mx-0.5 shrink-0"
                    aria-hidden="true"
                  />
                </div>

                {/* All Keyboard Tools in Horizontally Scrollable Dewdrop Bubbles */}
                <div
                  className="flex-1 min-w-0 flex items-center gap-1 sm:gap-1.5 overflow-x-auto no-scrollbar py-0.5"
                  data-testid="dual-top-tools-strip"
                >
                  {orderedTools.map((toolId: SuggestionToolId) => {
                    switch (toolId) {
                      case 'voice_lang':
                        return (
                          <button
                            key={toolId}
                            type="button"
                            onClick={() =>
                              onUpdateState((prev) => ({
                                ...prev,
                                settings: {
                                  ...prev.settings,
                                  voiceLang:
                                    prev.settings.voiceLang === 'bn-BD' ? 'en-US' : 'bn-BD',
                                },
                              }))
                            }
                            style={dewBubbleBg}
                            className={`${dewBubbleClass} text-[9px] font-extrabold text-sky-950`}
                            title="Switch Voice Language (Bangla / English)"
                          >
                            {state.settings.voiceLang === 'bn-BD' ? 'বাংলা' : 'EN'}
                          </button>
                        );
                      case 'voice_mic':
                        return (
                          <button
                            key={toolId}
                            type="button"
                            onClick={isListening ? stopVoiceInput : startVoiceInput}
                            style={dewBubbleBg}
                            className={`${dewBubbleClass} ${
                              isListening ? 'ring-2 ring-rose-400 scale-105' : ''
                            }`}
                            title="Voice Input"
                          >
                            <VoiceWaveSvg className="w-4 h-4" active={isListening} />
                          </button>
                        );
                      case 'voice_eraser':
                        return (
                          <button
                            key={toolId}
                            type="button"
                            onClick={eraseVoiceTypedText}
                            style={dewBubbleBg}
                            className={dewBubbleClass}
                            title="Voice Text Eraser"
                          >
                            <EraserSparkSvg className="w-4 h-4" />
                          </button>
                        );
                      case 'task_menu':
                        return (
                          <button
                            key={toolId}
                            type="button"
                            data-testid="toolbar-task-menu-btn"
                            aria-label="Task Menu"
                            onClick={() => {
                              setToolsVisible(false);
                              setActiveSubPanel((p) => (p === 'task_menu' ? 'none' : 'task_menu'));
                            }}
                            className="group w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 transition-transform active:scale-90 border border-white/80 shadow-[0_2px_6px_rgba(37,99,235,0.28),inset_0_1px_1px_rgba(255,255,255,0.85)] hover:brightness-105"
                            style={{
                              background:
                                'linear-gradient(135deg, #60A5FA 0%, #3B82F6 50%, #6366F1 100%)',
                            }}
                            title="Task Menu"
                          >
                            <LayoutGrid className="w-3.5 h-3.5 text-white drop-shadow-xs" />
                          </button>
                        );
                      case 'ai_studio':
                        return (
                          <button
                            key={toolId}
                            type="button"
                            data-testid="toolbar-ai-studio-btn"
                            aria-label="TalGol AI Studio"
                            onClick={() => {
                              setToolsVisible(false);
                              setActiveSubPanel((p) => (p === 'ai_studio' ? 'none' : 'ai_studio'));
                            }}
                            className="group px-1.5 h-7 sm:h-8 rounded-full flex items-center justify-center gap-0.5 shrink-0 transition-transform active:scale-90 shadow-[0_2px_8px_rgba(124,58,237,0.45),inset_0_1px_1px_rgba(255,255,255,0.65)] border border-white/60 hover:brightness-110"
                            style={{
                              background:
                                'linear-gradient(135deg, #22D3EE 0%, #6366F1 52%, #A855F7 100%)',
                            }}
                            title="TalGol AI Studio"
                          >
                            <Sparkles className="w-3 h-3 text-yellow-200 shrink-0" />
                            <span className="text-[10px] font-black tracking-tight text-white leading-none drop-shadow-sm">
                              AI
                            </span>
                          </button>
                        );
                      case 'emoji':
                        return (
                          <button
                            key={toolId}
                            type="button"
                            aria-label="Dewdrop Emoji Panel"
                            onClick={() => {
                              setToolsVisible(false);
                              setActiveSubPanel((p) => (p === 'emoji' ? 'none' : 'emoji'));
                            }}
                            className={`group w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 transition-transform active:scale-90 ${
                              activeSubPanel === 'emoji' ? 'ring-2 ring-white shadow-sm scale-105' : ''
                            }`}
                            title="Emoji & Stickers"
                          >
                            <DewdropEmojiBubbleSvg className="w-6 h-6 sm:w-7 sm:h-7" />
                          </button>
                        );
                      case 'clipboard':
                        return (
                          <button
                            key={toolId}
                            type="button"
                            aria-label="Dewdrop Clipboard"
                            onClick={() => {
                              setToolsVisible(false);
                              setActiveSubPanel((p) => (p === 'clipboard' ? 'none' : 'clipboard'));
                            }}
                            className={`group w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 transition-transform active:scale-90 ${
                              activeSubPanel === 'clipboard' ? 'ring-2 ring-white shadow-sm scale-105' : ''
                            }`}
                            title="Clipboard"
                          >
                            <DewdropClipboardBubbleSvg className="w-6 h-6 sm:w-7 sm:h-7" />
                          </button>
                        );
                      case 'numpad':
                        return (
                          <button
                            key={toolId}
                            type="button"
                            onClick={() =>
                              switchLayoutByCategory(
                                activeLayout.category === 'numpad' && activeLayout.subCategory !== 'numpad_bengali'
                                  ? 'main'
                                  : 'numpad'
                              )
                            }
                            style={dewBubbleBg}
                            className={`${dewBubbleClass} ${
                              activeLayout.category === 'numpad' && activeLayout.subCategory !== 'numpad_bengali'
                                ? 'ring-2 ring-white scale-105'
                                : ''
                            }`}
                            title="Numpad"
                          >
                            <NumpadGridSvg className="w-4 h-4" />
                          </button>
                        );
                      case 'numpad2':
                        return (
                          <button
                            key={toolId}
                            type="button"
                            onClick={() =>
                              switchLayoutByCategory(
                                activeLayout.subCategory === 'numpad_bengali' ? 'main' : 'numpadBengali'
                              )
                            }
                            style={dewBubbleBg}
                            className={`${dewBubbleClass} ${
                              activeLayout.subCategory === 'numpad_bengali'
                                ? 'ring-2 ring-white scale-105'
                                : ''
                            }`}
                            title="Numpad 2 (Bangla)"
                          >
                            <Numpad2BanglaSvg className="w-4 h-4" />
                          </button>
                        );
                      case 'symbol':
                        return (
                          <button
                            key={toolId}
                            type="button"
                            onClick={() =>
                              switchLayoutByCategory(
                                activeLayout.category === 'symbol' && activeLayout.subCategory !== 'symbol_2'
                                  ? 'main'
                                  : 'symbol'
                              )
                            }
                            style={dewBubbleBg}
                            className={`${dewBubbleClass} ${
                              activeLayout.category === 'symbol' && activeLayout.subCategory !== 'symbol_2'
                                ? 'ring-2 ring-white scale-105'
                                : ''
                            }`}
                            title="Symbol 1"
                          >
                            <SymbolPrimarySvg className="w-4 h-4" />
                          </button>
                        );
                      case 'symbol2':
                        return (
                          <button
                            key={toolId}
                            type="button"
                            onClick={() =>
                              switchLayoutByCategory(
                                activeLayout.subCategory === 'symbol_2' ? 'main' : 'symbol2'
                              )
                            }
                            style={dewBubbleBg}
                            className={`${dewBubbleClass} ${
                              activeLayout.subCategory === 'symbol_2'
                                ? 'ring-2 ring-white scale-105'
                                : ''
                            }`}
                            title="Symbol 2"
                          >
                            <SymbolExtendedSvg className="w-4 h-4" />
                          </button>
                        );
                      case 'phone':
                        return (
                          <button
                            key={toolId}
                            type="button"
                            onClick={() =>
                              switchLayoutByCategory(
                                activeLayout.category === 'phone' ? 'main' : 'phone'
                              )
                            }
                            style={dewBubbleBg}
                            className={`${dewBubbleClass} text-sky-950 ${
                              activeLayout.category === 'phone' ? 'ring-2 ring-white scale-105' : ''
                            }`}
                            title="Phone / Quick Panel"
                          >
                            <Phone className="w-3.5 h-3.5" />
                          </button>
                        );
                      case 'themes':
                        return (
                          <button
                            key={toolId}
                            type="button"
                            aria-label="Dewdrop Switch Theme"
                            onClick={() => {
                              setToolsVisible(false);
                              if (!imeOnlyMode) {
                                onNavigateTab('talgol_themes');
                              } else {
                                switchLayoutByCategory(activeLayout.category === 'phone' ? 'main' : 'phone');
                              }
                            }}
                            className="group w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 transition-transform active:scale-90"
                            title="TalGol Themes"
                          >
                            <DewdropPaletteBubbleSvg className="w-6 h-6 sm:w-7 sm:h-7" />
                          </button>
                        );
                      case 'calculator':
                        return (
                          <button
                            key={toolId}
                            type="button"
                            onClick={() =>
                              switchLayoutByCategory(
                                activeLayout.category === 'calculator' ? 'main' : 'calculator'
                              )
                            }
                            style={dewBubbleBg}
                            className={`${dewBubbleClass} ${
                              activeLayout.category === 'calculator' ? 'ring-2 ring-white scale-105' : ''
                            }`}
                            title="Calculator"
                          >
                            <CalcGemSvg className="w-4 h-4" />
                          </button>
                        );
                      case 'edit':
                        return (
                          <button
                            key={toolId}
                            type="button"
                            onClick={() =>
                              switchLayoutByCategory(
                                activeLayout.category === 'edit' && activeLayout.subCategory !== 'edit_2'
                                  ? 'main'
                                  : 'edit'
                              )
                            }
                            style={dewBubbleBg}
                            className={`${dewBubbleClass} ${
                              activeLayout.category === 'edit' && activeLayout.subCategory !== 'edit_2'
                                ? 'ring-2 ring-white scale-105'
                                : ''
                            }`}
                            title="Text Edit Pad"
                          >
                            <EditNibSvg className="w-4 h-4" />
                          </button>
                        );
                      case 'edit2':
                        return (
                          <button
                            key={toolId}
                            type="button"
                            onClick={() =>
                              switchLayoutByCategory(
                                activeLayout.category === 'edit' && activeLayout.subCategory === 'edit_2'
                                  ? 'main'
                                  : 'edit2'
                              )
                            }
                            style={dewBubbleBg}
                            className={`${dewBubbleClass} ${
                              activeLayout.category === 'edit' && activeLayout.subCategory === 'edit_2'
                                ? 'ring-2 ring-white scale-105'
                                : ''
                            }`}
                            title="Text Edit Pad2"
                          >
                            <EditPad2Svg className="w-4 h-4" />
                          </button>
                        );
                      case 'layout_picker':
                        return (
                          <button
                            key={toolId}
                            type="button"
                            onClick={() => {
                              setToolsVisible(false);
                              executeAction('Open layout picker');
                            }}
                            style={dewBubbleBg}
                            className={`${dewBubbleClass} ${
                              activeSubPanel === 'layout_picker' ? 'ring-2 ring-white scale-105' : ''
                            }`}
                            title="Layout Picker"
                          >
                            <LayoutBlocksSvg className="w-4 h-4" />
                          </button>
                        );
                      case 'shortcuts':
                        return (
                          <button
                            key={toolId}
                            type="button"
                            aria-label="Dewdrop Text Stickers & Shortcuts"
                            onClick={() => {
                              setToolsVisible(false);
                              setEmojiCategory('smileys');
                              setActiveSubPanel((p) => (p === 'shortcuts' ? 'none' : 'shortcuts'));
                            }}
                            className={`group w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 transition-transform active:scale-90 ${
                              activeSubPanel === 'shortcuts' ? 'ring-2 ring-white shadow-sm scale-105' : ''
                            }`}
                            title="Text Shortcuts & GIF Stickers"
                          >
                            <DewdropGifBubbleSvg className="w-6 h-6 sm:w-7 sm:h-7" />
                          </button>
                        );
                      case 'resize':
                        return (
                          <button
                            key={toolId}
                            type="button"
                            onClick={() => executeAction('TOGGLE_RESIZE')}
                            style={dewBubbleBg}
                            className={`${dewBubbleClass} ${
                              resizeInlineOpen ? 'ring-2 ring-white scale-105' : ''
                            }`}
                            title="Resize Keyboard"
                          >
                            <ResizeKeyboardSvg className="w-4 h-4" />
                          </button>
                        );
                      case 'home':
                        return (
                          <button
                            key={toolId}
                            type="button"
                            aria-label="Dewdrop Keyboard Settings"
                            onClick={() => {
                              if (!imeOnlyMode) {
                                onNavigateTab('settings');
                              } else {
                                onNavigateTab('home');
                              }
                            }}
                            className="group w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 transition-transform active:scale-90"
                            title="Keyboard Settings & Home"
                          >
                            <DewdropSettingsBubbleSvg className="w-6 h-6 sm:w-7 sm:h-7" />
                          </button>
                        );
                      default: {
                        const customTool = (state.settings.customSuggestionTools ?? []).find(
                          (c) => c.id === toolId
                        );
                        if (!customTool) return null;
                        return (
                          <button
                            key={toolId}
                            type="button"
                            onClick={() => executeCustomSuggestionTool(customTool)}
                            style={dewBubbleBg}
                            className={`${dewBubbleClass} text-sky-950`}
                            title={customTool.label}
                          >
                            {renderSuggestionCustomToolIcon(customTool.iconId, 'w-3.5 h-3.5')}
                          </button>
                        );
                      }
                    }
                  })}
                </div>
              </div>
              );
            })()}

            {/* Compact TalGol AI Typing Bar when user types inside AI menu using TalGol Keyboard */}
            {activeSubPanel === 'ai_studio' && aiTypingMode !== 'none' && (
              <div
                data-testid="ai-kbd-typing-bar"
                onPointerDown={(e) => e.stopPropagation()}
                className="relative z-20 flex items-center gap-1.5 px-2.5 py-1.5 bg-[#F8FAFC] border-b border-slate-200/90 text-slate-900 shadow-sm"
              >
                <button
                  type="button"
                  data-testid="ai-kbd-back-btn"
                  onClick={() => setAiTypingMode('none')}
                  aria-label="Back to AI menu"
                  className="h-7 px-2 rounded-lg bg-white border border-slate-200 text-slate-700 text-[10.5px] font-semibold flex items-center gap-1 shrink-0 active:scale-95"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>AI</span>
                </button>
                <input
                  type="text"
                  data-testid="ai-kbd-typing-input"
                  value={aiTypingMode === 'prompt' ? aiPromptDraft : aiChatDraft}
                  onChange={(e) =>
                    aiTypingMode === 'prompt'
                      ? setAiPromptDraft(e.target.value)
                      : setAiChatDraft(e.target.value)
                  }
                  onKeyDown={(e) => {
                    e.stopPropagation();
                    if (e.key === 'Enter') {
                      const target = aiTypingMode;
                      setAiTypingMode('none');
                      setAiAutoRunAction(target);
                    }
                  }}
                  placeholder={
                    aiTypingMode === 'prompt'
                      ? 'কিবোর্ডে আপনার AI নির্দেশ লিখুন...'
                      : 'কিবোর্ডে আপনার প্রশ্ন লিখুন...'
                  }
                  className="flex-1 min-w-0 h-7 px-2.5 rounded-lg bg-white border border-indigo-300 text-[11.5px] font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 select-text touch-auto"
                />
                {(aiTypingMode === 'prompt' ? aiPromptDraft : aiChatDraft).length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      aiTypingMode === 'prompt' ? setAiPromptDraft('') : setAiChatDraft('')
                    }
                    aria-label="Clear AI input"
                    className="w-7 h-7 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 flex items-center justify-center shrink-0"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  data-testid="ai-kbd-run-btn"
                  onClick={() => {
                    const target = aiTypingMode;
                    setAiTypingMode('none');
                    setAiAutoRunAction(target);
                  }}
                  className="h-7 px-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[10.5px] font-semibold flex items-center gap-1 shrink-0 active:scale-95"
                >
                  <span>{aiTypingMode === 'prompt' ? 'Run' : 'Send'}</span>
                  <ArrowUp className="w-3 h-3 stroke-[2.5]" />
                </button>
              </div>
            )}

            {/* Suggestion Bar */}
            {state.settings.showSuggestionBar && activeSubPanel !== 'ai_studio' && activeSubPanel !== 'task_menu' && (() => {
              const sugCfg: SuggestionBarConfig = {
                ...DEFAULT_SUGGESTION_BAR_CONFIG,
                ...(state.effect.suggestionBarConfig ?? {}),
              };
              const suggestionBarH = Math.max(
                24,
                Math.round(effectiveSize.suggestionBarHeightPx * activeHeightScale)
              );
              const barBtnSize = Math.max(20, Math.min(36, suggestionBarH - 8));
              const isCompactBar = suggestionBarH <= 33;
              const isTallBar = suggestionBarH >= 54;

              const systemPrefersDark =
                typeof window !== 'undefined' &&
                window.matchMedia?.('(prefers-color-scheme: dark)').matches !== false;
              const sugVisuals = resolveSuggestionBarVisuals(
                sugCfg,
                activeTheme,
                systemPrefersDark
              );

              const barContainerStyle: React.CSSProperties = {
                height: `${suggestionBarH}px`,
                minHeight: `${suggestionBarH}px`,
                ...sugVisuals.barStyle,
              };

              const entranceAnimClass =
                sugCfg.entranceAnimation && sugCfg.entranceAnimation !== 'none'
                  ? `animate-talgol-sug-${sugCfg.entranceAnimation}`
                  : '';

              const isLightBar = sugVisuals.isLightBar;
              const bnSugFont = resolveSuggestionFont(sugCfg.bnFontFamily, state.customFonts ?? []);
              const enSugFont = resolveSuggestionFont(sugCfg.enFontFamily, state.customFonts ?? []);
              const customSugFontSize = sugCfg.fontSizePx;

              const chipBaseClass =
                sugCfg.visualStyle === 'claymorphism_3d' || sugVisuals.themeDef?.light.is3D
                  ? 'rounded-xl active:translate-y-[2px]'
                  : sugCfg.visualStyle === 'cyberpunk_neon'
                  ? 'rounded-lg hover:brightness-110'
                  : 'rounded-xl hover:brightness-105';

              const detachedBarSideMargin =
                topShape === 'notch_capsule'
                  ? Math.max(26, topSideInsetPx + 22)
                  : topShape === 'floating_ribbon'
                  ? Math.max(18, topSideInsetPx + 14)
                  : topSideInsetPx;
              const detachedBarRadius =
                topShape === 'notch_capsule'
                  ? 999
                  : topShape === 'pill_gap' || topShape === 'floating_ribbon' || topShape === 'twin_pods'
                  ? Math.max(18, topRadiusPx)
                  : Math.min(20, topRadiusPx);

              const isDewdropDividerBar =
                isDualToolbarTop || isSingleDewdropTop || sugVisuals.themeDef?.id === 'dewdrop_nature_glass';

              const detachedBarEnhancement: React.CSSProperties = isDetachedTop
                ? {
                    marginLeft: `${detachedBarSideMargin}px`,
                    marginRight: `${detachedBarSideMargin}px`,
                    marginBottom: `${topGapPx}px`,
                    ...(topShape === 'floating_ribbon'
                      ? {
                          height: `${Math.max(24, suggestionBarH - 6)}px`,
                          minHeight: `${Math.max(24, suggestionBarH - 6)}px`,
                        }
                      : {}),
                    borderRadius: `${detachedBarRadius}px`,
                    border: useAccentRim
                      ? `1.5px solid ${activeTheme.accentColor}99`
                      : '1px solid rgba(255,255,255,0.24)',
                    boxShadow: useAccentRim
                      ? `0 6px 18px rgba(2,6,23,0.28), 0 0 12px ${activeTheme.accentColor}38, inset 0 1px 0 rgba(255,255,255,0.34)`
                      : useGlassTint
                      ? '0 8px 20px rgba(2,6,23,0.24), inset 0 1px 0 rgba(255,255,255,0.28)'
                      : '0 4px 12px rgba(2,6,23,0.18)',
                    ...(useGlassTint
                      ? {
                          backdropFilter: 'blur(16px) saturate(160%)',
                          WebkitBackdropFilter: 'blur(16px) saturate(160%)',
                        }
                      : {}),
                  }
                : isDualToolbarTop || isSingleDewdropTop
                ? {
                    marginLeft: '6px',
                    marginRight: '6px',
                    marginTop: isSingleDewdropTop ? '6px' : undefined,
                    marginBottom: '6px',
                    height: `${Math.max(isSingleDewdropTop ? 38 : 34, suggestionBarH)}px`,
                    minHeight: `${Math.max(isSingleDewdropTop ? 38 : 34, suggestionBarH)}px`,
                    borderRadius: '999px',
                    background:
                      isSingleDewdropTop || isDualToolbarTop
                        ? 'linear-gradient(180deg, rgba(228, 247, 255, 0.92) 0%, rgba(160, 222, 255, 0.84) 52%, rgba(212, 243, 255, 0.90) 100%)'
                        : barContainerStyle.background,
                    border: '1.6px solid rgba(255, 255, 255, 0.94)',
                    boxShadow:
                      'inset 0 1.5px 0 rgba(255,255,255,0.96), inset 0 -1.5px 0 rgba(56,189,248,0.62), 0 4px 12px rgba(14,165,233,0.22)',
                    backdropFilter: 'blur(14px) saturate(155%)',
                    WebkitBackdropFilter: 'blur(14px) saturate(155%)',
                  }
                : {};

              const renderSugParticles = () => {
                const pk = sugVisuals.particleKind;
                if (pk === 'none') return null;
                if (pk === 'sparkles' || pk === 'stars') {
                  return (
                    <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-85 z-0">
                      {[16, 37, 61, 82].map((lp, idx) => (
                        <span
                          key={lp}
                          className="absolute text-[9px] text-amber-200 animate-talgol-sug-particle"
                          style={{
                            left: `${lp}%`,
                            top: idx % 2 === 0 ? '20%' : '56%',
                            animationDelay: `${idx * 0.45}s`,
                          }}
                        >
                          {pk === 'stars' ? '★' : '✦'}
                        </span>
                      ))}
                    </div>
                  );
                }
                if (pk === 'bubbles' || pk === 'embers') {
                  return (
                    <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-75 z-0">
                      {[14, 34, 62, 85].map((lp, idx) => (
                        <span
                          key={lp}
                          className="absolute rounded-full animate-talgol-sug-particle"
                          style={{
                            left: `${lp}%`,
                            bottom: '4px',
                            width: `${5 + (idx % 2) * 2}px`,
                            height: `${5 + (idx % 2) * 2}px`,
                            background:
                              pk === 'embers'
                                ? idx % 2 === 0
                                  ? '#FDE047'
                                  : '#FB923C'
                                : 'rgba(255,255,255,0.38)',
                            border: pk === 'bubbles' ? '1px solid rgba(255,255,255,0.65)' : undefined,
                            animationDelay: `${idx * 0.45}s`,
                          }}
                        />
                      ))}
                    </div>
                  );
                }
                if (pk === 'sakura') {
                  return (
                    <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-80 z-0">
                      {[18, 46, 74, 90].map((lp, idx) => (
                        <span
                          key={lp}
                          className="absolute w-2.5 h-1.5 rounded-full bg-pink-300/80 animate-talgol-sug-particle"
                          style={{
                            left: `${lp}%`,
                            top: '22%',
                            transform: `rotate(${25 + idx * 24}deg)`,
                            animationDelay: `${idx * 0.5}s`,
                          }}
                        />
                      ))}
                    </div>
                  );
                }
                if (pk === 'scanline') {
                  return (
                    <div
                      className="pointer-events-none absolute inset-y-0 left-0 w-16 animate-talgol-sug-scanline opacity-60 z-0"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${sugVisuals.accentColor}66, transparent)`,
                      }}
                    />
                  );
                }
                return null;
              };

              return (
              <>
              <div
                onPointerDown={(e) => {
                  if (!state.settings.deskBarCursorGestureEnabled) return;
                  deskBarGestureRef.current = {
                    pointerId: e.pointerId,
                    startX: e.clientX,
                    startY: e.clientY,
                    lastX: e.clientX,
                    lastY: e.clientY,
                  };
                }}
                onPointerMove={(e) => {
                  if (!state.settings.deskBarCursorGestureEnabled) return;
                  const dg = deskBarGestureRef.current;
                  if (!dg || dg.pointerId !== e.pointerId) return;
                  const dx = e.clientX - dg.lastX;
                  const dy = e.clientY - dg.lastY;
                  if (Math.abs(dx) >= 14) {
                    const steps = Math.trunc(dx / 14);
                    if (steps !== 0) {
                      dg.lastX += steps * 14;
                      const dir: -1 | 1 = steps > 0 ? 1 : -1;
                      for (let i = 0; i < Math.abs(steps); i += 1) {
                        moveCursorByStep(dir);
                      }
                    }
                  }
                  if (Math.abs(dy) >= 20) {
                    const dir = dy < 0 ? 'Up' : 'Down';
                    dg.lastY = e.clientY;
                    executeAction(dir);
                  }
                }}
                onPointerUp={() => {
                  deskBarGestureRef.current = null;
                }}
                onPointerCancel={() => {
                  deskBarGestureRef.current = null;
                }}
                className={`relative z-10 flex items-center gap-1.5 px-2 ${
                  isDetachedTop
                    ? 'overflow-visible'
                    : isDualToolbarTop || isSingleDewdropTop
                    ? 'rounded-full overflow-hidden'
                    : topShape === 'crown_arch' || topShape === 'scallop_lace'
                    ? 'rounded-t-[44px] overflow-hidden'
                    : topShape === 'rounded'
                    ? 'rounded-t-[26px] overflow-hidden'
                    : topShape === 'stepped_terrace' || topShape === 'wave_crest'
                    ? 'rounded-t-2xl overflow-hidden'
                    : 'overflow-hidden'
                } ${sugVisuals.barAnimClass} ${
                  sugCfg.visualStyle === 'cyberpunk_neon'
                    ? 'animate-talgol-cyber-glow'
                    : activeTheme.suggestionBar.animation === 'shimmer'
                    ? 'animate-talgol-shimmer'
                    : activeTheme.suggestionBar.animation === 'pulse_glow'
                    ? 'animate-pulse'
                    : ''
                }`}
                style={{
                  ...barContainerStyle,
                  ...detachedBarEnhancement,
                }}
              >
              {renderSugParticles()}
              {/* Animated Top Border / Outline Connector */}
              {outlineCfg.enabled && !isDualToolbarTop && !isSingleDewdropTop && (
                <KeyboardTopOutlineEffect config={outlineCfg} topShape={topShape} />
              )}

              {/* Suggestion Bar Media (GIF / Video) */}
              {activeTheme.suggestionBar.mediaType === 'gif' && activeTheme.suggestionBar.mediaUrl && (
                <img
                  src={activeTheme.suggestionBar.mediaUrl}
                  alt="Suggestion bar animation"
                  className="absolute inset-0 h-full w-full object-cover opacity-35 pointer-events-none"
                />
              )}
              {activeTheme.suggestionBar.mediaType === 'video' && activeTheme.suggestionBar.mediaUrl && (
                <video
                  src={activeTheme.suggestionBar.mediaUrl}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute inset-0 h-full w-full object-cover opacity-35 pointer-events-none"
                />
              )}

              {/* Far-left Icon to Toggle Suggestion Bar Tools or Return to Main Layout */}
              {(() => {
                const canReturnToMain =
                  activeSubPanel !== 'none' || activeLayout.category !== 'custom';
                return (
                  <div className="relative z-10 flex items-center gap-1 shrink-0">
                    {isSingleDewdropTop && (
                      <button
                        type="button"
                        aria-label="TalGol Keyboard Home"
                        onClick={() => {
                          if (canReturnToMain) {
                            setActiveSubPanel('none');
                            setToolsVisible(false);
                            if (activeLayout.category !== 'custom') {
                              switchLayoutByCategory('main');
                            }
                          } else if (!imeOnlyMode) {
                            onNavigateTab('home');
                          }
                        }}
                        className="group flex items-center justify-center rounded-full transition-transform active:scale-95"
                        title="TalGol Keyboard"
                      >
                        <DewdropTalGolEmblemSvg className="w-6 h-6 sm:w-7 sm:h-7" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        if (canReturnToMain) {
                          setActiveSubPanel('none');
                          setToolsVisible(false);
                          if (activeLayout.category !== 'custom') {
                            switchLayoutByCategory('main');
                          }
                          return;
                        }
                        setToolsVisible((v) => !v);
                      }}
                      title={
                        canReturnToMain
                          ? 'Back to Main Keyboard'
                          : 'Toggle Suggestion Bar Tools & Voice Input'
                      }
                      style={
                        isDualToolbarTop || isSingleDewdropTop
                          ? {
                              width: `${Math.max(24, barBtnSize)}px`,
                              height: `${Math.max(24, barBtnSize)}px`,
                              background:
                                'linear-gradient(180deg, rgba(196, 181, 253, 0.94) 0%, rgba(139, 92, 246, 0.88) 100%)',
                              border: '1.2px solid rgba(255, 255, 255, 0.85)',
                              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.75), 0 2px 6px rgba(109,40,217,0.32)',
                            }
                          : { width: `${barBtnSize}px`, height: `${barBtnSize}px` }
                      }
                      className={`group relative z-10 flex items-center justify-center shrink-0 transition-all ${
                        isDualToolbarTop || isSingleDewdropTop
                          ? 'rounded-full text-white hover:brightness-110'
                          : topShape === 'twin_pods'
                          ? 'rounded-full bg-white/20 border border-white/30 shadow-sm px-2'
                          : 'rounded-lg'
                      } ${
                        isDualToolbarTop || isSingleDewdropTop
                          ? ''
                          : isLightBar
                          ? 'hover:bg-black/10'
                          : 'hover:bg-white/15'
                      }`}
                    >
                      {isDualToolbarTop || isSingleDewdropTop ? (
                        canReturnToMain || toolsVisible ? (
                          <ChevronLeft className="w-4 h-4 text-white drop-shadow-sm" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-white drop-shadow-sm" />
                        )
                      ) : canReturnToMain || toolsVisible ? (
                        <ChevronLeft className={`w-4 h-4 ${iconStrokeClass}`} />
                      ) : sugCfg.colorfulIcons ? (
                        <MagicWandSvg className="w-4 h-4" />
                      ) : (
                        <ChevronRight className={`w-4 h-4 ${iconStrokeClass}`} />
                      )}
                    </button>
                  </div>
                );
              })()}

              {/* Horizontally Scrollable Suggestion Bar Content */}
              <div className="relative z-10 flex-1 h-full flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {isListening ? (
                  /* Voice Input Active: Animated wave strictly inside Suggestion Bar, zero keyboard change */
                  <div className="flex items-center gap-2 w-full min-w-max px-1">
                    <button
                      type="button"
                      onClick={stopVoiceInput}
                      className="w-7 h-7 rounded-lg bg-rose-600 text-white flex items-center justify-center shrink-0"
                      title="Stop Voice Input"
                    >
                      <MicOff className="w-3.5 h-3.5" />
                    </button>

                    {/* Voice Text Eraser button right beside the Voice Icon */}
                    <button
                      type="button"
                      onClick={eraseVoiceTypedText}
                      className="group w-7 h-7 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0 transition-colors"
                      title="Erase newly voice-dictated text"
                    >
                      {sugCfg.colorfulIcons ? (
                        <EraserSparkSvg className="w-4 h-4" />
                      ) : (
                        <Eraser className="w-3.5 h-3.5" />
                      )}
                    </button>

                    {/* Live Voice Animation inside Suggestion Bar */}
                    <div className="flex items-center gap-0.5 h-5 px-1">
                      {[0, 1, 2, 3, 4, 5, 6].map((bar) => (
                        <span
                          key={bar}
                          className="w-1 rounded-full animate-talgol-wave"
                          style={{
                            height: `${Math.min(18, 12 + Math.round(voiceRms * 0.6))}px`,
                            backgroundColor: activeTheme.accentColor,
                            animationDelay: `${bar * 90}ms`,
                          }}
                        />
                      ))}
                    </div>

                    <span className="text-xs font-medium truncate max-w-[165px] opacity-95">
                      {voiceInterim ||
                        (state.settings.voiceLang === 'bn-BD'
                          ? 'বলুন (বাংলা)...'
                          : 'Listening (English)...')}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        onUpdateState((prev) => ({
                          ...prev,
                          settings: {
                            ...prev.settings,
                            voiceLang: prev.settings.voiceLang === 'bn-BD' ? 'en-US' : 'bn-BD',
                          },
                        }))
                      }
                      className="px-2 py-0.5 rounded bg-white/15 text-[10px] font-semibold shrink-0"
                    >
                      {state.settings.voiceLang === 'bn-BD' ? 'বাংলা' : 'ENG'}
                    </button>
                  </div>
                ) : voiceError ? (
                  /* Voice Error / Permission Banner inside Suggestion Bar with quick Retry + Close */
                  <div className="flex items-center justify-between gap-2 w-full px-1">
                    <span className="text-[11px] font-medium text-amber-300 truncate">
                      {voiceError}
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={startVoiceInput}
                        className="px-2 py-0.5 rounded bg-teal-600 text-white text-[10px] font-semibold"
                      >
                        Retry
                      </button>
                      <button
                        type="button"
                        onClick={() => setVoiceError(null)}
                        className="px-1.5 py-0.5 rounded bg-white/15 text-[10px]"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ) : pendingAddWord && activeSubPanel === 'none' && activeLayout.category !== 'calculator' ? (
                  /* Non-blocking prompt to add unknown word after Spacebar (auto-vanishes on typing) */
                  <div
                    data-testid="add-word-prompt"
                    className="flex items-center justify-start gap-2 w-full px-1 py-0.5 min-w-0"
                  >
                    <span
                      data-testid="add-word-prompt-text"
                      style={
                        pendingAddWord.lang === 'banglish' || /[\u0980-\u09FF]/.test(pendingAddWord.word)
                          ? bnSugFont
                            ? { fontFamily: bnSugFont }
                            : undefined
                          : enSugFont
                          ? { fontFamily: enSugFont }
                          : undefined
                      }
                      className="px-2.5 py-0.5 rounded-full bg-white/95 text-slate-900 border border-slate-300/80 text-[12px] font-bold truncate max-w-[210px] shadow-2xs"
                    >
                      {pendingAddWord.lang === 'banglish' && pendingAddWord.bangla
                        ? `${pendingAddWord.word} ➽ ${pendingAddWord.bangla}`
                        : pendingAddWord.word}
                    </span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        data-testid="add-word-confirm-btn"
                        aria-label={`Add ${pendingAddWord.word} to dictionary`}
                        title={
                          pendingAddWord.lang === 'banglish'
                            ? 'Open Banglish dictionary panel'
                            : 'Add to dictionary'
                        }
                        onPointerDown={(e) => e.preventDefault()}
                        onClick={() => {
                          const target = pendingAddWord;
                          setPendingAddWord(null);
                          if (target.lang === 'banglish') {
                            const initBangla =
                              target.bangla || transliterateBanglishToBengali(target.word);
                            setBanglishPanelActiveField('bangla');
                            banglishPanelActiveFieldRef.current = 'bangla';
                            banglishDraftCursorRef.current = initBangla.length;
                            banglishDraftAnchorRef.current = null;
                            setBanglishAddDraft({
                              banglish: target.word,
                              bangla: initBangla,
                            });
                            return;
                          }
                          const added = addUserDictionaryWord(target.lang, target.word);
                          if (added) {
                            showToast(`"${target.word}" যুক্ত হয়েছে`);
                          }
                        }}
                        className="h-6 min-w-[32px] px-2.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white border border-emerald-200/80 shadow-xs flex items-center justify-center active:scale-95 transition-transform"
                      >
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </button>
                      <button
                        type="button"
                        data-testid="add-word-dismiss-btn"
                        aria-label="Dismiss add word prompt"
                        title="Dismiss"
                        onPointerDown={(e) => e.preventDefault()}
                        onClick={() => {
                          setPendingAddWord(null);
                        }}
                        className="h-6 min-w-[32px] px-2.5 rounded-full bg-rose-500/90 hover:bg-rose-600 text-white border border-rose-200/80 shadow-xs flex items-center justify-center active:scale-95 transition-transform"
                      >
                        <X className="w-3.5 h-3.5 stroke-[2.8]" />
                      </button>
                    </div>
                  </div>
                ) : toolsVisible ? (
                  /* Revealed Tools Strip Ordered Dynamically by Settings */
                  <div className="flex items-center gap-1 min-w-max">
                    {getEffectiveSuggestionToolOrder(
                      state.settings.suggestionToolOrder,
                      state.settings.customSuggestionTools
                    )
                      .filter((id) =>
                        isSuggestionToolVisible(id, state.settings.hiddenSuggestionTools)
                      )
                      .map((toolId: SuggestionToolId) => {
                      switch (toolId) {
                        case 'voice_lang':
                          return (
                            <button
                              key={toolId}
                              type="button"
                              onClick={() =>
                                onUpdateState((prev) => ({
                                  ...prev,
                                  settings: {
                                    ...prev.settings,
                                    voiceLang:
                                      prev.settings.voiceLang === 'bn-BD' ? 'en-US' : 'bn-BD',
                                  },
                                }))
                              }
                              className="px-2 h-7 rounded-lg bg-white/15 hover:bg-white/25 text-[11px] font-semibold shrink-0"
                              title="Switch Voice Language (Bangla / English)"
                            >
                              {state.settings.voiceLang === 'bn-BD' ? 'বাংলা' : 'ENG'}
                            </button>
                          );
                        case 'voice_mic':
                          return (
                            <button
                              key={toolId}
                              type="button"
                              onClick={startVoiceInput}
                              className="group w-8 h-7 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0"
                              title="Start Voice Input (Bangla / English)"
                            >
                              {sugCfg.colorfulIcons ? (
                                <VoiceWaveSvg className="w-4 h-4" />
                              ) : (
                                <Mic className={`w-3.5 h-3.5 ${iconStrokeClass}`} />
                              )}
                            </button>
                          );
                        case 'voice_eraser':
                          return (
                            <button
                              key={toolId}
                              type="button"
                              onClick={eraseVoiceTypedText}
                              className="group w-8 h-7 rounded-lg bg-white/10 hover:bg-rose-500/30 flex items-center justify-center shrink-0"
                              title="Voice Text Eraser (Delete new voice text)"
                            >
                              {sugCfg.colorfulIcons ? (
                                <EraserSparkSvg className="w-4 h-4" />
                              ) : (
                                <Eraser className={`w-3.5 h-3.5 ${iconStrokeClass}`} />
                              )}
                            </button>
                          );
                        case 'task_menu':
                          return (
                            <button
                              key={toolId}
                              type="button"
                              data-testid="toolbar-task-menu-btn"
                              aria-label="Task Menu"
                              onClick={() => {
                                setToolsVisible(false);
                                setActiveSubPanel((p) => (p === 'task_menu' ? 'none' : 'task_menu'));
                              }}
                              className="group w-6 h-6 rounded-lg flex items-center justify-center shrink-0 transition-transform active:scale-90 border border-white/60 shadow-[0_2px_5px_rgba(37,99,235,0.26),inset_0_1px_1px_rgba(255,255,255,0.75)] hover:brightness-110"
                              style={{
                                background:
                                  'linear-gradient(135deg, #60A5FA 0%, #3B82F6 50%, #6366F1 100%)',
                              }}
                              title="Task Menu"
                            >
                              <LayoutGrid className="w-3.5 h-3.5 text-white" />
                            </button>
                          );
                        case 'ai_studio':
                          return (
                            <button
                              key={toolId}
                              type="button"
                              data-testid="toolbar-ai-studio-btn"
                              aria-label="TalGol AI Studio"
                              onClick={() => {
                                setToolsVisible(false);
                                setActiveSubPanel((p) => (p === 'ai_studio' ? 'none' : 'ai_studio'));
                              }}
                              className="group px-1.5 h-6 rounded-full flex items-center justify-center gap-0.5 shrink-0 transition-transform active:scale-90 shadow-[0_2px_6px_rgba(124,58,237,0.4),inset_0_1px_1px_rgba(255,255,255,0.6)] border border-white/55 hover:brightness-110"
                              style={{
                                background:
                                  'linear-gradient(135deg, #22D3EE 0%, #6366F1 52%, #A855F7 100%)',
                              }}
                              title="TalGol AI Studio"
                            >
                              <Sparkles className="w-3 h-3 text-yellow-200 shrink-0" />
                              <span className="text-[10px] font-black tracking-tight text-white leading-none">
                                AI
                              </span>
                            </button>
                          );
                        case 'emoji':
                          return (
                            <button
                              key={toolId}
                              type="button"
                              onClick={() => {
                                setToolsVisible(false);
                                executeAction('Open emoji');
                              }}
                              className={`group w-8 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                                activeSubPanel === 'emoji' ? 'bg-white/25' : 'hover:bg-white/15'
                              }`}
                              title="Emoji"
                            >
                              {sugCfg.colorfulIcons ? (
                                <ColorfulEmojiGifSvg className="w-4 h-4" />
                              ) : (
                                <Smile className={`w-3.5 h-3.5 ${iconStrokeClass}`} />
                              )}
                            </button>
                          );
                        case 'clipboard':
                          return (
                            <button
                              key={toolId}
                              type="button"
                              onClick={() => {
                                setToolsVisible(false);
                                executeAction('Open Clipboard');
                              }}
                              className={`group w-8 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                                activeSubPanel === 'clipboard' ? 'bg-white/25' : 'hover:bg-white/15'
                              }`}
                              title="Clipboard"
                            >
                              {sugCfg.colorfulIcons ? (
                                <VibrantClipboardSvg className="w-4 h-4" />
                              ) : (
                                <ClipboardList className={`w-3.5 h-3.5 ${iconStrokeClass}`} />
                              )}
                            </button>
                          );
                        case 'numpad':
                          return (
                            <button
                              key={toolId}
                              type="button"
                              onClick={() =>
                                switchLayoutByCategory(
                                  activeLayout.category === 'numpad' && activeLayout.subCategory !== 'numpad_bengali'
                                    ? 'main'
                                    : 'numpad'
                                )
                              }
                              className={`group w-8 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                                activeLayout.category === 'numpad' && activeLayout.subCategory !== 'numpad_bengali'
                                  ? 'bg-white/25'
                                  : 'hover:bg-white/15'
                              }`}
                              title="Numpad"
                            >
                              {sugCfg.colorfulIcons ? (
                                <NumpadGridSvg className="w-4 h-4" />
                              ) : (
                                <Hash className={`w-3.5 h-3.5 ${iconStrokeClass}`} />
                              )}
                            </button>
                          );
                        case 'numpad2':
                          return (
                            <button
                              key={toolId}
                              type="button"
                              onClick={() =>
                                switchLayoutByCategory(
                                  activeLayout.subCategory === 'numpad_bengali' ? 'main' : 'numpadBengali'
                                )
                              }
                              className={`group h-7 rounded-lg flex items-center justify-center shrink-0 text-[10px] font-bold ${
                                sugCfg.colorfulIcons ? 'w-8' : 'px-2'
                              } ${
                                activeLayout.subCategory === 'numpad_bengali'
                                  ? 'bg-white/25'
                                  : sugCfg.colorfulIcons
                                  ? 'hover:bg-white/15'
                                  : 'bg-white/10 hover:bg-white/20'
                              }`}
                              title="Numpad 2 (Bangla)"
                            >
                              {sugCfg.colorfulIcons ? (
                                <Numpad2BanglaSvg className="w-4 h-4" />
                              ) : (
                                '১২৩'
                              )}
                            </button>
                          );
                        case 'symbol':
                          return (
                            <button
                              key={toolId}
                              type="button"
                              onClick={() =>
                                switchLayoutByCategory(
                                  activeLayout.category === 'symbol' && activeLayout.subCategory !== 'symbol_2'
                                    ? 'main'
                                    : 'symbol'
                                )
                              }
                              className={`group h-7 rounded-lg flex items-center justify-center shrink-0 text-[10px] font-bold ${
                                sugCfg.colorfulIcons ? 'w-8' : 'px-2'
                              } ${
                                activeLayout.category === 'symbol' && activeLayout.subCategory !== 'symbol_2'
                                  ? 'bg-white/25'
                                  : sugCfg.colorfulIcons
                                  ? 'hover:bg-white/15'
                                  : 'bg-white/10 hover:bg-white/20'
                              }`}
                              title="Symbol 1"
                            >
                              {sugCfg.colorfulIcons ? (
                                <SymbolPrimarySvg className="w-4 h-4" />
                              ) : (
                                '#+='
                              )}
                            </button>
                          );
                        case 'symbol2':
                          return (
                            <button
                              key={toolId}
                              type="button"
                              onClick={() =>
                                switchLayoutByCategory(
                                  activeLayout.subCategory === 'symbol_2' ? 'main' : 'symbol2'
                                )
                              }
                              className={`group h-7 rounded-lg flex items-center justify-center shrink-0 text-[10px] font-bold ${
                                sugCfg.colorfulIcons ? 'w-8' : 'px-2'
                              } ${
                                activeLayout.subCategory === 'symbol_2'
                                  ? 'bg-white/25'
                                  : sugCfg.colorfulIcons
                                  ? 'hover:bg-white/15'
                                  : 'bg-white/10 hover:bg-white/20'
                              }`}
                              title="Symbol 2"
                            >
                              {sugCfg.colorfulIcons ? (
                                <SymbolExtendedSvg className="w-4 h-4" />
                              ) : (
                                '★☆'
                              )}
                            </button>
                          );
                        case 'phone':
                          return (
                            <button
                              key={toolId}
                              type="button"
                              onClick={() =>
                                switchLayoutByCategory(
                                  activeLayout.category === 'phone' ? 'main' : 'phone'
                                )
                              }
                              className={`group w-8 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                                activeLayout.category === 'phone'
                                  ? 'bg-white/25'
                                  : 'hover:bg-white/15'
                              }`}
                              title="Phone / Quick Panel"
                            >
                              <Phone className={`w-3.5 h-3.5 ${iconStrokeClass}`} />
                            </button>
                          );
                        case 'themes':
                          return (
                            <button
                              key={toolId}
                              type="button"
                              onClick={() =>
                                switchLayoutByCategory(
                                  activeLayout.category === 'phone' ? 'main' : 'phone'
                                )
                              }
                              className={`group w-8 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                                activeLayout.category === 'phone'
                                  ? 'bg-white/25'
                                  : 'hover:bg-white/15'
                              }`}
                              title="Keyboard Themes"
                            >
                              {sugCfg.colorfulIcons ? (
                                <ThemePaletteSvg className="w-4 h-4" />
                              ) : (
                                <Palette className={`w-3.5 h-3.5 ${iconStrokeClass}`} />
                              )}
                            </button>
                          );
                        case 'calculator':
                          return (
                            <button
                              key={toolId}
                              type="button"
                              onClick={() =>
                                switchLayoutByCategory(
                                  activeLayout.category === 'calculator' ? 'main' : 'calculator'
                                )
                              }
                              className={`group w-8 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                                activeLayout.category === 'calculator'
                                  ? 'bg-white/25'
                                  : 'hover:bg-white/15'
                              }`}
                              title="Calculator"
                            >
                              {sugCfg.colorfulIcons ? (
                                <CalcGemSvg className="w-4 h-4" />
                              ) : (
                                <Calculator className={`w-3.5 h-3.5 ${iconStrokeClass}`} />
                              )}
                            </button>
                          );
                        case 'edit':
                          return (
                            <button
                              key={toolId}
                              type="button"
                              onClick={() =>
                                switchLayoutByCategory(
                                  activeLayout.category === 'edit' && activeLayout.subCategory !== 'edit_2'
                                    ? 'main'
                                    : 'edit'
                                )
                              }
                              className={`group w-8 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                                activeLayout.category === 'edit' && activeLayout.subCategory !== 'edit_2'
                                  ? 'bg-white/25'
                                  : 'hover:bg-white/15'
                              }`}
                              title="Text Edit Pad"
                            >
                              {sugCfg.colorfulIcons ? (
                                <EditNibSvg className="w-4 h-4" />
                              ) : (
                                <PenTool className={`w-3.5 h-3.5 ${iconStrokeClass}`} />
                              )}
                            </button>
                          );
                        case 'edit2':
                          return (
                            <button
                              key={toolId}
                              type="button"
                              onClick={() =>
                                switchLayoutByCategory(
                                  activeLayout.category === 'edit' && activeLayout.subCategory === 'edit_2'
                                    ? 'main'
                                    : 'edit2'
                                )
                              }
                              className={`group w-8 h-7 rounded-lg flex items-center justify-center shrink-0 relative ${
                                activeLayout.category === 'edit' && activeLayout.subCategory === 'edit_2'
                                  ? 'bg-white/25'
                                  : 'hover:bg-white/15'
                              }`}
                              title="Text Edit Pad2"
                            >
                              {sugCfg.colorfulIcons ? (
                                <EditPad2Svg className="w-4 h-4" />
                              ) : (
                                <span className="relative inline-flex items-center justify-center">
                                  <PenTool className={`w-3.5 h-3.5 ${iconStrokeClass}`} />
                                  <span className="text-[8px] font-extrabold leading-none ml-0.5">2</span>
                                </span>
                              )}
                            </button>
                          );
                        case 'layout_picker':
                          return (
                            <button
                              key={toolId}
                              type="button"
                              onClick={() => {
                                setToolsVisible(false);
                                executeAction('Open layout picker');
                              }}
                              className={`group w-8 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                                activeSubPanel === 'layout_picker'
                                  ? 'bg-white/25'
                                  : 'hover:bg-white/15'
                              }`}
                              title="Layout Picker"
                            >
                              {sugCfg.colorfulIcons ? (
                                <LayoutBlocksSvg className="w-4 h-4" />
                              ) : (
                                <Grid className={`w-3.5 h-3.5 ${iconStrokeClass}`} />
                              )}
                            </button>
                          );
                        case 'shortcuts':
                          return (
                            <button
                              key={toolId}
                              type="button"
                              onClick={() => {
                                setToolsVisible(false);
                                executeAction('Open text shortcuts');
                              }}
                              className={`group w-8 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                                activeSubPanel === 'shortcuts'
                                  ? 'bg-white/25'
                                  : 'hover:bg-white/15'
                              }`}
                              title="Text Shortcuts"
                            >
                              {sugCfg.colorfulIcons ? (
                                <MagicWandSvg className="w-4 h-4" />
                              ) : (
                                <Zap className={`w-3.5 h-3.5 ${iconStrokeClass}`} />
                              )}
                            </button>
                          );
                        case 'resize':
                          return (
                            <button
                              key={toolId}
                              type="button"
                              onClick={() => executeAction('TOGGLE_RESIZE')}
                              className={`group w-8 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                                resizeInlineOpen ? 'bg-white/25' : 'hover:bg-white/15'
                              }`}
                              title="Resize Keyboard"
                            >
                              {sugCfg.colorfulIcons ? (
                                <ResizeKeyboardSvg className="w-4 h-4" />
                              ) : (
                                <Maximize2 className={`w-3.5 h-3.5 ${iconStrokeClass}`} />
                              )}
                            </button>
                          );
                        case 'home':
                          return (
                            <button
                              key={toolId}
                              type="button"
                              onClick={() => onNavigateTab('home')}
                              className="group w-8 h-7 rounded-lg hover:bg-white/15 flex items-center justify-center shrink-0"
                              title="App Home Menu"
                            >
                              {sugCfg.colorfulIcons ? (
                                <AppGearSvg className="w-4 h-4" />
                              ) : (
                                <Settings className={`w-3.5 h-3.5 ${iconStrokeClass}`} />
                              )}
                            </button>
                          );
                        default: {
                          const customTool = (state.settings.customSuggestionTools ?? []).find(
                            (c) => c.id === toolId
                          );
                          if (!customTool) return null;
                          return (
                            <button
                              key={toolId}
                              type="button"
                              onClick={() => executeCustomSuggestionTool(customTool)}
                              className="group w-8 h-7 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0"
                              title={customTool.label}
                            >
                              {renderSuggestionCustomToolIcon(
                                customTool.iconId,
                                `w-3.5 h-3.5 ${iconStrokeClass}`
                              )}
                            </button>
                          );
                        }
                      }
                    })}
                  </div>
                ) : activeLayout.category === 'calculator' ? (
                  /* Live Calculator Strip inside Suggestion Bar */
                  <div className="flex items-center justify-between gap-2 w-full min-w-max px-1">
                    <div className="flex items-center gap-1.5 text-xs font-mono-tabular truncate max-w-[200px]">
                      <Calculator className="w-3.5 h-3.5 shrink-0 opacity-80" />
                      {liveCalcState?.expr ? (
                        <>
                          <span className="opacity-85 truncate">{liveCalcState.expr}</span>
                          {liveCalcState.result !== null && (
                            <span className="font-bold text-teal-300 shrink-0">
                              = {liveCalcState.result}
                            </span>
                          )}
                        </>
                      ) : (
                        <span className="opacity-70">Calculator: যেমন 25×4</span>
                      )}
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      {liveCalcState?.result !== null && liveCalcState?.result !== undefined && (
                        <button
                          type="button"
                          onClick={() => {
                            insertStringAtCursor(` = ${liveCalcState.result}`);
                            calcJustEvaluatedRef.current = true;
                          }}
                          className="px-2 py-0.5 rounded bg-teal-600 text-white text-[11px] font-semibold"
                        >
                          = {liveCalcState.result}
                        </button>
                      )}
                      {liveCalcState?.expr && (
                        <button
                          type="button"
                          onClick={() => {
                            const trailingLen = liveCalcState.expr.length;
                            const before = text.slice(0, cursor);
                            const idx = before.lastIndexOf(liveCalcState.expr);
                            if (idx >= 0) {
                              if (imeOnlyMode) {
                                getNativeImeConnection()?.deleteSurrounding?.(before.length - idx, 0);
                              }
                              const next = text.slice(0, idx) + text.slice(cursor);
                              commitTextChange(next, idx);
                            } else if (trailingLen > 0) {
                              deleteOneChar(false);
                            }
                          }}
                          className="px-2 py-0.5 rounded bg-white/15 hover:bg-white/25 text-[11px] font-semibold"
                        >
                          C
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  /* Default Clean Typing State: Animated Predictions + Ambient Primary Shimmer */
                  <div className="flex items-center gap-1.5 min-w-max py-0.5">
                    {sugCfg.buddyEnabled !== false && sugCfg.buddyPlacement === 'beside' && (() => {
                      const allSlots =
                        sugCfg.buddySlots && sugCfg.buddySlots.length > 0
                          ? sugCfg.buddySlots
                          : [
                              {
                                id: (sugCfg.buddy as import('../types/keyboard').DeskBuddyId) || 'talgol_photo_boy',
                                enabled: true,
                                outfit: sugCfg.buddyOutfit || 'none',
                                outfitColor: sugCfg.buddyOutfitColor || '#7C3AED',
                                primaryColor: sugCfg.buddyColor || '#38BDF8',
                                hatEnabled: sugCfg.buddyHatEnabled || false,
                                hat: sugCfg.buddyAccessory || 'cap',
                                hatColor: sugCfg.buddyHatColor || '#F59E0B',
                                glassesEnabled: sugCfg.buddyGlassesEnabled || false,
                                glassesStyle: sugCfg.buddyGlassesStyle || 'cool_shades',
                                glassesColor: sugCfg.buddyGlassesColor || '#0F172A',
                                extraAccessory: sugCfg.buddyExtraAccessory || 'none',
                                animationPreset: sugCfg.buddyAnimationPreset || 'auto_smart',
                              },
                            ];
                      const activeSlots = allSlots.filter((s) => s.enabled !== false).slice(0, 3);
                      if (activeSlots.length === 0) return null;
                      const besideH = Math.max(22, Math.min(42, suggestionBarH - 6));
                      const besideW = Math.max(38, Math.round(besideH * ((sugCfg.buddyWidthPx ?? 92) / Math.max(28, sugCfg.buddyHeightPx ?? 48))));
                      return (
                        <div className="flex items-center gap-1 shrink-0 pr-1 select-none pointer-events-none">
                          {activeSlots.map((s, idx) => (
                            <DeskBuddyRenderer
                              key={`beside-${idx}-${s.id}`}
                              buddyId={s.id}
                              sizePx={besideH}
                              widthPx={besideW}
                              primaryColor={s.primaryColor}
                              outfit={s.outfit}
                              outfitColor={s.outfitColor}
                              hatEnabled={s.hatEnabled}
                              hat={s.hat}
                              hatColor={s.hatColor}
                              glassesEnabled={s.glassesEnabled}
                              glassesStyle={s.glassesStyle}
                              glassesColor={s.glassesColor}
                              isTyping={isBuddyTyping}
                              typingSpeedCps={buddyTypingSpeed}
                              typingZone={buddyTypingZone}
                              typingXPct={buddyTypingXPct}
                              idleSubState={buddyIdleSubState}
                              functionalReaction={buddyFunctionalReaction}
                              activeActivity={buddyActiveActivity}
                              animationSpeed={sugCfg.buddyAnimationSpeed ?? 1}
                            />
                          ))}
                        </div>
                      );
                    })()}
                    <div
                      className={`flex items-center py-0.5 ${
                        isDewdropDividerBar ? 'w-full justify-evenly gap-0.5 overflow-hidden' : 'min-w-max gap-1.5'
                      }`}
                    >
                      {(isDewdropDividerBar ? suggestions.slice(0, 4) : suggestions).map((word, sIdx) => {
                      const canReplaceTyped = currentTypedWord.length > 0;
                      const isPrimary = sIdx === 0;
                      const isTapped = tappedSuggestionWord === word;
                      const isBanglaWord = /[\u0980-\u09FF]/.test(word);
                      const wordFontFamily = isBanglaWord ? bnSugFont : enSugFont;
                      const dynColor =
                        sugCfg.dynamicChipColors !== false &&
                        sugVisuals.dynamicChipColors.length > 0
                          ? sugVisuals.dynamicChipColors[
                              sIdx % sugVisuals.dynamicChipColors.length
                            ]
                          : undefined;
                      return (
                        <React.Fragment key={`${currentTypedWord}:${word}`}>
                          {isDewdropDividerBar && sIdx > 0 && (
                            <span
                              className="h-3.5 w-[1.2px] bg-sky-900/40 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              clearPendingAddWord();
                              if (effectiveSound.enabled && effectiveSound.suggestionSoundId) {
                                playBuiltInSound('pop', effectiveSound.volume / 100);
                              }
                              setTappedSuggestionWord(word);
                              window.setTimeout(
                                () => setTappedSuggestionWord((curr) => (curr === word ? null : curr)),
                                320
                              );
                              insertStringAtCursor(
                                word + ' ',
                                canReplaceTyped ? currentTypedWord.length : 0
                              );
                            }}
                            style={
                              isDewdropDividerBar
                                ? {
                                    background: 'transparent',
                                    borderColor: 'transparent',
                                    color: '#0B192C',
                                    ...(wordFontFamily ? { fontFamily: wordFontFamily } : {}),
                                    ...(customSugFontSize ? { fontSize: `${customSugFontSize}px` } : {}),
                                    animationDelay: entranceAnimClass ? `${Math.min(5, sIdx) * 28}ms` : undefined,
                                  }
                                : {
                                    ...(isPrimary ? sugVisuals.primaryChipStyle : sugVisuals.chipBaseStyle),
                                    ...(dynColor && !isPrimary
                                      ? {
                                          borderColor: `${dynColor}88`,
                                          boxShadow: `0 2px 8px ${dynColor}26`,
                                        }
                                      : {}),
                                    ...(wordFontFamily ? { fontFamily: wordFontFamily } : {}),
                                    ...(customSugFontSize ? { fontSize: `${customSugFontSize}px` } : {}),
                                    animationDelay: entranceAnimClass ? `${Math.min(5, sIdx) * 28}ms` : undefined,
                                  }
                            }
                            className={`relative overflow-hidden ${
                              isDewdropDividerBar
                                ? 'px-2.5 rounded-full hover:bg-white/30 font-semibold'
                                : `px-3 font-medium ${chipBaseClass}`
                            } transition-transform duration-150 hover:scale-[1.04] active:scale-95 whitespace-nowrap shrink-0 flex items-center ${
                              !isDewdropDividerBar && isPrimary && sugCfg.ambientGlowOnPrimary
                                ? 'animate-talgol-primary-breathe font-semibold'
                                : ''
                            } ${
                              sugCfg.tapEffect &&
                              sugCfg.tapEffect !== 'none' &&
                              sugCfg.tapEffect !== 'ripple' &&
                              sugCfg.tapEffect !== 'squish_bounce'
                                ? `animate-talgol-sug-${sugCfg.tapEffect}`
                                : ''
                            } ${
                              isTapped && sugCfg.tapEffect === 'squish_bounce'
                                ? 'animate-talgol-sug-squish'
                                : entranceAnimClass
                            } ${
                              customSugFontSize
                                ? 'py-1'
                                : isCompactBar
                                ? 'py-0.5 text-[11px]'
                                : isTallBar
                                ? 'py-1.5 text-sm'
                                : 'py-1 text-xs'
                            }`}
                          >
                            {isTapped && sugCfg.tapEffect === 'ripple' && (
                              <span
                                className="absolute inset-0 rounded-xl animate-talgol-ripple pointer-events-none"
                                style={{ backgroundColor: activeTheme.accentColor, opacity: 0.4 }}
                              />
                            )}
                            {!isDewdropDividerBar && isPrimary && sugCfg.ambientGlowOnPrimary && (
                              <span
                                className="absolute inset-0 pointer-events-none opacity-25 animate-talgol-shimmer"
                                style={{
                                  backgroundImage:
                                    'linear-gradient(110deg, transparent 25%, rgba(255,255,255,0.85) 50%, transparent 75%)',
                                }}
                              />
                            )}
                            <span className="relative z-10">{word}</span>
                          </button>
                        </React.Fragment>
                      );
                    })}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Quick Icons: Dual Toolbar & Single Dewdrop Bar show sky-blue chevron expand/collapse circle + mic on single bar */}
              {isDualToolbarTop || isSingleDewdropTop ? (
                <div className="relative z-10 flex items-center gap-1 shrink-0">
                  {isSingleDewdropTop && !isListening && !toolsVisible && (
                    <button
                      type="button"
                      onClick={startVoiceInput}
                      style={{
                        width: `${Math.max(24, barBtnSize)}px`,
                        height: `${Math.max(24, barBtnSize)}px`,
                        background:
                          'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.94) 0%, rgba(186,230,253,0.7) 65%, rgba(56,189,248,0.45) 100%)',
                        border: '1.2px solid rgba(255,255,255,0.92)',
                      }}
                      className="rounded-full flex items-center justify-center shrink-0 hover:brightness-105 active:scale-90"
                      title="Voice Input"
                    >
                      <VoiceWaveSvg className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setToolsVisible((v) => !v)}
                    style={{
                      width: `${Math.max(24, barBtnSize)}px`,
                      height: `${Math.max(24, barBtnSize)}px`,
                      background:
                        'linear-gradient(180deg, rgba(125, 211, 252, 0.96) 0%, rgba(37, 99, 235, 0.9) 100%)',
                      border: '1.2px solid rgba(255, 255, 255, 0.88)',
                      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.75), 0 2px 6px rgba(37,99,235,0.3)',
                    }}
                    className="rounded-full flex items-center justify-center shrink-0 text-white hover:brightness-110 transition-transform active:scale-90"
                    title={toolsVisible ? 'Show Suggestion Words' : 'Show All Tools'}
                  >
                    <ChevronDown
                      className={`w-4 h-4 text-white drop-shadow-sm transition-transform duration-200 ${
                        toolsVisible ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>
              ) : (
                !isListening &&
                !voiceError &&
                !toolsVisible && (
                  <div className="relative z-10 flex items-center gap-0.5 shrink-0">
                    <button
                      type="button"
                      onClick={startVoiceInput}
                      style={{ width: `${barBtnSize}px`, height: `${barBtnSize}px` }}
                      className="group rounded-lg hover:bg-white/15 flex items-center justify-center"
                      title="Voice Input"
                    >
                      {sugCfg.colorfulIcons ? (
                        <VoiceWaveSvg className="w-4 h-4" />
                      ) : (
                        <Mic className={`w-3.5 h-3.5 ${iconStrokeClass}`} />
                      )}
                    </button>
                    {voiceRanges.length > 0 && (
                      <button
                        type="button"
                        onClick={eraseVoiceTypedText}
                        style={{ width: `${barBtnSize}px`, height: `${barBtnSize}px` }}
                        className="group rounded-lg hover:bg-rose-500/30 flex items-center justify-center"
                        title="Erase newly voice-dictated text"
                      >
                        {sugCfg.colorfulIcons ? (
                          <EraserSparkSvg className="w-4 h-4" />
                        ) : (
                          <Eraser className={`w-3.5 h-3.5 ${iconStrokeClass}`} />
                        )}
                      </button>
                    )}
                  </div>
                )
              )}
            </div>
            </>
              );
            })()}

          {/* Key Matrix Container with Overlay Panels (preserves exact keyboard height) */}
          <div
            className={`relative z-10 ${
              isDetachedTop ? 'overflow-hidden shadow-lg' : ''
            }`}
            style={{
              ...(isDetachedTop
                ? {
                    borderRadius: `${matrixRadiusPx}px`,
                    border: useAccentRim
                      ? `1px solid ${activeTheme.accentColor}44`
                      : '1px solid rgba(148,163,184,0.22)',
                    boxShadow: useGlassTint
                      ? '0 -2px 14px rgba(2,6,23,0.16), inset 0 1px 0 rgba(255,255,255,0.18)'
                      : '0 4px 12px rgba(2,6,23,0.12)',
                  }
                : {}),
              ...((activeSubPanel === 'ai_studio' && aiTypingMode === 'none') ||
              activeSubPanel === 'task_menu'
                ? { minHeight: '286px' }
                : {}),
            }}
          >
            {isDetachedTop && (
              <>
                <ThemeBackgroundLayer config={resolvedBackground} />
                {pandoraCfg.enabled && (
                  <PandoraAnimatedOverlay
                    config={pandoraCfg}
                    typingBoostNonce={typingBoostNonce}
                  />
                )}
              </>
            )}
            {/* Interactive Theme Switcher Layout (replaces Phone Dialer mode) */}
            {activeLayout.category === 'phone' && activeSubPanel === 'none' && (
              <div className="absolute inset-0 z-20 bg-slate-950/92 backdrop-blur-md text-white p-3 flex flex-col overflow-hidden">
                <div className="flex items-center justify-between pb-2 border-b border-white/10 shrink-0">
                  <div className="flex items-center gap-1.5">
                    <Palette className="w-3.5 h-3.5 text-teal-400" />
                    <span className="text-xs font-semibold">
                      Keyboard Themes ({state.themes.length})
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {!imeOnlyMode && (
                      <button
                        type="button"
                        onClick={() => onNavigateTab('talgol_themes')}
                        className="text-[11px] text-teal-300 hover:text-teal-200 px-2 py-1 rounded-lg bg-white/10 font-medium"
                      >
                        Customize
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => switchLayoutByCategory('main')}
                      className="text-[11px] text-white px-2.5 py-1 rounded-lg bg-teal-600 hover:bg-teal-500 font-semibold"
                    >
                      ← Keyboard
                    </button>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto thin-scrollbar pt-2">
                  <div className="grid grid-cols-2 gap-2">
                    {state.themes.map((theme) => {
                      const isActive = theme.id === state.activeThemeId;
                      const bgPreview =
                        theme.defaultBackground.type === 'gradient'
                          ? `linear-gradient(${theme.defaultBackground.gradientAngle}deg, ${theme.defaultBackground.gradientFrom}, ${theme.defaultBackground.gradientTo})`
                          : theme.defaultBackground.mediaUrl
                          ? `url(${theme.defaultBackground.mediaUrl}) center/cover`
                          : theme.defaultBackground.solidColor;

                      return (
                        <button
                          key={theme.id}
                          type="button"
                          onClick={() => {
                            onUpdateState((prev) => ({
                              ...prev,
                              activeThemeId: theme.id,
                            }));
                            showToast(`Theme: ${theme.name}`);
                          }}
                          className={`rounded-xl p-2 text-left transition-all border flex flex-col gap-1.5 ${
                            isActive
                              ? 'border-teal-400 bg-teal-500/20 ring-1 ring-teal-400'
                              : 'border-white/10 bg-white/5 hover:bg-white/10'
                          }`}
                        >
                          <div
                            className="h-9 w-full rounded-lg p-1.5 flex items-center justify-between gap-1 border border-white/10"
                            style={{ background: bgPreview }}
                          >
                            <div className="flex items-center gap-1">
                              {['অ', 'ক', 'A'].map((ch, chipIdx) => {
                                const neonCols = ['#3B82F6', '#22C55E', '#EAB308'];
                                return (
                                  <span
                                    key={ch}
                                    className="px-1.5 py-0.5 rounded text-[9px] font-bold shadow-sm"
                                    style={
                                      theme.themeVariant === 'neon_rgb_edge'
                                        ? {
                                            backgroundColor: '#09090D',
                                            color: '#FFFFFF',
                                            border: `1.5px solid ${neonCols[chipIdx % neonCols.length]}`,
                                            boxShadow: `0 0 6px ${neonCols[chipIdx % neonCols.length]}66`,
                                          }
                                        : {
                                            backgroundColor: theme.keyStyle.backgroundColor,
                                            color: theme.keyStyle.textColor,
                                            border: theme.keyStyle.borderWidth
                                              ? `${Math.min(1.5, theme.keyStyle.borderWidth)}px solid ${theme.keyStyle.borderColor || '#8D654A'}`
                                              : undefined,
                                          }
                                    }
                                  >
                                    {ch}
                                  </span>
                                );
                              })}
                            </div>
                            {theme.themeVariant &&
                            !theme.disableVariantStickers &&
                            [
                              'capybara_cream',
                              'arctic_igloo',
                              'purple_lanterns',
                              'pine_holiday',
                              'strawberry_bear',
                              'tropical_beach',
                              'daisy_meadow',
                              'omnom_frog',
                              'monster_pearl',
                              'lime_citrus',
                              'deep_space',
                              'rose_hearts',
                            ].includes(theme.themeVariant) ? (
                              <SchemeMotifStickerSvg
                                variant={theme.themeVariant}
                                role="space"
                                className="w-7 h-4 shrink-0"
                              />
                            ) : (
                              <span
                                className="w-3.5 h-3.5 rounded-full border border-white/40 shrink-0"
                                style={{ backgroundColor: theme.accentColor }}
                              />
                            )}
                          </div>

                          <div className="flex items-center justify-between gap-1">
                            <div className="min-w-0">
                              <div className="text-[11px] font-semibold truncate text-white">
                                {theme.name}
                              </div>
                              <div className="text-[9px] text-slate-400 capitalize">
                                {theme.source === 'playstore' ? 'Play Store' : theme.source}
                              </div>
                            </div>
                            {isActive && (
                              <span className="w-5 h-5 rounded-full bg-teal-500 text-white flex items-center justify-center shrink-0">
                                <Check className="w-3 h-3" />
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Themed Overlay Sub-Panel (Emoji, Clipboard, Shortcuts, Layout Picker, IME Picker) */}
            {activeSubPanel !== 'none' &&
              !(activeSubPanel === 'ai_studio' && aiTypingMode !== 'none') && (() => {
              const ks = activeTheme.keyStyle;
              const isNeonTheme = activeTheme.themeVariant === 'neon_rgb_edge';
              const panelRadius = Math.max(8, Math.min(18, ks.cornerRadius || 10));
              const cardShadow = `0 2px ${Math.min(8, ks.shadowRadius || 3)}px ${ks.shadowColor || 'rgba(0,0,0,0.2)'}`;
              const cardBgImage = ks.keyImageUrl
                ? `url(${ks.keyImageUrl})`
                : ks.useGradient
                ? `linear-gradient(${ks.gradientAngle ?? 145}deg, ${ks.gradientFrom || ks.backgroundColor}, ${ks.gradientTo || activeTheme.accentColor})`
                : ks.glossy
                ? 'linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 55%, rgba(0,0,0,0.08) 100%)'
                : undefined;
              const themedCardStyle: React.CSSProperties = isNeonTheme
                ? {
                    backgroundColor: '#09090D',
                    color: '#F8FAFC',
                    borderRadius: `${panelRadius}px`,
                    border: `1.5px solid ${activeTheme.accentColor}`,
                    boxShadow: `0 0 8px ${activeTheme.accentColor}55`,
                  }
                : {
                    backgroundColor: ks.backgroundColor,
                    color: ks.textColor,
                    borderRadius: `${panelRadius}px`,
                    border: ks.borderWidth
                      ? `${Math.max(1, ks.borderWidth)}px solid ${ks.borderColor || 'rgba(255,255,255,0.25)'}`
                      : '1px solid rgba(148,163,184,0.22)',
                    boxShadow: cardShadow,
                    backgroundImage: cardBgImage,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backdropFilter: ks.backdropBlurPx ? `blur(${ks.backdropBlurPx}px)` : undefined,
                  };
              const specialBtnStyle: React.CSSProperties = {
                backgroundColor: activeTheme.specialKeyBgColor,
                color: activeTheme.specialKeyTextColor,
                borderRadius: `${Math.max(6, Math.min(12, ks.cornerRadius || 8))}px`,
                border: ks.borderWidth
                  ? `${Math.min(1.5, ks.borderWidth)}px solid ${ks.borderColor || 'rgba(255,255,255,0.2)'}`
                  : '1px solid rgba(148,163,184,0.2)',
              };
              const activeAccentText = getContrastTextColor(activeTheme.accentColor);
              const subPanelTitle =
                activeSubPanel === 'clipboard'
                  ? `Clipboard (${clipboard.length})`
                  : activeSubPanel === 'emoji'
                  ? 'Emoji'
                  : activeSubPanel === 'shortcuts'
                  ? 'Text Shortcuts'
                  : activeSubPanel === 'layout_picker'
                  ? 'Select Layout'
                  : activeSubPanel === 'ai_studio'
                  ? 'TalGol AI Studio'
                  : activeSubPanel === 'task_menu'
                  ? 'Task Menu'
                  : 'Switch Keyboard';

              const emojiFontPreset = state.settings.emojiFontPreset ?? 'system';
              const resolvedEmojiFont = resolveEmojiFontFamily(
                emojiFontPreset,
                state.settings.customEmojiFontId,
                state.customFonts
              );
              const displayedEmojis = (() => {
                if (emojiSearch.trim()) {
                  const q = emojiSearch.trim();
                  return ALL_EMOJIS.filter((em) => em.includes(q)).slice(0, 120);
                }
                if (emojiCategory === 'recent') return recentEmojis;
                if (emojiCategory === 'all') return ALL_EMOJIS.slice(0, emojiAllLimit);
                return (
                  EMOJI_CATEGORIES.find((c) => c.id === emojiCategory)?.emojis ?? ALL_EMOJIS.slice(0, 120)
                );
              })();

              return (
                <div
                  onPointerDown={(e) => e.stopPropagation()}
                  className="absolute inset-0 z-30 flex flex-col overflow-hidden backdrop-blur-md"
                  style={{
                    color: ks.textColor,
                    backgroundColor: 'rgba(15, 23, 42, 0.42)',
                  }}
                >
                  {/* Themed Header Bar (Hidden for Emoji, Clipboard, AI Studio & Task Menu so they get maximum height) */}
                  {activeSubPanel !== 'emoji' &&
                    activeSubPanel !== 'clipboard' &&
                    activeSubPanel !== 'ai_studio' &&
                    activeSubPanel !== 'task_menu' && (
                    <div
                      className="relative z-10 flex items-center justify-between px-3 py-2 border-b border-black/10 shrink-0"
                      style={{
                        backgroundColor: activeTheme.suggestionBar.backgroundColor,
                        color: activeTheme.suggestionBar.textColor,
                      }}
                    >
                      <span className="text-xs font-bold tracking-tight whitespace-nowrap truncate">
                        {subPanelTitle}
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {activeSubPanel === 'layout_picker' && (
                          <button
                            type="button"
                            data-testid="layout-picker-reorder-btn"
                            onClick={() => {
                              setLayoutPickerReorderMode((v) => !v);
                              setDraggedLayoutId(null);
                              setDragOverLayoutId(null);
                              layoutDragStartRef.current = null;
                              layoutDragMovedRef.current = false;
                            }}
                            className={`h-6 px-2 rounded-full border text-[10px] font-bold flex items-center gap-1 shadow-xs active:scale-95 transition-all whitespace-nowrap ${
                              layoutPickerReorderMode
                                ? 'bg-indigo-600 border-indigo-700 text-white'
                                : 'bg-white/95 hover:bg-white border-indigo-300 text-indigo-800'
                            }`}
                          >
                            {layoutPickerReorderMode ? (
                              <>
                                <Check className="w-3 h-3 stroke-[3]" />
                                <span>Done</span>
                              </>
                            ) : (
                              <>
                                <ArrowUpDown className="w-3 h-3 stroke-[2.5]" />
                                <span>Reorder</span>
                              </>
                            )}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setLayoutPickerReorderMode(false);
                            setDraggedLayoutId(null);
                            setDragOverLayoutId(null);
                            setActiveSubPanel('none');
                          }}
                          style={specialBtnStyle}
                          className="text-[11px] px-2.5 py-1 font-semibold whitespace-nowrap shrink-0 hover:brightness-105 active:scale-95 transition-transform"
                        >
                          Close
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Emoji Category Tabs Strip */}
                  {activeSubPanel === 'emoji' && (
                    <div
                      className="relative z-10 flex items-center gap-1 px-2 py-1.5 border-b border-black/10 overflow-x-auto no-scrollbar shrink-0"
                      style={{ backgroundColor: 'rgba(15, 23, 42, 0.28)' }}
                    >
                      <button
                        type="button"
                        onClick={() => setEmojiCategory('recent')}
                        style={
                          emojiCategory === 'recent'
                            ? { backgroundColor: activeTheme.accentColor, color: activeAccentText }
                            : undefined
                        }
                        className={`px-2 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                          emojiCategory === 'recent' ? '' : 'bg-white/10 hover:bg-white/20'
                        }`}
                      >
                        🕒 Recent
                      </button>
                      {EMOJI_CATEGORIES.map((cat) => {
                        const active = emojiCategory === cat.id;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => {
                              setEmojiCategory(cat.id);
                              setEmojiSearch('');
                            }}
                            style={
                              active
                                ? { backgroundColor: activeTheme.accentColor, color: activeAccentText }
                                : undefined
                            }
                            className={`px-2 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors flex items-center gap-1 ${
                              active ? '' : 'bg-white/10 hover:bg-white/20'
                            }`}
                          >
                            <span>{cat.icon}</span>
                            <span>{cat.label}</span>
                          </button>
                        );
                      })}
                      <button
                        type="button"
                        onClick={() => {
                          setEmojiCategory('all');
                          setEmojiAllLimit(140);
                          setEmojiSearch('');
                        }}
                        style={
                          emojiCategory === 'all'
                            ? { backgroundColor: activeTheme.accentColor, color: activeAccentText }
                            : undefined
                        }
                        className={`px-2 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                          emojiCategory === 'all' ? '' : 'bg-white/10 hover:bg-white/20'
                        }`}
                      >
                        ✨ All ({ALL_EMOJIS.length})
                      </button>
                    </div>
                  )}

                  {/* Vertically Scrollable Content Area */}
                  {activeSubPanel === 'task_menu' ? (
                    <div className="relative z-10 flex-1 min-h-0 flex flex-col">
                      <TalGolTaskMenuPanel
                        order={state.settings.taskMenuOrder}
                        onReorder={(nextOrder) =>
                          onUpdateState((prev) => ({
                            ...prev,
                            settings: { ...prev.settings, taskMenuOrder: nextOrder },
                          }))
                        }
                        onSelectLayout={(cat) => {
                          switchLayoutByCategory(cat);
                          setActiveSubPanel('none');
                        }}
                        onOpenSubPanel={(panel) => setActiveSubPanel(panel)}
                        onNavigateTab={(tab) => onNavigateTab(tab)}
                        onClose={() => setActiveSubPanel('none')}
                      />
                    </div>
                  ) : activeSubPanel === 'ai_studio' ? (
                    <div className="relative z-10 flex-1 min-h-0 flex flex-col">
                      <TalGolAiStudioPanel
                        currentText={text}
                        promptValue={aiPromptDraft}
                        onPromptChange={setAiPromptDraft}
                        chatValue={aiChatDraft}
                        onChatChange={setAiChatDraft}
                        autoRunAction={aiAutoRunAction}
                        onAutoRunHandled={() => setAiAutoRunAction(null)}
                        onRequestKeyboardTyping={(target) => setAiTypingMode(target)}
                        smartFormattingEnabled={Boolean(
                          mergeAiVoiceHubConfig(state.settings.aiVoiceHub).smartFormatting
                        )}
                        onInsertText={(val) => {
                          insertStringAtCursor(val);
                          setActiveSubPanel('none');
                          setAiTypingMode('none');
                        }}
                        onReplaceText={(val) => {
                          commitTextChange(val, val.length);
                          setActiveSubPanel('none');
                          setAiTypingMode('none');
                        }}
                        onStartVoiceAi={() => {
                          setActiveSubPanel('none');
                          setAiTypingMode('none');
                          startVoiceInput();
                        }}
                        onOpenEmoji={() => {
                          setAiTypingMode('none');
                          setActiveSubPanel('emoji');
                        }}
                        onToggleSmartFormatting={() =>
                          onUpdateState((prev) => {
                            const hub = mergeAiVoiceHubConfig(prev.settings.aiVoiceHub);
                            return {
                              ...prev,
                              settings: {
                                ...prev.settings,
                                aiVoiceHub: {
                                  ...hub,
                                  smartFormatting: !hub.smartFormatting,
                                },
                              },
                            };
                          })
                        }
                        onOpenAiVoiceHub={() => {
                          setActiveSubPanel('none');
                          setAiTypingMode('none');
                          onNavigateTab('desk_buddy');
                        }}
                        onClose={() => {
                          setAiTypingMode('none');
                          setActiveSubPanel('none');
                        }}
                      />
                    </div>
                  ) : activeSubPanel === 'clipboard' ? (
                    <div className="relative z-10 flex-1 min-h-0 flex overflow-hidden">
                      {/* Left Clipboard Items List */}
                      <div
                        className="flex-1 min-w-0 overflow-y-auto thin-scrollbar overscroll-y-contain touch-pan-y p-2 space-y-2"
                        style={{ WebkitOverflowScrolling: 'touch' }}
                      >
                        <input
                          ref={clipFileInputRef}
                          type="file"
                          accept=".txt,text/plain"
                          className="hidden"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            e.target.value = '';
                            if (!file) return;
                            try {
                              const rawText = await file.text();
                              const lines = rawText
                                .split(/\r?\n/)
                                .map((l) => l.trim())
                                .filter(Boolean);
                              if (lines.length === 0) {
                                showToast('ফাইলে কোনো টেক্সট পাওয়া যায়নি');
                                return;
                              }
                              setClipboard((prev) => {
                                const merged = [...lines, ...prev.filter((x) => !lines.includes(x))].slice(0, 30);
                                persistClipboardList(merged);
                                return merged;
                              });
                              setClipImportOpen(false);
                              showToast(`Imported ${lines.length} clipboard items`);
                            } catch {
                              showToast('Import failed');
                            }
                          }}
                        />

                        {clipImportOpen && (
                          <div style={themedCardStyle} className="p-2 space-y-1.5">
                            <div className="text-[10px] font-bold opacity-85">
                              Import to Clipboard
                            </div>
                            <textarea
                              rows={2}
                              value={clipImportDraft}
                              onChange={(e) => setClipImportDraft(e.target.value)}
                              placeholder="নতুন লেখা লিখুন বা পেস্ট করুন..."
                              className="w-full rounded-lg bg-black/25 border border-white/15 px-2 py-1 text-[11px] focus:outline-none"
                            />
                            <div className="flex flex-wrap gap-1">
                              <button
                                type="button"
                                onClick={() => {
                                  const clean = clipImportDraft.trim();
                                  if (!clean) return;
                                  pushClipboardItem(clean);
                                  setSelectedClipItem(clean);
                                  setClipImportDraft('');
                                  setClipImportOpen(false);
                                  showToast('Added to clipboard');
                                }}
                                style={{ backgroundColor: activeTheme.accentColor, color: activeAccentText }}
                                className="px-2 py-1 rounded text-[10px] font-semibold"
                              >
                                Add
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  if (navigator.clipboard?.readText) {
                                    navigator.clipboard
                                      .readText()
                                      .then((txt) => {
                                        if (txt.trim()) {
                                          pushClipboardItem(txt.trim());
                                          setSelectedClipItem(txt.trim());
                                          setClipImportOpen(false);
                                          showToast('Imported from system clipboard');
                                        }
                                      })
                                      .catch(() => showToast('Clipboard permission needed'));
                                  }
                                }}
                                className="px-2 py-1 rounded bg-white/15 hover:bg-white/25 text-[10px] font-semibold"
                              >
                                System Paste
                              </button>
                              <button
                                type="button"
                                onClick={() => clipFileInputRef.current?.click()}
                                className="px-2 py-1 rounded bg-white/15 hover:bg-white/25 text-[10px] font-semibold"
                              >
                                .txt File
                              </button>
                            </div>
                          </div>
                        )}

                        {clipTextAfterInsert && (
                          <div style={themedCardStyle} className="p-2 flex items-center gap-1.5">
                            <span className="text-[10px] font-semibold whitespace-nowrap opacity-85">
                              Text after:
                            </span>
                            <input
                              type="text"
                              value={clipCustomAfterText}
                              onChange={(e) => setClipCustomAfterText(e.target.value)}
                              placeholder="e.g. । or -"
                              className="flex-1 min-w-0 rounded bg-black/25 border border-white/15 px-2 py-0.5 text-[11px] focus:outline-none"
                            />
                          </div>
                        )}

                        {clipboard.length === 0 ? (
                          <div
                            style={themedCardStyle}
                            className="px-3 py-5 text-center text-xs font-medium opacity-85"
                          >
                            ক্লিপবোর্ডে এখনো কোনো লেখা কপি করা হয়নি
                          </div>
                        ) : (
                          (() => {
                            const activeClipSelection =
                              selectedClipItem && clipboard.includes(selectedClipItem)
                                ? selectedClipItem
                                : clipboard[0] ?? null;
                            return clipboard.map((clip, i) => {
                              const isLocked = lockedClipboardItems.includes(clip);
                              const isSelected = activeClipSelection === clip;
                              return (
                                <div
                                  key={`${i}-${clip.slice(0, 20)}`}
                                  style={{
                                    ...themedCardStyle,
                                    boxShadow: isSelected
                                      ? `0 0 0 2px ${activeTheme.accentColor}`
                                      : themedCardStyle.boxShadow,
                                  }}
                                  className="flex items-start gap-1.5 px-2.5 py-2 transition-transform"
                                >
                                  <button
                                    type="button"
                                    onClick={() => setSelectedClipItem(clip)}
                                    title="Select clipboard item for Lock / Delete"
                                    className={`mt-0.5 w-4 h-4 rounded-full border shrink-0 flex items-center justify-center text-[9px] font-bold ${
                                      isSelected
                                        ? 'border-transparent'
                                        : 'border-current opacity-55 hover:opacity-90'
                                    }`}
                                    style={
                                      isSelected
                                        ? {
                                            backgroundColor: activeTheme.accentColor,
                                            color: activeAccentText,
                                          }
                                        : undefined
                                    }
                                  >
                                    {isSelected ? '✓' : ''}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSelectedClipItem(clip);
                                      if (imeOnlyMode) {
                                        getNativeImeConnection()?.copyToSystemClipboard?.(clip);
                                      }
                                      const suffix =
                                        (clipCommaAfterInsert ? ', ' : '') +
                                        (clipSpaceAfterInsert ? ' ' : '') +
                                        (clipTextAfterInsert ? clipCustomAfterText : '') +
                                        (clipEnterAfterInsert ? '\n' : '');
                                      insertStringAtCursor(clip + suffix);
                                      if (clipDeleteAfterInsert && !isLocked) {
                                        removeClipboardItem(clip);
                                      }
                                    }}
                                    className="flex-1 min-w-0 text-left text-xs font-medium leading-relaxed break-words whitespace-pre-wrap line-clamp-3"
                                  >
                                    {clip}
                                  </button>
                                  {isLocked && (
                                    <span
                                      className="shrink-0 mt-0.5 opacity-85"
                                      title="Locked"
                                    >
                                      <Lock className="w-3 h-3" />
                                    </span>
                                  )}
                                </div>
                              );
                            });
                          })()
                        )}
                      </div>

                      {/* Right-Side Vertically Scrollable Action Rail (All 11 Options) */}
                      <div
                        className="w-[98px] sm:w-[112px] shrink-0 border-l border-white/15 bg-black/30 overflow-y-auto thin-scrollbar overscroll-y-contain touch-pan-y p-1.5 flex flex-col gap-1.5"
                        style={{ WebkitOverflowScrolling: 'touch' }}
                      >
                        {(() => {
                          const targetItem =
                            selectedClipItem && clipboard.includes(selectedClipItem)
                              ? selectedClipItem
                              : clipboard[0] ?? null;
                          const isTargetLocked = targetItem
                            ? lockedClipboardItems.includes(targetItem)
                            : false;

                          const railBtnBase =
                            'w-full px-1.5 py-1.5 rounded-lg text-[10px] font-semibold flex items-center gap-1.5 text-left transition-all active:scale-95 shrink-0 border';
                          const activeRailStyle: React.CSSProperties = {
                            backgroundColor: activeTheme.accentColor,
                            color: activeAccentText,
                            borderColor: activeTheme.accentColor,
                          };
                          const idleRailClass =
                            'bg-white/10 hover:bg-white/20 text-white border-white/10';

                          return (
                            <>
                              <button
                                type="button"
                                onClick={() => {
                                  if (!targetItem) {
                                    showToast('No clipboard item selected');
                                    return;
                                  }
                                  toggleLockClipboardItem(targetItem);
                                }}
                                style={isTargetLocked ? activeRailStyle : undefined}
                                className={`${railBtnBase} ${isTargetLocked ? '' : idleRailClass}`}
                              >
                                {isTargetLocked ? (
                                  <Unlock className="w-3 h-3 shrink-0" />
                                ) : (
                                  <Lock className="w-3 h-3 shrink-0" />
                                )}
                                <span className="truncate">{isTargetLocked ? 'Unlock' : 'Lock'}</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => {
                                  if (!targetItem) {
                                    showToast('No clipboard item selected');
                                    return;
                                  }
                                  removeClipboardItem(targetItem);
                                }}
                                className={`${railBtnBase} ${idleRailClass}`}
                              >
                                <Trash2 className="w-3 h-3 shrink-0 text-rose-300" />
                                <span className="truncate">Delete</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => deleteOneChar(false)}
                                className={`${railBtnBase} ${idleRailClass}`}
                                title="Backspace"
                              >
                                <Delete className="w-3 h-3 shrink-0 text-amber-300" />
                                <span className="truncate">Backspace</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => setClipDeleteAfterInsert((v) => !v)}
                                style={clipDeleteAfterInsert ? activeRailStyle : undefined}
                                className={`${railBtnBase} ${clipDeleteAfterInsert ? '' : idleRailClass}`}
                              >
                                <Eraser className="w-3 h-3 shrink-0" />
                                <span className="leading-tight">Delete after insert</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => setClipEnterAfterInsert((v) => !v)}
                                style={clipEnterAfterInsert ? activeRailStyle : undefined}
                                className={`${railBtnBase} ${clipEnterAfterInsert ? '' : idleRailClass}`}
                              >
                                <CornerDownLeft className="w-3 h-3 shrink-0" />
                                <span className="leading-tight">Enter after insert</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => setClipSpaceAfterInsert((v) => !v)}
                                style={clipSpaceAfterInsert ? activeRailStyle : undefined}
                                className={`${railBtnBase} ${clipSpaceAfterInsert ? '' : idleRailClass}`}
                              >
                                <GripHorizontal className="w-3 h-3 shrink-0" />
                                <span className="leading-tight">Space after insert</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => setClipCommaAfterInsert((v) => !v)}
                                style={clipCommaAfterInsert ? activeRailStyle : undefined}
                                className={`${railBtnBase} ${clipCommaAfterInsert ? '' : idleRailClass}`}
                              >
                                <span className="w-3 text-center font-bold shrink-0">,</span>
                                <span className="leading-tight">Comma after insert</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => setClipTextAfterInsert((v) => !v)}
                                style={clipTextAfterInsert ? activeRailStyle : undefined}
                                className={`${railBtnBase} ${clipTextAfterInsert ? '' : idleRailClass}`}
                              >
                                <Type className="w-3 h-3 shrink-0" />
                                <span className="leading-tight">Text after insert</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => executeAction('Undo')}
                                className={`${railBtnBase} ${idleRailClass}`}
                              >
                                <Undo2 className="w-3 h-3 shrink-0" />
                                <span className="truncate">Undo</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => executeAction('Redo')}
                                className={`${railBtnBase} ${idleRailClass}`}
                              >
                                <Redo2 className="w-3 h-3 shrink-0" />
                                <span className="truncate">Redo</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => setClipImportOpen((v) => !v)}
                                style={clipImportOpen ? activeRailStyle : undefined}
                                className={`${railBtnBase} ${clipImportOpen ? '' : idleRailClass}`}
                              >
                                <Upload className="w-3 h-3 shrink-0" />
                                <span className="truncate">Import</span>
                              </button>

                              <button
                                type="button"
                                onClick={clearClipboardAll}
                                className={`${railBtnBase} bg-rose-500/20 hover:bg-rose-500/35 text-rose-100 border-rose-400/30`}
                              >
                                <RotateCcw className="w-3 h-3 shrink-0" />
                                <span className="truncate">Clear</span>
                              </button>
                            </>
                          );
                        })()}
                      </div>
                    </div>
                  ) : (
                  <div
                    onScroll={(e) => {
                      if (activeSubPanel === 'emoji' && emojiCategory === 'all') {
                        const el = e.currentTarget;
                        if (
                          el.scrollTop + el.clientHeight >= el.scrollHeight - 120 &&
                          emojiAllLimit < ALL_EMOJIS.length
                        ) {
                          setEmojiAllLimit((prev) => Math.min(ALL_EMOJIS.length, prev + 140));
                        }
                      }
                    }}
                    className="relative z-10 flex-1 min-h-0 overflow-y-auto thin-scrollbar overscroll-y-contain touch-pan-y p-2.5"
                    style={{ WebkitOverflowScrolling: 'touch' }}
                  >
                    {activeSubPanel === 'emoji' && (
                      <div className="space-y-2 pb-1">
                        {emojiCategory === 'all' && (
                          <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-black/20 border border-white/10">
                            <Search className="w-3.5 h-3.5 opacity-65 shrink-0" />
                            <input
                              type="text"
                              value={emojiSearch}
                              onChange={(e) => setEmojiSearch(e.target.value)}
                              placeholder="ইমোজি খুঁজুন..."
                              className="w-full bg-transparent text-xs focus:outline-none placeholder:opacity-60"
                            />
                            {emojiSearch && (
                              <button
                                type="button"
                                onClick={() => setEmojiSearch('')}
                                className="text-[10px] opacity-75 px-1"
                              >
                                ✕
                              </button>
                            )}
                          </div>
                        )}
                        <div className="grid grid-cols-6 gap-2">
                          {displayedEmojis.map((em) => {
                            const spriteUrl = getEmojiSpriteUrl(em, emojiFontPreset);
                            const spriteKey = `${emojiFontPreset}:${em}`;
                            const showSprite = spriteUrl && !failedEmojiSprites[spriteKey];
                            return (
                              <button
                                key={em}
                                type="button"
                                onClick={() => {
                                  insertStringAtCursor(em);
                                  setRecentEmojis((prev) => {
                                    const next = [em, ...prev.filter((x) => x !== em)].slice(0, 36);
                                    try {
                                      window.localStorage.setItem(
                                        RECENT_EMOJI_STORAGE_KEY,
                                        JSON.stringify(next)
                                      );
                                    } catch {
                                      // ignore
                                    }
                                    return next;
                                  });
                                }}
                                style={{
                                  ...themedCardStyle,
                                  fontFamily: resolvedEmojiFont,
                                  filter:
                                    emojiFontPreset === 'noto_3d'
                                      ? 'drop-shadow(0 2px 3px rgba(0,0,0,0.38)) saturate(1.14)'
                                      : undefined,
                                }}
                                className="h-12 flex items-center justify-center text-[28px] leading-none hover:brightness-105 active:scale-95 transition-transform select-none"
                              >
                                {showSprite ? (
                                  <img
                                    src={spriteUrl}
                                    alt={em}
                                    loading="lazy"
                                    className="w-8 h-8 object-contain pointer-events-none"
                                    onError={() =>
                                      setFailedEmojiSprites((prev) => ({
                                        ...prev,
                                        [spriteKey]: true,
                                      }))
                                    }
                                  />
                                ) : (
                                  em
                                )}
                              </button>
                            );
                          })}
                        </div>
                        {emojiCategory === 'all' &&
                          !emojiSearch &&
                          emojiAllLimit < ALL_EMOJIS.length && (
                            <button
                              type="button"
                              onClick={() =>
                                setEmojiAllLimit((prev) => Math.min(ALL_EMOJIS.length, prev + 200))
                              }
                              style={specialBtnStyle}
                              className="w-full py-2 text-xs font-semibold"
                            >
                              আরও ইমোজি দেখুন ({ALL_EMOJIS.length - emojiAllLimit}+)
                            </button>
                          )}
                      </div>
                    )}

                    {activeSubPanel === 'shortcuts' && (
                      <div className="space-y-2 pb-1">
                        {state.textShortcuts.length === 0 ? (
                          <div
                            style={themedCardStyle}
                            className="px-3 py-5 text-center text-xs font-medium opacity-85"
                          >
                            কোনো শর্টকাট যুক্ত করা নেই
                          </div>
                        ) : (
                          state.textShortcuts.map((sc) => (
                            <button
                              key={sc.id}
                              type="button"
                              onClick={() => {
                                insertStringAtCursor(sc.expansion + ' ');
                                setActiveSubPanel('none');
                              }}
                              style={themedCardStyle}
                              className="w-full text-left px-3 py-2.5 text-xs flex items-center justify-between gap-2.5 hover:brightness-105 active:scale-[0.99] transition-transform"
                            >
                              <span
                                className="font-mono-tabular px-2 py-0.5 text-[11px] font-bold shrink-0"
                                style={{
                                  backgroundColor: activeTheme.accentColor,
                                  color: activeAccentText,
                                  borderRadius: `${Math.max(4, Math.min(8, panelRadius - 2))}px`,
                                }}
                              >
                                {sc.trigger}
                              </span>
                              <span className="truncate font-medium">{sc.expansion}</span>
                            </button>
                          ))
                        )}
                      </div>
                    )}

                    {activeSubPanel === 'layout_picker' && (
                      <div className="space-y-1.5 pb-1">
                        {layoutPickerReorderMode && (
                          <div className="text-[10px] opacity-80 px-0.5 flex items-center justify-between font-semibold">
                            <span>ড্র্যাগ করে লেআউট সাজান</span>
                            {draggedLayoutId && (
                              <span className="font-bold opacity-100">সরিয়ে ছেড়ে দিন…</span>
                            )}
                          </div>
                        )}
                        <div
                          data-testid="layout-picker-grid"
                          className="grid grid-cols-2 gap-2 select-none"
                        >
                          {state.layouts.map((lay) => {
                            const isCurrent = lay.id === activeLayout.id;
                            const isDragging = draggedLayoutId === lay.id;
                            const isDragTarget =
                              layoutPickerReorderMode &&
                              dragOverLayoutId === lay.id &&
                              draggedLayoutId !== lay.id;
                            const indicatorColor =
                              state.settings.showLayoutIndicator !== false &&
                              isBengaliIndicatorLayout(lay)
                                ? resolveLayoutIndicatorColor(
                                    lay,
                                    state.settings.layoutIndicatorColors,
                                    state.layouts
                                  )
                                : null;
                            return (
                              <button
                                key={lay.id}
                                type="button"
                                data-layout-picker-id={lay.id}
                                data-testid={`layout-picker-item-${lay.id}`}
                                onPointerDown={(e) => {
                                  if (!layoutPickerReorderMode) return;
                                  if (e.button !== 0 && e.pointerType === 'mouse') return;
                                  layoutDragMovedRef.current = false;
                                  layoutDragStartRef.current = {
                                    id: lay.id,
                                    x: e.clientX,
                                    y: e.clientY,
                                  };
                                  setDraggedLayoutId(lay.id);
                                  setDragOverLayoutId(lay.id);
                                  try {
                                    e.currentTarget.setPointerCapture(e.pointerId);
                                  } catch {
                                    // ignore capture errors
                                  }
                                }}
                                onPointerMove={(e) => {
                                  if (!layoutPickerReorderMode) return;
                                  const start = layoutDragStartRef.current;
                                  if (!start || start.id !== lay.id) return;
                                  const dist = Math.hypot(e.clientX - start.x, e.clientY - start.y);
                                  if (dist > 6) {
                                    layoutDragMovedRef.current = true;
                                  }
                                  if (!layoutDragMovedRef.current) return;
                                  const hit = document.elementFromPoint(e.clientX, e.clientY);
                                  const targetEl = hit?.closest('[data-layout-picker-id]') as HTMLElement | null;
                                  const targetId = targetEl?.dataset.layoutPickerId ?? null;
                                  if (targetId && targetId !== dragOverLayoutId) {
                                    setDragOverLayoutId(targetId);
                                  }
                                }}
                                onPointerUp={(e) => {
                                  if (!layoutPickerReorderMode) return;
                                  const start = layoutDragStartRef.current;
                                  const moved = layoutDragMovedRef.current;
                                  let dropId = dragOverLayoutId;
                                  if (start && moved) {
                                    const hit = document.elementFromPoint(e.clientX, e.clientY);
                                    const targetEl = hit?.closest('[data-layout-picker-id]') as HTMLElement | null;
                                    if (targetEl?.dataset.layoutPickerId) {
                                      dropId = targetEl.dataset.layoutPickerId;
                                    }
                                    if (dropId && dropId !== start.id) {
                                      onUpdateState((prev) => ({
                                        ...prev,
                                        layouts: reorderLayoutsByIds(prev.layouts, start.id, dropId!),
                                      }));
                                    }
                                  }
                                  try {
                                    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                                      e.currentTarget.releasePointerCapture(e.pointerId);
                                    }
                                  } catch {
                                    // ignore
                                  }
                                  layoutDragStartRef.current = null;
                                  setDraggedLayoutId(null);
                                  setDragOverLayoutId(null);
                                }}
                                onPointerCancel={() => {
                                  layoutDragStartRef.current = null;
                                  layoutDragMovedRef.current = false;
                                  setDraggedLayoutId(null);
                                  setDragOverLayoutId(null);
                                }}
                                onClick={() => {
                                  if (layoutPickerReorderMode || layoutDragMovedRef.current) {
                                    layoutDragMovedRef.current = false;
                                    return;
                                  }
                                  if (isMainLanguageLayout(lay)) {
                                    lastLanguageLayoutIdRef.current = lay.id;
                                    saveLastLanguageLayoutId(lay.id);
                                  }
                                  setCurrentLayoutId(lay.id);
                                  onChangeActivePreviewLayout?.(lay.id);
                                  setActiveSubPanel('none');
                                }}
                                style={
                                  isCurrent
                                    ? {
                                        backgroundColor: activeTheme.accentColor,
                                        color: activeAccentText,
                                        borderRadius: `${panelRadius}px`,
                                        border: `1.5px solid ${activeTheme.accentColor}`,
                                        boxShadow: cardShadow,
                                      }
                                    : themedCardStyle
                                }
                                className={`relative px-2.5 py-2.5 text-left text-xs font-semibold hover:brightness-105 transition-all ${
                                  layoutPickerReorderMode
                                    ? 'touch-none cursor-grab active:cursor-grabbing ring-1 ring-indigo-500/40'
                                    : 'active:scale-[0.98]'
                                } ${
                                  isDragging ? 'opacity-65 scale-[0.97]' : ''
                                } ${isDragTarget ? 'ring-2 ring-emerald-400 scale-[1.02]' : ''}`}
                              >
                                <div className="flex items-center justify-between gap-1">
                                  <div className="flex items-center gap-1 min-w-0">
                                    {layoutPickerReorderMode && (
                                      <GripVertical className="w-3.5 h-3.5 shrink-0 opacity-70" />
                                    )}
                                    {indicatorColor && (
                                      <span
                                        className="w-2 h-2 rounded-full shrink-0 ring-1 ring-white/80"
                                        style={{ backgroundColor: indicatorColor }}
                                      />
                                    )}
                                    <span className="truncate">{lay.name}</span>
                                  </div>
                                  {isCurrent && !layoutPickerReorderMode && (
                                    <Check className="w-3.5 h-3.5 shrink-0" />
                                  )}
                                </div>
                                <div
                                  className={`text-[10px] opacity-75 capitalize mt-0.5 ${
                                    layoutPickerReorderMode ? 'pl-4' : ''
                                  }`}
                                >
                                  {lay.category}
                                  {lay.languageTag ? ` · ${lay.languageTag.toUpperCase()}` : ''}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {activeSubPanel === 'ime_picker' && (
                      <div className="space-y-2 text-xs pb-1">
                        <div
                          style={{
                            backgroundColor: activeTheme.accentColor,
                            color: activeAccentText,
                            borderRadius: `${panelRadius}px`,
                            boxShadow: cardShadow,
                          }}
                          className="px-3 py-2.5 font-semibold flex items-center justify-between"
                        >
                          <span>TalGol Keyboard</span>
                          <span>Active</span>
                        </div>
                        <div style={themedCardStyle} className="px-3 py-2.5 font-medium opacity-85">
                          System Default Keyboard
                        </div>
                      </div>
                    )}
                  </div>
                  )}
                </div>
              );
            })()}

            {/* Keyboard Key Matrix */}
            <div
              ref={matrixRef}
            onPointerDown={() => setIsPointerDownMatrix(true)}
            onPointerUp={() => {
              setIsPointerDownMatrix(false);
              window.setTimeout(() => setTrailPoints([]), 240);
            }}
            onPointerLeave={() => {
              setIsPointerDownMatrix(false);
              setTrailPoints([]);
            }}
            onPointerMove={handleMatrixPointerMove}
            className={`relative z-10 flex flex-col ${
              layoutAnimActive && layoutChangeTransition !== 'none'
                ? `animate-talgol-layout-${layoutChangeTransition}`
                : ''
            }`}
            style={{
              marginTop: state.settings.showSuggestionBar
                ? `${effectiveSize.topRowSuggestionGapPx ?? 0}px`
                : undefined,
              paddingLeft: `${effectiveSize.borderKeyGapLeftPx ?? 6}px`,
              paddingRight: `${effectiveSize.borderKeyGapRightPx ?? 6}px`,
              paddingTop: `${effectiveSize.borderKeyGapTopPx ?? 6}px`,
              paddingBottom: `${
                activeTheme.themeVariant === 'nature_dewdrop_crystal'
                  ? Math.max(20, effectiveSize.borderKeyGapBottomPx ?? 6)
                  : effectiveSize.borderKeyGapBottomPx ?? 6
              }px`,
              perspective:
                state.effect.effect3d && state.effect.effect3d !== 'none'
                  ? `${state.effect.perspective3dPx ?? 750}px`
                  : undefined,
              transform:
                state.effect.effect3d === 'tilt_perspective'
                  ? 'rotateX(10deg)'
                  : state.effect.effect3d === 'tilted_stadium_3d'
                  ? 'rotateX(13deg)'
                  : undefined,
              transformStyle: 'preserve-3d',
              '--talgol-tr-duration': `${transitionDurationMs}ms`,
              '--talgol-kb-show-dur': `${transitionDurationMs}ms`,
              '--talgol-slide-x': `${layoutSlideDir * 16}px`,
            } as React.CSSProperties}
          >
            {/* Spacebar Word Melody Pulse Indicator */}
            {melodyPulse && (
              <div
                key={melodyPulse.nonce}
                data-testid="spacebar-melody-pulse"
                className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600/95 via-fuchsia-600/95 to-indigo-600/95 px-3 py-1 text-[11px] font-bold text-white shadow-lg ring-1 ring-white/40 animate-bounce"
              >
                <span aria-hidden="true">♪</span>
                <span>
                  {melodyPulse.count} {melodyPulse.count === 1 ? 'note' : 'notes'}
                </span>
              </div>
            )}

            {/* Key Hop Trail Overlay (Football / Cricket / Water / Fire / Fish / Bird / Firework / etc.) */}
            {activeHopRun && (
              <KeyHopTrailOverlay run={activeHopRun} testId="key-hop-trail-overlay" />
            )}

            {/* Spacebar Aquarium Jumping Fish Overlay */}
            {activePondJump && (
              <KeyHopTrailOverlay run={activePondJump} testId="spacebar-pond-jump-overlay" />
            )}

            {/* Full-Keyboard Key Press Scene Effect Overlay */}
            {activeScene && (
              <KeyboardSceneOverlay scene={activeScene} testId="keyboard-scene-overlay" />
            )}

            {/* Whole-Keyboard Radial Wave, Circuit Trace & Matrix Scan Overlays */}
            {effectiveFxTiming.pressEffectEnabled && pressWaveOrigin && (() => {
              const waveFx = pressWaveOrigin.effect;
              const fxColor =
                state.effect.effectUseCustomColor && state.effect.effectCustomColor
                  ? state.effect.effectCustomColor
                  : activeTheme.accentColor;
              const fxSize = Math.max(0.6, Math.min(1.8, effectiveFxTiming.effectSize));
              const fxGlow01 = Math.max(0.1, Math.min(1, effectiveFxTiming.effectGlowIntensity / 100));
              const isWaveLike =
                waveFx === 'color_wave' ||
                waveFx === 'aurora_prism' ||
                waveFx === 'wave_press' ||
                waveFx === 'rainbow_ripple' ||
                waveFx === 'rainbow_trail' ||
                waveFx === 'liquid_splash';
              return (
                <div
                  key={pressWaveOrigin.id}
                  className="absolute inset-0 pointer-events-none overflow-hidden z-20"
                  aria-hidden="true"
                >
                  {isWaveLike && (
                    <>
                      {waveFx === 'wave_press' ? (
                        <svg
                          viewBox="0 0 360 80"
                          preserveAspectRatio="none"
                          className="absolute inset-x-0 h-16 -translate-y-1/2 animate-talgol-fx-wave-glide"
                          style={{ top: `${pressWaveOrigin.yPct}%`, opacity: fxGlow01 }}
                        >
                          <path
                            d="M0,40 Q45,10 90,40 T180,40 T270,40 T360,40"
                            fill="none"
                            stroke="#0EA5E9"
                            strokeWidth="4"
                            strokeLinecap="round"
                          />
                          <path
                            d="M0,48 Q45,18 90,48 T180,48 T270,48 T360,48"
                            fill="none"
                            stroke="#38BDF8"
                            strokeWidth="2"
                            opacity="0.7"
                          />
                        </svg>
                      ) : (
                        <>
                          <span
                            className="absolute w-44 h-44 rounded-full animate-talgol-color-wave"
                            style={{
                              left: `${pressWaveOrigin.xPct}%`,
                              top: `${pressWaveOrigin.yPct}%`,
                              transform: `translate(-50%, -50%) scale(${fxSize})`,
                              opacity: fxGlow01,
                              background:
                                waveFx === 'rainbow_ripple' || waveFx === 'rainbow_trail'
                                  ? 'conic-gradient(from 0deg, rgba(244,63,94,0.45), rgba(245,158,11,0.45), rgba(16,185,129,0.45), rgba(56,189,248,0.45), rgba(168,85,247,0.45), rgba(244,63,94,0.45))'
                                  : waveFx === 'aurora_prism'
                                  ? 'radial-gradient(circle, rgba(34,211,238,0.52) 0%, rgba(168,85,247,0.34) 42%, rgba(236,72,153,0.18) 68%, transparent 80%)'
                                  : `radial-gradient(circle, ${fxColor}88 0%, rgba(124,58,237,0.34) 45%, rgba(56,189,248,0.16) 72%, transparent 82%)`,
                            }}
                          />
                          <span
                            className="absolute w-28 h-28 rounded-full border-2 animate-talgol-color-wave"
                            style={{
                              left: `${pressWaveOrigin.xPct}%`,
                              top: `${pressWaveOrigin.yPct}%`,
                              borderColor: waveFx === 'rainbow_ripple' ? '#EC4899' : fxColor,
                              opacity: fxGlow01,
                            }}
                          />
                        </>
                      )}
                    </>
                  )}

                  {(waveFx === 'circuit_pulse' || waveFx === 'electric_shock' || waveFx === 'laser_flash') && (
                    <>
                      <span
                        className="absolute inset-x-0 h-[2.5px] animate-talgol-circuit-x"
                        style={{
                          top: `${pressWaveOrigin.yPct}%`,
                          background:
                            waveFx === 'laser_flash'
                              ? 'linear-gradient(90deg, transparent, #F43F5E, #FFFFFF, #F43F5E, transparent)'
                              : waveFx === 'electric_shock'
                              ? 'linear-gradient(90deg, transparent, #38BDF8, #E0F2FE, #A855F7, transparent)'
                              : 'linear-gradient(90deg, transparent, #22C55E, #86EFAC, #22C55E, transparent)',
                          boxShadow: `0 0 ${Math.round(12 * fxGlow01)}px ${fxColor}`,
                        }}
                      />
                      <span
                        className="absolute inset-y-0 w-[2.5px] animate-talgol-circuit-y"
                        style={{
                          left: `${pressWaveOrigin.xPct}%`,
                          background:
                            waveFx === 'laser_flash'
                              ? 'linear-gradient(180deg, transparent, #22D3EE, #FFFFFF, #22D3EE, transparent)'
                              : waveFx === 'electric_shock'
                              ? 'linear-gradient(180deg, transparent, #38BDF8, #E0F2FE, #A855F7, transparent)'
                              : 'linear-gradient(180deg, transparent, #22C55E, #86EFAC, #22C55E, transparent)',
                          boxShadow: `0 0 ${Math.round(12 * fxGlow01)}px ${fxColor}`,
                        }}
                      />
                      <span
                        className="absolute w-3 h-3 -translate-x-1/2 -translate-y-1/2 rounded-full animate-talgol-shockwave"
                        style={{
                          left: `${pressWaveOrigin.xPct}%`,
                          top: `${pressWaveOrigin.yPct}%`,
                          backgroundColor: waveFx === 'laser_flash' ? '#FFFFFF' : fxColor,
                          boxShadow: `0 0 ${Math.round(14 * fxGlow01)}px ${fxColor}`,
                        }}
                      />
                    </>
                  )}

                  {waveFx === 'matrix_flash' && (
                    <div
                      className="absolute inset-x-0 h-14 animate-talgol-matrix-sweep"
                      style={{
                        background:
                          'linear-gradient(180deg, transparent, rgba(16,185,129,0.28), transparent)',
                      }}
                    />
                  )}
                </div>
              );
            })()}

            {/* Touch / Swipe Trail Overlay */}
            {state.effect.swipeTrailEnabled && trailPoints.length > 1 && (
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-20">
                {state.effect.swipeTrailStyle === 'spark_dots' ? (
                  trailPoints.map((pt, idx) => (
                    <circle
                      key={idx}
                      cx={pt.x}
                      cy={pt.y}
                      r={2 + (idx / trailPoints.length) * 3}
                      fill={state.effect.swipeTrailColor}
                      opacity={(idx + 1) / trailPoints.length}
                    />
                  ))
                ) : (
                  <polyline
                    fill="none"
                    stroke={state.effect.swipeTrailColor}
                    strokeWidth={state.effect.swipeTrailStyle === 'ribbon' ? 6 : 3}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity={0.75}
                    points={trailPoints.map((p) => `${p.x},${p.y}`).join(' ')}
                  />
                )}
              </svg>
            )}

            {renderedRows.map((row, rIdx) => {
              const isScrollableEditRow = row.id === '__extra_edit_row__' && row.keys.length > 7;
              const isExtraEditRow = row.id === '__extra_edit_row__';
              const hGap =
                row.horizontalGap ??
                activeTheme.keyStyle.horizontalGapOverride ??
                effectiveSize.horizontalGapPx;
              const vGap =
                row.verticalGap ??
                activeTheme.keyStyle.verticalGapOverride ??
                effectiveSize.verticalGapPx;

              return (
                <div
                  key={row.id}
                  className={`talgol-matrix-row ${
                    isScrollableEditRow
                      ? 'flex items-center justify-start overflow-x-auto no-scrollbar'
                      : 'flex items-center justify-center'
                  }`}
                  style={{
                    width: row.widthPercent && row.widthPercent < 100 ? `${row.widthPercent}%` : '100%',
                    marginInline: 'auto',
                    gap: `${hGap}px`,
                    marginBottom: rIdx < renderedRows.length - 1 ? `${vGap}px` : 0,
                    animationDelay:
                      layoutAnimActive && layoutChangeTransition === 'cascade_wave'
                        ? `${rIdx * 28}ms`
                        : undefined,
                  }}
                >
                  {row.keys.map((key, keyIdx) => {
                    const mergedKeyStyle = {
                      ...activeTheme.keyStyle,
                      ...(activeTheme.perKeyStyles?.[key.id] ?? {}),
                      ...(key.keyImageUrl ? { keyImageUrl: key.keyImageUrl, keyImageScale: key.keyImageScale || activeTheme.keyStyle.keyImageScale } : {}),
                    };
                    const customCssForKey = resolveKeyCustomDesignStyle(
                      key.designMode,
                      key.customCss || mergedKeyStyle.customCss,
                      key.customXml
                    );
                    const effectiveFontFamily = resolveKeyFontFamily(
                      {
                        fontFamily: mergedKeyStyle.fontFamily || activeLayout.fontFamily,
                        customFontId: mergedKeyStyle.customFontId || activeLayout.customFontId,
                      },
                      state.customFonts
                    );

                    const isSpecial = key.role && key.role !== 'char';
                    const isShiftOn = key.role === 'shift' && (shiftOnce || capsLock);
                    const isSelectedSizing = selectedKeyForSizing === key.id;
                    const isPressed = pressedKeyId === key.id;
                    const isBursting = burstKeyState?.id === key.id;
                    const keyPressFx = isBursting
                      ? burstKeyState!.effect
                      : resolveEffectiveKeyPressEffect(state.effect, activeLayout.id, key.id, key.role);
                    const fxAccentColor =
                      state.effect.effectUseCustomColor && state.effect.effectCustomColor
                        ? state.effect.effectCustomColor
                        : activeTheme.accentColor;
                    const fxGlow01 = Math.max(
                      0.1,
                      Math.min(1, effectiveFxTiming.effectGlowIntensity / 100)
                    );
                    const fxSizeScale = Math.max(0.6, Math.min(1.8, effectiveFxTiming.effectSize));
                    const fxParticleCount = Math.max(
                      1,
                      Math.min(16, state.effect.effectParticleAmount ?? 8)
                    );

                    const hasKeyOverrideBg = Boolean(activeTheme.perKeyStyles?.[key.id]?.backgroundColor);
                    const bg = isShiftOn
                      ? activeTheme.accentColor
                      : isSpecial && !hasKeyOverrideBg
                      ? activeTheme.specialKeyBgColor
                      : mergedKeyStyle.backgroundColor;

                    const hasKeyOverrideFg = Boolean(activeTheme.perKeyStyles?.[key.id]?.textColor);
                    const fg = isShiftOn
                      ? '#FFFFFF'
                      : isSpecial && !hasKeyOverrideFg
                      ? activeTheme.specialKeyTextColor
                      : mergedKeyStyle.textColor;

                    const baseHeight = mergedKeyStyle.heightOverride ?? key.heightPx ?? (row.heightPx ?? effectiveSize.rowHeightPx);
                    const finalHeight = Math.max(24, Math.round(baseHeight * activeHeightScale));
                    const finalFont = Math.max(
                      9,
                      Math.round(
                        (hasLayoutFontOverride
                          ? effectiveSize.fontSizePx
                          : key.fontSizePx || mergedKeyStyle.fontSize || effectiveSize.fontSizePx) *
                          Math.min(1.18, Math.max(0.84, activeHeightScale))
                      )
                    );
                    const widthFlex = key.width ?? 1;
                    const explicitWidthPx =
                      mergedKeyStyle.widthOverride ?? key.widthPx;
                    const perKeyStyle = activeTheme.perKeyStyles?.[key.id];
                    const extraH = perKeyStyle?.horizontalGapOverride ?? 0;
                    const extraV = perKeyStyle?.verticalGapOverride ?? 0;

                    // Key Shape Resolution & Box Depth
                    const keyShapePatch = getKeyShapeStylePatch(
                      activeTheme.keyShape,
                      mergedKeyStyle,
                      activeTheme.accentColor,
                      key,
                      isPressed
                    );

                    // 3D & Press Animation Classes & Transforms
                    const baseDepth3d =
                      mergedKeyStyle.keyDepth3dPx ??
                      (state.effect.effect3d && state.effect.effect3d !== 'none'
                        ? state.effect.depth3dPx ?? 4
                        : 0);
                    const depth3d =
                      baseDepth3d > 0 ? baseDepth3d : keyShapePatch.extraDepthPx ?? 0;
                    const depthColor =
                      mergedKeyStyle.keyDepthColor || mergedKeyStyle.shadowColor || '#020617';

                    const resolvedPressAnim = resolveKeyPressAnimation(
                      state.effect,
                      activeLayout.id,
                      key.id
                    );

                    let animClass = '';
                    if (isPressed || isBursting) {
                      const pa = resolvedPressAnim;
                      if (pa === 'bounce') animClass = 'animate-talgol-bounce';
                      else if (pa === 'spring_pop') animClass = 'animate-talgol-spring';
                      else if (pa === 'jelly') animClass = 'animate-talgol-jelly';
                      else if (pa === 'flip_x') animClass = 'animate-talgol-flip-x';
                      else if (pa === 'wobble') animClass = 'animate-talgol-wobble';
                      else if (pa === 'tilt_snap') animClass = 'animate-talgol-tilt_snap';
                      else if (pa === 'float_lift') animClass = 'animate-talgol-float_lift';
                      else if (pa === 'ripple_press') animClass = 'animate-talgol-ripple_press';
                      else if (pa === 'elastic_snap') animClass = 'animate-talgol-elastic_snap';
                      else if (pa === 'pop_rotate') animClass = 'animate-talgol-pop_rotate';
                      else if (pa === 'squash_stretch') animClass = 'animate-talgol-squash_stretch';
                      else if (pa === 'shiver_tap') animClass = 'animate-talgol-shiver_tap';
                      else if (pa === 'swing_pendulum') animClass = 'animate-talgol-swing_pendulum';
                      else if (pa === 'drop_thud') animClass = 'animate-talgol-drop_thud';
                      else if (pa === 'twist_snap') animClass = 'animate-talgol-twist_snap';
                    }
                    if (!animClass && isBursting) {
                      if (keyPressFx === 'jelly_bounce' || keyPressFx === 'liquid_gel') {
                        animClass = 'animate-talgol-jelly';
                      } else if (keyPressFx === 'rubber_pop' || keyPressFx === 'cartoon_pop') {
                        animClass = 'animate-talgol-elastic_snap';
                      } else if (keyPressFx === 'spring_bounce' || keyPressFx === 'bounce') {
                        animClass = 'animate-talgol-spring';
                      } else if (keyPressFx === 'flip_3d_fx') {
                        animClass = 'animate-talgol-flip-x';
                      }
                    }

                    let transform3d = '';
                    if (state.effect.effect3d === 'isometric_block') {
                      transform3d = isPressed
                        ? `translate3d(0, ${depth3d}px, 0)`
                        : 'translate3d(0, -1px, 4px)';
                    } else if (state.effect.effect3d === 'floating_elevate') {
                      transform3d = isPressed
                        ? 'translate3d(0, 2px, 0) scale(0.96)'
                        : 'translate3d(0, -2px, 12px)';
                    } else if (state.effect.effect3d === 'flip_card' && isPressed) {
                      transform3d = 'rotateY(14deg) scale(0.96)';
                    } else if (state.effect.effect3d === 'convex_cushion') {
                      transform3d = isPressed
                        ? 'translate3d(0, 2px, 0) scale(0.95)'
                        : 'translate3d(0, -1px, 5px)';
                    } else if (state.effect.effect3d === 'concave_dish') {
                      transform3d = isPressed
                        ? 'translate3d(0, 2px, -3px) scale(0.94)'
                        : 'translate3d(0, 0, 0)';
                    } else if (state.effect.effect3d === 'neon_bevel_3d') {
                      transform3d = isPressed
                        ? `translate3d(0, ${Math.max(2, depth3d - 1)}px, 0) scale(0.96)`
                        : 'translate3d(0, -1px, 6px)';
                    } else if (state.effect.effect3d === 'layered_deck_3d') {
                      transform3d = isPressed
                        ? `translate3d(0, ${depth3d}px, 0) scale(0.96)`
                        : 'translate3d(0, -2px, 8px)';
                    } else if (state.effect.effect3d === 'tilted_stadium_3d') {
                      transform3d = isPressed
                        ? `translate3d(0, ${Math.max(2, depth3d)}px, -2px) scale(0.95)`
                        : 'translate3d(0, -1px, 6px)';
                    } else if (state.effect.effect3d === 'arcade_plunger_3d') {
                      transform3d = isPressed
                        ? `translate3d(0, ${Math.max(3, depth3d)}px, 0) scale(0.94)`
                        : 'translate3d(0, -3px, 10px)';
                    } else if (resolvedPressAnim === 'press_sink' && isPressed) {
                      transform3d = `translateY(${Math.max(2, depth3d)}px) scale(0.95)`;
                    } else if (resolvedPressAnim === 'pulse_zoom' && isPressed) {
                      transform3d = 'scale(1.06)';
                    } else if (keyPressFx === 'magnetic_pull' && isPressed) {
                      transform3d = 'scale(0.91)';
                    } else if (isPressed) {
                      transform3d = 'scale(0.95)';
                    }

                    const baseBgImage = mergedKeyStyle.keyImageUrl
                      ? mergedKeyStyle.glossy
                        ? 'linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 52%, rgba(0,0,0,0.1) 100%)'
                        : undefined
                      : mergedKeyStyle.useGradient
                      ? `linear-gradient(${mergedKeyStyle.gradientAngle ?? 145}deg, ${
                          mergedKeyStyle.gradientFrom || bg
                        }, ${mergedKeyStyle.gradientTo || activeTheme.accentColor})`
                      : mergedKeyStyle.glossy
                      ? 'linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 52%, rgba(0,0,0,0.1) 100%)'
                      : undefined;
                    const resolvedBgImage =
                      keyShapePatch.backgroundOverlay && baseBgImage
                        ? `${keyShapePatch.backgroundOverlay}, ${baseBgImage}`
                        : keyShapePatch.backgroundOverlay || baseBgImage;

                    const boxShadowParts = [
                      `0 2px ${mergedKeyStyle.shadowRadius}px ${mergedKeyStyle.shadowColor}`,
                    ];
                    if (
                      depth3d > 0 &&
                      (state.effect.effect3d !== 'none' ||
                        mergedKeyStyle.keyDepth3dPx ||
                        keyShapePatch.extraDepthPx)
                    ) {
                      const pressedDepth = isPressed ? 1 : depth3d;
                      if (state.effect.effect3d === 'neon_bevel_3d') {
                        boxShadowParts.push(`0 ${pressedDepth}px 0 ${activeTheme.accentColor}cc`);
                        boxShadowParts.push(`0 0 10px ${activeTheme.accentColor}66`);
                        boxShadowParts.push('inset 0 1px 1px rgba(255,255,255,0.38)');
                      } else if (state.effect.effect3d === 'layered_deck_3d') {
                        boxShadowParts.push(`0 ${pressedDepth}px 0 ${depthColor}`);
                        boxShadowParts.push(`0 ${pressedDepth + 3}px 0 rgba(2,6,23,0.45)`);
                      } else if (state.effect.effect3d === 'arcade_plunger_3d') {
                        boxShadowParts.push(`0 ${pressedDepth + 2}px 0 ${depthColor}`);
                        boxShadowParts.push('inset 0 2px 3px rgba(255,255,255,0.48)');
                      } else {
                        boxShadowParts.push(`0 ${pressedDepth}px 0 ${depthColor}`);
                      }
                    }
                    if (state.effect.effect3d === 'convex_cushion') {
                      boxShadowParts.push(
                        'inset 0 2px 4px rgba(255,255,255,0.42)',
                        'inset 0 -3px 5px rgba(0,0,0,0.24)'
                      );
                    } else if (state.effect.effect3d === 'concave_dish') {
                      boxShadowParts.push(
                        'inset 0 3px 6px rgba(0,0,0,0.34)',
                        'inset 0 -2px 3px rgba(255,255,255,0.24)'
                      );
                    }
                    if (mergedKeyStyle.glossy) {
                      boxShadowParts.push('inset 0 1px 0 rgba(255,255,255,0.42)');
                    }
                    if (keyShapePatch.boxShadowExtra) {
                      boxShadowParts.push(keyShapePatch.boxShadowExtra);
                    }

                    const variantOverride = getThemeVariantKeyOverride(
                      activeTheme,
                      key,
                      rIdx,
                      keyIdx,
                      row.keys.length,
                      Boolean(mergedKeyStyle.keyImageUrl),
                      isShiftOn
                    );

                    // Popup Shape Style & Background Image Config
                    const effectivePopupShape = resolveEffectivePopupShape(
                      state.effect.popupShapeStyle,
                      activeTheme.keyShape,
                      state.effect.popupEffect
                    );
                    const popupCfg = getPopupPresentationConfig(
                      effectivePopupShape,
                      state.effect.popupColor,
                      state.effect.popupScale,
                      activeTheme.accentColor,
                      Boolean(state.effect.popupImageUrl),
                      state.effect.popupPosition || 'above',
                      state.effect.popupOffsetY ?? 0
                    );

                    return (
                      <div
                        key={key.id}
                        className="relative flex items-center justify-center"
                        style={{
                          flex: explicitWidthPx
                            ? `0 0 ${explicitWidthPx}px`
                            : isScrollableEditRow
                            ? '0 0 auto'
                            : `${widthFlex} 1 0%`,
                          marginLeft:
                            (key.marginLeft ?? 0) + (mergedKeyStyle.marginLeftPx ?? 0) + extraH > 0
                              ? `${(key.marginLeft ?? 0) + (mergedKeyStyle.marginLeftPx ?? 0) + extraH}px`
                              : undefined,
                          marginRight:
                            (key.marginRight ?? 0) + (mergedKeyStyle.marginRightPx ?? 0) + extraH > 0
                              ? `${(key.marginRight ?? 0) + (mergedKeyStyle.marginRightPx ?? 0) + extraH}px`
                              : undefined,
                          marginTop: (key.marginTop ?? 0) + extraV > 0 ? `${(key.marginTop ?? 0) + extraV}px` : undefined,
                          marginBottom: (key.marginBottom ?? 0) + extraV > 0 ? `${(key.marginBottom ?? 0) + extraV}px` : undefined,
                        }}
                      >
                        {/* Key Press Floating Popup Preview */}
                        {popupKey?.id === key.id && (
                          <div
                            className={`absolute ${popupCfg.positionClass} z-30 font-bold flex items-center justify-center pointer-events-none transition-transform overflow-visible ${popupCfg.shapeClass} ${getPopupAnimationClass(state.effect.popupAnimation)} animate-talgol-popup-motion-${state.effect.popupMotionPreset ?? 'scale_up'}`}
                            style={{
                              ...popupCfg.inlineStyle,
                              color:
                                effectivePopupShape === 'comic_pop' ? '#111827' : '#FFFFFF',
                              fontFamily: effectiveFontFamily,
                              fontSize: `${finalFont + 4}px`,
                              fontWeight: key.fontWeight ?? mergedKeyStyle.fontWeight ?? 700,
                            }}
                          >
                            {state.effect.popupImageUrl && (
                              <span className="absolute inset-0 rounded-[inherit] overflow-hidden pointer-events-none z-0">
                                <img
                                  src={state.effect.popupImageUrl}
                                  alt=""
                                  style={getKeyImageObjectStyle(state.effect.popupImageScale)}
                                  className="w-full h-full pointer-events-none select-none"
                                />
                              </span>
                            )}
                            {popupCfg.badgeIcon === 'sparkle' && (
                              <span className="absolute top-0.5 right-1 text-[9px] text-amber-200 pointer-events-none z-10">
                                ✦
                              </span>
                            )}
                            {popupCfg.badgeIcon === 'hud' && (
                              <span className="absolute top-0.5 left-1 w-1.5 h-1.5 rounded-full bg-cyan-300 pointer-events-none z-10" />
                            )}
                            {popupKey.sticker && (
                              <span className="absolute -top-2.5 -right-2 text-sm leading-none pointer-events-none z-20 drop-shadow">
                                {popupKey.sticker}
                              </span>
                            )}
                            <span className="relative z-10 drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
                              {popupKey.label}
                            </span>
                          </div>
                        )}

                        <button
                          type="button"
                          data-active-pond-key={
                            state.effect.spacebarAquarium?.typeKeyPond &&
                            activePondKeyId === key.id
                              ? 'true'
                              : undefined
                          }
                          aria-label={
                            key.label ||
                            (key.role === 'lang'
                              ? 'Switch Language'
                              : key.role === 'space'
                              ? 'Space'
                              : key.role || 'Key')
                          }
                          onPointerDown={(e) => handleKeyPointerDown(key, e, isScrollableEditRow, rIdx, keyIdx)}
                          onPointerMove={(e) => handleKeyPointerMove(key, e)}
                          onPointerUp={(e) => handleKeyPointerUp(key, e)}
                          onPointerCancel={handleKeyPointerCancel}
                          onPointerLeave={handleKeyPointerLeave}
                          onContextMenu={(e) => e.preventDefault()}
                          className={`relative w-full ${
                            keyPressFx !== 'none' ? 'overflow-visible' : 'overflow-hidden'
                          } flex flex-col items-center justify-center font-medium transition-all select-none ${
                            isScrollableEditRow ? '' : 'touch-none'
                          } ${animClass} ${
                            isExtraEditRow ? 'px-2.5 min-w-[46px]' : ''
                          } ${!isPressed ? 'hover:brightness-105' : ''} ${
                            isSelectedSizing ? 'ring-2 ring-teal-400' : ''
                          }`}
                          style={{
                            height: `${finalHeight}px`,
                            backgroundColor: bg,
                            color: fg,
                            fontFamily: effectiveFontFamily,
                            fontSize: isExtraEditRow
                              ? `${Math.max(11, Math.min(13, finalFont - 2))}px`
                              : `${finalFont}px`,
                            fontWeight: key.fontWeight ?? mergedKeyStyle.fontWeight ?? 500,
                            letterSpacing: mergedKeyStyle.letterSpacing
                              ? `${mergedKeyStyle.letterSpacing}px`
                              : undefined,
                            opacity: mergedKeyStyle.opacity ?? 1,
                            border: mergedKeyStyle.borderWidth
                              ? `${mergedKeyStyle.borderWidth}px solid ${
                                  mergedKeyStyle.borderColor || 'rgba(255,255,255,0.2)'
                                }`
                              : keyShapePatch.borderOverride,
                            backdropFilter: mergedKeyStyle.backdropBlurPx
                              ? `blur(${mergedKeyStyle.backdropBlurPx}px)`
                              : keyShapePatch.backdropFilterExtra,
                            boxShadow: boxShadowParts.join(', '),
                            textShadow:
                              mergedKeyStyle.textShadowRadius > 0
                                ? `0 1px ${mergedKeyStyle.textShadowRadius}px ${mergedKeyStyle.textShadowColor}`
                                : undefined,
                            backgroundImage: resolvedBgImage,
                            backgroundSize: keyShapePatch.backgroundSizeExtra,
                            transform: transform3d || undefined,
                            transitionDuration: `${effectiveFxTiming.animationDurationMs}ms`,
                            ...customCssForKey,
                            ...(variantOverride?.stylePatch ?? {}),
                            borderRadius: keyShapePatch.borderRadius,
                            ...(keyShapePatch.clipPath
                              ? { clipPath: keyShapePatch.clipPath, border: 'none' }
                              : {}),
                          }}
                        >
                          {mergedKeyStyle.keyImageUrl && (
                            <span className="absolute inset-0 rounded-[inherit] overflow-hidden pointer-events-none z-0">
                              <img
                                src={mergedKeyStyle.keyImageUrl}
                                alt=""
                                style={getKeyImageObjectStyle(mergedKeyStyle.keyImageScale)}
                                className="w-full h-full pointer-events-none select-none"
                              />
                            </span>
                          )}

                          {/* Living Spacebar Water Pond & Swimming Colorful Fish */}
                          {key.role === 'space' && state.effect.spacebarAquarium?.enabled && (
                            <SpacebarAquariumLayer config={state.effect.spacebarAquarium} />
                          )}

                          {/* Type Key Pond (Single active pressed key turns into a live pond) */}
                          {state.effect.spacebarAquarium?.typeKeyPond &&
                            activePondKeyId === key.id &&
                            !(key.role === 'space' && state.effect.spacebarAquarium?.enabled) && (
                              <span
                                data-testid="type-key-pond-layer"
                                className="absolute inset-0 rounded-[inherit] overflow-hidden pointer-events-none z-[2]"
                                aria-hidden="true"
                              >
                                <SpacebarAquariumLayer
                                  config={{
                                    ...state.effect.spacebarAquarium,
                                    enabled: true,
                                    fishCount: 2,
                                  }}
                                  compact
                                />
                              </span>
                            )}

                          {/* Clipped Polygon Key Shape Outline (Folder Tab, Cyber Tab, Hex, Crystal Notch) */}
                          {keyShapePatch.polygonOutlinePoints && (
                            <svg
                              viewBox="0 0 100 100"
                              preserveAspectRatio="none"
                              className="absolute inset-0 w-full h-full pointer-events-none z-[1]"
                              aria-hidden="true"
                            >
                              <polygon
                                points={keyShapePatch.polygonOutlinePoints}
                                fill="none"
                                stroke={keyShapePatch.polygonOutlineStroke || 'rgba(148,163,184,0.65)'}
                                strokeWidth={Math.max(1.2, mergedKeyStyle.borderWidth || 1.4)}
                                vectorEffect="non-scaling-stroke"
                                strokeLinejoin="round"
                              />
                            </svg>
                          )}

                          {/* Touch Burst Effects (All 30 Genuinely Distinct Press Effects + Legacy Aliases) */}
                          {keyPressFx !== 'none' && (
                            <>
                              {(keyPressFx === 'mech_glow' || keyPressFx === 'neon_glow') &&
                                pressWaveOrigin &&
                                Math.abs(rIdx - pressWaveOrigin.rowIdx) <= 1 &&
                                Math.abs(keyIdx - pressWaveOrigin.keyIdx) <= 1 && (
                                  <span
                                    className="absolute inset-0 pointer-events-none rounded-[inherit] transition-opacity z-20"
                                    style={{
                                      border:
                                        rIdx === pressWaveOrigin.rowIdx &&
                                        keyIdx === pressWaveOrigin.keyIdx
                                          ? `2.5px solid ${fxAccentColor}`
                                          : `1.5px solid ${fxAccentColor}88`,
                                      boxShadow:
                                        rIdx === pressWaveOrigin.rowIdx &&
                                        keyIdx === pressWaveOrigin.keyIdx
                                          ? `0 0 ${Math.round(18 * fxGlow01)}px ${fxAccentColor}, inset 0 0 10px ${fxAccentColor}77`
                                          : `0 0 ${Math.round(9 * fxGlow01)}px ${fxAccentColor}66`,
                                    }}
                                  />
                                )}

                              {isPressed && keyPressFx === 'glow' && (
                                <span
                                  className="absolute inset-0 opacity-40 pointer-events-none rounded-[inherit] z-20"
                                  style={{ backgroundColor: fxAccentColor }}
                                />
                              )}
                            </>
                          )}

                          {/* Secondary hint (double press / long press) */}
                          {state.settings.keyHintsVisible !== false &&
                            (key.doublePress || key.longPressOutput) &&
                            key.role === 'char' && (
                              <span className="absolute top-0.5 right-1 text-[9px] opacity-55 leading-none pointer-events-none">
                                {key.doublePress || key.longPressOutput}
                              </span>
                            )}

                          {/* Active color point on Toggle Sel key when text selection mode is ON */}
                          {selectionMode &&
                            (key.tapAction === 'Toggle selection' ||
                              key.iconName === 'toggle_sel' ||
                              (key.role === 'action' && key.longPressAction === 'Toggle selection')) && (
                              <span
                                data-testid="toggle-sel-active-dot"
                                aria-label="Selection active"
                                className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full pointer-events-none z-20 ring-1 ring-white/90"
                                style={{
                                  backgroundColor: activeTheme.accentColor || '#10b981',
                                  boxShadow: `0 0 4px ${activeTheme.accentColor || '#10b981'}`,
                                }}
                              />
                            )}

                          {/* Language & Layout Indicator dot on Bengali Spacebar top-right corner */}
                          {key.role === 'space' &&
                            state.settings.showLayoutIndicator !== false &&
                            isBengaliIndicatorLayout(activeLayout) && (() => {
                              const dotColor = resolveLayoutIndicatorColor(
                                activeLayout,
                                state.settings.layoutIndicatorColors,
                                state.layouts
                              );
                              return (
                                <span
                                  data-testid="spacebar-layout-indicator-dot"
                                  aria-label={`${activeLayout.name} active indicator`}
                                  className="absolute top-1 right-1.5 w-1.5 h-1.5 rounded-full pointer-events-none z-20 ring-1 ring-white/90"
                                  style={{
                                    backgroundColor: dotColor,
                                    boxShadow: `0 0 4px ${dotColor}`,
                                  }}
                                />
                              );
                            })()}

                          {/* Subtle Gesture Indicator Dot */}
                          {hasAnyKeyGesture(key) && (
                            <span
                              className="absolute bottom-0.5 right-1 w-1 h-1 rounded-full opacity-55 pointer-events-none"
                              style={{ backgroundColor: activeTheme.accentColor }}
                              aria-hidden="true"
                            />
                          )}

                          {variantOverride?.stickerVariant && variantOverride?.stickerRole ? (
                            <div className="relative z-10 flex items-center justify-center w-full h-full pointer-events-none">
                              <SchemeMotifStickerSvg
                                variant={variantOverride.stickerVariant}
                                role={variantOverride.stickerRole}
                                className={
                                  variantOverride.stickerVariant === 'nature_dewdrop_crystal' &&
                                  variantOverride.stickerRole === 'space'
                                    ? 'w-full h-full'
                                    : variantOverride.stickerRole === 'space'
                                    ? 'w-16 h-7'
                                    : 'w-8 h-8'
                                }
                              />
                            </div>
                          ) : variantOverride?.isNeonSpacebar ? (
                            <span
                              className="relative z-10 w-12 h-[2px] rounded-full bg-white/30 block pointer-events-none"
                              aria-hidden="true"
                            />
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
                              <span className="relative z-10 flex items-center justify-center gap-1 truncate px-0.5 leading-none">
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
                                  <Globe className="w-4 h-4 mx-auto" />
                                ) : (shiftOnce || capsLock) && (key.shiftLabel || key.shiftOutput) && key.role === 'char' ? (
                                  <span>{key.shiftLabel || key.shiftOutput}</span>
                                ) : key.label ? (
                                  <span
                                    className={`truncate ${
                                      (key.role === 'space' && state.effect.spacebarAquarium?.enabled) ||
                                      (state.effect.spacebarAquarium?.typeKeyPond && activePondKeyId === key.id)
                                        ? 'drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)] font-bold'
                                        : ''
                                    }`}
                                    style={
                                      (key.role === 'space' && state.effect.spacebarAquarium?.enabled) ||
                                      (state.effect.spacebarAquarium?.typeKeyPond && activePondKeyId === key.id)
                                        ? {
                                            color: getSpacebarAquariumPreset(
                                              state.effect.spacebarAquarium?.variant
                                            ).textColor,
                                          }
                                        : undefined
                                    }
                                  >
                                    {key.label}
                                  </span>
                                ) : null}
                              </span>
                            </>
                          )}
                        </button>

                        {keyPressFx !== 'none' && isBursting && (
                          <KeyPressBurstOverlay
                            effect={keyPressFx}
                            nonce={burstKeyState?.nonce ?? 0}
                            accentColor={fxAccentColor}
                            useCustomColor={Boolean(state.effect.effectUseCustomColor)}
                            glow01={fxGlow01}
                            sizeScale={fxSizeScale}
                            particleCount={fxParticleCount}
                            borderRadius={keyShapePatch.borderRadius}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })}
            </div>
          </div>

          {/* Floating Mode Bottom Drag Handle + Side/Bottom/Corner Resize Handles */}
          {state.settings.floatingMode && (
            <>
              <div
                onPointerDown={(e) => startFloatingInteraction('resize-left', e)}
                className="absolute top-6 bottom-5 left-0 w-2 cursor-ew-resize z-30 touch-none hover:bg-teal-400/35"
                title="Drag to resize width"
              />
              <div
                onPointerDown={(e) => startFloatingInteraction('resize-right', e)}
                className="absolute top-6 bottom-5 right-0 w-2 cursor-ew-resize z-30 touch-none hover:bg-teal-400/35"
                title="Drag to resize width"
              />
              <div className="relative z-20 h-5 px-2 bg-slate-950/70 flex items-center justify-between border-t border-white/10">
                <div
                  onPointerDown={(e) => startFloatingInteraction('resize-bottom', e)}
                  className="w-12 h-full flex items-center justify-start cursor-ns-resize touch-none text-[10px] text-slate-300"
                  title="লম্বায় ছোট-বড় করুন"
                >
                  ↕ H
                </div>
                <div
                  onPointerDown={(e) => startFloatingInteraction('move', e)}
                  className="flex-1 h-full flex items-center justify-center cursor-grab active:cursor-grabbing touch-none"
                  title="ড্র্যাগ করে সরান"
                >
                  <span className="w-10 h-1 rounded-full bg-white/45 block" />
                </div>
                <div
                  onPointerDown={(e) => startFloatingInteraction('resize-corner', e)}
                  className="w-10 h-full flex items-center justify-end cursor-nwse-resize touch-none text-[11px] text-teal-300 font-bold"
                  title="পাশ ও লম্বায় সাইজ পরিবর্তন করুন"
                >
                  ⤢
                </div>
              </div>
            </>
          )}
          </div>
            );
          })()}
        </div>
        </>
      )}

      {/* Quick-Rules Cheat Strip */}
      {!imeOnlyMode && (
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-slate-500 border-t border-slate-100">
          <span className="flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-teal-600" />
            Try: <span className="font-semibold text-slate-700">আ+আ=অ</span>,{' '}
            <span className="font-semibold text-slate-700">ক+খ+খ=ক্ষ্ম</span>,{' '}
            <span className="font-semibold text-slate-700">গ+ড+থ+জ</span>
          </span>
          <button
            type="button"
            onClick={() => executeAction('Open layout picker')}
            className="text-teal-700 hover:underline font-medium flex items-center gap-1"
          >
            <KeyboardIcon className="w-3 h-3" />
            Switch Layout
          </button>
        </div>
      )}

    </div>
  );
});
