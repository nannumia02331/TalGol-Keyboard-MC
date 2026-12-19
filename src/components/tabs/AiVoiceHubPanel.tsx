import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  AudioLines,
  Check,
  ChevronRight,
  Globe,
  Mic,
  ShieldCheck,
  Sparkles,
  Wand2,
} from 'lucide-react';
import {
  AiProviderChainItem,
  AiVoiceHubConfig,
  applySmartVoiceFormatting,
  getProviderChainStatusText,
  getVoiceEngineMeta,
  mergeAiVoiceHubConfig,
  reorderProviderChain,
  VOICE_ENGINE_OPTIONS,
  VoiceEngineId,
} from '../../utils/aiVoiceHub';
import { TalGolState } from '../../types/keyboard';

type HubSubView = 'main' | 'voice_engine' | 'action_providers' | 'voice_providers';

interface AiVoiceHubPanelProps {
  state: TalGolState;
  onUpdateState: (updater: (prev: TalGolState) => TalGolState) => void;
  onBack: () => void;
}

const TONE_OPTIONS: Array<{ id: AiVoiceHubConfig['actionTone']; label: string }> = [
  { id: 'natural', label: 'স্বাভাবিক' },
  { id: 'formal', label: 'অফিসিয়াল' },
  { id: 'concise', label: 'সংক্ষিপ্ত' },
  { id: 'casual', label: 'বন্ধুত্বপূর্ণ' },
];

