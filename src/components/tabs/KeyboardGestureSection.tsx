import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  Hand,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { DEFAULT_KEYBOARD_GESTURES } from '../../data/defaultData';
import {
  GestureDirection,
  KeyGestureBinding,
  KeyGestureSlot,
  KeyboardKey,
  LONG_PRESS_ACTIONS,
  LongPressAction,
  TalGolState,
} from '../../types/keyboard';

interface KeyboardGestureSectionProps {
  state: TalGolState;
  onUpdateState: (updater: (prev: TalGolState) => TalGolState) => void;
}

const DIRECTION_META: Array<{
  dir: GestureDirection;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  cardClass: string;
  iconClass: string;
  titleClass: string;
  subtitleClass: string;
  inputClass: string;
}> = [
  {
    dir: 'up',
    title: 'Swipe Up',
    subtitle: 'উপরে সোয়াইপ',
    icon: ArrowUp,
    cardClass: 'bg-emerald-50/80 border-emerald-200',
    iconClass: 'bg-emerald-100 border-emerald-200 text-emerald-700',
    titleClass: 'text-emerald-950',
    subtitleClass: 'text-emerald-700',
    inputClass: 'border-emerald-200 focus:border-emerald-500',
  },
  {
    dir: 'down',
    title: 'Swipe Down',
    subtitle: 'নিচে সোয়াইপ',
    icon: ArrowDown,
    cardClass: 'bg-rose-50/80 border-rose-200',
    iconClass: 'bg-rose-100 border-rose-200 text-rose-700',
    titleClass: 'text-rose-950',
    subtitleClass: 'text-rose-700',
    inputClass: 'border-rose-200 focus:border-rose-500',
  },
  {
    dir: 'left',
    title: 'Swipe Left',
    subtitle: 'বামে সোয়াইপ',
    icon: ArrowLeft,
    cardClass: 'bg-sky-50/80 border-sky-200',
    iconClass: 'bg-sky-100 border-sky-200 text-sky-700',
    titleClass: 'text-sky-950',
    subtitleClass: 'text-sky-700',
    inputClass: 'border-sky-200 focus:border-sky-500',
  },
  {
    dir: 'right',
    title: 'Swipe Right',
    subtitle: 'ডানে সোয়াইপ',
    icon: ArrowRight,
    cardClass: 'bg-amber-50/80 border-amber-200',
    iconClass: 'bg-amber-100 border-amber-200 text-amber-700',
    titleClass: 'text-amber-950',
    subtitleClass: 'text-amber-700',
    inputClass: 'border-amber-200 focus:border-amber-500',
  },
];

const ACTION_LABELS: Partial<Record<LongPressAction, string>> = {
  'Delete next word': 'Delete next word',
  'Delete prev word': 'Delete prev word',
  'Word left': 'Word left',
  'Word right': 'Word right',
  Copy: 'Copy',
  Cut: 'Cut',
  Paste: 'Paste',
  'Copy all': 'Copy all',
  'Select all': 'Select all',
  'delete all': 'Delete all',
  'Forward delete': 'Forward delete',
  Undo: 'Undo',
  Redo: 'Redo',
  'Open Clipboard': 'Open Clipboard',
  'Open emoji': 'Open Emoji',
  'Voice input': 'Voice Input',
  'Hide keyboard': 'Hide Keyboard',
};

function formatActionLabel(act: LongPressAction): string {
  return ACTION_LABELS[act] ?? act;
}

function hasAnyGestureSlot(b?: KeyGestureBinding): boolean {
  if (!b) return false;
  return (['up', 'down', 'left', 'right'] as GestureDirection[]).some((d) => {
    const slot = b[d];
    return Boolean(slot && ((slot.action && slot.action !== 'None') || slot.customText?.trim()));
  });
}

