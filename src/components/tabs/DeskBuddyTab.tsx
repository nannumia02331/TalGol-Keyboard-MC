import React, { memo, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Eye,
  Keyboard,
  Mic,
  Play,
  Plus,
  Shirt,
  Sliders,
  Smile,
  Sparkles,
  Trash2,
  UserCheck,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AiVoiceHubPanel } from './AiVoiceHubPanel';
import { getProviderChainStatusText, getVoiceEngineMeta, mergeAiVoiceHubConfig } from '../../utils/aiVoiceHub';
import {
  DEFAULT_SUGGESTION_BAR_CONFIG,
} from '../../data/defaultData';
import {
  DeskBuddyAccessory,
  DeskBuddyAction,
  DeskBuddyGlassesStyle,
  DeskBuddyId,
  DeskBuddyOutfit,
  DeskBuddyPlacement,
  DeskBuddyPosition,
  DeskBuddySlotConfig,
  SuggestionBarConfig,
  TalGolState,
} from '../../types/keyboard';
import {
  BuddyFunctionalReaction,
  BuddyIdleSubState,
  DESK_BUDDY_CATALOG,
  DESK_BUDDY_EXTRA_ACTIVITIES,
  DeskBuddyRenderer,
  isWideGamerBuddy,
  normalizeBuddyId,
} from '../DeskBuddyRenderer';

interface DeskBuddyTabProps {
  state: TalGolState;
  onUpdateState: (updater: (prev: TalGolState) => TalGolState) => void;
}

type DeskBuddySectionId =
  | 'slots'
  | 'simulator'
  | 'character'
  | 'customization'
  | 'activities'
  | 'settings'
  | 'placement';

const OUTFIT_OPTIONS: Array<{ id: DeskBuddyOutfit; label: string }> = [
  { id: 'none', label: 'ডিফল্ট পোশাক' },
  { id: 'hoodie', label: 'হুডি (Hoodie)' },
  { id: 'sweater', label: 'সোয়েটার' },
  { id: 'cape', label: 'সুপার কেপ' },
  { id: 'scarf', label: 'উষ্ণ মাফলার' },
  { id: 'bowtie', label: 'বো-টাই (Bowtie)' },
  { id: 'vest', label: 'স্টাইলিশ ভেস্ট' },
  { id: 'kimono', label: 'কিমোনো' },
];

const HAT_OPTIONS: Array<{ id: DeskBuddyAccessory; label: string }> = [
  { id: 'none', label: 'কোনো টুপি নয়' },
  { id: 'cap', label: 'স্পোর্টস ক্যাপ' },
  { id: 'crown', label: 'সোনার মুকুট' },
  { id: 'wizard_hat', label: 'জাদুকরী টুপি' },
  { id: 'santa_hat', label: 'সান্তা হ্যাট' },
  { id: 'beret', label: 'ফরাসি বেরেট' },
  { id: 'bunny_ears', label: 'খরগোশ কান' },
  { id: 'halo', label: 'স্বর্গীয় বলয় (Halo)' },
];

const GLASSES_OPTIONS: Array<{ id: DeskBuddyGlassesStyle; label: string }> = [
  { id: 'cool_shades', label: 'কুল সানগ্লাস (Cool Shades)' },
  { id: 'reading_glasses', label: 'রাউন্ড রিডিং গ্লাস' },
  { id: 'star_glasses', label: 'স্টার সানগ্লাস' },
];

const DEFAULT_OPEN_SECTIONS: Record<DeskBuddySectionId, boolean> = {
  slots: false,
  simulator: false,
  character: false,
  customization: false,
  activities: false,
  settings: false,
  placement: false,
};

