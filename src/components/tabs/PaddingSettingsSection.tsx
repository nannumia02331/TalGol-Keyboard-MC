import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Maximize2, MoveHorizontal, RotateCcw } from 'lucide-react';
import { SizeSettings, TalGolState } from '../../types/keyboard';

interface PaddingSettingsSectionProps {
  state: TalGolState;
  effectiveSize?: SizeSettings;
  scopeLabel?: string;
  onPatchSize?: (patch: Partial<SizeSettings>) => void;
  onUpdateState: (updater: (prev: TalGolState) => TalGolState) => void;
}

export const PaddingSettingsSection: React.FC<PaddingSettingsSectionProps> = ({
  state,
  effectiveSize,
  scopeLabel,
  onPatchSize,
  onUpdateState,
}) => {
  const size = effectiveSize ?? state.size;
  const [isOpen, setIsOpen] = useState(false);
  const paddingTop = size.paddingTopPx ?? 4;
  const paddingBottom = size.marginBottomPx ?? 0;
  const paddingLeft = size.marginLeftPx ?? 0;
  const paddingRight = size.marginRightPx ?? 0;

  const edgeLeft = size.borderKeyGapLeftPx ?? 6;
  const edgeRight = size.borderKeyGapRightPx ?? 6;
  const edgeTop = size.borderKeyGapTopPx ?? 6;
  const edgeBottom = size.borderKeyGapBottomPx ?? 6;

  const updatePadding = (
    patch: Partial<{
      paddingTopPx: number;
      marginBottomPx: number;
      marginLeftPx: number;
      marginRightPx: number;
      borderKeyGapLeftPx: number;
      borderKeyGapRightPx: number;
      borderKeyGapTopPx: number;
      borderKeyGapBottomPx: number;
    }>
  ) => {
    if (onPatchSize) {
      onPatchSize(patch);
      return;
    }
    onUpdateState((prev) => ({
      ...prev,
      size: {
        ...prev.size,
        ...patch,
      },
    }));
  };

  const clampPad = (v: number) => Math.max(0, Math.min(36, Math.round(v)));

  const applyUniform = (val: number) => {
    const c = clampPad(val);
    updatePadding({
      paddingTopPx: c,
      marginBottomPx: c,
      marginLeftPx: c,
      marginRightPx: c,
    });
  };

  const applyHorizontalEdgeGap = (val: number) => {
    const c = clampPad(val);
    updatePadding({
      borderKeyGapLeftPx: c,
      borderKeyGapRightPx: c,
    });
  };

  const sides: Array<{
    key: 'paddingTopPx' | 'marginBottomPx' | 'marginLeftPx' | 'marginRightPx';
    label: string;
    value: number;
  }> = [
    { key: 'paddingTopPx', label: 'Outer Top Padding', value: paddingTop },
    { key: 'marginBottomPx', label: 'Outer Bottom Padding', value: paddingBottom },
    { key: 'marginLeftPx', label: 'Outer Left Padding', value: paddingLeft },
    { key: 'marginRightPx', label: 'Outer Right Padding', value: paddingRight },
  ];

  const syncedHorizEdge = edgeLeft === edgeRight ? edgeLeft : Math.round((edgeLeft + edgeRight) / 2);

  return (
    <div className="bg-rose-50/45 border border-rose-200 rounded-2xl shadow-xs overflow-hidden transition-all">
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-rose-50/90 to-white hover:bg-rose-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-pink-600 text-white flex items-center justify-center shrink-0 shadow-sm">
            <MoveHorizontal className="w-5 h-5" />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              Keyboard Border Gap &amp; Outer Padding
            </h2>
            {scopeLabel && (
              <span className="px-2 py-0.5 rounded-lg bg-rose-100 text-rose-800 text-[10px] font-bold">
                {scopeLabel}
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 border border-rose-200/80 text-rose-800 text-[11px] font-semibold shrink-0">
          <span>{isOpen ? 'Hide' : 'Show'}</span>
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </div>
      </button>

      {isOpen && (
        <div className="p-4 sm:p-6 border-t border-rose-100 bg-white/75 space-y-6">
      {/* 1. Keyboard Border-to-Key Edge Gap (Exact Inner Side Margin Between Frame & First/Last Keys) */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-sm font-bold text-slate-900">
            Keyboard Border &amp; Key Gap
          </h3>

          <button
            type="button"
            onClick={() =>
              updatePadding({
                borderKeyGapLeftPx: 6,
                borderKeyGapRightPx: 6,
                borderKeyGapTopPx: 6,
                borderKeyGapBottomPx: 6,
              })
            }
            className="px-2 py-0.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Gap (6px)
          </button>
        </div>

        {/* Linked Left & Right Horizontal Border-to-Key Gap Control */}
        <div className="rounded-xl border border-rose-200/80 bg-rose-50/40 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-bold text-slate-900">
              Both Side Horizontal Gap
            </div>
            <div className="flex items-center gap-1.5">
              <input
                type="number"
                min={0}
                max={36}
                value={syncedHorizEdge}
                onChange={(e) => {
                  const parsed = parseInt(e.target.value, 10);
                  if (!Number.isNaN(parsed)) {
                    applyHorizontalEdgeGap(parsed);
                  }
                }}
                aria-label="Both side keyboard border to key gap"
                className="w-16 rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs font-mono-tabular font-bold text-slate-900 text-center focus:outline-none focus:border-rose-500"
              />
              <span className="text-[11px] font-mono-tabular text-slate-600">px</span>
            </div>
          </div>

          <input
            type="range"
            min={0}
            max={36}
            step={1}
            value={syncedHorizEdge}
            onChange={(e) => applyHorizontalEdgeGap(Number(e.target.value))}
            aria-label="Horizontal border key gap slider"
            className="w-full accent-rose-600 cursor-pointer"
          />

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-slate-500 mr-1">Quick Presets:</span>
            {[0, 2, 4, 6, 10, 16, 24].map((px) => {
              const active = edgeLeft === px && edgeRight === px;
              return (
                <button
                  key={px}
                  type="button"
                  onClick={() => applyHorizontalEdgeGap(px)}
                  className={`px-1.5 py-1 rounded-lg text-xs font-mono-tabular font-semibold transition-colors ${
                    active
                      ? 'bg-rose-600 text-white'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {px}px
                </button>
              );
            })}
          </div>
        </div>

        {/* Fine-Grained Per-Side Inner Border-Key Gaps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {(
            [
              { key: 'borderKeyGapLeftPx', label: 'Left Edge Gap', val: edgeLeft },
              { key: 'borderKeyGapRightPx', label: 'Right Edge Gap', val: edgeRight },
              { key: 'borderKeyGapTopPx', label: 'Top Inner Gap', val: edgeTop },
              { key: 'borderKeyGapBottomPx', label: 'Bottom Inner Gap', val: edgeBottom },
            ] as const
          ).map((item) => (
            <div
              key={item.key}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs font-bold text-slate-900">{item.label}</div>
                <span className="text-xs font-mono-tabular font-bold text-rose-700">
                  {item.val}px
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={36}
                step={1}
                value={item.val}
                onChange={(e) =>
                  updatePadding({ [item.key]: clampPad(Number(e.target.value)) })
                }
                className="w-full accent-rose-600 cursor-pointer"
              />
            </div>
          ))}
        </div>
      </div>

      {/* 2. Outer Keyboard Container Padding Controls */}
      <div className="pt-5 border-t border-slate-100 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0">
              <Maximize2 className="w-5 h-5" />
            </div>
            <h2 className="text-base font-bold text-slate-900">
              Keyboard Padding Controls
            </h2>
          </div>

          <button
            type="button"
            onClick={() =>
              updatePadding({
                paddingTopPx: 4,
                marginBottomPx: 0,
                marginLeftPx: 0,
                marginRightPx: 0,
              })
            }
            className="px-2 py-0.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Padding
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-[11px] font-semibold text-slate-500 mr-1">Quick All-Sides:</span>
          {[0, 4, 8, 12, 18].map((px) => {
            const matched =
              paddingTop === px &&
              paddingBottom === px &&
              paddingLeft === px &&
              paddingRight === px;
            return (
              <button
                key={px}
                type="button"
                onClick={() => applyUniform(px)}
                className={`px-1.5 py-1 rounded-lg text-xs font-mono-tabular font-semibold transition-colors ${
                  matched
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {px}px
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
          {sides.map((side) => (
            <div
              key={side.key}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs font-bold text-slate-900">{side.label}</div>
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    min={0}
                    max={36}
                    value={side.value}
                    onChange={(e) => {
                      const parsed = parseInt(e.target.value, 10);
                      if (!Number.isNaN(parsed)) {
                        updatePadding({ [side.key]: clampPad(parsed) });
                      }
                    }}
                    aria-label={side.label}
                    className="w-16 rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs font-mono-tabular font-bold text-slate-900 text-center focus:outline-none focus:border-indigo-600"
                  />
                  <span className="text-[11px] font-mono-tabular text-slate-500">px</span>
                </div>
              </div>
              <input
                type="range"
                min={0}
                max={36}
                step={1}
                value={side.value}
                onChange={(e) => updatePadding({ [side.key]: clampPad(Number(e.target.value)) })}
                className="w-full accent-indigo-600 cursor-pointer"
              />
            </div>
          ))}
        </div>
      </div>
        </div>
      )}
    </div>
  );
};
