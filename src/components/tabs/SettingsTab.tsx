import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  LayoutGrid,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Trash2,
  X,
} from 'lucide-react';
import { KeyboardLayout, LayoutCategory, TalGolState } from '../../types/keyboard';
import {
  applyDefaultLayoutAssignment,
  DefaultLayoutTypeId,
  deleteExistingLayout,
  ICON_STYLE_DEFAULT_LAYOUT_ORDER,
  IconStyleLayoutFilterGroup,
  resolveAssignedDefaultLayout,
  resolveLayoutTypeOption,
} from '../../utils/layoutStudioLogic';
import { ExtraRowsSettingsSection } from './ExtraRowsSettingsSection';
import { KeyboardGestureSection } from './KeyboardGestureSection';
import { SuggestionBarOrderAndEmojiSection } from './SuggestionBarOrderAndEmojiSection';
import { TransitionSettingsSection } from './TransitionSettingsSection';
import { ThematicLongPressActionPicker } from '../ui/ThematicLongPressActionPicker';
import {
  isBengaliIndicatorLayout,
  isOtherSpacebarSwipeMode,
  LAYOUT_INDICATOR_COLOR_PALETTE,
  resolveLayoutIndicatorColor,
  spacebarActionToLongPressAction,
} from '../../utils/languageLayoutSwitch';

interface SettingsTabProps {
  state: TalGolState;
  activePreviewLayoutId?: string;
  onUpdateState: (updater: (prev: TalGolState) => TalGolState) => void;
  onOpenIntroWizard: () => void;
  onResetAll: () => void;
}

type SettingsSectionId =
  | 'ime'
  | 'default_layouts'
  | 'icon_style_default_layout'
  | 'typing_mode'
  | 'language_layout_indicator'
  | 'reset_studio';

const IconStyleSquircleGlyph: React.FC<{ typeId: DefaultLayoutTypeId }> = ({ typeId }) => {
  switch (typeId) {
    case 'bengali':
      return (
        <div className="flex flex-col items-center justify-center leading-none">
          <span className="text-[19px] font-black tracking-tight -mb-0.5">ক</span>
          <svg viewBox="0 0 28 14" className="w-6 h-3 fill-white/95">
            <rect x="1" y="2" width="26" height="10" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2" />
            <rect x="4" y="4.5" width="3" height="2" rx="0.6" />
            <rect x="8.5" y="4.5" width="3" height="2" rx="0.6" />
            <rect x="13" y="4.5" width="3" height="2" rx="0.6" />
            <rect x="17.5" y="4.5" width="3" height="2" rx="0.6" />
            <rect x="21.5" y="4.5" width="2.5" height="2" rx="0.6" />
            <rect x="7" y="8" width="14" height="2" rx="0.8" />
          </svg>
        </div>
      );
    case 'english':
      return (
        <div className="flex flex-col items-center justify-center leading-none">
          <span className="text-[15px] font-black tracking-tight mb-0.5">Aa</span>
          <svg viewBox="0 0 28 14" className="w-6 h-3 fill-white/95">
            <rect x="1" y="2" width="26" height="10" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2" />
            <rect x="4" y="4.5" width="3" height="2" rx="0.6" />
            <rect x="8.5" y="4.5" width="3" height="2" rx="0.6" />
            <rect x="13" y="4.5" width="3" height="2" rx="0.6" />
            <rect x="17.5" y="4.5" width="3" height="2" rx="0.6" />
            <rect x="21.5" y="4.5" width="2.5" height="2" rx="0.6" />
            <rect x="7" y="8" width="14" height="2" rx="0.8" />
          </svg>
        </div>
      );
    case 'numpad':
      return (
        <div className="flex flex-col items-center justify-center gap-0.5 leading-none">
          <div className="flex gap-1">
            <span className="w-4 h-4 rounded bg-white text-orange-600 text-[10px] font-black flex items-center justify-center shadow-xs">1</span>
            <span className="w-4 h-4 rounded bg-white text-orange-600 text-[10px] font-black flex items-center justify-center shadow-xs">2</span>
          </div>
          <span className="w-4 h-4 rounded bg-white text-orange-600 text-[10px] font-black flex items-center justify-center shadow-xs">3</span>
        </div>
      );
    case 'numpad2':
      return (
        <div className="flex flex-col items-center justify-center gap-0.5 leading-none">
          <div className="flex gap-1">
            <span className="w-4 h-4 rounded bg-white text-rose-600 text-[10px] font-black flex items-center justify-center shadow-xs">7</span>
            <span className="w-4 h-4 rounded bg-white text-rose-600 text-[10px] font-black flex items-center justify-center shadow-xs">8</span>
          </div>
          <span className="w-4 h-4 rounded bg-white text-rose-600 text-[10px] font-black flex items-center justify-center shadow-xs">9</span>
        </div>
      );
    case 'symbol':
      return (
        <div className="flex flex-col items-center justify-center leading-none">
          <span className="text-[11px] font-black tracking-tight mb-0.5">@#$</span>
          <svg viewBox="0 0 28 14" className="w-6 h-3 fill-white/95">
            <rect x="1" y="2" width="26" height="10" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2" />
            <rect x="5" y="5" width="3" height="2" rx="0.5" />
            <rect x="10" y="5" width="3" height="2" rx="0.5" />
            <rect x="15" y="5" width="3" height="2" rx="0.5" />
            <rect x="20" y="5" width="3" height="2" rx="0.5" />
            <rect x="8" y="8.2" width="12" height="1.8" rx="0.8" />
          </svg>
        </div>
      );
    case 'symbol2':
      return (
        <div className="flex flex-col items-center justify-center leading-none">
          <span className="text-[11px] font-black tracking-tight mb-0.5">&amp;*%</span>
          <svg viewBox="0 0 28 14" className="w-6 h-3 fill-white/95">
            <rect x="1" y="2" width="26" height="10" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2" />
            <rect x="5" y="5" width="3" height="2" rx="0.5" />
            <rect x="10" y="5" width="3" height="2" rx="0.5" />
            <rect x="15" y="5" width="3" height="2" rx="0.5" />
            <rect x="20" y="5" width="3" height="2" rx="0.5" />
            <rect x="8" y="8.2" width="12" height="1.8" rx="0.8" />
          </svg>
        </div>
      );
    case 'edit':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 stroke-white fill-none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3v18M3 12h18" />
          <path d="M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3" />
        </svg>
      );
    case 'edit2':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 stroke-white fill-none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="6" y="4" width="10" height="14" rx="2" />
          <path d="M9 4h4v2H9z" />
          <rect x="12" y="11" width="7" height="8" rx="1.5" strokeDasharray="2 2" fill="rgba(255,255,255,0.2)" />
        </svg>
      );
    case 'calculator':
      return (
        <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 text-[14px] font-black leading-none">
          <span>÷</span>
          <span>×</span>
          <span>+</span>
          <span>=</span>
        </div>
      );
    case 'phone':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white">
          <path d="M6.6 10.8a15.3 15.3 0 006.6 6.6l2.2-2.2a1 1 0 011-.24c1.1.36 2.3.56 3.6.56a1 1 0 011 1V20a1 1 0 01-1 1C10.6 21 3 13.4 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.3.2 2.5.56 3.6a1 1 0 01-.25 1l-2.2 2.2z" />
          <circle cx="15.5" cy="5.5" r="1" />
          <circle cx="18.5" cy="5.5" r="1" />
          <circle cx="18.5" cy="8.5" r="1" />
        </svg>
      );
    case 'macro':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white">
          <path d="M11 3L5 13h5l-1 8 7-11h-5l0-7z" />
          <rect x="15.5" y="13" width="5.5" height="2" rx="1" />
          <rect x="14.5" y="16.5" width="6.5" height="2" rx="1" />
          <rect x="16.5" y="20" width="4.5" height="2" rx="1" />
        </svg>
      );
    case 'layout_switcher':
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 stroke-white fill-none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 9h14l-3.5-3.5" />
          <path d="M20 15H6l3.5 3.5" />
        </svg>
      );
  }
};

