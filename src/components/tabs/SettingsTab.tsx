import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  LayoutGrid,
  Plus,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { ChangeToRule, KeyCombinationRule, KeyboardLayout, LayoutCategory, TalGolState } from '../../types/keyboard';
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
  | 'key_rules'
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
    key_rules: false,
    reset_studio: false,
  });

  const toggleSection = (id: SettingsSectionId) => {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const [iconStyleFilter, setIconStyleFilter] = useState<IconStyleLayoutFilterGroup>('all');
  const [activeIconStyleTypeId, setActiveIconStyleTypeId] =
    useState<DefaultLayoutTypeId | null>(null);

  const [selectedLayoutId, setSelectedLayoutId] = useState<string>(
    activePreviewLayoutId || settings.defaultLayouts.main
  );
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
    if (selectedLayoutId === target.id) {
      setSelectedLayoutId(result.nextEditingId);
    }
    setPendingDeleteLayout(null);
    showNotice('ok', `"${target.name}" লেআউট ডিলিট করা হয়েছে`);
  };

  const [inputTokens, setInputTokens] = useState<string[]>(['', '']);
  const [outputValue, setOutputValue] = useState('');
  const [changeFrom, setChangeFrom] = useState('');
  const [changeTo, setChangeTo] = useState('');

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

  const layoutRules = state.rules.filter((r) => r.layoutId === selectedLayoutId);
  const changeToRules = state.changeToRules ?? [];

  const handleAddRule = () => {
    const cleaned = inputTokens.map((t) => t).filter((t) => t.length > 0);
    if (cleaned.length < 2 || !outputValue) return;
    const newRule: KeyCombinationRule = {
      id: `rule-${Date.now()}`,
      layoutId: selectedLayoutId,
      inputs: cleaned,
      output: outputValue,
      enabled: true,
    };
    onUpdateState((prev) => ({
      ...prev,
      rules: [newRule, ...prev.rules],
    }));
    setInputTokens(['', '']);
    setOutputValue('');
  };

  const toggleRule = (id: string) => {
    onUpdateState((prev) => ({
      ...prev,
      rules: prev.rules.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r)),
    }));
  };

  const deleteRule = (id: string) => {
    onUpdateState((prev) => ({
      ...prev,
      rules: prev.rules.filter((r) => r.id !== id),
    }));
  };

  const handleAddChangeToRule = () => {
    const f = changeFrom.trim();
    const t = changeTo.trim();
    if (!f || !t) return;
    const item: ChangeToRule = {
      id: `cto-${Date.now()}`,
      from: f,
      to: t,
      enabled: true,
    };
    onUpdateState((prev) => ({
      ...prev,
      changeToRules: [item, ...(prev.changeToRules ?? [])],
    }));
    setChangeFrom('');
    setChangeTo('');
  };

  const toggleChangeToRule = (id: string) => {
    onUpdateState((prev) => ({
      ...prev,
      changeToRules: (prev.changeToRules ?? []).map((r) =>
        r.id === id ? { ...r, enabled: !r.enabled } : r
      ),
    }));
  };

  const deleteChangeToRule = (id: string) => {
    onUpdateState((prev) => ({
      ...prev,
      changeToRules: (prev.changeToRules ?? []).filter((r) => r.id !== id),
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
              const shortMode = settings.spacebarSwipeAction ?? 'cursor';
              const shortLeft = settings.spacebarSwipeLeftAction ?? shortMode;
              const shortRight = settings.spacebarSwipeRightAction ?? shortMode;
              return (
                <div className="space-y-2.5 pl-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-700">Function</span>
                    <div className="flex items-center gap-1.5">
                      {(
                        [
                          { id: 'cursor', label: 'Cursor Swipe' },
                          { id: 'change_language', label: 'Change Language' },
                        ] as const
                      ).map((opt) => (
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
                              const bothCursor = shortLeft === 'cursor' && shortRight === 'cursor';
                              updateSettings({
                                spacebarSwipeAction: 'change_language',
                                spacebarSwipeLeftAction: bothCursor ? 'change_language' : shortLeft,
                                spacebarSwipeRightAction: bothCursor ? 'change_language' : shortRight,
                              });
                            }
                          }}
                          className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                            shortMode === opt.id
                              ? 'border-teal-600 bg-teal-50 text-teal-800'
                              : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  {shortMode !== 'cursor' && (
                    <div
                      data-testid="spacebar-short-directions"
                      className="space-y-2 pl-2 border-l-2 border-teal-200"
                    >
                      {(
                        [
                          {
                            dir: 'left' as const,
                            value: shortLeft,
                            onSelect: (id: 'cursor' | 'change_language') =>
                              updateSettings({ spacebarSwipeLeftAction: id }),
                          },
                          {
                            dir: 'right' as const,
                            value: shortRight,
                            onSelect: (id: 'cursor' | 'change_language') =>
                              updateSettings({ spacebarSwipeRightAction: id }),
                          },
                        ]
                      ).map((row) => (
                        <div key={row.dir} className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-slate-700 min-w-[76px]">
                            {row.dir === 'left' ? '← Left Swipe' : 'Right Swipe →'}
                          </span>
                          <div className="flex items-center gap-1.5">
                            {(
                              [
                                { id: 'change_language', label: 'Change Language' },
                                { id: 'cursor', label: 'Cursor Swipe' },
                              ] as const
                            ).map((opt) => (
                              <button
                                key={opt.id}
                                type="button"
                                data-testid={`spacebar-short-${row.dir}-${opt.id}`}
                                onClick={() => row.onSelect(opt.id)}
                                className={`px-2 py-0.5 rounded-lg text-xs font-semibold border transition-colors ${
                                  row.value === opt.id
                                    ? 'border-teal-600 bg-teal-50 text-teal-800'
                                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                                }`}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>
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
              const longMode = settings.spacebarLongPressSwipeAction ?? 'change_language';
              const longLeft = settings.spacebarLongPressSwipeLeftAction ?? longMode;
              const longRight = settings.spacebarLongPressSwipeRightAction ?? longMode;
              return (
                <div className="space-y-2.5 pl-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-700">Function</span>
                    <div className="flex items-center gap-1.5">
                      {(
                        [
                          { id: 'cursor', label: 'Cursor Swipe' },
                          { id: 'change_language', label: 'Change Language' },
                        ] as const
                      ).map((opt) => (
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
                              const bothCursor = longLeft === 'cursor' && longRight === 'cursor';
                              updateSettings({
                                spacebarLongPressSwipeAction: 'change_language',
                                spacebarLongPressSwipeLeftAction: bothCursor ? 'change_language' : longLeft,
                                spacebarLongPressSwipeRightAction: bothCursor ? 'change_language' : longRight,
                              });
                            }
                          }}
                          className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                            longMode === opt.id
                              ? 'border-indigo-600 bg-indigo-50 text-indigo-800'
                              : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  {longMode !== 'cursor' && (
                    <div
                      data-testid="spacebar-long-directions"
                      className="space-y-2 pl-2 border-l-2 border-indigo-200"
                    >
                      {(
                        [
                          {
                            dir: 'left' as const,
                            value: longLeft,
                            onSelect: (id: 'cursor' | 'change_language') =>
                              updateSettings({ spacebarLongPressSwipeLeftAction: id }),
                          },
                          {
                            dir: 'right' as const,
                            value: longRight,
                            onSelect: (id: 'cursor' | 'change_language') =>
                              updateSettings({ spacebarLongPressSwipeRightAction: id }),
                          },
                        ]
                      ).map((row) => (
                        <div key={row.dir} className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-slate-700 min-w-[76px]">
                            {row.dir === 'left' ? '← Left Swipe' : 'Right Swipe →'}
                          </span>
                          <div className="flex items-center gap-1.5">
                            {(
                              [
                                { id: 'change_language', label: 'Change Language' },
                                { id: 'cursor', label: 'Cursor Swipe' },
                              ] as const
                            ).map((opt) => (
                              <button
                                key={opt.id}
                                type="button"
                                data-testid={`spacebar-long-${row.dir}-${opt.id}`}
                                onClick={() => row.onSelect(opt.id)}
                                className={`px-2 py-0.5 rounded-lg text-xs font-semibold border transition-colors ${
                                  row.value === opt.id
                                    ? 'border-indigo-600 bg-indigo-50 text-indigo-800'
                                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                                }`}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>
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

      {/* Multi-Character Combination Rules Engine (Per-Layout) moved from Key Rules Tab */}
      <div className="bg-amber-50/45 border border-amber-200 rounded-2xl shadow-xs overflow-hidden transition-all">
        <button
          type="button"
          onClick={() => toggleSection('key_rules')}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-amber-50/90 to-white hover:bg-amber-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-sm sm:text-base font-bold text-slate-900">
                Key Combination Rules (Per Layout)
              </h2>
              <span className="px-2 py-0.5 rounded-lg bg-amber-100 text-amber-800 text-[10px] font-bold">
                {layoutRules.length + changeToRules.length} rules
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 border border-amber-200/80 text-amber-800 text-[11px] font-semibold shrink-0">
            <span>{openSections.key_rules ? 'Hide' : 'Show'}</span>
            {openSections.key_rules ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </div>
        </button>

        {openSections.key_rules && (
          <div className="p-4 sm:p-6 border-t border-amber-100 bg-white/75 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-semibold text-slate-700">Target Layout</span>
              <select
                value={selectedLayoutId}
                onChange={(e) => setSelectedLayoutId(e.target.value)}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-900 focus:outline-none focus:border-teal-600"
              >
                {state.layouts.map((lay) => (
                  <option key={lay.id} value={lay.id}>
                    Layout: {lay.name}
                  </option>
                ))}
              </select>
            </div>

        {/* Rule Builder */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
          <div className="text-xs font-semibold text-slate-700">
            Create New Sequence Rule for {state.layouts.find((l) => l.id === selectedLayoutId)?.name}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {inputTokens.map((tok, idx) => (
              <React.Fragment key={idx}>
                <div className="flex items-center gap-1">
                  <input
                    type="text"
                    value={tok}
                    onChange={(e) => {
                      const next = [...inputTokens];
                      next[idx] = e.target.value;
                      setInputTokens(next);
                    }}
                    placeholder={`Key ${idx + 1}`}
                    className="w-20 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-sm text-center font-semibold focus:outline-none focus:border-teal-600"
                  />
                  {inputTokens.length > 2 && (
                    <button
                      type="button"
                      onClick={() => setInputTokens(inputTokens.filter((_, i) => i !== idx))}
                      className="text-slate-400 hover:text-rose-600 text-xs px-1"
                      title="Remove key slot"
                    >
                      ×
                    </button>
                  )}
                </div>
                {idx < inputTokens.length - 1 && (
                  <span className="text-slate-400 font-bold">+</span>
                )}
              </React.Fragment>
            ))}

            <button
              type="button"
              onClick={() => setInputTokens([...inputTokens, ''])}
              className="px-1.5 py-0.5 rounded-xl border border-dashed border-slate-300 text-xs font-medium text-slate-600 hover:border-teal-600 hover:text-teal-700"
            >
              + Key
            </button>

            <ArrowRight className="w-4 h-4 text-slate-400 mx-1" />

            <input
              type="text"
              value={outputValue}
              onChange={(e) => setOutputValue(e.target.value)}
              placeholder="Output word / conjunct / sentence"
              className="flex-1 min-w-[180px] rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold focus:outline-none focus:border-teal-600"
            />

            <button
              type="button"
              onClick={handleAddRule}
              className="px-2 py-0.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              Add Rule
            </button>
          </div>
        </div>

        {/* Rules List */}
        {layoutRules.length === 0 ? (
          <div className="text-center py-8 border border-dashed border-slate-200 rounded-2xl text-xs text-slate-500">
            No combination rules configured for this layout yet. Add a 2+ key rule above.
          </div>
        ) : (
          <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden">
            {layoutRules.map((rule) => (
              <div
                key={rule.id}
                className="px-4 py-3 bg-white flex flex-wrap items-center justify-between gap-3 hover:bg-slate-50/70"
              >
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="font-semibold text-slate-800 bg-slate-100 px-2.5 py-1 rounded-lg">
                    {rule.inputs.join(' + ')}
                  </span>
                  <span className="text-slate-400 font-bold">=</span>
                  <span className="font-bold text-teal-800 bg-teal-50 px-2.5 py-1 rounded-lg">
                    {rule.output}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleRule(rule.id)}
                    className={`px-1.5 py-1 rounded-lg text-xs font-semibold ${
                      rule.enabled
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {rule.enabled ? 'Active' : 'Paused'}
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteRule(rule.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                    title="Delete rule"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Change To Rule Section inside Key Combination Rules */}
        <div className="pt-4 border-t border-slate-100 space-y-3">
          <h3 className="text-sm font-bold text-slate-900">
            Change To Rule
          </h3>

          <div className="bg-indigo-50/50 border border-indigo-200/80 rounded-2xl p-3.5 flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={changeFrom}
              onChange={(e) => setChangeFrom(e.target.value)}
              placeholder="From"
              className="flex-1 min-w-[140px] rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold focus:outline-none focus:border-indigo-600"
            />
            <ArrowRight className="w-4 h-4 text-indigo-500 shrink-0" />
            <input
              type="text"
              value={changeTo}
              onChange={(e) => setChangeTo(e.target.value)}
              placeholder="To"
              className="flex-1 min-w-[140px] rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold focus:outline-none focus:border-indigo-600"
            />
            <button
              type="button"
              onClick={handleAddChangeToRule}
              className="px-2 py-0.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Change Rule
            </button>
          </div>

          {changeToRules.length > 0 && (
            <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden">
              {changeToRules.map((cr) => (
                <div
                  key={cr.id}
                  className="px-4 py-2.5 bg-white flex flex-wrap items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold bg-slate-100 text-slate-800 px-2.5 py-1 rounded-lg">
                      {cr.from}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                    <span className="font-bold bg-indigo-50 text-indigo-800 px-2.5 py-1 rounded-lg">
                      {cr.to}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => toggleChangeToRule(cr.id)}
                      className={`px-1.5 py-1 rounded-lg text-[11px] font-semibold ${
                        cr.enabled ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {cr.enabled ? 'Active' : 'Paused'}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteChangeToRule(cr.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                      title="Delete Change To rule"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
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
