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
  saveNativeBackupFile,
} from '../../utils/androidBridge';
import { downloadJsonFile, mergeWithDefaults } from '../../utils/storage';
import {
  exportUserDictionaryData,
  getUserDictionaryWords,
  importUserDictionaryData,
  onSuggestionDbReady,
  SuggestionLang,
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

  const handleBackupDictionary = (scope: SuggestionLang | 'all') => {
    const dateStamp = new Date().toISOString().slice(0, 10);
    const payload = exportUserDictionaryData(scope);
    const name =
      scope === 'bn'
        ? `talgol_dictionary_bn_${dateStamp}`
        : scope === 'en'
        ? `talgol_dictionary_en_${dateStamp}`
        : scope === 'banglish'
        ? `talgol_dictionary_banglish_${dateStamp}`
        : `talgol_dictionary_all_${dateStamp}`;
    performSave('backup/dictionary', name, payload);
  };

  const applyImportedJson = (folder: BackupFolder, rawText: string, fileLabel: string) => {
    try {
      const parsed = JSON.parse(rawText) as Record<string, unknown>;

      if (folder === 'backup/dictionary') {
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
      applyImportedJson(folder, content, file.name);
    } finally {
      e.target.value = '';
      setPickerFolder(null);
    }
  };

  const triggerImport = (folder: BackupFolder) => {
    const available = nativeFiles[folder] || [];
    if (inApk && available.length > 0) {
      setPickerFolder((prev) => (prev === folder ? null : folder));
      return;
    }
    if (folder === 'backup/dictionary') dictFileInputRef.current?.click();
    else fullFileInputRef.current?.click();
  };

  const handleImportFromNativeFolder = (folder: BackupFolder, fileName: string) => {
    const content = readNativeBackupFile(folder, fileName);
    if (!content) {
      showStatus('error', `TalGol/${folder}/${fileName} পড়া যায়নি`);
      return;
    }
    applyImportedJson(folder, content, fileName);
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

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            <button
              type="button"
              data-testid="backup-dict-bn-btn"
              onClick={() => handleBackupDictionary('bn')}
              className="px-2 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold flex items-center justify-center gap-1 min-h-[30px] transition-colors shadow-xs"
            >
              <Download className="w-3.5 h-3.5" />
              Backup BN
            </button>
            <button
              type="button"
              data-testid="backup-dict-en-btn"
              onClick={() => handleBackupDictionary('en')}
              className="px-2 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-semibold flex items-center justify-center gap-1 min-h-[30px] transition-colors shadow-xs"
            >
              <Download className="w-3.5 h-3.5" />
              Backup EN
            </button>
            <button
              type="button"
              data-testid="backup-dict-banglish-btn"
              onClick={() => handleBackupDictionary('banglish')}
              className="px-2 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center justify-center gap-1 min-h-[30px] transition-colors shadow-xs"
            >
              <Download className="w-3.5 h-3.5" />
              Backup EN⇁BN
            </button>
            <button
              type="button"
              data-testid="backup-dict-both-btn"
              onClick={() => handleBackupDictionary('all')}
              className="px-2 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center justify-center gap-1 min-h-[30px] transition-colors shadow-xs"
            >
              <Download className="w-3.5 h-3.5" />
              Backup All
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
          </div>

          {pickerFolder === 'backup/dictionary' && (
            <div className="rounded-xl bg-white/95 border border-teal-200/70 p-3 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-800">
                  TalGol/backup/dictionary/ ফোল্ডারের ফাইল
                </span>
                <button
                  type="button"
                  onClick={() => dictFileInputRef.current?.click()}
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
                    onClick={() => handleImportFromNativeFolder('backup/dictionary', f.name)}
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
    </div>
  );
};
