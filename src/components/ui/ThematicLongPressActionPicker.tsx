import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronDown, ChevronUp, X } from 'lucide-react';
import {
  LONG_PRESS_ACTIONS,
  LongPressAction,
} from '../../types/keyboard';
import {
  formatLongPressActionLabel,
  getLongPressActionGroup,
  LongPressActionGroup,
} from '../../data/functionKeyCatalog';

export const LP_GROUP_STYLE: Record<
  LongPressActionGroup,
  { pill: string; activeRow: string; row: string; dot: string }
> = {
  Basic: {
    pill: 'bg-slate-200 text-slate-800 border-slate-300',
    activeRow:
      'bg-gradient-to-r from-slate-700 to-slate-800 text-white border-slate-900 shadow-sm',
    row: 'bg-slate-50/85 hover:bg-slate-100 text-slate-900 border-slate-200/80',
    dot: 'bg-slate-500',
  },
  Editing: {
    pill: 'bg-amber-100 text-amber-900 border-amber-300',
    activeRow:
      'bg-gradient-to-r from-amber-500 to-orange-500 text-white border-amber-600 shadow-sm',
    row: 'bg-amber-50/75 hover:bg-amber-100/90 text-slate-900 border-amber-200/80',
    dot: 'bg-amber-500',
  },
  Navigation: {
    pill: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    activeRow:
      'bg-gradient-to-r from-emerald-600 to-teal-600 text-white border-emerald-700 shadow-sm',
    row: 'bg-emerald-50/75 hover:bg-emerald-100/90 text-slate-900 border-emerald-200/80',
    dot: 'bg-emerald-500',
  },
  Panels: {
    pill: 'bg-violet-100 text-violet-900 border-violet-300',
    activeRow:
      'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white border-violet-700 shadow-sm',
    row: 'bg-violet-50/75 hover:bg-violet-100/90 text-slate-900 border-violet-200/80',
    dot: 'bg-violet-500',
  },
  System: {
    pill: 'bg-sky-100 text-sky-900 border-sky-300',
    activeRow:
      'bg-gradient-to-r from-sky-600 to-indigo-600 text-white border-sky-700 shadow-sm',
    row: 'bg-sky-50/75 hover:bg-sky-100/90 text-slate-900 border-sky-200/80',
    dot: 'bg-sky-500',
  },
};

export interface ThematicLongPressActionPickerProps {
  value: LongPressAction;
  onChange: (action: LongPressAction) => void;
  compact?: boolean;
  testId?: string;
  listTestId?: string;
  title?: string;
}

export const ThematicLongPressActionPicker: React.FC<
  ThematicLongPressActionPickerProps
> = React.memo(
  ({
    value,
    onChange,
    compact = false,
    testId = 'thematic-long-press-picker',
    listTestId = 'thematic-long-press-list',
    title = 'Select Long Press Action',
  }) => {
    const [open, setOpen] = useState(false);
    const currentGroup = getLongPressActionGroup(value);
    const currentLabel = formatLongPressActionLabel(value);
    const activeStyle = LP_GROUP_STYLE[currentGroup];

    return (
      <div data-testid={testId} className="relative">
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className={`w-full ${
            compact ? 'min-h-[34px] px-2 py-1' : 'min-h-[38px] px-2.5 py-1.5'
          } rounded-xl border-2 border-amber-400/85 bg-gradient-to-r from-white via-amber-50/75 to-orange-50/75 text-[11px] font-bold text-slate-900 shadow-xs flex items-center justify-between gap-1.5 hover:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-400/30 transition-all`}
        >
          <span className="flex items-center gap-1.5 min-w-0 whitespace-nowrap truncate">
            <span className={`w-2 h-2 rounded-full shrink-0 ${activeStyle.dot}`} />
            <span className="truncate whitespace-nowrap">{currentLabel}</span>
          </span>
          {open ? (
            <ChevronUp className="w-3.5 h-3.5 text-amber-700 shrink-0" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 text-amber-700 shrink-0" />
          )}
        </button>

        {open &&
          typeof document !== 'undefined' &&
          createPortal(
            <div
              className="fixed inset-0 z-[120] bg-slate-900/45 backdrop-blur-[2px] flex items-center justify-center p-3"
              onClick={() => setOpen(false)}
            >
              <div
                data-testid={listTestId}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md rounded-2xl border-2 border-amber-300/95 bg-gradient-to-br from-white via-amber-50/95 to-indigo-50/95 p-3 shadow-2xl max-h-[75vh] overflow-y-auto thin-scrollbar space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-amber-200/80">
                  <span className="text-xs font-extrabold text-slate-900">
                    {title}
                  </span>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close Long Press Action picker"
                    className="w-6 h-6 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-slate-900 flex items-center justify-center"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                {(
                  ['Basic', 'Editing', 'Navigation', 'Panels', 'System'] as const
                ).map((grp) => {
                  const grpStyle = LP_GROUP_STYLE[grp];
                  const actions = LONG_PRESS_ACTIONS.filter(
                    (a) => getLongPressActionGroup(a) === grp
                  );
                  if (actions.length === 0) return null;
                  return (
                    <div key={grp} className="space-y-1">
                      <div className="flex items-center gap-1.5 px-1">
                        <span
                          className={`px-1.5 py-0.5 rounded-md text-[9px] font-extrabold uppercase tracking-wider border whitespace-nowrap ${grpStyle.pill}`}
                        >
                          {grp}
                        </span>
                        <div className="h-px flex-1 bg-amber-200/70" />
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-1">
                        {actions.map((act) => {
                          const isSelected = act === value;
                          const label = formatLongPressActionLabel(act);
                          return (
                            <button
                              key={act}
                              type="button"
                              data-testid={`lp-action-option-${act.replace(/[^a-zA-Z0-9]+/g, '_')}`}
                              onClick={() => {
                                onChange(act);
                                setOpen(false);
                              }}
                              className={`min-h-[26px] px-2 py-1 rounded-lg border text-[11px] font-bold leading-none flex items-center justify-between gap-1 whitespace-nowrap transition-all ${
                                isSelected ? grpStyle.activeRow : grpStyle.row
                              }`}
                            >
                              <span className="truncate whitespace-nowrap">
                                {label}
                              </span>
                              {isSelected && (
                                <Check className="w-3 h-3 shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>,
            document.body
          )}
      </div>
    );
  }
);
