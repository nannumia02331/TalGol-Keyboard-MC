import React, { memo, useMemo, useRef, useState } from 'react';
import { Play, Plus, Trash2, Sparkles } from 'lucide-react';
import type { KeyboardLayout } from '../../types/keyboard';
import {
  findSceneRuleForTrigger,
  getKeyboardScenePreset,
  KEYBOARD_SCENE_PRESETS,
  KeyboardSceneEffectId,
  KeyboardSceneEffectsConfig,
  KeyboardSceneTriggerType,
  mergeKeyboardSceneEffectsConfig,
  upsertKeyboardSceneRule,
} from '../../utils/keyboardSceneEffects';
import { ActiveKeyboardScene, KeyboardSceneOverlay } from '../KeyboardSceneOverlay';

interface KeyboardSceneEffectsSectionProps {
  layouts: KeyboardLayout[];
  activePreviewLayoutId?: string;
  config?: Partial<KeyboardSceneEffectsConfig>;
  onSelectPreviewLayout?: (layoutId: string) => void;
  onUpdateConfig: (next: KeyboardSceneEffectsConfig) => void;
}

const QUICK_KEYS: Array<{ id: KeyboardSceneTriggerType; label: string; icon: string }> = [
  { id: 'enter', label: 'Enter', icon: '↵' },
  { id: 'space', label: 'Spacebar', icon: '␣' },
  { id: 'backspace', label: 'Backspace', icon: '⌫' },
  { id: 'shift', label: 'Shift', icon: '⇧' },
  { id: 'custom', label: 'Add Key', icon: '+' },
];