export const KeyboardGestureSection: React.FC<KeyboardGestureSectionProps> = ({
  state,
  onUpdateState,
}) => {
  const { settings } = state;
  const enabled = settings.keyboardGesturesEnabled !== false;
  const gestures = settings.keyboardGestures ?? DEFAULT_KEYBOARD_GESTURES;

  const [isOpen, setIsOpen] = useState(false);
  const [selectedLayoutId, setSelectedLayoutId] = useState<string>(() => {
    const enLayout = state.layouts.find((l) => l.id === 'layout-en-qwerty');
    return enLayout?.id ?? settings.defaultLayouts.main ?? state.layouts[0]?.id ?? '';
  });

  const activeLayout = useMemo(() => {
    return state.layouts.find((l) => l.id === selectedLayoutId) ?? state.layouts[0];
  }, [state.layouts, selectedLayoutId]);

  const [selectedKeyId, setSelectedKeyId] = useState<string>(() => {
    const enLayout = state.layouts.find((l) => l.id === 'layout-en-qwerty');
    return enLayout?.rows[0]?.keys[4]?.id ?? enLayout?.rows[0]?.keys[0]?.id ?? '';
  });

  const allKeysInLayout = useMemo(
    () => activeLayout?.rows.flatMap((r) => r.keys) ?? [],
    [activeLayout]
  );

  const selectedKey: KeyboardKey | null = useMemo(() => {
    return (
      allKeysInLayout.find((k) => k.id === selectedKeyId) ??
      allKeysInLayout[0] ??
      null
    );
  }, [allKeysInLayout, selectedKeyId]);

  const updateSettings = (patch: Partial<typeof settings>) => {
    onUpdateState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  };

  const findBindingForKey = (key: KeyboardKey, layoutId: string): KeyGestureBinding | undefined => {
    return gestures.find(
      (g) =>
        (g.layoutId === layoutId && g.keyId === key.id) ||
        (g.matchByLabel &&
          key.label.trim().length > 0 &&
          g.keyLabel.toLowerCase() === key.label.toLowerCase())
    );
  };

  const currentBinding = selectedKey && activeLayout ? findBindingForKey(selectedKey, activeLayout.id) : undefined;

  const updateSlot = (
    dir: GestureDirection,
    patch: Partial<KeyGestureSlot>
  ) => {
    if (!selectedKey || !activeLayout) return;
    const prevSlot: KeyGestureSlot = currentBinding?.[dir] ?? { action: 'None', customText: '' };
    const nextSlot: KeyGestureSlot = { ...prevSlot, ...patch };

    const nextBinding: KeyGestureBinding = currentBinding
      ? { ...currentBinding, [dir]: nextSlot }
      : {
          id: `gesture-${activeLayout.id}-${selectedKey.id}`,
          layoutId: activeLayout.id,
          keyId: selectedKey.id,
          keyLabel: selectedKey.label,
          matchByLabel: selectedKey.role === 'char',
          [dir]: nextSlot,
        };

    const nextList = gestures.filter((g) => g.id !== nextBinding.id);
    if (hasAnyGestureSlot(nextBinding)) {
      nextList.push(nextBinding);
    }
    updateSettings({ keyboardGestures: nextList });
  };

  const toggleMatchByLabel = (checked: boolean) => {
    if (!currentBinding) return;
    const nextList = gestures.map((g) =>
      g.id === currentBinding.id ? { ...g, matchByLabel: checked } : g
    );
    updateSettings({ keyboardGestures: nextList });
  };

  const removeBinding = (bindingId: string) => {
    updateSettings({ keyboardGestures: gestures.filter((g) => g.id !== bindingId) });
  };

  return (
    <div className="bg-orange-50/45 border border-orange-200 rounded-2xl shadow-xs overflow-hidden transition-all">
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-orange-50/90 to-white hover:bg-orange-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 text-white flex items-center justify-center shrink-0 shadow-sm">
            <Hand className="w-5 h-5" />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              Key Swipe Activity
            </h2>
            <span className="px-2 py-0.5 rounded-lg bg-orange-100 text-orange-800 text-[10px] font-bold">
              {enabled ? 'ON' : 'OFF'} · {gestures.length}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 border border-orange-200/80 text-orange-800 text-[11px] font-semibold shrink-0">
          <span>{isOpen ? 'Hide' : 'Show'}</span>
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </div>
      </button>

      {isOpen && (
        <div className="p-4 sm:p-6 border-t border-orange-100 bg-white/75 space-y-4">
          {/* Enable Switch + Reset */}
          <div className="rounded-xl bg-teal-50/80 border border-teal-200 p-3.5 flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm font-semibold text-teal-950">Enable Key Swipe Gestures</span>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => updateSettings({ keyboardGestures: DEFAULT_KEYBOARD_GESTURES })}
                className="px-1.5 py-0.5 rounded-lg border border-amber-200 bg-amber-50 hover:bg-amber-100 text-xs font-medium text-amber-800 flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                Reset Example Gestures
              </button>
              <button
                type="button"
                onClick={() => updateSettings({ keyboardGesturesEnabled: !enabled })}
                aria-label="Toggle Keyboard Gesture"
                className={`w-12 h-7 rounded-full p-1 transition-colors flex items-center shrink-0 ${
                  enabled ? 'bg-teal-600 justify-end' : 'bg-slate-300 justify-start'
                }`}
              >
                <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {/* Step 1: Select Layout & Tap Key */}
            <div className="bg-sky-50/75 border border-sky-200 rounded-xl p-4 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="text-xs font-bold text-sky-950">
                  ১. লেআউট বেছে নিয়ে যেকোনো Key সিলেক্ট করুন
                </span>
                <select
                  value={activeLayout?.id ?? ''}
                  onChange={(e) => {
                    const nextId = e.target.value;
                    setSelectedLayoutId(nextId);
                    const nextLay = state.layouts.find((l) => l.id === nextId);
                    const firstKey = nextLay?.rows[0]?.keys[0]?.id ?? '';
                    setSelectedKeyId(firstKey);
                  }}
                  className="rounded-lg border border-sky-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-sky-500"
                >
                  {state.layouts.map((lay) => (
                    <option key={lay.id} value={lay.id}>
                      {lay.name} ({lay.category})
                    </option>
                  ))}
                </select>
              </div>

              {activeLayout && (
                <div className="space-y-1.5 bg-white/95 border border-sky-200/80 rounded-xl p-2.5">
                  {activeLayout.rows.map((row) => (
                    <div key={row.id} className="flex items-center justify-center gap-1">
                      {row.keys.map((key) => {
                        const isSel = selectedKey?.id === key.id;
                        const binding = findBindingForKey(key, activeLayout.id);
                        const hasG = hasAnyGestureSlot(binding);
                        return (
                          <button
                            key={key.id}
                            type="button"
                            onClick={() => setSelectedKeyId(key.id)}
                            style={{ flex: `${key.width ?? 1} 1 0%` }}
                            className={`relative h-9 px-1 rounded-lg text-xs font-semibold border transition-colors truncate ${
                              isSel
                                ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                                : hasG
                                ? 'bg-teal-50 text-teal-900 border-teal-400 hover:bg-teal-100'
                                : 'bg-sky-50/60 text-slate-800 border-sky-200/80 hover:border-sky-400'
                            }`}
                          >
                            {key.label || key.singlePress || '?'}
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Step 2: 4-Direction Swipe Rules for Selected Key */}
            {selectedKey && activeLayout && (
              <div className="bg-indigo-50/55 border border-indigo-200 rounded-xl p-4 space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-indigo-200/70">
                  <h3 className="text-sm font-bold text-indigo-950">
                    Key: “{selectedKey.label || selectedKey.singlePress || selectedKey.id}” Gesture Settings
                  </h3>

                  {currentBinding && (
                    <div className="flex items-center gap-3">
                      <label className="flex items-center gap-1.5 text-xs text-indigo-900 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(currentBinding.matchByLabel)}
                          onChange={(e) => toggleMatchByLabel(e.target.checked)}
                          className="rounded accent-indigo-600"
                        />
                        <span>সব লেআউটে একই অক্ষরে কাজ করবে</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => removeBinding(currentBinding.id)}
                        className="px-1.5 py-1 rounded-lg border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 text-xs font-medium flex items-center gap-1"
                      >
                        <Trash2 className="w-3 h-3" />
                        Clear
                      </button>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {DIRECTION_META.map(
                    ({
                      dir,
                      title,
                      subtitle,
                      icon: DirIcon,
                      cardClass,
                      iconClass,
                      titleClass,
                      subtitleClass,
                      inputClass,
                    }) => {
                      const slot = currentBinding?.[dir] ?? { action: 'None' as LongPressAction, customText: '' };
                      return (
                        <div
                          key={dir}
                          className={`rounded-xl border p-3 space-y-2 ${cardClass}`}
                        >
                          <div className={`flex items-center gap-2 text-xs font-semibold ${titleClass}`}>
                            <span className={`w-6 h-6 rounded-md border flex items-center justify-center ${iconClass}`}>
                              <DirIcon className="w-3.5 h-3.5" />
                            </span>
                            <span>{title}</span>
                            <span className={`font-normal ${subtitleClass}`}>· {subtitle}</span>
                          </div>

                          <select
                            value={slot.action}
                            onChange={(e) =>
                              updateSlot(dir, { action: e.target.value as LongPressAction })
                            }
                            className={`w-full rounded-lg border bg-white px-2.5 py-2 text-xs font-medium text-slate-800 focus:outline-none ${inputClass}`}
                          >
                            {LONG_PRESS_ACTIONS.map((act) => (
                              <option key={act} value={act}>
                                {formatActionLabel(act)}
                              </option>
                            ))}
                          </select>

                          {slot.action === 'None' && (
                            <input
                              type="text"
                              value={slot.customText ?? ''}
                              placeholder="অথবা Custom Text / Symbol লিখুন..."
                              onChange={(e) => updateSlot(dir, { customText: e.target.value })}
                              className={`w-full rounded-lg border bg-white px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none ${inputClass}`}
                            />
                          )}
                        </div>
                      );
                    }
                  )}
                </div>
              </div>
            )}

            {/* Active Gestures Summary */}
            {gestures.length > 0 && (
              <div className="bg-cyan-50/55 border border-cyan-200 rounded-xl p-4 space-y-2.5">
                <div className="text-xs font-bold text-cyan-950">
                  Active Key Gestures ({gestures.length})
                </div>
                <div className="divide-y divide-cyan-100 border border-cyan-200/80 rounded-xl overflow-hidden bg-white">
                  {gestures.map((g) => {
                    const dirs = (['up', 'down', 'left', 'right'] as GestureDirection[])
                      .map((d) => {
                        const sl = g[d];
                        if (!sl) return null;
                        const label =
                          sl.action && sl.action !== 'None'
                            ? sl.action
                            : sl.customText?.trim()
                            ? `Text: "${sl.customText}"`
                            : null;
                        if (!label) return null;
                        const arrow = d === 'up' ? '↑' : d === 'down' ? '↓' : d === 'left' ? '←' : '→';
                        return `${arrow} ${label}`;
                      })
                      .filter(Boolean)
                      .join(' · ');

                    return (
                      <div
                        key={g.id}
                        className="flex items-center justify-between gap-3 px-3.5 py-2.5 hover:bg-cyan-50/50 text-xs transition-colors"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedLayoutId(g.layoutId);
                            setSelectedKeyId(g.keyId);
                          }}
                          className="flex-1 min-w-0 text-left flex items-center gap-2.5"
                        >
                          <span className="w-8 h-8 rounded-lg bg-cyan-700 text-white font-bold flex items-center justify-center shrink-0">
                            {g.keyLabel || g.keyId}
                          </span>
                          <span className="truncate font-medium text-slate-700">
                            {dirs || 'No action set'}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => removeBinding(g.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors shrink-0"
                          title="Remove key gestures"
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
        </div>
      )}
    </div>
  );
};
