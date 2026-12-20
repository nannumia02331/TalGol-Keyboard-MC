import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Check,
  Download,
  Folder,
  FolderOpen,
  HardDrive,
  Layers,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import {
  TalGolState,
} from '../../types/keyboard';
import {
  ensureNativeTalGolFolders,
  hasNativeMainStoragePermission,
  isRunningInsideAndroidApk,
  listNativeBackupFiles,
  NativeBackupFileEntry,
  readNativeBackupFile,
  requestNativeMainStoragePermission,
  requestNativeSafExport,
  requestNativeSafImport,
  saveNativeBackupFile,
} from '../../utils/androidBridge';
import { downloadJsonFile, mergeWithDefaults } from '../../utils/storage';
import {
  exportUserDictionaryData,
  getUserDictionaryWords,
  importUserDictionaryData,
  onSuggestionDbReady,
  replaceUserDictionaryData,
  resetUserDictionary,
} from '../../utils/wordSuggestionEngine';

interface BackupTabProps {
  state: TalGolState;
  onUpdateState: (updater: (prev: TalGolState) => TalGolState) => void;
}

type BackupFolder = 'backup/full' | 'backup/dictionary';

export const BackupTab: React.FC<BackupTabProps> = ({ state, onUpdateState }) => {
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const [inApk] = useState<boolean>(() => isRunningInsideAndroidApk());
  const [hasStoragePerm, setHasStoragePerm] = useState<boolean>(() =>
    hasNativeMainStoragePermission()
  );
  const [nativeFiles, setNativeFiles] = useState<Record<BackupFolder, NativeBackupFileEntry[]>>({
    'backup/full': [],
    'backup/dictionary': [],
  });
  const [dictCounts, setDictCounts] = useState(() => ({
    bn: getUserDictionaryWords('bn').length,
    en: getUserDictionaryWords('en').length,
    banglish: getUserDictionaryWords('banglish').length,
  }));
  const [pickerFolder, setPickerFolder] = useState<BackupFolder | null>(null);
  const [dictFileMode, setDictFileMode] = useState<'import' | 'restore'>('import');
  const [confirmResetDictOpen, setConfirmResetDictOpen] = useState(false);

  const fullFileInputRef = useRef<HTMLInputElement | null>(null);
  const dictFileInputRef = useRef<HTMLInputElement | null>(null);
  const pendingBackupRef = useRef<{
    folder: BackupFolder;
    fileName: string;
    payload: unknown;
  } | null>(null);

  const showStatus = useCallback((type: 'success' | 'error', text: string) => {
    setStatusMessage({ type, text });
  }, []);

  const refreshNativeStatus = useCallback(() => {
    if (!isRunningInsideAndroidApk()) return;
    const permGranted = hasNativeMainStoragePermission();
    setHasStoragePerm(permGranted);
    if (permGranted) {
      ensureNativeTalGolFolders();
      if (pendingBackupRef.current) {
        const pending = pendingBackupRef.current;
        pendingBackupRef.current = null;
        const retryRes = saveNativeBackupFile(pending.folder, pending.fileName, pending.payload);
        if (retryRes?.ok) {
          showStatus(
            'success',
            `সংরক্ষিত হয়েছে: ${retryRes.path || `TalGol/${pending.folder}/${pending.fileName}`}`
          );
        } else if (retryRes && !retryRes.ok) {
          showStatus('error', retryRes.error || 'ফাইল সেভ করা যায়নি');
        }
      }
    }
    setNativeFiles({
      'backup/full': listNativeBackupFiles('backup/full'),
      'backup/dictionary': listNativeBackupFiles('backup/dictionary'),
    });
  }, [showStatus]);

  useEffect(() => {
    refreshNativeStatus();
    const onFocus = () => refreshNativeStatus();
    window.addEventListener('focus', onFocus);
    const unsubDict = onSuggestionDbReady(() => {
      setDictCounts({
        bn: getUserDictionaryWords('bn').length,
        en: getUserDictionaryWords('en').length,
        banglish: getUserDictionaryWords('banglish').length,
      });
    });
    return () => {
      window.removeEventListener('focus', onFocus);
      unsubDict();
    };
  }, [refreshNativeStatus]);

  const sanitizeFileBase = (name: string, fallback: string) => {
    const clean = name.trim().replace(/[\\/:*?"<>|\s]+/g, '_').replace(/^_+|_+$/g, '');
    return clean || fallback;
  };

  const performSave = async (
    folder: BackupFolder,
    baseName: string,
    payload: unknown
  ) => {
    const fileName = `${sanitizeFileBase(baseName, 'talgol_backup')}.json`;

    // 1. Try Android SAF folder picker first so user can pick desired folder on phone storage
    const nativeSaf = requestNativeSafExport({
      fileName,
      folderHint: folder,
      data: payload,
    });
    if (nativeSaf) {
      const safRes = await nativeSaf;
      if (safRes.ok) {
        refreshNativeStatus();
        showStatus(
          'success',
          `সংরক্ষিত হয়েছে: ${safRes.name || `TalGol/${folder}/${fileName}`}`
        );
        return;
      }
      if (safRes.cancelled) {
        return;
      }
      // Fall back to direct TalGol/ folder save if SAF picker failed
      const nativeResult = saveNativeBackupFile(folder, fileName, payload);
      if (nativeResult) {
        if (nativeResult.ok) {
          refreshNativeStatus();
          showStatus(
            'success',
            `সংরক্ষিত হয়েছে: ${nativeResult.path || `TalGol/${folder}/${fileName}`}`
          );
        } else if (nativeResult.needsPermission) {
          pendingBackupRef.current = { folder, fileName, payload };
          showStatus(
            'error',
            `ফোনের TalGol/${folder}/ ফোল্ডারে সেভ করতে 'All files access' অনুমতি চালু করুন — অনুমতি দিলেই ফাইলটি স্বয়ংক্রিয়ভাবে সেভ হবে`
          );
          requestNativeMainStoragePermission();
        } else {
          showStatus('error', nativeResult.error || 'ফাইল সেভ করা যায়নি');
        }
        return;
      }
    }

    // 2. Try File System Access API (opens phone/device folder picker in modern browsers)
    const winWithPicker = window as unknown as {
      showSaveFilePicker?: (opts: {
        suggestedName?: string;
        types?: Array<{ description: string; accept: Record<string, string[]> }>;
      }) => Promise<{
        name: string;
        createWritable: () => Promise<{
          write: (data: string) => Promise<void>;
          close: () => Promise<void>;
        }>;
      }>;
    };
    if (typeof winWithPicker.showSaveFilePicker === 'function') {
      try {
        const handle = await winWithPicker.showSaveFilePicker({
          suggestedName: fileName,
          types: [{ description: 'TalGol Backup JSON', accept: { 'application/json': ['.json'] } }],
        });
        const writable = await handle.createWritable();
        await writable.write(JSON.stringify(payload, null, 2));
        await writable.close();
        showStatus(
          'success',
          `সংরক্ষিত হয়েছে: ${handle.name} (TalGol/${folder}/)`
        );
        return;
      } catch (err) {
        if ((err as Error)?.name === 'AbortError') return;
      }
    }

    // 3. Standard browser download fallback
    downloadJsonFile(payload, fileName);
    showStatus(
      'success',
      `ডাউনলোড হয়েছে (${fileName}) — ফোনে TalGol/${folder}/ ফোল্ডারে সংরক্ষিত হবে`
    );
  };

  const handleBackupFull = () => {
    const dateStamp = new Date().toISOString().slice(0, 10);
    const fullBundle = {
      type: 'talgol-full-backup',
      exportedAt: new Date().toISOString(),
      state,
    };
    performSave('backup/full', `TalGol_Full_Backup_${dateStamp}`, fullBundle);
  };

  const handleBackupDictionaryAll = () => {
    const dateStamp = new Date().toISOString().slice(0, 10);
    const payload = exportUserDictionaryData('all');
    performSave('backup/dictionary', `talgol_dictionary_all_${dateStamp}`, payload);
  };

  const applyImportedJson = (
    folder: BackupFolder,
    rawText: string,
    fileLabel: string,
    mode: 'import' | 'restore' = 'import'
  ) => {
    try {
      const parsed = JSON.parse(rawText) as Record<string, unknown>;

      if (folder === 'backup/dictionary') {
        if (mode === 'restore') {
          const res = replaceUserDictionaryData(parsed);
          setDictCounts({
            bn: res.totalBn,
            en: res.totalEn,
            banglish: res.totalBanglish,
          });
          showStatus(
            'success',
            `ডিকশনারি রিস্টোর হয়েছে (${fileLabel}): বাংলা ${res.totalBn}, English ${res.totalEn}, EN⇁BN ${res.totalBanglish}`
          );
          return;
        }
        const res = importUserDictionaryData(parsed);
        setDictCounts({
          bn: res.totalBn,
          en: res.totalEn,
          banglish: res.totalBanglish,
        });
        showStatus(
          'success',
          `ডিকশনারি ইম্পোর্ট হয়েছে (${fileLabel}): বাংলা +${res.addedBn} (মোট ${res.totalBn}), English +${res.addedEn} (মোট ${res.totalEn}), EN⇁BN +${res.addedBanglish} (মোট ${res.totalBanglish})`
        );
        return;
      }

      if (folder === 'backup/full') {
        const candidate = (parsed.state && typeof parsed.state === 'object'
          ? parsed.state
          : parsed) as Partial<TalGolState>;
        if (!candidate || (!candidate.layouts && !candidate.themes && !candidate.settings)) {
          throw new Error('Invalid full backup JSON');
        }
        const restored = mergeWithDefaults(candidate);
        onUpdateState(() => restored);
        showStatus(
          'success',
          `সম্পূর্ণ ব্যাকআপ (Theme, Layout, Settings, Sound ও Rules) রিস্টোর হয়েছে (${fileLabel})`
        );
        return;
      }

      throw new Error('Invalid backup folder');
    } catch {
      showStatus('error', `ফাইলটি সঠিক ${folder} ব্যাকআপ JSON নয় (${fileLabel})`);
    }
  };

  const handleFileInput = async (
    folder: BackupFolder,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const content = await file.text();
      applyImportedJson(
        folder,
        content,
        file.name,
        folder === 'backup/dictionary' ? dictFileMode : 'import'
      );
    } finally {
      e.target.value = '';
      setPickerFolder(null);
    }
  };

  const openSafOrFileInput = async (folder: BackupFolder, mode: 'import' | 'restore') => {
    setDictFileMode(mode);
    if (inApk) {
      const safPromise = requestNativeSafImport();
      if (safPromise) {
        const res = await safPromise;
        if (res.ok && res.content) {
          applyImportedJson(folder, res.content, res.name || 'backup.json', mode);
          setPickerFolder(null);
          return;
        }
        if (res.cancelled) return;
      }
    }
    if (folder === 'backup/dictionary') dictFileInputRef.current?.click();
    else fullFileInputRef.current?.click();
  };

  const triggerImport = (folder: BackupFolder) => {
    if (folder === 'backup/dictionary') {
      void openSafOrFileInput('backup/dictionary', 'import');
      return;
    }
    const available = nativeFiles[folder] || [];
    if (inApk && available.length > 0) {
      setPickerFolder((prev) => (prev === folder ? null : folder));
      return;
    }
    fullFileInputRef.current?.click();
  };

  const triggerRestoreDictionary = () => {
    setDictFileMode('restore');
    const available = nativeFiles['backup/dictionary'] || [];
    if (inApk && available.length > 0) {
      setPickerFolder((prev) => (prev === 'backup/dictionary' ? null : 'backup/dictionary'));
      return;
    }
    void openSafOrFileInput('backup/dictionary', 'restore');
  };

  const handleResetDictionary = () => {
    const next = resetUserDictionary();
    setDictCounts({
      bn: next.totalBn,
      en: next.totalEn,
      banglish: next.totalBanglish,
    });
    setConfirmResetDictOpen(false);
    showStatus('success', 'Word Dictionary (বাংলা, English ও EN⇁BN) রিসেট করা হয়েছে');
  };

  const handleImportFromNativeFolder = (
    folder: BackupFolder,
    fileName: string,
    mode: 'import' | 'restore' = 'import'
  ) => {
    const content = readNativeBackupFile(folder, fileName);
    if (!content) {
      showStatus('error', `TalGol/${folder}/${fileName} পড়া যায়নি`);
      return;
    }
    applyImportedJson(folder, content, fileName, mode);
    setPickerFolder(null);
  };

  return (
    <div className="space-y-6">
      {/* Header & Storage Path Overview */}
      <div className="bg-gradient-to-r from-slate-50 via-sky-50/30 to-white border border-slate-200/70 rounded-2xl p-5 sm:p-6 space-y-4 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center shrink-0 border border-sky-100">
              <HardDrive className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Backup &amp; Import</h2>
            </div>
          </div>

          {inApk && (
            <div className="flex items-center gap-2 shrink-0">
              {!hasStoragePerm ? (
                <button
                  type="button"
                  onClick={() => requestNativeMainStoragePermission()}
                  className="px-2 py-0.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold flex items-center gap-1.5 min-h-[28px] whitespace-nowrap shadow-xs"
                >
                  <ShieldCheck className="w-4 h-4" />
                  Allow TalGol/ Folder
                </button>
              ) : (
                <button
                  type="button"
                  onClick={refreshNativeStatus}
                  className="px-2 py-0.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center gap-1.5 min-h-[28px]"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Refresh Folders
                </button>
              )}
            </div>
          )}
        </div>

        {statusMessage && (
          <div
            className={`rounded-xl px-4 py-2.5 text-xs font-medium flex items-center gap-2 border ${
              statusMessage.type === 'success'
                ? 'bg-emerald-50/80 text-emerald-900 border-emerald-200'
                : 'bg-rose-50/80 text-rose-900 border-rose-200'
            }`}
          >
            {statusMessage.type === 'success' ? (
              <Check className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            )}
            <span>{statusMessage.text}</span>
          </div>
        )}
      </div>

      {/* Hidden Native File Inputs */}
      <input
        ref={fullFileInputRef}
        type="file"
        accept=".json,application/json"
        onChange={(e) => handleFileInput('backup/full', e)}
        className="hidden"
      />
      <input
        ref={dictFileInputRef}
        type="file"
        accept=".json,application/json"
        onChange={(e) => handleFileInput('backup/dictionary', e)}
        className="hidden"
      />

      {/* 2-Row Light Colored Backup & Import Matrix (Full -> Word Dictionary) */}
      <div className="space-y-3.5">
        {/* Row 1: Full Backup & Import (Soft Light Emerald) */}
        <div className="bg-emerald-50/35 border border-emerald-200/60 rounded-2xl p-4 sm:p-5 space-y-3 shadow-xs">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
            <div className="sm:col-span-6 flex items-center gap-3">
              <span className="w-6 h-6 rounded-lg bg-emerald-600 text-white text-xs font-bold font-mono-tabular flex items-center justify-center shrink-0">
                1
              </span>
              <div className="flex-1 min-w-0">
                <div className="rounded-xl border border-emerald-200/70 bg-white/95 px-3 py-2 text-sm font-bold text-emerald-950 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Full Backup (সব একসাথে)</span>
                </div>
                <div className="text-[11px] text-slate-500 mt-1 flex items-center gap-1.5">
                  <Folder className="w-3 h-3 text-emerald-500" />
                  <span>TalGol/backup/full/</span>
                  <span>·</span>
                  <span>Themes + Layouts + Settings + Sounds</span>
                  {inApk && (
                    <>
                      <span>·</span>
                      <span className="font-mono-tabular">{nativeFiles['backup/full'].length} files</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="sm:col-span-3">
              <button
                type="button"
                onClick={handleBackupFull}
                className="w-full px-2 py-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 min-h-[28px] transition-colors shadow-xs"
              >
                <Download className="w-3.5 h-3.5" />
                Full Backup
              </button>
            </div>

            <div className="sm:col-span-3">
              <button
                type="button"
                onClick={() => triggerImport('backup/full')}
                className="w-full px-2 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 min-h-[28px] transition-colors shadow-xs"
              >
                <Upload className="w-3.5 h-3.5" />
                Import Full
              </button>
            </div>
          </div>

          {pickerFolder === 'backup/full' && (
            <div className="rounded-xl bg-white/95 border border-emerald-200/70 p-3 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-800">TalGol/backup/full/ ফোল্ডারের ফাইল</span>
                <button
                  type="button"
                  onClick={() => fullFileInputRef.current?.click()}
                  className="text-emerald-700 hover:underline font-semibold flex items-center gap-1"
                >
                  <FolderOpen className="w-3.5 h-3.5" />
                  Browse Other File
                </button>
              </div>
              <div className="space-y-1 max-h-40 overflow-y-auto">
                {nativeFiles['backup/full'].map((f) => (
                  <button
                    key={f.name}
                    type="button"
                    onClick={() => handleImportFromNativeFolder('backup/full', f.name)}
                    className="w-full text-left px-2 py-0.5 rounded-lg bg-emerald-50/30 border border-emerald-100 hover:border-emerald-400 text-xs flex items-center justify-between"
                  >
                    <span className="font-medium text-slate-900 truncate">{f.name}</span>
                    <span className="text-[11px] text-emerald-700 font-semibold shrink-0 ml-2">Restore</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Row 2: Word Dictionary Backup & Import (Soft Light Teal) */}
        <div
          data-testid="backup-dictionary-section"
          className="bg-teal-50/40 border border-teal-200/70 rounded-2xl p-4 sm:p-5 space-y-3 shadow-xs"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-6 rounded-lg bg-teal-600 text-white text-xs font-bold font-mono-tabular flex items-center justify-center shrink-0">
                2
              </span>
              <h3 className="text-sm font-bold text-teal-950 tracking-tight flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-teal-600 shrink-0" />
                <span>Word Dictionary</span>
              </h3>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-teal-100 text-teal-900 border border-teal-200 tabular-nums">
              BN: {dictCounts.bn} · EN: {dictCounts.en} · EN⇁BN: {dictCounts.banglish}
            </span>
          </div>

          <div className="text-[11px] text-slate-600 flex flex-wrap items-center gap-1.5">
            <Folder className="w-3 h-3 text-teal-600" />
            <span>TalGol/backup/dictionary/</span>
            {inApk && (
              <>
                <span>·</span>
                <span className="font-mono-tabular">
                  {nativeFiles['backup/dictionary'].length} files
                </span>
              </>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <button
              type="button"
              data-testid="backup-dict-all-btn"
              onClick={handleBackupDictionaryAll}
              className="px-2 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold flex items-center justify-center gap-1 min-h-[30px] transition-colors shadow-xs"
            >
              <Download className="w-3.5 h-3.5" />
              Backup All
            </button>
            <button
              type="button"
              data-testid="restore-dict-btn"
              onClick={triggerRestoreDictionary}
              className="px-2 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center justify-center gap-1 min-h-[30px] transition-colors shadow-xs"
            >
              <FolderOpen className="w-3.5 h-3.5" />
              Restore
            </button>
            <button
              type="button"
              data-testid="import-dict-btn"
              onClick={() => triggerImport('backup/dictionary')}
              className="px-2 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold flex items-center justify-center gap-1 min-h-[30px] transition-colors shadow-xs"
            >
              <Upload className="w-3.5 h-3.5" />
              Import
            </button>
            <button
              type="button"
              data-testid="reset-dict-btn"
              onClick={() => setConfirmResetDictOpen(true)}
              className="px-2 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold flex items-center justify-center gap-1 min-h-[30px] transition-colors shadow-xs"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>

          {pickerFolder === 'backup/dictionary' && (
            <div className="rounded-xl bg-white/95 border border-teal-200/70 p-3 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-800">
                  TalGol/backup/dictionary/ ফোল্ডারের ফাইল
                </span>
                <button
                  type="button"
                  onClick={() => void openSafOrFileInput('backup/dictionary', dictFileMode)}
                  className="text-teal-700 hover:underline font-semibold flex items-center gap-1"
                >
                  <FolderOpen className="w-3.5 h-3.5" />
                  Browse Other File
                </button>
              </div>
              <div className="space-y-1 max-h-40 overflow-y-auto">
                {nativeFiles['backup/dictionary'].map((f) => (
                  <button
                    key={f.name}
                    type="button"
                    onClick={() =>
                      handleImportFromNativeFolder('backup/dictionary', f.name, 'restore')
                    }
                    className="w-full text-left px-2 py-0.5 rounded-lg bg-teal-50/30 border border-teal-100 hover:border-teal-400 text-xs flex items-center justify-between"
                  >
                    <span className="font-medium text-slate-900 truncate">{f.name}</span>
                    <span className="text-[11px] text-teal-700 font-semibold shrink-0 ml-2">
                      Restore
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {confirmResetDictOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Reset Word Dictionary"
          data-testid="reset-dictionary-dialog"
          className="fixed inset-0 z-[120] bg-slate-950/55 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="w-full max-w-sm rounded-2xl bg-white border border-rose-200 shadow-2xl p-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                <RotateCcw className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Reset Word Dictionary?</h4>
                <p className="text-xs text-slate-600">
                  সব custom বাংলা, English ও EN⇁BN শব্দ মুছে যাবে।
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                data-testid="reset-dict-cancel-btn"
                onClick={() => setConfirmResetDictOpen(false)}
                className="px-3.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                data-testid="reset-dict-confirm-btn"
                onClick={handleResetDictionary}
                className="px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