export const AiVoiceHubPanel: React.FC<AiVoiceHubPanelProps> = ({
  state,
  onUpdateState,
  onBack,
}) => {
  const [subView, setSubView] = useState<HubSubView>('main');
  const [formatDemoInput, setFormatDemoInput] = useState<string>(
    'আসলে আজকে আবহাওয়া খুব সুন্দর তুমি কেমন আছো'
  );

  const hubCfg: AiVoiceHubConfig = useMemo(
    () => mergeAiVoiceHubConfig(state.settings.aiVoiceHub),
    [state.settings.aiVoiceHub]
  );

  const updateHub = (patch: Partial<AiVoiceHubConfig>) => {
    onUpdateState((prev) => {
      const current = mergeAiVoiceHubConfig(prev.settings.aiVoiceHub);
      const next: AiVoiceHubConfig = { ...current, ...patch };
      return {
        ...prev,
        settings: {
          ...prev.settings,
          voiceLang:
            patch.voiceLanguage === 'en-US'
              ? 'en-US'
              : patch.voiceLanguage === 'bn-BD'
              ? 'bn-BD'
              : prev.settings.voiceLang,
          aiVoiceHub: next,
        },
      };
    });
  };

  const activeEngineMeta = getVoiceEngineMeta(hubCfg.voiceEngine);
  const actionStatus = getProviderChainStatusText(hubCfg.actionProviders);
  const voiceStatus = getProviderChainStatusText(hubCfg.voiceProviders);
  const demoFormatted = applySmartVoiceFormatting(formatDemoInput, hubCfg.voiceLanguage);

  const updateProviderList = (
    kind: 'action' | 'voice',
    updater: (list: AiProviderChainItem[]) => AiProviderChainItem[]
  ) => {
    if (kind === 'action') {
      updateHub({ actionProviders: updater(hubCfg.actionProviders) });
    } else {
      updateHub({ voiceProviders: updater(hubCfg.voiceProviders) });
    }
  };

  const handleBack = () => {
    if (subView !== 'main') {
      setSubView('main');
    } else {
      onBack();
    }
  };

  const headerTitle =
    subView === 'voice_engine'
      ? 'ভয়েস ইনপুট ইঞ্জিন'
      : subView === 'action_providers'
      ? 'এআই অ্যাকশন প্রোভাইডার'
      : subView === 'voice_providers'
      ? 'এআই ভয়েস প্রোভাইডার'
      : 'এআই ও ভয়েস হাব';

  return (
    <div
      data-testid="ai-voice-hub-panel"
      className="rounded-[28px] bg-[#EDF3F8] border border-slate-200/80 p-4 sm:p-5 space-y-5 shadow-xs min-h-[540px]"
    >
      {/* Top Bar: Circular Back Button + Centered White Pill Header */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          data-testid="ai-voice-hub-back"
          onClick={handleBack}
          aria-label="Back"
          className="w-12 h-12 rounded-full bg-white shadow-[0_6px_18px_rgba(15,23,42,0.08)] border border-white flex items-center justify-center text-slate-900 hover:bg-slate-50 active:scale-95 transition-all shrink-0"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="flex-1 h-12 rounded-full bg-white shadow-[0_6px_18px_rgba(15,23,42,0.08)] border border-white flex items-center justify-center px-4">
          <h2 className="text-[17px] font-bold text-slate-900 truncate">{headerTitle}</h2>
        </div>

        <div className="w-2 shrink-0 hidden sm:block" />
      </div>

      {/* MAIN HUB VIEW (Matches reference screenshot layout closely) */}
      {subView === 'main' && (
        <div className="space-y-6 pt-1">
          {/* Section 1: ভয়েস টাইপিং ও স্পিচ ইঞ্জিন */}
          <section className="space-y-3">
            <div className="flex items-center gap-3.5 px-1">
              <div className="w-11 h-11 rounded-[15px] bg-[#0EA5E9] text-white flex items-center justify-center shrink-0 shadow-[0_6px_14px_rgba(14,165,233,0.28)]">
                <Mic className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h3 className="text-[16px] font-bold text-slate-900 leading-tight">
                  ভয়েস টাইপিং ও স্পিচ ইঞ্জিন
                </h3>
                <p className="text-[12.5px] text-slate-500 mt-0.5 leading-snug">
                  ভয়েস ইঞ্জিন, লাইভ স্ট্রিমিং ও স্মার্ট ফরম্যাটিং নিয়ন্ত্রণ করুন
                </p>
              </div>
            </div>

            <div className="bg-white rounded-[28px] shadow-[0_8px_24px_rgba(15,23,42,0.05)] border border-white/90 overflow-hidden divide-y divide-slate-100">
              {/* Row 1: ভয়েস ইনপুট ইঞ্জিন */}
              <button
                type="button"
                data-testid="hub-voice-engine-row"
                onClick={() => setSubView('voice_engine')}
                className="w-full px-5 py-4.5 flex items-center gap-4 text-left hover:bg-slate-50/80 transition-colors"
              >
                <div className="w-11 h-11 rounded-full bg-[#0EA5E9] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Mic className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[15.5px] font-bold text-slate-900 leading-tight">
                    ভয়েস ইনপুট ইঞ্জিন
                  </div>
                  <div className="text-[13px] text-slate-500 mt-0.5 truncate">
                    {activeEngineMeta.name}
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
              </button>

              {/* Row 2: স্মার্ট ভয়েস ফরম্যাটিং */}
              <div className="px-5 py-4.5 flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-[#9333EA] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Wand2 className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[15.5px] font-bold text-slate-900 leading-tight">
                    স্মার্ট ভয়েস ফরম্যাটিং
                  </div>
                  <p className="text-[12.5px] text-slate-500 mt-0.5 leading-snug">
                    কথা শেষ করার পর স্বয়ংক্রিয়ভাবে দাঁড়ি, কমা ও বাক্য বিন্যাস ঠিক করবে
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  data-testid="hub-smart-formatting-toggle"
                  aria-checked={hubCfg.smartFormatting}
                  onClick={() => updateHub({ smartFormatting: !hubCfg.smartFormatting })}
                  className={`relative inline-flex h-8 w-[58px] shrink-0 items-center rounded-full border transition-colors ${
                    hubCfg.smartFormatting
                      ? 'bg-[#9333EA] border-[#7E22CE]'
                      : 'bg-[#E2E8F0] border-slate-300'
                  }`}
                >
                  <span
                    className={`inline-block h-6.5 w-6.5 rounded-full bg-white shadow-md transition-transform ${
                      hubCfg.smartFormatting ? 'translate-x-[27px]' : 'translate-x-[2px]'
                    }`}
                  />
                </button>
              </div>
            </div>
          </section>

          {/* Section 2: এপিআই প্রোভাইডার ও চেইন */}
          <section className="space-y-3">
            <div className="flex items-center gap-3.5 px-1">
              <div className="w-11 h-11 rounded-[15px] bg-[#0D9488] text-white flex items-center justify-center shrink-0 shadow-[0_6px_14px_rgba(13,148,136,0.28)]">
                <Globe className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h3 className="text-[16px] font-bold text-slate-900 leading-tight">
                  এপিআই প্রোভাইডার ও চেইন
                </h3>
                <p className="text-[12.5px] text-slate-500 mt-0.5 leading-snug">
                  অ্যাকশন ও ভয়েস ইঞ্জিনের জন্য আলাদা আলাদা এপিআই পরিচালনা করুন
                </p>
              </div>
            </div>

            <div className="bg-white rounded-[28px] shadow-[0_8px_24px_rgba(15,23,42,0.05)] border border-white/90 overflow-hidden divide-y divide-slate-100">
              {/* Row 1: এআই অ্যাকশন প্রোভাইডার */}
              <button
                type="button"
                data-testid="hub-action-providers-row"
                onClick={() => setSubView('action_providers')}
                className="w-full px-5 py-4.5 flex items-center gap-4 text-left hover:bg-slate-50/80 transition-colors"
              >
                <div className="w-11 h-11 rounded-full bg-[#0D9488] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[15.5px] font-bold text-slate-900 leading-tight">
                    এআই অ্যাকশন প্রোভাইডার
                  </div>
                  <p className="text-[12.5px] text-slate-500 mt-0.5 leading-snug">
                    ব্যাকরণ, অনুবাদ ও এআই টুলের এপিআই চেইন
                  </p>
                  <span
                    className={`mt-2 inline-flex items-center px-3 py-1 rounded-full text-[11.5px] font-semibold ${
                      actionStatus.isConfigured
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-[#E9EFF5] text-slate-600'
                    }`}
                  >
                    {actionStatus.label}
                  </span>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
              </button>

              {/* Row 2: এআই ভয়েস প্রোভাইডার */}
              <button
                type="button"
                data-testid="hub-voice-providers-row"
                onClick={() => setSubView('voice_providers')}
                className="w-full px-5 py-4.5 flex items-center gap-4 text-left hover:bg-slate-50/80 transition-colors"
              >
                <div className="w-11 h-11 rounded-full bg-[#0284C7] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <AudioLines className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[15.5px] font-bold text-slate-900 leading-tight">
                    এআই ভয়েস প্রোভাইডার
                  </div>
                  <p className="text-[12.5px] text-slate-500 mt-0.5 leading-snug">
                    ভয়েস ইঞ্জিনের জন্য Gemini, Groq, Sarvam, ElevenLabs বা Deepgram চেইন
                  </p>
                  <span
                    className={`mt-2 inline-flex items-center px-3 py-1 rounded-full text-[11.5px] font-semibold ${
                      voiceStatus.isConfigured
                        ? 'bg-sky-50 text-sky-700 border border-sky-200'
                        : 'bg-[#E9EFF5] text-slate-600'
                    }`}
                  >
                    {voiceStatus.label}
                  </span>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
              </button>
            </div>
          </section>
        </div>
      )}

      {/* SUB-VIEW 1: VOICE ENGINE PICKER & LIVE SMART FORMATTING TESTER */}
      {subView === 'voice_engine' && (
        <div className="space-y-4">
          <div className="bg-white rounded-[24px] p-4 border border-white/90 shadow-xs space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-sm font-bold text-slate-900">লাইভ স্ট্রিমিং</div>
                <div className="text-[11.5px] text-slate-500">কথা বলার সাথে সাথে অক্ষর স্ক্রিনে দেখান</div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={hubCfg.liveStreaming}
                onClick={() => updateHub({ liveStreaming: !hubCfg.liveStreaming })}
                className={`relative inline-flex h-7 w-13 shrink-0 items-center rounded-full border transition-colors ${
                  hubCfg.liveStreaming
                    ? 'bg-sky-500 border-sky-600'
                    : 'bg-slate-200 border-slate-300'
                }`}
              >
                <span
                  className={`inline-block h-5.5 w-5.5 rounded-full bg-white shadow transition-transform ${
                    hubCfg.liveStreaming ? 'translate-x-[25px]' : 'translate-x-[2px]'
                  }`}
                />
              </button>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center gap-1.5 overflow-x-auto">
              <span className="text-[11px] font-bold text-slate-700 shrink-0 mr-0.5">ভয়েস ভাষা:</span>
              {([
                { id: 'bn-BD', label: 'বাংলা (BD)' },
                { id: 'en-US', label: 'English (US)' },
                { id: 'auto', label: 'Auto' },
              ] as const).map((lang) => (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => updateHub({ voiceLanguage: lang.id })}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap shrink-0 transition-colors ${
                    hubCfg.voiceLanguage === lang.id
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-[24px] overflow-hidden border border-white/90 shadow-xs divide-y divide-slate-100">
            {VOICE_ENGINE_OPTIONS.map((eng) => {
              const selected = hubCfg.voiceEngine === eng.id;
              return (
                <button
                  key={eng.id}
                  type="button"
                  onClick={() => updateHub({ voiceEngine: eng.id as VoiceEngineId })}
                  className={`w-full px-4 py-3.5 flex items-center gap-3.5 text-left transition-colors ${
                    selected ? 'bg-sky-50/75' : 'hover:bg-slate-50'
                  }`}
                >
                  <div
                    className="w-9 h-9 rounded-full text-white flex items-center justify-center shrink-0 text-xs font-black"
                    style={{ backgroundColor: eng.badgeColor }}
                  >
                    <Mic className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-slate-900">{eng.name}</span>
                      {eng.supportsStreaming && (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                          Live
                        </span>
                      )}
                    </div>
                    <p className="text-[11.5px] text-slate-500 mt-0.5">{eng.description}</p>
                  </div>
                  {selected && (
                    <span className="w-6 h-6 rounded-full bg-sky-500 text-white flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Interactive Smart Voice Formatting Tester */}
          <div className="bg-white rounded-[24px] p-4 border border-violet-100 shadow-xs space-y-2.5">
            <div className="flex items-center gap-2">
              <Wand2 className="w-4 h-4 text-violet-600" />
              <span className="text-xs font-bold text-slate-900">
                স্মার্ট ভয়েস ফরম্যাটিং টেস্ট
              </span>
            </div>
            <input
              type="text"
              value={formatDemoInput}
              onChange={(e) => setFormatDemoInput(e.target.value)}
              placeholder="যতিচিহ্ন ছাড়া বাংলা বা ইংরেজি বাক্য লিখুন..."
              className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-300"
            />
            <div className="rounded-xl bg-violet-50 border border-violet-200/80 px-3 py-2 text-xs text-violet-950 font-medium">
              {demoFormatted || 'এখানে ফরম্যাট করা ফলাফল দেখা যাবে...'}
            </div>
          </div>
        </div>
      )}

      {/* SUB-VIEW 2 & 3: PROVIDER CHAIN MANAGER (No raw secret key inputs) */}
      {(subView === 'action_providers' || subView === 'voice_providers') && (() => {
        const isAction = subView === 'action_providers';
        const kind: 'action' | 'voice' = isAction ? 'action' : 'voice';
        const providers = isAction ? hubCfg.actionProviders : hubCfg.voiceProviders;

        return (
          <div className="space-y-4">
            <div className="bg-white rounded-[22px] p-3.5 border border-white/90 shadow-xs flex items-start gap-2.5">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <p className="text-[12px] text-slate-600 leading-relaxed">
                নিরাপত্তার জন্য API ক্রেডেনশিয়াল ক্লায়েন্ট অ্যাপে সংরক্ষণ করা হয় না। প্রোভাইডার চালু করে অগ্রাধিকার ক্রম (↑/↓) ও মডেল নির্বাচন করুন — সিস্টেম নিরাপদ সার্ভার প্রক্সির মাধ্যমে ফলব্যাক চেইন চালাবে।
              </p>
            </div>

            {isAction && (
              <div className="bg-white rounded-[22px] p-3.5 border border-white/90 shadow-xs flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-slate-700 mr-1">রেসপন্স টোন:</span>
                {TONE_OPTIONS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => updateHub({ actionTone: t.id })}
                    className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                      hubCfg.actionTone === t.id
                        ? 'bg-teal-600 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            )}

            <div className="space-y-2.5">
              {providers.map((item, idx) => (
                <div
                  key={item.id}
                  className={`bg-white rounded-[22px] p-4 border shadow-xs transition-all space-y-3 ${
                    item.enabled ? 'border-emerald-300 ring-1 ring-emerald-200/70' : 'border-white/90'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <div
                        className="w-10 h-10 rounded-full text-white flex items-center justify-center shrink-0 text-xs font-black shadow-xs"
                        style={{ backgroundColor: item.badgeColor }}
                      >
                        #{idx + 1}
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-bold text-slate-900">{item.name}</span>
                          <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold">
                            {item.endpointMode === 'on_device' ? 'On-Device' : 'Server Proxy'}
                          </span>
                        </div>
                        <p className="text-[11.5px] text-slate-500 mt-0.5 leading-snug">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={item.enabled}
                      onClick={() =>
                        updateProviderList(kind, (list) =>
                          list.map((p) =>
                            p.id === item.id ? { ...p, enabled: !p.enabled, configured: !p.enabled || p.configured } : p
                          )
                        )
                      }
                      className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors ${
                        item.enabled
                          ? isAction
                            ? 'bg-teal-600 border-teal-700'
                            : 'bg-sky-500 border-sky-600'
                          : 'bg-slate-200 border-slate-300'
                      }`}
                    >
                      <span
                        className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${
                          item.enabled ? 'translate-x-[23px]' : 'translate-x-[2px]'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                    <select
                      value={item.model}
                      onChange={(e) =>
                        updateProviderList(kind, (list) =>
                          list.map((p) => (p.id === item.id ? { ...p, model: e.target.value } : p))
                        )
                      }
                      className="text-[11.5px] font-semibold text-slate-700 bg-slate-100 rounded-xl px-2.5 py-1.5 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-300"
                    >
                      {item.availableModels.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() =>
                          updateProviderList(kind, (list) => reorderProviderChain(list, idx, 'up'))
                        }
                        title="Move Up"
                        className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-35 flex items-center justify-center text-slate-700"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === providers.length - 1}
                        onClick={() =>
                          updateProviderList(kind, (list) => reorderProviderChain(list, idx, 'down'))
                        }
                        title="Move Down"
                        className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-35 flex items-center justify-center text-slate-700"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })()}
    </div>
  );
};