export const SettingsTab: React.FC<SettingsTabProps> = ({
  state,
  activePreviewLayoutId,
  onUpdateState,
  onOpenIntroWizard,
  onResetAll,
}) => {
  const { settings, ruleSettings } = state;

  const [openSections, setOpenSections] = useState<Record<SettingsSectionId, boolean>>({
    ime: false,
    default_layouts: false,
    icon_style_default_layout: false,
    typing_mode: false,
    language_layout_indicator: false,
    reset_studio: false,
  });

  const toggleSection = (id: SettingsSectionId) => {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const [iconStyleFilter, setIconStyleFilter] = useState<IconStyleLayoutFilterGroup>('all');
  const [activeIconStyleTypeId, setActiveIconStyleTypeId] =
    useState<DefaultLayoutTypeId | null>(null);

  const [pendingDeleteLayout, setPendingDeleteLayout] = useState<KeyboardLayout | null>(null);
  const [notice, setNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const showNotice = (type: 'ok' | 'err', text: string) => {
    setNotice({ type, text });
    window.setTimeout(() => setNotice(null), 3000);
  };

  const handleConfirmDeleteLayout = (target: KeyboardLayout) => {
    const result = deleteExistingLayout(
      state.layouts,
      settings.defaultLayouts,
      target.id,
      activePreviewLayoutId || state.layouts[0]?.id || ''
    );
    if (!result.deleted) {
      setPendingDeleteLayout(null);
      showNotice('err', 'কমপক্ষে একটি লেআউট থাকতে হবে, শেষ লেআউট ডিলিট করা যাবে না');
      return;
    }
    onUpdateState((prev) => ({
      ...prev,
      layouts: result.layouts,
      settings: {
        ...prev.settings,
        defaultLayouts: result.nextDefaults,
        deletedLayoutIds: Array.from(
          new Set([...(prev.settings.deletedLayoutIds ?? []), target.id])
        ),
      },
    }));
    setPendingDeleteLayout(null);
    showNotice('ok', `"${target.name}" লেআউট ডিলিট করা হয়েছে`);
  };

  const updateSettings = (patch: Partial<typeof settings>) => {
    onUpdateState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  };

  const updateRuleSettings = (patch: Partial<typeof ruleSettings>) => {
    onUpdateState((prev) => ({
      ...prev,
      ruleSettings: { ...prev.ruleSettings, ...patch },
    }));
  };

  const categoryLabels: Array<{
    key: keyof typeof settings.defaultLayouts;
    syncKey?: keyof typeof settings.defaultLayouts;
    title: string;
    categoryFilter?: LayoutCategory;
    cardClass: string;
    labelClass: string;
    selectClass: string;
  }> = [
    {
      key: 'main',
      title: 'Default Bangla Layout',
      categoryFilter: 'custom',
      cardClass: 'bg-emerald-50/75 border-emerald-200',
      labelClass: 'text-emerald-900',
      selectClass: 'border-emerald-200 focus:border-emerald-500',
    },
    {
      key: 'english',
      title: 'Default English Layout',
      categoryFilter: 'custom',
      cardClass: 'bg-sky-50/75 border-sky-200',
      labelClass: 'text-sky-900',
      selectClass: 'border-sky-200 focus:border-sky-500',
    },
    {
      key: 'numpad',
      title: 'Default Numpad Layout',
      categoryFilter: 'numpad',
      cardClass: 'bg-amber-50/75 border-amber-200',
      labelClass: 'text-amber-900',
      selectClass: 'border-amber-200 focus:border-amber-500',
    },
    {
      key: 'numpad2',
      syncKey: 'numpadBengali',
      title: 'Default Numpad2 Layout',
      categoryFilter: 'numpad',
      cardClass: 'bg-orange-50/75 border-orange-200',
      labelClass: 'text-orange-900',
      selectClass: 'border-orange-200 focus:border-orange-500',
    },
    {
      key: 'symbol',
      title: 'Default Symbol Layout',
      categoryFilter: 'symbol',
      cardClass: 'bg-violet-50/75 border-violet-200',
      labelClass: 'text-violet-900',
      selectClass: 'border-violet-200 focus:border-violet-500',
    },
    {
      key: 'symbol2',
      title: 'Default Symbol2 Layout',
      categoryFilter: 'symbol',
      cardClass: 'bg-purple-50/75 border-purple-200',
      labelClass: 'text-purple-900',
      selectClass: 'border-purple-200 focus:border-purple-500',
    },
    {
      key: 'themeSwitcher',
      syncKey: 'layoutSwitcher',
      title: 'Default Theme Switcher Slot',
      categoryFilter: 'phone',
      cardClass: 'bg-pink-50/75 border-pink-200',
      labelClass: 'text-pink-900',
      selectClass: 'border-pink-200 focus:border-pink-500',
    },
    {
      key: 'calculator',
      title: 'Default Simple Calculator Layout',
      categoryFilter: 'calculator',
      cardClass: 'bg-teal-50/75 border-teal-200',
      labelClass: 'text-teal-900',
      selectClass: 'border-teal-200 focus:border-teal-500',
    },
    {
      key: 'edit',
      title: 'Default Edit Pad Layout',
      categoryFilter: 'edit',
      cardClass: 'bg-indigo-50/75 border-indigo-200',
      labelClass: 'text-indigo-900',
      selectClass: 'border-indigo-200 focus:border-indigo-500',
    },
    {
      key: 'edit2',
      title: 'Default Edit Pad2 Layout',
      categoryFilter: 'edit',
      cardClass: 'bg-cyan-50/75 border-cyan-200',
      labelClass: 'text-cyan-900',
      selectClass: 'border-cyan-200 focus:border-cyan-500',
    },
    {
      key: 'phone',
      title: 'Default Phone Layout',
      categoryFilter: 'phone',
      cardClass: 'bg-rose-50/75 border-rose-200',
      labelClass: 'text-rose-900',
      selectClass: 'border-rose-200 focus:border-rose-500',
    },
    {
      key: 'macro',
      title: 'Default Macro Layout',
      categoryFilter: 'custom',
      cardClass: 'bg-fuchsia-50/75 border-fuchsia-200',
      labelClass: 'text-fuchsia-900',
      selectClass: 'border-fuchsia-200 focus:border-fuchsia-500',
    },
  ];

  return (
    <div className="space-y-4 pb-12">
      {/* IME Setup Status Card */}
      <div className="bg-teal-50/45 border border-teal-200 rounded-2xl shadow-xs overflow-hidden transition-all">
        <button
          type="button"
          onClick={() => toggleSection('ime')}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-teal-50/90 to-white hover:bg-teal-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-sm sm:text-base font-bold text-slate-900">
                IME Setup &amp; Active Keyboard
              </h2>
              <span className="px-2 py-0.5 rounded-lg bg-teal-100 text-teal-800 text-[10px] font-bold">
                {settings.imeEnabledInAndroid && settings.imeSelectedAsActive
                  ? 'Active'
                  : settings.imeEnabledInAndroid
                  ? 'Enabled'
                  : 'Setup Needed'}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 border border-teal-200/80 text-teal-800 text-[11px] font-semibold shrink-0">
            <span>{openSections.ime ? 'Hide' : 'Show'}</span>
            {openSections.ime ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </button>

        {openSections.ime && (
          <div className="p-4 sm:p-6 border-t border-teal-100 bg-white/75 flex items-center justify-end">
            <button
              type="button"
              onClick={onOpenIntroWizard}
              className="px-2 py-0.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 min-h-[28px]"
            >
              <Smartphone className="w-4 h-4" />
              Run IME Setup Wizard
            </button>
          </div>
        )}
      </div>

      {/* Default layouts */}
      <div className="bg-purple-50/45 border border-purple-200 rounded-2xl shadow-xs overflow-hidden transition-all">
        <button
          type="button"
          onClick={() => toggleSection('icon_style_default_layout')}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-purple-50/90 to-white hover:bg-purple-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-fuchsia-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <LayoutGrid className="w-5 h-5" />
            </div>
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              Default layouts
            </h2>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 border border-purple-200/80 text-purple-800 text-[11px] font-semibold shrink-0">
            <span>{openSections.icon_style_default_layout ? 'Hide' : 'Show'}</span>
            {openSections.icon_style_default_layout ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </div>
        </button>

        {openSections.icon_style_default_layout && (
          <div className="p-4 sm:p-6 border-t border-purple-100 bg-white/75 space-y-3.5">
            {/* Category Filter Row: All, Main, Numeric, Symbolic, Utility */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              {(
                [
                  { id: 'all', label: `All (${ICON_STYLE_DEFAULT_LAYOUT_ORDER.length})` },
                  { id: 'main', label: 'Main' },
                  { id: 'numeric', label: 'Numeric' },
                  { id: 'symbolic', label: 'Symbolic' },
                  { id: 'utility', label: 'Utility' },
                ] as const
              ).map((tab) => {
                const selected = iconStyleFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setIconStyleFilter(tab.id)}
                    className={`shrink-0 whitespace-nowrap px-2 py-0.5 rounded-xl text-xs font-bold transition-all border ${
                      selected
                        ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white border-indigo-400/60 shadow-[0_3px_10px_rgba(79,70,229,0.28)]'
                        : 'bg-white text-slate-700 border-indigo-200/75 hover:bg-indigo-50/70 shadow-xs'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* 12 Reference-Style Icon Default Layout Cards */}
            <div className="space-y-2.5" data-testid="icon-style-default-layout-list">
              {ICON_STYLE_DEFAULT_LAYOUT_ORDER.filter(
                (meta) => iconStyleFilter === 'all' || meta.filterGroup === iconStyleFilter
              ).map((meta) => {
                const { option, layout } = resolveAssignedDefaultLayout(
                  state.layouts,
                  settings.defaultLayouts,
                  meta.typeId
                );
                const isPreviewActive = Boolean(layout && layout.id === activePreviewLayoutId);
                return (
                  <button
                    key={meta.typeId}
                    type="button"
                    data-testid={`icon-style-card-${meta.typeId}`}
                    onClick={() => setActiveIconStyleTypeId(meta.typeId)}
                    className={`w-full text-left rounded-xl border p-1.5 sm:p-3 flex items-center justify-between gap-3 transition-all shadow-[0_3px_12px_rgba(15,23,42,0.05)] hover:shadow-md active:scale-[0.995] ${meta.rowSurfaceClass}`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0 flex-1">
                      <div
                        className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br ${meta.gradientClass} text-white flex items-center justify-center shrink-0 shadow-[0_6px_14px_rgba(30,41,59,0.22),inset_0_1.5px_2px_rgba(255,255,255,0.65)]`}
                      >
                        <IconStyleSquircleGlyph typeId={meta.typeId} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm sm:text-base font-extrabold text-slate-900 truncate">
                          {option.label}
                        </div>
                        <div className="text-xs sm:text-sm font-semibold text-indigo-800/90 truncate mt-0.5">
                          {layout?.name || 'Not assigned'}
                        </div>
                      </div>
                    </div>

                    {isPreviewActive ? (
                      <span className="w-7 h-7 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-xs">
                        <Check className="w-4 h-4 stroke-[2.75]" />
                      </span>
                    ) : (
                      <ChevronRight className="w-5 h-5 text-indigo-500 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Input & Feedback Preferences */}
      <div className="bg-sky-50/45 border border-sky-200 rounded-2xl shadow-xs overflow-hidden transition-all">
        <button
          type="button"
          onClick={() => toggleSection('typing_mode')}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-sky-50/90 to-white hover:bg-sky-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <SlidersHorizontal className="w-5 h-5" />
            </div>
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              Typing, Suggestion Bar &amp; Mode Settings
            </h2>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 border border-sky-200/80 text-sky-800 text-[11px] font-semibold shrink-0">
            <span>{openSections.typing_mode ? 'Hide' : 'Show'}</span>
            {openSections.typing_mode ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </div>
        </button>

        {openSections.typing_mode && (
          <div className="p-4 sm:p-6 border-t border-sky-100 bg-white/75">
            <div className="divide-y divide-slate-100">
          {[
            {
              label: 'Show Suggestion Bar',
              checked: settings.showSuggestionBar,
              onChange: (v: boolean) => updateSettings({ showSuggestionBar: v }),
            },
            {
              label: 'Auto-Hide Suggestion Tools While Typing',
              checked: settings.hideToolsWhileTyping,
              onChange: (v: boolean) => updateSettings({ hideToolsWhileTyping: v }),
            },
            {
              label: 'Key Press Popup Preview',
              checked: settings.keyPopupPreview,
              onChange: (v: boolean) => updateSettings({ keyPopupPreview: v }),
            },
            {
              label: 'Key Hints Text Show',
              checked: settings.keyHintsVisible !== false,
              onChange: (v: boolean) => updateSettings({ keyHintsVisible: v }),
            },
            {
              label: 'Haptic Vibration Feedback',
              checked: settings.hapticFeedback,
              onChange: (v: boolean) => updateSettings({ hapticFeedback: v }),
            },
            {
              label: 'Floating Keyboard Mode',
              checked: settings.floatingMode,
              onChange: (v: boolean) => updateSettings({ floatingMode: v }),
            },
            {
              label: 'Guess Missing Letters (English)',
              checked: settings.guessMissingLetters !== false,
              onChange: (v: boolean) => updateSettings({ guessMissingLetters: v }),
            },
            {
              label: 'Desk Bar Cursor Gesture',
              checked: Boolean(settings.deskBarCursorGestureEnabled),
              onChange: (v: boolean) => updateSettings({ deskBarCursorGestureEnabled: v }),
            },
            {
              label: 'Repeat Backspace',
              checked: ruleSettings.repeatBackspaceHold,
              onChange: (v: boolean) => updateRuleSettings({ repeatBackspaceHold: v }),
            },
            {
              label: 'Double tap Caps Lock',
              checked: ruleSettings.doubleTapShiftCapsLock,
              onChange: (v: boolean) => updateRuleSettings({ doubleTapShiftCapsLock: v }),
            },
          ].map((item) => (
            <div key={item.label} className="py-3 flex items-center justify-between gap-4">
              <div className="text-sm font-semibold text-slate-900">{item.label}</div>
              <button
                type="button"
                onClick={() => item.onChange(!item.checked)}
                className={`w-12 h-7 rounded-full p-1 transition-colors flex items-center shrink-0 ${
                  item.checked ? 'bg-teal-600 justify-end' : 'bg-slate-300 justify-start'
                }`}
              >
                <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
              </button>
            </div>
          ))}

          {/* Spacebar Swipe Settings */}
          <div className="py-3 space-y-2.5" data-testid="spacebar-short-swipe-settings">
            <div className="flex items-center justify-between gap-4">
              <div className="text-sm font-semibold text-slate-900">
                Spacebar short Press Swipe
              </div>
              <button
                type="button"
                onClick={() => {
                  const next = !(settings.spacebarSwipeEnabled ?? settings.spacebarCursorSwipe !== false);
                  updateSettings({ spacebarSwipeEnabled: next, spacebarCursorSwipe: next });
                }}
                className={`w-12 h-7 rounded-full p-1 transition-colors flex items-center shrink-0 ${
                  (settings.spacebarSwipeEnabled ?? settings.spacebarCursorSwipe !== false)
                    ? 'bg-teal-600 justify-end'
                    : 'bg-slate-300 justify-start'
                }`}
              >
                <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
              </button>
            </div>
            {(settings.spacebarSwipeEnabled ?? settings.spacebarCursorSwipe !== false) && (() => {
              const shortIsOther = isOtherSpacebarSwipeMode(settings.spacebarSwipeAction ?? 'cursor');
              const shortLeftLp = spacebarActionToLongPressAction(settings.spacebarSwipeLeftAction);
              const shortRightLp = spacebarActionToLongPressAction(settings.spacebarSwipeRightAction);
              return (
                <div className="space-y-2.5 pl-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-700">Function</span>
                    <div className="flex items-center gap-1.5">
                      {(
                        [
                          { id: 'cursor', label: 'Cursor Swipe' },
                          { id: 'other', label: 'Other Action' },
                        ] as const
                      ).map((opt) => {
                        const active = opt.id === 'other' ? shortIsOther : !shortIsOther;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            data-testid={`spacebar-short-mode-${opt.id}`}
                            onClick={() => {
                              if (opt.id === 'cursor') {
                                updateSettings({
                                  spacebarSwipeAction: 'cursor',
                                  spacebarSwipeLeftAction: 'cursor',
                                  spacebarSwipeRightAction: 'cursor',
                                });
                              } else {
                                updateSettings({
                                  spacebarSwipeAction: 'other',
                                  spacebarSwipeLeftAction:
                                    shortLeftLp === 'None' ? 'SWITCH_NEXT_LANG' : shortLeftLp,
                                  spacebarSwipeRightAction:
                                    shortRightLp === 'None' ? 'SWITCH_NEXT_LANG' : shortRightLp,
                                });
                              }
                            }}
                            className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                              active
                                ? 'border-teal-600 bg-teal-50 text-teal-800'
                                : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  {shortIsOther && (
                    <div
                      data-testid="spacebar-short-directions"
                      className="space-y-2 pl-2.5 border-l-2 border-teal-200"
                    >
                      {(
                        [
                          {
                            dir: 'left' as const,
                            label: '← Left Swipe',
                            value: shortLeftLp,
                            onChange: (act: typeof shortLeftLp) =>
                              updateSettings({ spacebarSwipeLeftAction: act }),
                          },
                          {
                            dir: 'right' as const,
                            label: 'Right Swipe →',
                            value: shortRightLp,
                            onChange: (act: typeof shortRightLp) =>
                              updateSettings({ spacebarSwipeRightAction: act }),
                          },
                        ]
                      ).map((row) => (
                        <div key={row.dir} className="grid grid-cols-[92px_minmax(0,1fr)] items-center gap-2">
                          <span className="text-xs font-semibold text-slate-700 whitespace-nowrap">
                            {row.label}
                          </span>
                          <ThematicLongPressActionPicker
                            value={row.value}
                            compact
                            testId={`spacebar-short-${row.dir}-picker`}
                            listTestId={`spacebar-short-${row.dir}-list`}
                            title={`Short Press ${row.dir === 'left' ? 'Left' : 'Right'} Swipe Action`}
                            onChange={row.onChange}
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })()}
          </div>

          {/* Spacebar Long Press Swipe Settings */}
          <div className="py-3 space-y-2.5" data-testid="spacebar-long-swipe-settings">
            <div className="flex items-center justify-between gap-4">
              <div className="text-sm font-semibold text-slate-900">
                Spacebar Long Press Swipe
              </div>
              <button
                type="button"
                onClick={() =>
                  updateSettings({
                    spacebarLongPressSwipeEnabled: !(settings.spacebarLongPressSwipeEnabled !== false),
                  })
                }
                className={`w-12 h-7 rounded-full p-1 transition-colors flex items-center shrink-0 ${
                  settings.spacebarLongPressSwipeEnabled !== false
                    ? 'bg-indigo-600 justify-end'
                    : 'bg-slate-300 justify-start'
                }`}
              >
                <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
              </button>
            </div>
            {settings.spacebarLongPressSwipeEnabled !== false && (() => {
              const longIsOther = isOtherSpacebarSwipeMode(
                settings.spacebarLongPressSwipeAction ?? 'other'
              );
              const longLeftLp = spacebarActionToLongPressAction(
                settings.spacebarLongPressSwipeLeftAction
              );
              const longRightLp = spacebarActionToLongPressAction(
                settings.spacebarLongPressSwipeRightAction
              );
              return (
                <div className="space-y-2.5 pl-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-700">Function</span>
                    <div className="flex items-center gap-1.5">
                      {(
                        [
                          { id: 'cursor', label: 'Cursor Swipe' },
                          { id: 'other', label: 'Other Action' },
                        ] as const
                      ).map((opt) => {
                        const active = opt.id === 'other' ? longIsOther : !longIsOther;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            data-testid={`spacebar-long-mode-${opt.id}`}
                            onClick={() => {
                              if (opt.id === 'cursor') {
                                updateSettings({
                                  spacebarLongPressSwipeAction: 'cursor',
                                  spacebarLongPressSwipeLeftAction: 'cursor',
                                  spacebarLongPressSwipeRightAction: 'cursor',
                                });
                              } else {
                                updateSettings({
                                  spacebarLongPressSwipeAction: 'other',
                                  spacebarLongPressSwipeLeftAction:
                                    longLeftLp === 'None' ? 'SWITCH_NEXT_LANG' : longLeftLp,
                                  spacebarLongPressSwipeRightAction:
                                    longRightLp === 'None' ? 'SWITCH_NEXT_LANG' : longRightLp,
                                });
                              }
                            }}
                            className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                              active
                                ? 'border-indigo-600 bg-indigo-50 text-indigo-800'
                                : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  {longIsOther && (
                    <div
                      data-testid="spacebar-long-directions"
                      className="space-y-2 pl-2.5 border-l-2 border-indigo-200"
                    >
                      {(
                        [
                          {
                            dir: 'left' as const,
                            label: '← Left Swipe',
                            value: longLeftLp,
                            onChange: (act: typeof longLeftLp) =>
                              updateSettings({ spacebarLongPressSwipeLeftAction: act }),
                          },
                          {
                            dir: 'right' as const,
                            label: 'Right Swipe →',
                            value: longRightLp,
                            onChange: (act: typeof longRightLp) =>
                              updateSettings({ spacebarLongPressSwipeRightAction: act }),
                          },
                        ]
                      ).map((row) => (
                        <div key={row.dir} className="grid grid-cols-[92px_minmax(0,1fr)] items-center gap-2">
                          <span className="text-xs font-semibold text-slate-700 whitespace-nowrap">
                            {row.label}
                          </span>
                          <ThematicLongPressActionPicker
                            value={row.value}
                            compact
                            testId={`spacebar-long-${row.dir}-picker`}
                            listTestId={`spacebar-long-${row.dir}-list`}
                            title={`Long Press ${row.dir === 'left' ? 'Left' : 'Right'} Swipe Action`}
                            onChange={row.onChange}
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })()}
          </div>

          {/* Voice Input Default Language */}
          <div className="py-3 flex flex-wrap items-center justify-between gap-4">
            <div className="text-sm font-semibold text-slate-900">Voice Input Language</div>
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => updateSettings({ voiceLang: 'bn-BD' })}
                className={`px-2 py-0.5 text-xs font-semibold rounded-lg transition-colors ${
                  settings.voiceLang === 'bn-BD' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                বাংলা (BN)
              </button>
              <button
                type="button"
                onClick={() => updateSettings({ voiceLang: 'en-US' })}
                className={`px-2 py-0.5 text-xs font-semibold rounded-lg transition-colors ${
                  settings.voiceLang === 'en-US' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                English (US)
              </button>
            </div>
          </div>

          {/* One Handed Mode */}
          <div className="py-3 flex flex-wrap items-center justify-between gap-4">
            <div className="text-sm font-semibold text-slate-900">One-Handed Mode</div>
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
              {(['off', 'left', 'right'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => updateSettings({ oneHandedMode: m })}
                  className={`px-2 py-0.5 text-xs font-semibold rounded-lg capitalize transition-colors ${
                    settings.oneHandedMode === m ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        </div>
          </div>
        )}
      </div>

      {/* Language & Layout Indicator */}
      <div
        data-testid="language-layout-indicator-section"
        className="bg-emerald-50/45 border border-emerald-200 rounded-2xl shadow-xs overflow-hidden transition-all"
      >
        <button
          type="button"
          data-testid="language-layout-indicator-toggle-section"
          onClick={() => toggleSection('language_layout_indicator')}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-emerald-50/90 to-white hover:bg-emerald-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <span
                className="w-3.5 h-3.5 rounded-full ring-2 ring-white shadow-sm"
                style={{
                  backgroundColor:
                    settings.showLayoutIndicator !== false ? '#fde047' : 'rgba(255,255,255,0.4)',
                }}
              />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900">
                Language &amp; Layout Indicator
              </h2>
              <p className="text-[11px] text-slate-600">
                বাংলা লেআউটে Spacebar-এর উপরের ডান কোনায় color point দেখান
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 border border-emerald-200/80 text-emerald-800 text-[11px] font-semibold shrink-0">
            <span>{openSections.language_layout_indicator ? 'Hide' : 'Show'}</span>
            {openSections.language_layout_indicator ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </div>
        </button>

        {openSections.language_layout_indicator && (
          <div className="p-4 sm:p-6 border-t border-emerald-100 bg-white/80 space-y-4">
            <label className="flex items-center justify-between gap-4 cursor-pointer">
              <div>
                <div className="text-sm font-semibold text-slate-900">
                  Show Indicator Dot on Spacebar
                </div>
                <div className="text-[11px] text-slate-500">
                  Default হিসেবে ON থাকবে এবং প্রতিটি বাংলা লেআউটের জন্য আলাদা রং বেছে নিতে পারবেন
                </div>
              </div>
              <input
                type="checkbox"
                data-testid="layout-indicator-enabled-checkbox"
                checked={settings.showLayoutIndicator !== false}
                onChange={(e) => updateSettings({ showLayoutIndicator: e.target.checked })}
                className="w-4 h-4 accent-emerald-600 rounded"
              />
            </label>

            <div
              className={`space-y-2.5 transition-opacity ${
                settings.showLayoutIndicator !== false ? 'opacity-100' : 'opacity-50 pointer-events-none'
              }`}
            >
              <div className="text-xs font-bold text-slate-700">
                Bengali Layout Indicator Colors
              </div>
              {state.layouts.filter(isBengaliIndicatorLayout).length === 0 ? (
                <div className="text-xs text-slate-500">কোনো বাংলা লেআউট পাওয়া যায়নি।</div>
              ) : (
                <div className="space-y-2">
                  {state.layouts.filter(isBengaliIndicatorLayout).map((lay) => {
                    const currentColor = resolveLayoutIndicatorColor(
                      lay,
                      settings.layoutIndicatorColors,
                      state.layouts
                    );
                    const setLayoutColor = (hex: string) => {
                      updateSettings({
                        layoutIndicatorColors: {
                          ...(settings.layoutIndicatorColors ?? {}),
                          [lay.id]: hex,
                        },
                      });
                    };
                    return (
                      <div
                        key={lay.id}
                        data-testid={`layout-indicator-row-${lay.id}`}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200/80 bg-emerald-50/40 px-3 py-2"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className="w-3 h-3 rounded-full ring-2 ring-white shadow-sm shrink-0"
                            style={{ backgroundColor: currentColor }}
                          />
                          <span className="text-xs font-bold text-slate-900 truncate">
                            {lay.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {LAYOUT_INDICATOR_COLOR_PALETTE.map((swatch) => {
                            const active =
                              currentColor.toLowerCase() === swatch.hex.toLowerCase();
                            return (
                              <button
                                key={swatch.hex}
                                type="button"
                                title={swatch.label}
                                aria-label={`${lay.name} ${swatch.label}`}
                                onClick={() => setLayoutColor(swatch.hex)}
                                className={`w-5 h-5 rounded-full transition-transform ${
                                  active
                                    ? 'ring-2 ring-slate-900 scale-110'
                                    : 'ring-1 ring-white hover:scale-105'
                                }`}
                                style={{ backgroundColor: swatch.hex }}
                              />
                            );
                          })}
                          <label
                            title="Custom Color"
                            className="w-6 h-6 rounded-lg border border-slate-300 bg-white overflow-hidden cursor-pointer flex items-center justify-center"
                          >
                            <input
                              type="color"
                              value={currentColor}
                              onChange={(e) => setLayoutColor(e.target.value)}
                              className="w-8 h-8 -m-1 cursor-pointer border-0 p-0"
                            />
                          </label>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Keyboard Show & Layout Switch Transitions + Transition Sounds */}
      <TransitionSettingsSection state={state} onUpdateState={onUpdateState} />

      {/* Suggestion Bar Icon Order & Emoji Font Engine */}
      <SuggestionBarOrderAndEmojiSection state={state} onUpdateState={onUpdateState} />

      {/* Extra Rows: Number Row & Text Editing Tools Row */}
      <ExtraRowsSettingsSection state={state} onUpdateState={onUpdateState} />

      {/* Keyboard Gesture (4-Direction Swipe Functions per Key) */}
      <KeyboardGestureSection state={state} onUpdateState={onUpdateState} />

      {/* Reset Studio Data */}
      <div className="bg-rose-50/45 border border-rose-200 rounded-2xl shadow-xs overflow-hidden transition-all">
        <button
          type="button"
          onClick={() => toggleSection('reset_studio')}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-rose-50/90 to-white hover:bg-rose-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-red-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <RotateCcw className="w-5 h-5" />
            </div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900">Reset TalGol Studio</h3>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 border border-rose-200/80 text-rose-800 text-[11px] font-semibold shrink-0">
            <span>{openSections.reset_studio ? 'Hide' : 'Show'}</span>
            {openSections.reset_studio ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </div>
        </button>

        {openSections.reset_studio && (
          <div className="p-4 sm:p-6 border-t border-rose-100 bg-white/75 flex items-center justify-between gap-4">
            <span className="text-xs font-medium text-slate-700">
              Restore default layouts, rules, themes &amp; sound settings
            </span>
            <button
              type="button"
              onClick={onResetAll}
              className="px-2 py-0.5 rounded-xl border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-semibold flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset All
            </button>
          </div>
        )}
      </div>

      {/* Existing Layout Selection Modal for Icon Style Default Layout */}
      {activeIconStyleTypeId && (() => {
        const meta =
          ICON_STYLE_DEFAULT_LAYOUT_ORDER.find((m) => m.typeId === activeIconStyleTypeId) ||
          ICON_STYLE_DEFAULT_LAYOUT_ORDER[0];
        const { option, layout: currentDefaultLayout } = resolveAssignedDefaultLayout(
          state.layouts,
          settings.defaultLayouts,
          activeIconStyleTypeId
        );
        return (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Select default layout for ${option.label}`}
            data-testid="icon-style-layout-picker"
            className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div className="max-w-lg w-full rounded-3xl bg-white/95 backdrop-blur-xl border border-indigo-200 shadow-2xl p-5 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${meta.gradientClass} text-white flex items-center justify-center shrink-0 shadow-md`}
                  >
                    <IconStyleSquircleGlyph typeId={activeIconStyleTypeId} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900 truncate">
                      Set Default {option.label} Layout
                    </h3>
                    <p className="text-xs font-semibold text-indigo-700 truncate">
                      Current: {currentDefaultLayout?.name || 'None'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Close layout picker"
                  onClick={() => setActiveIconStyleTypeId(null)}
                  className="min-w-[38px] min-h-[38px] rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="max-h-[58vh] overflow-y-auto space-y-2 pr-1">
                {state.layouts.map((lay) => {
                  const isCurrent = lay.id === currentDefaultLayout?.id;
                  const typeOpt = resolveLayoutTypeOption(lay);
                  return (
                    <div
                      key={lay.id}
                      className={`w-full text-left px-2 py-1.5 rounded-xl border-2 transition-all flex items-center justify-between gap-3 ${
                        isCurrent
                          ? `bg-gradient-to-r ${typeOpt.accentGradient} text-white border-white/85 shadow-md`
                          : `${typeOpt.cardThemeClass} text-slate-900 shadow-xs`
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          const { nextDefaults } = applyDefaultLayoutAssignment(
                            settings.defaultLayouts,
                            lay.id,
                            activeIconStyleTypeId
                          );
                          updateSettings({ defaultLayouts: nextDefaults });
                          setActiveIconStyleTypeId(null);
                        }}
                        className="min-w-0 flex-1 text-left cursor-pointer"
                      >
                        <div className="text-sm font-extrabold truncate">{lay.name}</div>
                        <div className="mt-0.5 flex items-center gap-1.5 flex-wrap">
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-lg border ${
                              isCurrent
                                ? 'bg-white/20 text-white border-white/40'
                                : typeOpt.badgeClass
                            }`}
                          >
                            {typeOpt.label}
                          </span>
                          <span
                            className={`text-[11px] font-semibold ${
                              isCurrent ? 'text-white/90' : 'text-slate-600'
                            }`}
                          >
                            {lay.languageTag === 'bn' ? 'বাংলা' : 'English'}
                          </span>
                        </div>
                      </button>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          data-testid={`modal-delete-layout-${lay.id}`}
                          aria-label={`Delete ${lay.name}`}
                          title={`Delete "${lay.name}" layout`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setPendingDeleteLayout(lay);
                          }}
                          disabled={state.layouts.length <= 1}
                          className={`p-1.5 rounded-lg transition-colors ${
                            isCurrent
                              ? 'text-white/80 hover:text-white hover:bg-white/20'
                              : 'text-rose-500 hover:text-rose-700 hover:bg-rose-100/80'
                          } ${state.layouts.length <= 1 ? 'opacity-40 cursor-not-allowed' : ''}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>

                        {isCurrent && <CheckCircle2 className="w-5 h-5 shrink-0 text-amber-200" />}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        );
      })()}

      {/* Delete Confirmation Modal */}
      {pendingDeleteLayout && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Confirm Delete Layout"
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
        >
          <div className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl border border-rose-100 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-base font-black text-rose-950">Delete Layout?</h4>
                <p className="text-xs text-slate-500">
                  Are you sure you want to delete this layout?
                </p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-rose-50/70 border border-rose-100 text-xs font-semibold text-rose-900 break-all">
              {pendingDeleteLayout.name}
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setPendingDeleteLayout(null)}
                className="px-2 py-0.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 text-xs font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleConfirmDeleteLayout(pendingDeleteLayout)}
                className="px-2 py-0.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors shadow-xs"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notice */}
      {notice && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-xl text-xs font-bold shadow-lg transition-all ${
            notice.type === 'ok'
              ? 'bg-emerald-600 text-white'
              : 'bg-rose-600 text-white'
          }`}
        >
          {notice.text}
        </div>
      )}
    </div>
  );
};