export const DeskBuddyTab: React.FC<DeskBuddyTabProps> = memo(({ state, onUpdateState }) => {
  const sugCfg: SuggestionBarConfig = {
    ...DEFAULT_SUGGESTION_BAR_CONFIG,
    ...(state.effect.suggestionBarConfig ?? {}),
  };

  const buddyEnabled = sugCfg.buddyEnabled !== false;
  const currentSlots: DeskBuddySlotConfig[] =
    sugCfg.buddySlots && sugCfg.buddySlots.length > 0
      ? sugCfg.buddySlots
      : [
          {
            id: (sugCfg.buddy as DeskBuddyId) || 'talgol_photo_boy',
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

  const [activeSlotIdx, setActiveSlotIdx] = useState<number>(0);
  const [testTyping, setTestTyping] = useState<boolean>(true);
  const [testZone, setTestZone] = useState<'left' | 'center' | 'right'>('center');
  const [testTypingXPct, setTestTypingXPct] = useState<number>(50);
  const [testReaction, setTestReaction] = useState<BuddyFunctionalReaction>('none');
  const [testIdle, setTestIdle] = useState<BuddyIdleSubState>('calm');
  const [previewActivity, setPreviewActivity] = useState<DeskBuddyAction>('idle');
  const [activitySearch, setActivitySearch] = useState<string>('');
  const [showAiVoiceHub, setShowAiVoiceHub] = useState<boolean>(false);
  const [openSections, setOpenSections] = useState<Record<DeskBuddySectionId, boolean>>(
    DEFAULT_OPEN_SECTIONS
  );

  const toggleSection = (id: DeskBuddySectionId) => {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const setAllSections = (open: boolean) => {
    setOpenSections({
      slots: open,
      simulator: open,
      character: open,
      customization: open,
      activities: open,
      settings: open,
      placement: open,
    });
  };

  const selectedSlot = currentSlots[Math.min(activeSlotIdx, currentSlots.length - 1)] ?? currentSlots[0];
  const selectedSlotIsWide = isWideGamerBuddy(normalizeBuddyId(selectedSlot.id));

  const updateSugCfg = (patch: Partial<SuggestionBarConfig>) => {
    onUpdateState((prev) => ({
      ...prev,
      effect: {
        ...prev.effect,
        suggestionBarConfig: {
          ...DEFAULT_SUGGESTION_BAR_CONFIG,
          ...(prev.effect.suggestionBarConfig ?? {}),
          ...patch,
        },
      },
    }));
  };

  const updateSlots = (newSlots: DeskBuddySlotConfig[]) => {
    updateSugCfg({
      buddySlots: newSlots,
      buddyCount: Math.min(3, Math.max(1, newSlots.length)) as 1 | 2 | 3,
      buddy: newSlots[0]?.id ?? 'talgol_photo_boy',
    });
  };

  const handleUpdateActiveSlot = (patch: Partial<DeskBuddySlotConfig>) => {
    const updated = currentSlots.map((slot, idx) =>
      idx === activeSlotIdx ? { ...slot, ...patch } : slot
    );
    updateSlots(updated);
  };

  const handleAddSlot = () => {
    if (currentSlots.length >= 3) return;
    const availableBuddies: DeskBuddyId[] = [
      'gamer_boy_rgb',
      'gamer_girl_rgb',
      'gamer_cat_rgb',
      'talgol_photo_boy',
      'talgol_3d_boy',
    ];
    const usedIds = currentSlots.map((s) => normalizeBuddyId(s.id));
    const nextId =
      availableBuddies.find((id) => !usedIds.includes(normalizeBuddyId(id))) || 'gamer_girl_rgb';
    const catalogItem = DESK_BUDDY_CATALOG.find((c) => c.id === nextId);

    const newSlot: DeskBuddySlotConfig = {
      id: nextId,
      enabled: true,
      outfit: 'none',
      outfitColor: catalogItem?.defaultOutfitColor || '#7C3AED',
      primaryColor: catalogItem?.defaultPrimaryColor || '#38BDF8',
      hatEnabled: false,
      hat: 'cap',
      hatColor: '#F59E0B',
      glassesEnabled: Boolean(catalogItem?.defaultHasSunglasses),
      glassesStyle: 'cool_shades',
      glassesColor: '#0F172A',
      extraAccessory: 'none',
      animationPreset: 'auto_smart',
    };
    const nextList = [...currentSlots, newSlot];
    updateSlots(nextList);
    setActiveSlotIdx(nextList.length - 1);
  };

  const handleRemoveSlot = (index: number) => {
    if (currentSlots.length <= 1) return;
    const nextList = currentSlots.filter((_, idx) => idx !== index);
    updateSlots(nextList);
    if (activeSlotIdx >= nextList.length) {
      setActiveSlotIdx(nextList.length - 1);
    }
  };

  const handleToggleSlotEnabled = (index: number) => {
    const nextList = currentSlots.map((s, idx) =>
      idx === index ? { ...s, enabled: !(s.enabled !== false) } : s
    );
    updateSlots(nextList);
  };

  // Extra activities multi-selection
  const selectedActivities: DeskBuddyAction[] = sugCfg.buddySelectedActivities ?? [
    'magic',
    'scatter_flowers',
    'sing_song',
    'dance',
    'heart_hands',
    'mouth_bubbles',
    'butterflies',
    'rainbow',
    'confetti',
    'laugh',
    'offer_rose',
    'welcome_wave',
  ];

  const handleToggleActivity = (actId: DeskBuddyAction) => {
    const isPresent = selectedActivities.includes(actId);
    const updated = isPresent
      ? selectedActivities.filter((id) => id !== actId)
      : [...selectedActivities, actId];
    updateSugCfg({ buddySelectedActivities: updated });
  };

  const handleSelectAllActivities = () => {
    updateSugCfg({
      buddySelectedActivities: DESK_BUDDY_EXTRA_ACTIVITIES.map((a) => a.id),
    });
  };

  const handleClearActivities = () => {
    updateSugCfg({
      buddySelectedActivities: [],
    });
  };

  const handleTriggerTestReaction = (r: BuddyFunctionalReaction) => {
    setTestReaction(r);
    setPreviewActivity('idle');
    window.setTimeout(() => setTestReaction('none'), 1200);
  };

  const handleTriggerPreviewActivity = (act: DeskBuddyAction) => {
    setPreviewActivity(act);
    setTestReaction('none');
    window.setTimeout(() => setPreviewActivity('idle'), 3500);
  };

  const filteredActivities = DESK_BUDDY_EXTRA_ACTIVITIES.filter((item) =>
    activitySearch.trim()
      ? item.bnLabel.toLowerCase().includes(activitySearch.toLowerCase()) ||
        item.id.toLowerCase().includes(activitySearch.toLowerCase())
      : true
  );

  const renderSectionToggle = (sectionId: DeskBuddySectionId, accentClass = 'border-slate-200 text-slate-700') => {
    const isOpen = openSections[sectionId];
    return (
      <span
        className={`flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/85 border ${accentClass} text-[11px] font-semibold shrink-0`}
      >
        <span>{isOpen ? 'Hide' : 'Show'}</span>
        {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
      </span>
    );
  };

  const hubCfg = mergeAiVoiceHubConfig(state.settings.aiVoiceHub);
  const hubEngine = getVoiceEngineMeta(hubCfg.voiceEngine);
  const hubActionStatus = getProviderChainStatusText(hubCfg.actionProviders);
  const hubVoiceStatus = getProviderChainStatusText(hubCfg.voiceProviders);

  if (showAiVoiceHub) {
    return (
      <div className="pb-12">
        <AiVoiceHubPanel
          state={state}
          onUpdateState={onUpdateState}
          onBack={() => setShowAiVoiceHub(false)}
        />
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-12">
      {/* 1. Header & Master Enable Switch */}
      <div className="bg-cyan-50/45 border border-cyan-200 rounded-3xl p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white flex items-center justify-center shrink-0 shadow-md">
              <Smile className="w-6 h-6" />
            </div>
            <div className="flex items-center">
              <h1 className="text-lg font-bold text-slate-900">Desk Buddy Studio</h1>
            </div>
          </div>

          <div className="flex items-center gap-3 self-end sm:self-center">
            <span className="text-xs font-bold text-slate-700">
              {buddyEnabled ? 'ডেস্ক বাডি সক্রিয়' : 'ডেস্ক বাডি বন্ধ'}
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={buddyEnabled}
              onClick={() => updateSugCfg({ buddyEnabled: !buddyEnabled })}
              className={`relative inline-flex h-8 w-14 shrink-0 items-center rounded-full transition-colors focus:outline-none ${
                buddyEnabled ? 'bg-cyan-500' : 'bg-slate-300'
              }`}
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-white shadow-md transition-transform ${
                  buddyEnabled ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Quick Expand All / Collapse All Bar */}
        <div className="flex flex-wrap items-center justify-end gap-2 pt-3 border-t border-cyan-200/70">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAllSections(true)}
              className="px-1.5 py-1 rounded-lg bg-white border border-cyan-200 hover:bg-cyan-50 text-cyan-800 text-[11px] font-bold transition-colors"
            >
              সব সেকশন Show করুন
            </button>
            <button
              type="button"
              onClick={() => setAllSections(false)}
              className="px-1.5 py-1 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-[11px] font-bold transition-colors"
            >
              সব Hide করুন
            </button>
          </div>
        </div>
      </div>

      {/* 1B. AI & Voice Hub Entry Card */}
      <button
        type="button"
        data-testid="open-ai-voice-hub-btn"
        onClick={() => setShowAiVoiceHub(true)}
        className="w-full rounded-[26px] bg-[#EDF3F8] hover:bg-[#E5EEF6] border border-sky-200/90 p-4 sm:p-5 flex items-center gap-4 text-left shadow-xs transition-all group"
      >
        <div className="w-12 h-12 rounded-[16px] bg-gradient-to-br from-[#0EA5E9] to-[#0D9488] text-white flex items-center justify-center shrink-0 shadow-[0_6px_16px_rgba(14,165,233,0.3)]">
          <Mic className="w-6 h-6" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-[16px] font-bold text-slate-900">এআই ও ভয়েস হাব</h2>
            {hubCfg.smartFormatting && (
              <span className="px-2 py-0.5 rounded-full bg-violet-100 text-violet-700 text-[10px] font-bold">
                স্মার্ট ফরম্যাট চালু
              </span>
            )}
          </div>
          <p className="text-[12px] text-slate-600 mt-0.5 truncate">
            {hubEngine.shortLabel} · অ্যাকশন: {hubActionStatus.label} · ভয়েস: {hubVoiceStatus.label}
          </p>
        </div>
        <span className="w-9 h-9 rounded-full bg-white shadow-xs border border-white flex items-center justify-center text-slate-500 group-hover:text-sky-600 shrink-0 transition-colors">
          <ChevronRight className="w-5 h-5" />
        </span>
      </button>

      {/* 2. Interactive 3-Buddy Slots Section */}
      <div className="bg-sky-50/45 border border-sky-200 rounded-2xl shadow-xs overflow-hidden">
        <button
          type="button"
          aria-expanded={openSections.slots}
          onClick={() => toggleSection('slots')}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-sky-50/90 to-white hover:bg-sky-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-sky-600 text-white flex items-center justify-center shrink-0 shadow-xs">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Buddy Slots ({currentSlots.length}/3)
              </h2>
            </div>
          </div>
          {renderSectionToggle('slots', 'border-sky-200 text-sky-800')}
        </button>

        {openSections.slots && (
          <div className="p-4 sm:p-5 border-t border-sky-100 bg-white/75 space-y-4">
            {currentSlots.length < 3 && (
              <div className="flex items-center justify-end">
                <button
                  type="button"
                  onClick={handleAddSlot}
                  className="px-2 py-0.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all active:scale-95 shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Buddy Slot ({currentSlots.length}/3)</span>
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {currentSlots.map((slot, index) => {
                const normId = normalizeBuddyId(slot.id);
                const catalogItem = DESK_BUDDY_CATALOG.find((c) => c.id === normId);
                const isSelected = activeSlotIdx === index;
                const isSlotOn = slot.enabled !== false;

                return (
                  <div
                    key={`slot-${index}`}
                    onClick={() => setActiveSlotIdx(index)}
                    className={`relative rounded-2xl p-3 border-2 transition-all cursor-pointer ${
                      isSelected
                        ? 'border-cyan-500 bg-cyan-50/40 shadow-sm'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-bold text-slate-700 flex items-center gap-1">
                        <span className="w-5 h-5 rounded-full bg-slate-900 text-white text-[10px] flex items-center justify-center font-bold">
                          {index + 1}
                        </span>
                        <span>Slot {index + 1}</span>
                      </span>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleSlotEnabled(index);
                          }}
                          className={`px-2 py-0.5 rounded-lg text-[10px] font-bold transition-colors ${
                            isSlotOn
                              ? 'bg-emerald-500 text-white'
                              : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                          }`}
                          title={isSlotOn ? 'Slot Active' : 'Slot Off'}
                        >
                          {isSlotOn ? 'ON' : 'OFF'}
                        </button>

                        {currentSlots.length > 1 && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRemoveSlot(index);
                            }}
                            className="p-1 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-colors"
                            title="Remove slot"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-16 h-14 rounded-xl bg-slate-900/5 flex items-center justify-center shrink-0 border border-slate-200/80 overflow-hidden">
                        <DeskBuddyRenderer
                          buddyId={slot.id}
                          sizePx={40}
                          primaryColor={slot.primaryColor}
                          outfit={slot.outfit}
                          outfitColor={slot.outfitColor}
                          hatEnabled={slot.hatEnabled}
                          hat={slot.hat}
                          hatColor={slot.hatColor}
                          glassesEnabled={slot.glassesEnabled}
                          glassesStyle={slot.glassesStyle}
                          glassesColor={slot.glassesColor}
                          isTyping={testTyping}
                          typingSpeedCps={3.5}
                          typingZone={testZone}
                          typingXPct={testTypingXPct}
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-slate-900 truncate">
                          {catalogItem?.bnTitle ?? 'Desk Buddy'}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* 3. Live Interactive Preview Simulator Section */}
      <div className="bg-slate-50/70 border border-cyan-200 rounded-2xl shadow-xs overflow-hidden">
        <button
          type="button"
          aria-expanded={openSections.simulator}
          onClick={() => toggleSection('simulator')}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-cyan-50/90 to-white hover:bg-cyan-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-slate-900 text-cyan-300 flex items-center justify-center shrink-0 shadow-xs">
              <Eye className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Live Interactive Simulator (Slot {activeSlotIdx + 1})
              </h2>
            </div>
          </div>
          {renderSectionToggle('simulator', 'border-cyan-200 text-cyan-800')}
        </button>

        {openSections.simulator && (
          <div className="p-4 sm:p-5 border-t border-cyan-100 bg-white/80">
            <div className="rounded-2xl border border-cyan-200 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-5 text-white shadow-lg space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-bold text-cyan-300">
                    Slot {activeSlotIdx + 1} লাইভ ইন্টারঅ্যাক্টিভ প্রিভিউ
                  </span>
                  <span className="text-[11px] text-slate-400">
                    ({DESK_BUDDY_CATALOG.find((c) => c.id === normalizeBuddyId(selectedSlot.id))?.bnTitle})
                  </span>
                </div>

                {/* Quick Testing Toggles */}
                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setTestTyping((p) => !p)}
                    className={`px-1.5 py-1 rounded-lg font-bold border transition-all ${
                      testTyping
                        ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200'
                        : 'border-white/20 text-slate-400 hover:text-white'
                    }`}
                  >
                    {testTyping ? '⌨️ টাইপিং সিমুলেশন চালু' : '⏸️ টাইপিং বন্ধ (Idle)'}
                  </button>

                  {(['left', 'center', 'right'] as const).map((z) => {
                    const presetX = z === 'left' ? 16 : z === 'right' ? 84 : 50;
                    const active = testZone === z;
                    return (
                      <button
                        key={z}
                        type="button"
                        onClick={() => {
                          setTestTyping(true);
                          setTestZone(z);
                          setTestTypingXPct(presetX);
                        }}
                        className={`px-1.5 py-1 rounded-lg font-bold border transition-colors ${
                          active
                            ? 'border-fuchsia-400 bg-fuchsia-500/25 text-fuchsia-200'
                            : 'border-white/20 text-slate-300 hover:text-white'
                        }`}
                      >
                        {z === 'left' ? 'বাম হাত (Left)' : z === 'right' ? 'ডান হাত (Right)' : 'মাঝে (Center)'}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Centered Large Visual Rendering Stage */}
              <div className="relative min-h-[160px] flex flex-col items-center justify-center p-4 overflow-visible">
                <div className="relative flex items-center justify-center">
                  <DeskBuddyRenderer
                    buddyId={selectedSlot.id}
                    sizePx={selectedSlotIsWide ? 116 : 100}
                    widthPx={
                      selectedSlotIsWide
                        ? 230
                        : Math.max(
                            130,
                            Math.round(
                              100 *
                                ((sugCfg.buddyWidthPx ?? 92) /
                                  Math.max(28, sugCfg.buddyHeightPx ?? 48))
                            )
                          )
                    }
                    primaryColor={selectedSlot.primaryColor}
                    outfit={selectedSlot.outfit}
                    outfitColor={selectedSlot.outfitColor}
                    hatEnabled={selectedSlot.hatEnabled}
                    hat={selectedSlot.hat}
                    hatColor={selectedSlot.hatColor}
                    glassesEnabled={selectedSlot.glassesEnabled}
                    glassesStyle={selectedSlot.glassesStyle}
                    glassesColor={selectedSlot.glassesColor}
                    isTyping={testTyping}
                    typingSpeedCps={testTyping ? 4 : 0}
                    typingZone={testZone}
                    typingXPct={testTypingXPct}
                    idleSubState={testIdle}
                    functionalReaction={testReaction}
                    activeActivity={previewActivity}
                    animationSpeed={sugCfg.buddyAnimationSpeed ?? 1}
                  />
                </div>
              </div>

              {/* Interactive Key Position X% Track */}
              <div className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center gap-2.5">
                <div className="flex items-center gap-2 text-[11px] font-semibold text-cyan-200 shrink-0">
                  <Keyboard className="w-3.5 h-3.5" />
                  <span>কী পজিশন (বাম ↔ ডান):</span>
                  <span className="font-mono-tabular text-white font-bold">{testTypingXPct}%</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={95}
                  step={1}
                  value={testTypingXPct}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setTestTyping(true);
                    setTestTypingXPct(val);
                    setTestZone(val < 45 ? 'left' : val > 55 ? 'right' : 'center');
                  }}
                  className="w-full accent-cyan-400"
                />
              </div>

              {/* Simulator Controls: Test Key Reactions & Idle states */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10 text-xs">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] text-slate-400 mr-1">কী ফিডব্যাক টেস্ট:</span>
                  {(
                    [
                      { id: 'enter', label: 'Enter ↵' },
                      { id: 'space', label: 'Space ⎵' },
                      { id: 'backspace', label: 'Backspace ⌫' },
                      { id: 'shift', label: 'Shift ⇧' },
                      { id: 'numpad', label: '123' },
                      { id: 'edit', label: 'Edit ✎' },
                      { id: 'symbol', label: '★ Symbol' },
                    ] as const
                  ).map((btn) => (
                    <button
                      key={btn.id}
                      type="button"
                      onClick={() => handleTriggerTestReaction(btn.id)}
                      className="px-2 py-1 rounded-md bg-white/10 hover:bg-white/20 text-slate-200 text-[11px] font-semibold active:scale-95 transition-transform"
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] text-slate-400 mr-1">Idle অবস্থা:</span>
                  {(['calm', 'coffee', 'music'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => {
                        setTestTyping(false);
                        setTestIdle(mode);
                      }}
                      className={`px-2 py-1 rounded-md text-[11px] font-semibold ${
                        !testTyping && testIdle === mode
                          ? 'bg-cyan-500 text-slate-950 font-bold'
                          : 'bg-white/10 hover:bg-white/20 text-slate-300'
                      }`}
                    >
                      {mode === 'coffee' ? '☕ কফি' : mode === 'music' ? '🎧 গান' : '😌 শান্ত'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 4. Choose Character Section */}
      <div className="bg-violet-50/45 border border-violet-200 rounded-2xl shadow-xs overflow-hidden">
        <button
          type="button"
          aria-expanded={openSections.character}
          onClick={() => toggleSection('character')}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-violet-50/90 to-white hover:bg-violet-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white flex items-center justify-center shrink-0 shadow-xs">
              <UserCheck className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Choose Character (Slot {activeSlotIdx + 1})
              </h2>
            </div>
          </div>
          {renderSectionToggle('character', 'border-violet-200 text-violet-800')}
        </button>

        {openSections.character && (
          <div className="p-4 sm:p-5 border-t border-violet-100 bg-white/80 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {DESK_BUDDY_CATALOG.map((cat) => {
                const active = normalizeBuddyId(selectedSlot.id) === cat.id;
                const wide = isWideGamerBuddy(normalizeBuddyId(cat.id));
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      const updatedSlots = currentSlots.map((slot, idx) =>
                        idx === activeSlotIdx
                          ? {
                              ...slot,
                              id: cat.id,
                              enabled: true,
                              primaryColor: cat.defaultPrimaryColor,
                              outfitColor: cat.defaultOutfitColor,
                              glassesEnabled: Boolean(cat.defaultHasSunglasses),
                            }
                          : slot
                      );
                      updateSugCfg({
                        buddyEnabled: true,
                        buddySlots: updatedSlots,
                        buddyCount: Math.min(3, Math.max(1, updatedSlots.length)) as 1 | 2 | 3,
                        buddy: updatedSlots[0]?.id ?? cat.id,
                      });
                    }}
                    className={`p-3.5 rounded-2xl border text-left transition-all relative flex flex-col justify-between ${
                      active
                        ? 'border-cyan-500 bg-cyan-50/50 shadow-sm ring-1 ring-cyan-400'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1 mb-2">
                        <span className="px-2 py-0.5 rounded-lg bg-slate-900 text-white text-[9px] font-bold">
                          {cat.badge}
                        </span>
                        {active && (
                          <span className="w-5 h-5 rounded-full bg-cyan-500 text-white flex items-center justify-center text-[10px] font-bold">
                            ✓
                          </span>
                        )}
                      </div>
                      <div className="text-xs font-bold text-slate-900">{cat.bnTitle}</div>
                    </div>

                    <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-center overflow-hidden">
                      <DeskBuddyRenderer
                        buddyId={cat.id}
                        sizePx={wide ? 62 : 52}
                        widthPx={wide ? 128 : 96}
                        primaryColor={cat.defaultPrimaryColor}
                        outfitColor={cat.defaultOutfitColor}
                        glassesEnabled={Boolean(cat.defaultHasSunglasses)}
                        isTyping={false}
                        typingSpeedCps={3}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* 5. Customization Section (Outfit, Hat, Glasses & Colors) */}
      <div className="bg-amber-50/45 border border-amber-200 rounded-2xl shadow-xs overflow-hidden">
        <button
          type="button"
          aria-expanded={openSections.customization}
          onClick={() => toggleSection('customization')}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-amber-50/90 to-white hover:bg-amber-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white flex items-center justify-center shrink-0 shadow-xs">
              <Shirt className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                পোশাক, টুপি ও সানগ্লাস (Slot {activeSlotIdx + 1})
              </h2>
            </div>
          </div>
          {renderSectionToggle('customization', 'border-amber-200 text-amber-800')}
        </button>

        {openSections.customization && (
          <div className="p-4 sm:p-5 border-t border-amber-100 bg-white/80 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Outfit */}
              <div className="bg-white rounded-xl border border-slate-200 p-3 space-y-2">
                <span className="text-[11px] font-bold text-slate-700 block">পোশাকের ধরন</span>
                <select
                  value={selectedSlot.outfit}
                  onChange={(e) =>
                    handleUpdateActiveSlot({ outfit: e.target.value as DeskBuddyOutfit })
                  }
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium"
                >
                  {OUTFIT_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <label className="flex items-center justify-between text-xs text-slate-600 pt-1">
                  <span>পোশাকের কালার</span>
                  <input
                    type="color"
                    value={selectedSlot.outfitColor || '#7C3AED'}
                    onChange={(e) => handleUpdateActiveSlot({ outfitColor: e.target.value })}
                    className="w-8 h-6 rounded border border-slate-200 cursor-pointer"
                  />
                </label>
                <label className="flex items-center justify-between text-xs text-slate-600 pt-1">
                  <span>থিম / RGB অ্যাকসেন্ট</span>
                  <input
                    type="color"
                    value={selectedSlot.primaryColor || '#38BDF8'}
                    onChange={(e) => handleUpdateActiveSlot({ primaryColor: e.target.value })}
                    className="w-8 h-6 rounded border border-slate-200 cursor-pointer"
                  />
                </label>
              </div>

              {/* Hat */}
              <div className="bg-white rounded-xl border border-slate-200 p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-700">টুপি (Hat)</span>
                  <button
                    type="button"
                    onClick={() =>
                      handleUpdateActiveSlot({ hatEnabled: !selectedSlot.hatEnabled })
                    }
                    className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${
                      selectedSlot.hatEnabled ? 'bg-cyan-600 text-white' : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {selectedSlot.hatEnabled ? 'ON' : 'OFF'}
                  </button>
                </div>
                <select
                  disabled={!selectedSlot.hatEnabled}
                  value={selectedSlot.hat}
                  onChange={(e) =>
                    handleUpdateActiveSlot({ hat: e.target.value as DeskBuddyAccessory })
                  }
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium disabled:opacity-50"
                >
                  {HAT_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <label className="flex items-center justify-between text-xs text-slate-600 pt-1">
                  <span>টুপির কালার</span>
                  <input
                    type="color"
                    disabled={!selectedSlot.hatEnabled}
                    value={selectedSlot.hatColor || '#F59E0B'}
                    onChange={(e) => handleUpdateActiveSlot({ hatColor: e.target.value })}
                    className="w-8 h-6 rounded border border-slate-200 cursor-pointer disabled:opacity-50"
                  />
                </label>
              </div>

              {/* Glasses */}
              <div className="bg-white rounded-xl border border-slate-200 p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-700">চশমা / সানগ্লাস</span>
                  <button
                    type="button"
                    onClick={() =>
                      handleUpdateActiveSlot({ glassesEnabled: !selectedSlot.glassesEnabled })
                    }
                    className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${
                      selectedSlot.glassesEnabled
                        ? 'bg-cyan-600 text-white'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {selectedSlot.glassesEnabled ? 'ON' : 'OFF'}
                  </button>
                </div>
                <select
                  disabled={!selectedSlot.glassesEnabled}
                  value={selectedSlot.glassesStyle || 'cool_shades'}
                  onChange={(e) =>
                    handleUpdateActiveSlot({
                      glassesStyle: e.target.value as DeskBuddyGlassesStyle,
                    })
                  }
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium disabled:opacity-50"
                >
                  {GLASSES_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <label className="flex items-center justify-between text-xs text-slate-600 pt-1">
                  <span>চশমার কালার</span>
                  <input
                    type="color"
                    disabled={!selectedSlot.glassesEnabled}
                    value={selectedSlot.glassesColor || '#0F172A'}
                    onChange={(e) => handleUpdateActiveSlot({ glassesColor: e.target.value })}
                    className="w-8 h-6 rounded border border-slate-200 cursor-pointer disabled:opacity-50"
                  />
                </label>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 6. Buddy Extra Activity Section (37 Activities, Interval, Random duration) */}
      <div className="bg-indigo-50/45 border border-indigo-200 rounded-2xl shadow-xs overflow-hidden">
        <button
          type="button"
          aria-expanded={openSections.activities}
          onClick={() => toggleSection('activities')}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-indigo-50/90 to-white hover:bg-indigo-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center shrink-0 shadow-xs text-base">
              🎭
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm sm:text-base font-bold text-slate-900">
                  Buddy Extra Activity Section
                </h2>
                <span className="px-2 py-0.5 rounded-lg bg-indigo-100 text-indigo-700 text-[10px] font-bold">
                  {selectedActivities.length} টি সিলেক্টেড
                </span>
              </div>
            </div>
          </div>
          {renderSectionToggle('activities', 'border-indigo-200 text-indigo-800')}
        </button>

        {openSections.activities && (
          <div className="p-4 sm:p-6 border-t border-indigo-100 bg-white/80 space-y-5">
            <div className="flex items-center justify-between gap-3 bg-indigo-50/60 rounded-xl border border-indigo-200 px-4 py-2.5">
              <span className="text-xs font-bold text-slate-800">Extra Activity চালু / বন্ধ</span>
              <button
                type="button"
                role="switch"
                aria-checked={sugCfg.buddyExtraActivitiesEnabled !== false}
                onClick={() =>
                  updateSugCfg({
                    buddyExtraActivitiesEnabled: !(sugCfg.buddyExtraActivitiesEnabled !== false),
                  })
                }
                className={`relative inline-flex h-7 w-13 shrink-0 items-center rounded-full transition-colors ${
                  sugCfg.buddyExtraActivitiesEnabled !== false ? 'bg-indigo-600' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`inline-block h-5.5 w-5.5 transform rounded-full bg-white shadow transition-transform ${
                    sugCfg.buddyExtraActivitiesEnabled !== false ? 'translate-x-6.5' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Interval & Random Duration Settings */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 bg-slate-50/80 rounded-2xl border border-slate-200 p-4">
              <label className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-800">
                  <span>কতক্ষণ পর পর Extra Activity করবে</span>
                  <span className="font-mono-tabular text-indigo-700 font-bold">
                    {sugCfg.buddyActivityIntervalSec ?? 14} সেকেন্ড পর
                  </span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={60}
                  step={1}
                  value={sugCfg.buddyActivityIntervalSec ?? 14}
                  onChange={(e) =>
                    updateSugCfg({ buddyActivityIntervalSec: Number(e.target.value) })
                  }
                  className="w-full accent-indigo-600"
                />
              </label>

              <div className="flex items-center justify-between gap-3 bg-white rounded-xl border border-slate-200 px-4 py-2.5">
                <div className="text-xs font-bold text-slate-800">Random Duration</div>
                <button
                  type="button"
                  onClick={() =>
                    updateSugCfg({
                      buddyRandomActivityDuration: !(sugCfg.buddyRandomActivityDuration !== false),
                    })
                  }
                  className={`px-2 py-1 rounded-lg text-xs font-bold border transition-colors ${
                    sugCfg.buddyRandomActivityDuration !== false
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-slate-100 text-slate-600 border-slate-200'
                  }`}
                >
                  {sugCfg.buddyRandomActivityDuration !== false ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>

            {/* 37 Distinct Activities Grid with Search & Select All */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="relative flex-1 max-w-xs">
                  <input
                    type="text"
                    placeholder="অ্যাক্টিভিটি সার্চ করুন..."
                    value={activitySearch}
                    onChange={(e) => setActivitySearch(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-1.5 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSelectAllActivities}
                    className="px-2 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold transition-colors"
                  >
                    সবগুলো সিলেক্ট করুন (৩৭)
                  </button>
                  <button
                    type="button"
                    onClick={handleClearActivities}
                    className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold transition-colors"
                  >
                    ক্লিয়ার
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {filteredActivities.map((act) => {
                  const isChecked = selectedActivities.includes(act.id);
                  return (
                    <div
                      key={act.id}
                      className={`talgol-perf-card flex items-center justify-between gap-2 p-2.5 rounded-xl border transition-colors ${
                        isChecked
                          ? 'border-indigo-400 bg-indigo-50/50 shadow-xs'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <label className="flex items-center gap-2 flex-1 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleToggleActivity(act.id)}
                          className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4"
                        />
                        <span className="text-sm shrink-0">{act.emoji}</span>
                        <span className="text-xs font-medium text-slate-800 leading-snug">
                          {act.bnLabel}
                        </span>
                      </label>

                      <button
                        type="button"
                        onClick={() => handleTriggerPreviewActivity(act.id)}
                        className="p-1 rounded-lg hover:bg-indigo-100 text-indigo-600 text-[10px] font-bold shrink-0 transition-colors"
                        title="Test activity now"
                      >
                        <Play className="w-3 h-3" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 7. Buddy Settings Section (Sound, Speed, Scale, Dimensions) */}
      <div className="bg-teal-50/45 border border-teal-200 rounded-2xl shadow-xs overflow-hidden">
        <button
          type="button"
          aria-expanded={openSections.settings}
          onClick={() => toggleSection('settings')}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-teal-50/90 to-white hover:bg-teal-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0 shadow-xs">
              <Sliders className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900">
                Buddy Settings &amp; Size
              </h2>
            </div>
          </div>
          {renderSectionToggle('settings', 'border-teal-200 text-teal-800')}
        </button>

        {openSections.settings && (
          <div className="p-4 sm:p-6 border-t border-teal-100 bg-white/80 space-y-5">
            {/* Sound Effects Toggle */}
            <div className="flex items-center justify-between gap-3 bg-slate-50 rounded-2xl border border-slate-200 p-4">
              <div className="flex items-center gap-3">
                {sugCfg.buddySoundEnabled !== false ? (
                  <Volume2 className="w-5 h-5 text-cyan-600" />
                ) : (
                  <VolumeX className="w-5 h-5 text-slate-400" />
                )}
                <div className="text-xs font-bold text-slate-800">Sound Effects (সাউন্ড ইফেক্ট)</div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={sugCfg.buddySoundEnabled !== false}
                onClick={() => {
                  const nextVal = !(sugCfg.buddySoundEnabled !== false);
                  updateSugCfg({
                    buddySoundEnabled: nextVal,
                    buddySilentMode: !nextVal,
                  });
                }}
                className={`relative inline-flex h-7 w-13 shrink-0 items-center rounded-full transition-colors ${
                  sugCfg.buddySoundEnabled !== false ? 'bg-cyan-600' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`inline-block h-5.5 w-5.5 transform rounded-full bg-white shadow transition-transform ${
                    sugCfg.buddySoundEnabled !== false ? 'translate-x-6.5' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Sliders Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-800">
                  <span>Animation Speed</span>
                  <span className="font-mono-tabular text-cyan-700 font-bold">
                    {(sugCfg.buddyAnimationSpeed ?? 1).toFixed(2)}x
                  </span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={2.5}
                  step={0.1}
                  value={sugCfg.buddyAnimationSpeed ?? 1}
                  onChange={(e) =>
                    updateSugCfg({ buddyAnimationSpeed: Number(e.target.value) })
                  }
                  className="w-full accent-cyan-600"
                />
              </label>

              <label className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-800">
                  <span>Buddy Size (বাডির স্কেল)</span>
                  <span className="font-mono-tabular text-cyan-700 font-bold">
                    {(sugCfg.buddySizeScale ?? 1).toFixed(2)}x
                  </span>
                </div>
                <input
                  type="range"
                  min={0.6}
                  max={1.8}
                  step={0.05}
                  value={sugCfg.buddySizeScale ?? 1}
                  onChange={(e) =>
                    updateSugCfg({ buddySizeScale: Number(e.target.value) })
                  }
                  className="w-full accent-cyan-600"
                />
              </label>

              <label className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-800">
                  <span>ডেস্ক বার ও বাডির Top/Bottom Gap</span>
                  <span className="font-mono-tabular text-cyan-700 font-bold">
                    {sugCfg.buddyOffsetAboveOutlinePx ?? 0} px
                  </span>
                </div>
                <input
                  type="range"
                  min={-8}
                  max={24}
                  step={1}
                  value={sugCfg.buddyOffsetAboveOutlinePx ?? 0}
                  onChange={(e) =>
                    updateSugCfg({ buddyOffsetAboveOutlinePx: Number(e.target.value) })
                  }
                  className="w-full accent-cyan-600"
                />
              </label>

              <label className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-800">
                  <span>Buddy Width (বাডির প্রস্থ)</span>
                  <span className="font-mono-tabular text-cyan-700 font-bold">
                    {sugCfg.buddyWidthPx ?? 92} px
                  </span>
                </div>
                <input
                  type="range"
                  min={56}
                  max={200}
                  step={2}
                  value={sugCfg.buddyWidthPx ?? 92}
                  onChange={(e) =>
                    updateSugCfg({ buddyWidthPx: Number(e.target.value) })
                  }
                  className="w-full accent-cyan-600"
                />
              </label>

              <label className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-800">
                  <span>Buddy Height (বাডির উচ্চতা)</span>
                  <span className="font-mono-tabular text-cyan-700 font-bold">
                    {sugCfg.buddyHeightPx ?? 48} px
                  </span>
                </div>
                <input
                  type="range"
                  min={28}
                  max={110}
                  step={2}
                  value={sugCfg.buddyHeightPx ?? 48}
                  onChange={(e) =>
                    updateSugCfg({ buddyHeightPx: Number(e.target.value) })
                  }
                  className="w-full accent-cyan-600"
                />
              </label>
            </div>
          </div>
        )}
      </div>

      {/* 8. Position & Placement Controls Section */}
      <div className="bg-emerald-50/45 border border-emerald-200 rounded-2xl shadow-xs overflow-hidden">
        <button
          type="button"
          aria-expanded={openSections.placement}
          onClick={() => toggleSection('placement')}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-emerald-50/90 to-white hover:bg-emerald-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center shrink-0 shadow-xs">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900">
                Position &amp; Placement Controls
              </h2>
            </div>
          </div>
          {renderSectionToggle('placement', 'border-emerald-200 text-emerald-800')}
        </button>

        {openSections.placement && (
          <div className="p-4 sm:p-6 border-t border-emerald-100 bg-white/80">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Position Selector */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-800 block">
                  বাডির অবস্থান (Position)
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(
                    [
                      { id: 'left', label: 'বামে (Left)' },
                      { id: 'center', label: 'মাঝে (Center)' },
                      { id: 'right', label: 'ডানে (Right)' },
                      { id: 'dynamic_random', label: '🎲 টাইপিংয়ে মুভ' },
                    ] as Array<{ id: DeskBuddyPosition; label: string }>
                  ).map((pos) => {
                    const active = sugCfg.buddyPosition === pos.id;
                    return (
                      <button
                        key={pos.id}
                        type="button"
                        onClick={() => updateSugCfg({ buddyPosition: pos.id })}
                        className={`py-0.5 px-1.5 rounded-xl border text-xs font-bold text-center transition-all ${
                          active
                            ? 'border-cyan-600 bg-cyan-50 text-cyan-800 shadow-xs'
                            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {pos.label}
                      </button>
                    );
                  })}
                </div>

                {sugCfg.buddyPosition === 'dynamic_random' && (
                  <label className="block pt-2">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-slate-700">
                      <span>পজিশন পরিবর্তনের সময়সীমা</span>
                      <span className="font-mono-tabular text-cyan-700 font-bold">
                        {sugCfg.buddyPositionChangeSec ?? 6} সেকেন্ড পর
                      </span>
                    </div>
                    <input
                      type="range"
                      min={2}
                      max={20}
                      step={1}
                      value={sugCfg.buddyPositionChangeSec ?? 6}
                      onChange={(e) =>
                        updateSugCfg({ buddyPositionChangeSec: Number(e.target.value) })
                      }
                      className="w-full accent-cyan-600 mt-1"
                    />
                  </label>
                )}
              </div>

              {/* Placement Selector */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-800 block">
                  বাডির প্লেসমেন্ট (Placement)
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      {
                        id: 'above',
                        label: 'Above Keyboard Border',
                        desc: 'কিবোর্ড আউটলাইনের ঠিক উপরে নিজস্ব ডেস্কে',
                      },
                      {
                        id: 'beside',
                        label: 'Inside Suggestion Bar',
                        desc: 'সাজেশন বারের মধ্যে সুন্দরভাবে বসে থাকবে',
                      },
                    ] as Array<{ id: DeskBuddyPlacement; label: string; desc: string }>
                  ).map((plc) => {
                    const active = sugCfg.buddyPlacement === plc.id;
                    return (
                      <button
                        key={plc.id}
                        type="button"
                        onClick={() => updateSugCfg({ buddyPlacement: plc.id })}
                        className={`p-3 rounded-xl border text-left transition-all ${
                          active
                            ? 'border-cyan-600 bg-cyan-50 text-cyan-900 shadow-xs'
                            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <div className="text-xs font-bold">{plc.label}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
});