export const KeyboardSceneEffectsSection: React.FC<KeyboardSceneEffectsSectionProps> = memo(
  ({ layouts, activePreviewLayoutId, config, onSelectPreviewLayout, onUpdateConfig }) => {
    const cfg = useMemo(() => mergeKeyboardSceneEffectsConfig(config), [config]);
    const fallbackLayoutId = activePreviewLayoutId || layouts[0]?.id || '';

    const [layoutScope, setLayoutScope] = useState<'all' | 'single'>('all');
    const [selectedLayoutId, setSelectedLayoutId] = useState<string>(fallbackLayoutId);
    const [triggerType, setTriggerType] = useState<KeyboardSceneTriggerType>('enter');
    const [customKeyId, setCustomKeyId] = useState<string>('');
    const [previewScene, setPreviewScene] = useState<ActiveKeyboardScene | null>(null);
    const nonceRef = useRef(0);
    const clearTimerRef = useRef<number | null>(null);

    const targetLayout =
      layouts.find((l) => l.id === (layoutScope === 'single' ? selectedLayoutId : fallbackLayoutId)) ??
      layouts[0];
    const allKeys = targetLayout ? targetLayout.rows.flatMap((r) => r.keys) : [];
    const selectedCustomKey = allKeys.find((k) => k.id === customKeyId) ?? allKeys[0];

    const currentRule = findSceneRuleForTrigger(
      cfg,
      layoutScope,
      layoutScope === 'single' ? selectedLayoutId : undefined,
      triggerType,
      triggerType === 'custom' ? selectedCustomKey?.id : undefined
    );

    const activeSceneId: KeyboardSceneEffectId = currentRule?.sceneId ?? 'pond_fish';
    const activeDurationMs: number =
      currentRule?.durationMs ?? getKeyboardScenePreset(activeSceneId).defaultDurationMs;

    const triggerPreview = (sceneId: KeyboardSceneEffectId, durationMs = activeDurationMs) => {
      if (clearTimerRef.current) window.clearTimeout(clearTimerRef.current);
      nonceRef.current += 1;
      setPreviewScene({ nonce: nonceRef.current, sceneId, durationMs });
      clearTimerRef.current = window.setTimeout(() => {
        setPreviewScene(null);
      }, durationMs + 100);
    };

    const assignScene = (sceneId: KeyboardSceneEffectId, durationOverride?: number) => {
      const preset = getKeyboardScenePreset(sceneId);
      const durationMs = durationOverride ?? currentRule?.durationMs ?? preset.defaultDurationMs;
      const ruleId =
        currentRule?.id ??
        `scene-${layoutScope}-${selectedLayoutId}-${triggerType}-${selectedCustomKey?.id ?? 'role'}`;
      const next = upsertKeyboardSceneRule(cfg, {
        id: ruleId,
        enabled: true,
        layoutScope,
        layoutId: layoutScope === 'single' ? selectedLayoutId : undefined,
        triggerType,
        keyId: triggerType === 'custom' ? selectedCustomKey?.id : undefined,
        keyLabel:
          triggerType === 'custom'
            ? selectedCustomKey?.label || selectedCustomKey?.role || selectedCustomKey?.id
            : QUICK_KEYS.find((k) => k.id === triggerType)?.label,
        sceneId,
        durationMs,
      });
      onUpdateConfig(next);
      triggerPreview(sceneId, durationMs);
    };

    const removeRule = (id: string) => {
      onUpdateConfig({ ...cfg, rules: cfg.rules.filter((r) => r.id !== id) });
    };

    return (
      <div data-testid="keyboard-scene-effects-section" className="space-y-4">
        {/* Master Enable Toggle */}
        <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-gradient-to-r from-indigo-50 via-fuchsia-50/60 to-cyan-50 border border-indigo-200/80">
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-bold text-slate-900">
              Full Keyboard Press Scene Effects
            </p>
            <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">
              Enter, Spacebar, Backspace, Shift বা যেকোনো Key চাপলে পুরো কিবোর্ড জুড়ে পুকুর, আতশবাজি, আগুন, পাখি, রকেট বা বৃষ্টির দৃশ্য দেখাবে।
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={cfg.enabled}
            data-testid="keyboard-scene-master-toggle"
            onClick={() => onUpdateConfig({ ...cfg, enabled: !cfg.enabled })}
            className={`relative w-12 h-7 rounded-full transition-colors shrink-0 ${
              cfg.enabled ? 'bg-indigo-600' : 'bg-slate-300'
            }`}
          >
            <span
              className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                cfg.enabled ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Target Layout & Horizontal Scrollable Target Key Selector */}
        <div className="rounded-xl border border-indigo-200 bg-indigo-50/55 p-3 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold text-slate-700 whitespace-nowrap">
              Target Layout
            </span>
            <button
              type="button"
              onClick={() => setLayoutScope('all')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                layoutScope === 'all'
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              All
            </button>
            <button
              type="button"
              onClick={() => {
                setLayoutScope('single');
                if (selectedLayoutId) onSelectPreviewLayout?.(selectedLayoutId);
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                layoutScope === 'single'
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              Single
            </button>
            {layoutScope === 'single' && (
              <select
                value={selectedLayoutId}
                onChange={(e) => {
                  setSelectedLayoutId(e.target.value);
                  onSelectPreviewLayout?.(e.target.value);
                }}
                aria-label="Scene effect target layout"
                className="flex-1 min-w-[140px] rounded-lg border border-indigo-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800"
              >
                {layouts.map((lay) => (
                  <option key={lay.id} value={lay.id}>
                    {lay.name}
                  </option>
                ))}
              </select>
            )}
          </div>

          <div className="space-y-1.5">
            <span className="text-[11px] font-bold text-slate-700 block">
              Target Key (Horizontal Scroll)
            </span>
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
              {QUICK_KEYS.map((k) => {
                const active = triggerType === k.id;
                const hasRule = cfg.rules.some(
                  (r) =>
                    r.enabled &&
                    r.layoutScope === layoutScope &&
                    (layoutScope === 'all' || r.layoutId === selectedLayoutId) &&
                    r.triggerType === k.id
                );
                return (
                  <button
                    key={k.id}
                    type="button"
                    data-testid={`scene-key-tab-${k.id}`}
                    onClick={() => setTriggerType(k.id)}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 shrink-0 whitespace-nowrap transition-all ${
                      active
                        ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                        : hasRule
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {k.id === 'custom' ? <Plus className="w-3.5 h-3.5" /> : <span>{k.icon}</span>}
                    <span>{k.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {triggerType === 'custom' && targetLayout && (
            <div className="bg-white/90 border border-indigo-200/80 rounded-xl p-2 space-y-1">
              <div className="text-[10.5px] font-bold text-indigo-800 px-1 pb-0.5">
                Select key from {targetLayout.name}:{' '}
                <span className="text-slate-900">
                  {selectedCustomKey?.label || selectedCustomKey?.role || selectedCustomKey?.id}
                </span>
              </div>
              {targetLayout.rows.map((row) => (
                <div key={row.id} className="flex items-center gap-1">
                  {row.keys.map((k) => {
                    const isSel = k.id === selectedCustomKey?.id;
                    return (
                      <button
                        key={k.id}
                        type="button"
                        onClick={() => setCustomKeyId(k.id)}
                        style={{ flex: `${k.width ?? 1} 1 0%` }}
                        className={`h-7 px-1 rounded-md text-[10.5px] font-bold truncate border transition-colors ${
                          isSel
                            ? 'bg-indigo-600 text-white border-indigo-700'
                            : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-indigo-50'
                        }`}
                      >
                        {k.label || k.role || k.id}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Live Mini Full-Keyboard Scene Preview */}
        <div className="relative rounded-2xl bg-slate-900 p-2.5 overflow-hidden select-none border border-slate-700/80 shadow-inner">
          <div className="space-y-1.5 opacity-85">
            {['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'].map((row, rIdx) => (
              <div key={rIdx} className="flex items-center justify-center gap-1">
                {row.split('').map((ch) => (
                  <span
                    key={ch}
                    className="flex-1 h-7 rounded-md bg-slate-800 text-slate-300 border border-slate-700 text-[10px] font-bold flex items-center justify-center"
                  >
                    {ch}
                  </span>
                ))}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between pt-2">
            <span className="text-[10.5px] font-bold text-slate-300 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-400" />
              {getKeyboardScenePreset(activeSceneId).name} · {activeDurationMs}ms
            </span>
            <button
              type="button"
              data-testid="scene-preview-play-btn"
              onClick={() => triggerPreview(activeSceneId)}
              className="px-2.5 py-1 rounded-lg bg-white/95 hover:bg-white text-slate-900 text-[11px] font-bold flex items-center gap-1 shadow-xs active:scale-95 transition-transform"
            >
              <Play className="w-3 h-3 fill-current" />
              Preview
            </button>
          </div>
          <KeyboardSceneOverlay scene={previewScene} testId="scene-preview-overlay" />
        </div>

        {/* Duration Slider */}
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-800">Scene Duration</span>
            <span className="font-mono font-bold text-indigo-700">
              {(activeDurationMs / 1000).toFixed(1)}s
            </span>
          </div>
          <input
            type="range"
            data-testid="scene-duration-slider"
            min={200}
            max={4000}
            step={100}
            value={Math.max(200, Math.min(4000, activeDurationMs))}
            onChange={(e) => assignScene(activeSceneId, Number(e.target.value))}
            className="w-full accent-indigo-600 cursor-pointer"
          />
        </div>

        {/* 12 Scene Variants Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {KEYBOARD_SCENE_PRESETS.map((preset) => {
            const active = currentRule?.sceneId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                data-testid={`scene-variant-${preset.id}`}
                onClick={() => assignScene(preset.id)}
                className={`rounded-xl border overflow-hidden text-left transition-all ${
                  active
                    ? 'border-indigo-600 ring-2 ring-indigo-500/35 shadow-sm'
                    : 'border-slate-200 hover:border-indigo-300'
                }`}
              >
                <div
                  className="h-10 flex items-center justify-center text-xl"
                  style={{ background: preset.previewBg }}
                >
                  <span className="drop-shadow-md">{preset.icon}</span>
                </div>
                <div
                  className={`px-2.5 py-1.5 ${
                    active ? 'bg-indigo-600 text-white' : 'bg-white text-slate-900'
                  }`}
                >
                  <div className="text-[11px] font-bold truncate">{preset.name}</div>
                  <div
                    className={`text-[9.5px] truncate ${
                      active ? 'text-indigo-100' : 'text-slate-500'
                    }`}
                  >
                    {preset.bnName}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Assigned Rules Summary */}
        {cfg.rules.length > 0 && (
          <div className="space-y-1.5 pt-1">
            <div className="text-[11px] font-bold text-slate-700">
              Active Scene Rules ({cfg.rules.length})
            </div>
            <div className="space-y-1.5">
              {cfg.rules.map((r) => {
                const preset = getKeyboardScenePreset(r.sceneId);
                const layoutName =
                  r.layoutScope === 'single'
                    ? layouts.find((l) => l.id === r.layoutId)?.name ?? r.layoutId
                    : 'All Layouts';
                return (
                  <div
                    key={r.id}
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-base shrink-0">{preset.icon}</span>
                      <div className="min-w-0">
                        <div className="font-bold text-slate-900 truncate">
                          {r.keyLabel || r.triggerType} → {preset.name}
                        </div>
                        <div className="text-[10px] text-slate-500 truncate">
                          {layoutName} · {(r.durationMs / 1000).toFixed(1)}s
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeRule(r.id)}
                      aria-label={`Remove ${preset.name} rule`}
                      className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }
);
