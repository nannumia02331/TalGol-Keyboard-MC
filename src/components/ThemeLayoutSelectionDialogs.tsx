import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  Download,
  Globe,
  LayoutGrid,
  Palette,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import { KeyboardLayout, KeyboardTheme } from '../types/keyboard';
import { extractMatchedLayoutIdsFromTheme } from '../utils/themeLayoutTargeting';

// ============================================================================
// Shared Layout Checklist Component
// ============================================================================

interface LayoutChecklistProps {
  layouts: KeyboardLayout[];
  selectedLayoutIds: string[];
  onChange: (ids: string[]) => void;
}

export function LayoutChecklist({
  layouts,
  selectedLayoutIds,
  onChange,
}: LayoutChecklistProps) {
  const allSelected = layouts.length > 0 && selectedLayoutIds.length === layouts.length;

  const toggleAll = () => {
    if (allSelected) {
      onChange([]);
    } else {
      onChange(layouts.map((l) => l.id));
    }
  };

  const toggleOne = (id: string) => {
    if (selectedLayoutIds.includes(id)) {
      onChange(selectedLayoutIds.filter((item) => item !== id));
    } else {
      onChange([...selectedLayoutIds, id]);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between px-1">
        <span className="text-xs font-bold text-slate-700">
          Existing Layouts ({selectedLayoutIds.length}/{layouts.length} selected)
        </span>
        <button
          type="button"
          onClick={toggleAll}
          className="text-[11px] font-bold text-teal-700 hover:text-teal-900 px-1.5 py-1 rounded-lg hover:bg-teal-50 border border-teal-200/70 transition-colors"
        >
          {allSelected ? 'Clear All' : 'Select All'}
        </button>
      </div>

      <div className="max-h-56 overflow-y-auto space-y-1.5 pr-1 thin-scrollbar">
        {layouts.map((lay) => {
          const isChecked = selectedLayoutIds.includes(lay.id);
          const isBn = lay.languageTag === 'bn';
          const totalKeys = lay.rows.reduce((acc, r) => acc + (r.keys?.length ?? 0), 0);

          return (
            <label
              key={lay.id}
              className={`flex items-center justify-between p-2.5 rounded-xl border cursor-pointer transition-all select-none ${
                isChecked
                  ? 'bg-teal-50/85 border-teal-400 shadow-xs'
                  : 'bg-white hover:bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleOne(lay.id)}
                  className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500 border-slate-300 cursor-pointer shrink-0"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                      {lay.name}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 ${
                        isBn
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-indigo-100 text-indigo-800'
                      }`}
                    >
                      {isBn ? 'বাংলা' : 'English'}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-medium block">
                    {lay.rows.length} Rows · {totalKeys} Keys · {lay.category}
                  </span>
                </div>
              </div>

              {isChecked && (
                <div className="w-5 h-5 rounded-full bg-teal-600 text-white flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 stroke-[3]" />
                </div>
              )}
            </label>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// Shared All Layouts + Visible Layout List Selector
// (Used by Import, Save As, Apply, and TalGol Themes Layout Target Dialogs)
// ============================================================================

interface LayoutScopeAndChecklistProps {
  layouts: KeyboardLayout[];
  scope: 'all' | 'single';
  selectedLayoutIds: string[];
  onChange: (scope: 'all' | 'single', selectedLayoutIds: string[]) => void;
  allSubtitle: string;
}

function LayoutScopeAndChecklist({
  layouts,
  scope,
  selectedLayoutIds,
  onChange,
  allSubtitle,
}: LayoutScopeAndChecklistProps) {
  const isAll = scope === 'all' || selectedLayoutIds.length === 0;

  const handleSelectAllScope = () => {
    onChange('all', []);
  };

  const handleChecklistChange = (nextIds: string[]) => {
    if (nextIds.length === 0) {
      onChange('all', []);
    } else {
      onChange('single', nextIds);
    }
  };

  return (
    <div className="space-y-3">
      {/* For all layouts option */}
      <button
        type="button"
        onClick={handleSelectAllScope}
        className={`w-full flex items-center justify-between p-3.5 rounded-2xl border-2 text-left transition-all ${
          isAll
            ? 'bg-gradient-to-r from-teal-50 to-emerald-50 border-teal-500 shadow-xs ring-2 ring-teal-400/20'
            : 'bg-white hover:bg-slate-50 border-slate-200'
        }`}
      >
        <div className="flex items-center gap-3">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
              isAll
                ? 'bg-gradient-to-br from-teal-500 to-emerald-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-500'
            }`}
          >
            <Globe className="w-5 h-5" />
          </div>
          <div>
            <span className="text-sm font-extrabold text-slate-900 block">
              For all layouts
            </span>
            <span className="text-xs text-slate-500 font-medium">{allSubtitle}</span>
          </div>
        </div>
        <div
          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
            isAll
              ? 'border-teal-600 bg-teal-600 text-white'
              : 'border-slate-300 bg-white'
          }`}
        >
          {isAll && <Check className="w-3 h-3 stroke-[3]" />}
        </div>
      </button>

      {/* Always-visible existing layouts list */}
      <div
        className={`p-3 rounded-2xl border transition-colors ${
          !isAll
            ? 'bg-indigo-50/55 border-indigo-300/80'
            : 'bg-slate-50/80 border-slate-200/90'
        }`}
      >
        <LayoutChecklist
          layouts={layouts}
          selectedLayoutIds={isAll ? [] : selectedLayoutIds}
          onChange={handleChecklistChange}
        />
      </div>
    </div>
  );
}

// ============================================================================
// 1. Theme Backup Dialog ("For all layouts" / "For single layout" stacked buttons)
// ============================================================================

export interface ThemeBackupDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (scope: 'all' | 'single', selectedLayoutIds: string[]) => void;
  layouts: KeyboardLayout[];
  themeName: string;
}

export function ThemeBackupDialog({
  isOpen,
  onClose,
  onConfirm,
  layouts,
  themeName,
}: ThemeBackupDialogProps) {
  const [scope, setScope] = useState<'all' | 'single'>('all');
  const [selectedLayoutIds, setSelectedLayoutIds] = useState<string[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setScope('all');
      setSelectedLayoutIds([]);
      setErrorMsg(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleConfirm = () => {
    if (scope === 'single' && selectedLayoutIds.length === 0) {
      setErrorMsg('অনুগ্রহ করে অন্তত একটি লেআউট নির্বাচন করুন');
      return;
    }
    setErrorMsg(null);
    onConfirm(scope, selectedLayoutIds);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Theme Backup"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn"
    >
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-teal-600 via-cyan-600 to-indigo-600 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shadow-inner">
              <Download className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                Theme Backup / থিম ব্যাকআপ
              </h3>
              <p className="text-xs text-teal-100">
                &ldquo;{themeName}&rdquo; — ব্যাকআপ স্কোপ নির্বাচন করে সেভ করুন
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close backup dialog"
            className="p-1.5 rounded-full hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 space-y-4 overflow-y-auto">
          <p className="text-xs text-slate-600">
            থিমটি ব্যাকআপ করার জন্য নিচের দুটি বাটনের একটি নির্বাচন করুন:
          </p>

          {/* Two Stylish Stacked Buttons */}
          <div className="space-y-2.5">
            {/* Button 1: For all layouts */}
            <button
              type="button"
              onClick={() => {
                setScope('all');
                setErrorMsg(null);
              }}
              className={`w-full p-3.5 sm:p-4 rounded-2xl border-2 text-left transition-all flex items-center justify-between ${
                scope === 'all'
                  ? 'bg-gradient-to-r from-teal-50 to-emerald-50 border-teal-500 shadow-md ring-2 ring-teal-400/25'
                  : 'bg-white hover:bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                    scope === 'all'
                      ? 'bg-gradient-to-br from-teal-500 to-emerald-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm sm:text-base font-extrabold text-slate-900">
                    For all layouts
                  </h4>
                  <p className="text-[11px] sm:text-xs text-slate-600 font-medium">
                    সকল লেআউটের জন্য ইউনিভার্সাল থিম হিসেবে ব্যাকআপ হবে
                  </p>
                </div>
              </div>
              <div
                className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                  scope === 'all'
                    ? 'border-teal-600 bg-teal-600 text-white'
                    : 'border-slate-300'
                }`}
              >
                {scope === 'all' && <Check className="w-3 h-3 stroke-[3]" />}
              </div>
            </button>

            {/* Button 2: For single layout */}
            <button
              type="button"
              onClick={() => {
                setScope('single');
                setErrorMsg(null);
              }}
              className={`w-full p-3.5 sm:p-4 rounded-2xl border-2 text-left transition-all flex items-center justify-between ${
                scope === 'single'
                  ? 'bg-gradient-to-r from-indigo-50 to-violet-50 border-indigo-500 shadow-md ring-2 ring-indigo-400/25'
                  : 'bg-white hover:bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                    scope === 'single'
                      ? 'bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <LayoutGrid className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm sm:text-base font-extrabold text-slate-900">
                    For single layout
                  </h4>
                  <p className="text-[11px] sm:text-xs text-slate-600 font-medium">
                    এক বা একাধিক লেআউট তালিকা থেকে নির্বাচন করুন
                  </p>
                </div>
              </div>
              <div
                className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                  scope === 'single'
                    ? 'border-indigo-600 bg-indigo-600 text-white'
                    : 'border-slate-300'
                }`}
              >
                {scope === 'single' && <Check className="w-3 h-3 stroke-[3]" />}
              </div>
            </button>
          </div>

          {/* Conditional Layouts List when 'For single layout' is clicked */}
          {scope === 'single' && (
            <div className="p-3.5 bg-indigo-50/55 rounded-2xl border border-indigo-200/80 animate-fadeIn">
              <LayoutChecklist
                layouts={layouts}
                selectedLayoutIds={selectedLayoutIds}
                onChange={(ids) => {
                  setSelectedLayoutIds(ids);
                  if (ids.length > 0) setErrorMsg(null);
                }}
              />
            </div>
          )}

          {errorMsg && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-800 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-2 py-1 rounded-xl border border-slate-300 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-white transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="px-2.5 py-1 rounded-xl bg-gradient-to-r from-teal-600 to-indigo-600 hover:from-teal-700 hover:to-indigo-700 text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" />
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 2. Theme Import Dialog (For all layouts + existing layout list, auto pre-selected)
// ============================================================================

export interface ThemeImportDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (scope: 'all' | 'single', selectedLayoutIds: string[]) => void;
  layouts: KeyboardLayout[];
  importedTheme: KeyboardTheme;
  extraCount?: number;
}

export function ThemeImportDialog({
  isOpen,
  onClose,
  onConfirm,
  layouts,
  importedTheme,
  extraCount = 0,
}: ThemeImportDialogProps) {
  const [scope, setScope] = useState<'all' | 'single'>('all');
  const [selectedLayoutIds, setSelectedLayoutIds] = useState<string[]>([]);

  useEffect(() => {
    if (isOpen && importedTheme) {
      const matchingIds = extractMatchedLayoutIdsFromTheme(
        importedTheme as KeyboardTheme & Record<string, unknown>,
        layouts
      );
      if (matchingIds.length > 0) {
        setScope('single');
        setSelectedLayoutIds(matchingIds);
      } else {
        setScope('all');
        setSelectedLayoutIds([]);
      }
    }
  }, [isOpen, importedTheme, layouts]);

  if (!isOpen || !importedTheme) return null;

  const handleConfirm = () => {
    const effectiveScope = scope === 'single' && selectedLayoutIds.length > 0 ? 'single' : 'all';
    onConfirm(effectiveScope, effectiveScope === 'single' ? selectedLayoutIds : []);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Import Theme"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn"
    >
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shadow-inner">
              <Upload className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                Import Theme / থিম ইম্পোর্ট
              </h3>
              <p className="text-xs text-emerald-100">
                &ldquo;{importedTheme.name}&rdquo;
                {extraCount > 0 ? ` (+${extraCount} more)` : ''} — লেআউট নির্বাচন করুন
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close import dialog"
            className="p-1.5 rounded-full hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 space-y-4 overflow-y-auto">
          {/* Theme preview swatch */}
          <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold text-slate-500 uppercase">
                Imported Theme
              </span>
              <h4 className="text-sm font-bold text-slate-900">
                {importedTheme.name}
                {extraCount > 0 ? ` (+${extraCount} themes)` : ''}
              </h4>
            </div>
            <div className="flex items-center gap-1.5">
              <div
                className="w-6 h-6 rounded-lg border border-slate-300 shadow-2xs"
                style={{ backgroundColor: importedTheme.keyStyle?.backgroundColor || '#fff' }}
                title="Key Background"
              />
              <div
                className="w-6 h-6 rounded-lg border border-slate-300 shadow-2xs"
                style={{ backgroundColor: importedTheme.specialKeyBgColor || '#0D9488' }}
                title="Accent Color"
              />
              <div
                className="w-6 h-6 rounded-lg border border-slate-300 shadow-2xs"
                style={{
                  backgroundColor:
                    importedTheme.defaultBackground?.solidColor ||
                    importedTheme.defaultBackground?.gradientFrom ||
                    '#1E293B',
                }}
                title="Theme Background"
              />
            </div>
          </div>

          <p className="text-xs text-slate-600">
            ইম্পোর্ট করা থিমটি existing themes-এ যোগ হবে এবং নির্বাচিত লেআউটগুলোতে apply হবে (কিছু নির্বাচিত না থাকলে সকল লেআউটে apply হবে):
          </p>

          <LayoutScopeAndChecklist
            layouts={layouts}
            scope={scope}
            selectedLayoutIds={selectedLayoutIds}
            onChange={(nextScope, nextIds) => {
              setScope(nextScope);
              setSelectedLayoutIds(nextIds);
            }}
            allSubtitle="কোনো লেআউট নির্দিষ্ট না থাকলে সব লেআউটের জন্য apply হবে"
          />
        </div>

        {/* Footer actions */}
        <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-2 py-1 rounded-xl border border-slate-300 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-white transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="px-2.5 py-1 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-1.5"
          >
            <Check className="w-4 h-4 stroke-[3]" />
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 3. Theme Save As Dialog (Theme Name Input + For all layouts / Layouts list)
// ============================================================================

export interface ThemeSaveAsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (newName: string, scope: 'all' | 'single', selectedLayoutIds: string[]) => void;
  layouts: KeyboardLayout[];
  initialName: string;
}

export function ThemeSaveAsDialog({
  isOpen,
  onClose,
  onConfirm,
  layouts,
  initialName,
}: ThemeSaveAsDialogProps) {
  const [themeName, setThemeName] = useState(initialName || '');
  const [scope, setScope] = useState<'all' | 'single'>('all');
  const [selectedLayoutIds, setSelectedLayoutIds] = useState<string[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setThemeName(initialName ? `${initialName} Copy` : 'My Custom Theme');
      setScope('all');
      setSelectedLayoutIds([]);
      setErrorMsg(null);
    }
  }, [isOpen, initialName]);

  if (!isOpen) return null;

  const handleConfirm = () => {
    const trimmed = themeName.trim();
    if (!trimmed) {
      setErrorMsg('অনুগ্রহ করে থিমের একটি নাম লিখুন');
      return;
    }
    setErrorMsg(null);
    const effectiveScope = scope === 'single' && selectedLayoutIds.length > 0 ? 'single' : 'all';
    onConfirm(trimmed, effectiveScope, effectiveScope === 'single' ? selectedLayoutIds : []);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Save Theme As"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn"
    >
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shadow-inner">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                Save Theme As / নতুন নামে সেভ
              </h3>
              <p className="text-xs text-blue-100">
                নতুন থিমের নাম দিন এবং কোন কোন লেআউটের জন্য সেভ হবে তা নির্বাচন করুন
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Save As dialog"
            className="p-1.5 rounded-full hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 space-y-4 overflow-y-auto">
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1.5">
              Theme Name / থিমের নাম
            </label>
            <input
              type="text"
              value={themeName}
              onChange={(e) => {
                setThemeName(e.target.value);
                if (e.target.value.trim()) setErrorMsg(null);
              }}
              placeholder="e.g. Royal Sapphire Neon"
              className="w-full rounded-2xl border-2 border-indigo-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 px-4 py-2.5 text-sm font-bold text-slate-900 outline-none transition-all"
              autoFocus
            />
          </div>

          {errorMsg && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-800 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          <LayoutScopeAndChecklist
            layouts={layouts}
            scope={scope}
            selectedLayoutIds={selectedLayoutIds}
            onChange={(nextScope, nextIds) => {
              setScope(nextScope);
              setSelectedLayoutIds(nextIds);
            }}
            allSubtitle="সকল লেআউটের জন্য existing theme তালিকায় যুক্ত হবে"
          />
        </div>

        {/* Footer actions */}
        <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-2 py-1 rounded-xl border border-slate-300 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-white transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="px-2.5 py-1 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-1.5"
          >
            <Check className="w-4 h-4 stroke-[3]" />
            Save As New Theme
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 4. Theme Apply Dialog (Thematic dialogue for per-layout or all-layout apply)
// ============================================================================

export interface ThemeApplyDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (scope: 'all' | 'single', selectedLayoutIds: string[]) => void;
  layouts: KeyboardLayout[];
  theme: KeyboardTheme;
}

export function ThemeApplyDialog({
  isOpen,
  onClose,
  onConfirm,
  layouts,
  theme,
}: ThemeApplyDialogProps) {
  const [scope, setScope] = useState<'all' | 'single'>('all');
  const [selectedLayoutIds, setSelectedLayoutIds] = useState<string[]>([]);

  useEffect(() => {
    if (isOpen && theme) {
      const matches = extractMatchedLayoutIdsFromTheme(
        theme as KeyboardTheme & Record<string, unknown>,
        layouts
      );
      if (matches.length > 0) {
        setScope('single');
        setSelectedLayoutIds(matches);
      } else {
        setScope('all');
        setSelectedLayoutIds([]);
      }
    }
  }, [isOpen, theme, layouts]);

  if (!isOpen || !theme) return null;

  const handleConfirm = () => {
    const effectiveScope = scope === 'single' && selectedLayoutIds.length > 0 ? 'single' : 'all';
    onConfirm(effectiveScope, effectiveScope === 'single' ? selectedLayoutIds : []);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Apply Theme"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn"
    >
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Thematic Header */}
        <div
          className="p-4 sm:p-5 text-white flex items-center justify-between shrink-0"
          style={{
            background: `linear-gradient(135deg, ${theme.accentColor || '#0D9488'} 0%, #4F46E5 100%)`,
          }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shadow-inner">
              <Palette className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                Apply Theme / থিম প্রয়োগ
              </h3>
              <p className="text-xs text-white/90">
                &ldquo;{theme.name}&rdquo; — কোন কোন লেআউটে apply করবেন?
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close apply dialog"
            className="p-1.5 rounded-full hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 space-y-4 overflow-y-auto">
          <p className="text-xs text-slate-600">
            প্রতিটি লেআউটের জন্য আলাদা আলাদা থিম apply করতে নির্দিষ্ট লেআউট নির্বাচন করুন, অথবা সব লেআউটে apply করতে &ldquo;For all layouts&rdquo; নির্বাচন করুন:
          </p>

          <LayoutScopeAndChecklist
            layouts={layouts}
            scope={scope}
            selectedLayoutIds={selectedLayoutIds}
            onChange={(nextScope, nextIds) => {
              setScope(nextScope);
              setSelectedLayoutIds(nextIds);
            }}
            allSubtitle="সকল লেআউটে এই থিমটি প্রয়োগ হবে"
          />
        </div>

        {/* Footer actions */}
        <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-2 py-1 rounded-xl border border-slate-300 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-white transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="px-2.5 py-1 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-1.5"
          >
            <Check className="w-4 h-4 stroke-[3]" />
            Apply Theme
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 5. Theme Layout Target Dialog (For TalGol Themes Tab layout SVG icon)
// ============================================================================

export interface ThemeLayoutTargetDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (scope: 'all' | 'single', selectedLayoutIds: string[]) => void;
  layouts: KeyboardLayout[];
  theme: KeyboardTheme;
}

export function ThemeLayoutTargetDialog({
  isOpen,
  onClose,
  onSave,
  layouts,
  theme,
}: ThemeLayoutTargetDialogProps) {
  const [scope, setScope] = useState<'all' | 'single'>('all');
  const [selectedLayoutIds, setSelectedLayoutIds] = useState<string[]>([]);

  useEffect(() => {
    if (isOpen && theme) {
      const matches = extractMatchedLayoutIdsFromTheme(
        theme as KeyboardTheme & Record<string, unknown>,
        layouts
      );
      if (matches.length > 0) {
        setScope('single');
        setSelectedLayoutIds(matches);
      } else {
        setScope('all');
        setSelectedLayoutIds([]);
      }
    }
  }, [isOpen, theme, layouts]);

  if (!isOpen || !theme) return null;

  const handleOk = () => {
    const effectiveScope = scope === 'single' && selectedLayoutIds.length > 0 ? 'single' : 'all';
    onSave(effectiveScope, effectiveScope === 'single' ? selectedLayoutIds : []);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Theme Layout Target Selection"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn"
    >
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-teal-600 via-indigo-600 to-violet-600 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shadow-inner">
              <LayoutGrid className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                Layout Selection / লেআউট নির্বাচন
              </h3>
              <p className="text-xs text-teal-100">
                &ldquo;{theme.name}&rdquo; — প্রযোজ্য লেআউট নির্ধারণ করুন
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close layout selection dialog"
            className="p-1.5 rounded-full hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 space-y-4 overflow-y-auto">
          <p className="text-xs text-slate-600">
            থিমটির নিচে অবস্থিত Apply বাটনে ক্লিক করলে কেবল এখানে নির্বাচিত লেআউটগুলোতে apply হবে। কোনো লেআউট নির্বাচিত না থাকলে সব লেআউটে apply হবে:
          </p>

          <LayoutScopeAndChecklist
            layouts={layouts}
            scope={scope}
            selectedLayoutIds={selectedLayoutIds}
            onChange={(nextScope, nextIds) => {
              setScope(nextScope);
              setSelectedLayoutIds(nextIds);
            }}
            allSubtitle="সকল লেআউটের জন্য প্রযোজ্য থাকবে"
          />
        </div>

        {/* Footer actions */}
        <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-2 py-1 rounded-xl border border-slate-300 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-white transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleOk}
            className="px-2.5 py-1 rounded-xl bg-gradient-to-r from-teal-600 to-indigo-600 hover:from-teal-700 hover:to-indigo-700 text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-1.5"
          >
            <Check className="w-4 h-4 stroke-[3]" />
            OK
          </button>
        </div>
      </div>
    </div>
  );
}
