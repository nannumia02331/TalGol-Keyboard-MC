import { TalGolState } from '../types/keyboard';

export type BackupFolderType = string;

export interface TalGolNativeBridge {
  openInputMethodSettings?: () => void;
  showInputMethodPicker?: () => void;
  isTalGolEnabled?: () => boolean;
  isTalGolSelected?: () => boolean;
  syncConfig?: (jsonConfig: string) => void;
  getPackageVersion?: () => string;
  consumePendingOpenTab?: () => string;
  startVoiceRecognition?: (lang: string) => void;
  stopVoiceRecognition?: () => void;
  hasMainStoragePermission?: () => boolean;
  ensureTalGolFoldersExist?: () => void;
  requestMainStoragePermission?: () => void;
  saveBackupFile?: (folderType: BackupFolderType, fileName: string, jsonContent: string) => string;
  listBackupFiles?: (folderType: BackupFolderType) => string;
  readBackupFile?: (folderType: BackupFolderType, fileName: string) => string;
  exportBackupSaf?: (suggestedFileName: string, initialFolderHint: string, jsonContent: string) => void;
  importBackupSaf?: () => void;
  scanInstalledKeyboardThemes?: () => string;
}

export interface TalGolIMEConnectionBridge {
  commitText?: (text: string) => void;
  deleteSurrounding?: (beforeLength: number, afterLength: number) => void;
  replaceText?: (beforeCount: number, newText: string) => void;
  performEditAction?: (action: string) => void;
  hideKeyboard?: () => void;
  switchNextIme?: () => void;
  openAppHome?: () => void;
  openAppTab?: (tab: string) => void;
  getClipboardHistory?: () => string;
  addClipboardItem?: (text: string) => void;
  copyToSystemClipboard?: (text: string) => void;
  deleteClipboardItem?: (text: string) => void;
  clearClipboardHistory?: () => void;
  getSavedConfig?: () => string;
  syncConfig?: (jsonConfig: string) => void;
  startVoiceRecognition?: (lang: string) => void;
  stopVoiceRecognition?: () => void;
  deleteVoiceChunks?: (chunksJson: string) => number;
  getTextBeforeCursor?: (maxChars: number) => string;
  queryWordSuggestions?: (
    lang: string,
    typedWord: string,
    guessMissingLetters: boolean,
    limit: number
  ) => string;
  isWordInDictionary?: (lang: string, word: string) => boolean;
  addUserWord?: (lang: string, word: string) => boolean;
  setFloatingBounds?: (
    floating: boolean,
    leftCss: number,
    topCss: number,
    rightCss: number,
    bottomCss: number,
    viewportWidth: number,
    viewportHeight: number
  ) => void;
  setDockedHeight?: (heightCss: number, viewportHeight: number) => void;
}

export interface NativeBackupFileEntry {
  name: string;
  path: string;
  modifiedAt: number;
  size: number;
}

export interface NativeSaveResult {
  ok: boolean;
  path?: string;
  error?: string;
  usedFallback?: boolean;
  needsPermission?: boolean;
}

export interface NativeSafExportResult {
  ok: boolean;
  cancelled?: boolean;
  name?: string;
  uri?: string;
  error?: string;
}

export interface NativeSafImportResult {
  ok: boolean;
  cancelled?: boolean;
  name?: string;
  uri?: string;
  content?: string;
  error?: string;
}

declare global {
  interface Window {
    TalGolNativeIME?: TalGolNativeBridge;
    TalGolIMEConnection?: TalGolIMEConnectionBridge;
    __talgolVoicePartial?: (text: string) => void;
    __talgolVoiceResult?: (text: string) => void;
    __talgolVoiceError?: (message: string) => void;
    __talgolVoiceEnd?: () => void;
    __talgolVoiceRms?: (rmsdB: number) => void;
    __talgolClipboardUpdated?: (historyJson: string) => void;
    __talgolOpenTab?: (tab: string) => void;
    __talgolSafExportResult?: (payloadJson: string) => void;
    __talgolSafImportResult?: (payloadJson: string) => void;
  }
}

export function isRunningInsideAndroidApk(): boolean {
  return typeof window !== 'undefined' && Boolean(window.TalGolNativeIME || window.TalGolIMEConnection);
}

export function getNativeImeConnection(): TalGolIMEConnectionBridge | null {
  if (typeof window !== 'undefined' && window.TalGolIMEConnection) {
    return window.TalGolIMEConnection;
  }
  return null;
}

export function openNativeInputSettings(): boolean {
  if (typeof window !== 'undefined' && window.TalGolNativeIME?.openInputMethodSettings) {
    window.TalGolNativeIME.openInputMethodSettings();
    return true;
  }
  return false;
}

export function openNativeImePicker(): boolean {
  if (typeof window !== 'undefined' && window.TalGolNativeIME?.showInputMethodPicker) {
    window.TalGolNativeIME.showInputMethodPicker();
    return true;
  }
  return false;
}

export function checkNativeImeStatus(): { enabled: boolean; selected: boolean } | null {
  if (typeof window === 'undefined' || !window.TalGolNativeIME) return null;
  try {
    return {
      enabled: Boolean(window.TalGolNativeIME.isTalGolEnabled?.()),
      selected: Boolean(window.TalGolNativeIME.isTalGolSelected?.()),
    };
  } catch {
    return null;
  }
}

export function syncConfigToNativeAndroid(state: TalGolState): void {
  if (typeof window === 'undefined' || (!window.TalGolNativeIME && !window.TalGolIMEConnection)) {
    return;
  }
  try {
    const compactFonts = (state.customFonts ?? []).map((f) =>
      f.dataUrl && f.dataUrl.length > 65536 ? { ...f, dataUrl: undefined } : f
    );
    const compactState: TalGolState = {
      ...state,
      customFonts: compactFonts,
    };
    const serialized = JSON.stringify(compactState);
    window.TalGolNativeIME?.syncConfig?.(serialized);
    window.TalGolIMEConnection?.syncConfig?.(serialized);
  } catch {
    // Ignore bridge serialization errors
  }
}

export function startNativeAndroidVoice(lang: string): boolean {
  if (typeof window === 'undefined') return false;
  if (window.TalGolIMEConnection?.startVoiceRecognition) {
    window.TalGolIMEConnection.startVoiceRecognition(lang);
    return true;
  }
  if (window.TalGolNativeIME?.startVoiceRecognition) {
    window.TalGolNativeIME.startVoiceRecognition(lang);
    return true;
  }
  return false;
}

export function stopNativeAndroidVoice(): void {
  if (typeof window === 'undefined') return;
  try {
    window.TalGolIMEConnection?.stopVoiceRecognition?.();
    window.TalGolNativeIME?.stopVoiceRecognition?.();
  } catch {
    // ignore
  }
}

export function hasNativeMainStoragePermission(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return Boolean(window.TalGolNativeIME?.hasMainStoragePermission?.());
  } catch {
    return false;
  }
}

export function ensureNativeTalGolFolders(): void {
  if (typeof window === 'undefined') return;
  try {
    window.TalGolNativeIME?.ensureTalGolFoldersExist?.();
  } catch {
    // ignore
  }
}

export function requestNativeMainStoragePermission(): void {
  if (typeof window === 'undefined') return;
  try {
    window.TalGolNativeIME?.requestMainStoragePermission?.();
  } catch {
    // ignore
  }
}

export function saveNativeBackupFile(
  folderType: BackupFolderType,
  fileName: string,
  data: unknown
): NativeSaveResult | null {
  if (typeof window === 'undefined' || !window.TalGolNativeIME?.saveBackupFile) {
    return null;
  }
  try {
    const raw = window.TalGolNativeIME.saveBackupFile(
      folderType,
      fileName,
      JSON.stringify(data, null, 2)
    );
    return JSON.parse(raw) as NativeSaveResult;
  } catch {
    return { ok: false, error: 'Failed to write to TalGol storage' };
  }
}

export function listNativeBackupFiles(
  folderType: BackupFolderType
): NativeBackupFileEntry[] {
  if (typeof window === 'undefined' || !window.TalGolNativeIME?.listBackupFiles) {
    return [];
  }
  try {
    const raw = window.TalGolNativeIME.listBackupFiles(folderType);
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as NativeBackupFileEntry[]) : [];
  } catch {
    return [];
  }
}

export function readNativeBackupFile(
  folderType: BackupFolderType,
  fileName: string
): string | null {
  if (typeof window === 'undefined' || !window.TalGolNativeIME?.readBackupFile) {
    return null;
  }
  try {
    const raw = window.TalGolNativeIME.readBackupFile(folderType, fileName);
    return raw || null;
  } catch {
    return null;
  }
}

export function requestNativeSafExport(options: {
  fileName: string;
  folderHint: string;
  data: unknown;
}): Promise<NativeSafExportResult> | null {
  if (typeof window === 'undefined' || !window.TalGolNativeIME?.exportBackupSaf) {
    return null;
  }
  return new Promise((resolve) => {
    const timeout = window.setTimeout(() => {
      delete window.__talgolSafExportResult;
      resolve({ ok: false, error: 'SAF export timed out' });
    }, 120000);

    window.__talgolSafExportResult = (payloadJson: string) => {
      window.clearTimeout(timeout);
      delete window.__talgolSafExportResult;
      try {
        resolve(JSON.parse(payloadJson) as NativeSafExportResult);
      } catch {
        resolve({ ok: false, error: 'Invalid SAF export response' });
      }
    };

    try {
      window.TalGolNativeIME!.exportBackupSaf!(
        options.fileName,
        options.folderHint,
        JSON.stringify(options.data, null, 2)
      );
    } catch {
      window.clearTimeout(timeout);
      delete window.__talgolSafExportResult;
      resolve({ ok: false, error: 'Unable to invoke SAF export' });
    }
  });
}

export function requestNativeSafImport(): Promise<NativeSafImportResult> | null {
  if (typeof window === 'undefined' || !window.TalGolNativeIME?.importBackupSaf) {
    return null;
  }
  return new Promise((resolve) => {
    const timeout = window.setTimeout(() => {
      delete window.__talgolSafImportResult;
      resolve({ ok: false, error: 'SAF import timed out' });
    }, 120000);

    window.__talgolSafImportResult = (payloadJson: string) => {
      window.clearTimeout(timeout);
      delete window.__talgolSafImportResult;
      try {
        resolve(JSON.parse(payloadJson) as NativeSafImportResult);
      } catch {
        resolve({ ok: false, error: 'Invalid SAF import response' });
      }
    };

    try {
      window.TalGolNativeIME!.importBackupSaf!();
    } catch {
      window.clearTimeout(timeout);
      delete window.__talgolSafImportResult;
      resolve({ ok: false, error: 'Unable to invoke SAF import' });
    }
  });
}

export interface NativeInstalledThemeApp {
  packageId: string;
  appName: string;
  versionName?: string;
  primaryColor?: string;
  accentColor?: string;
  backgroundColor?: string;
  keyColor?: string;
  textColor?: string;
}

export function scanNativeInstalledKeyboardThemes(): NativeInstalledThemeApp[] {
  if (typeof window === 'undefined' || !window.TalGolNativeIME?.scanInstalledKeyboardThemes) {
    return [];
  }
  try {
    const raw = window.TalGolNativeIME.scanInstalledKeyboardThemes();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as NativeInstalledThemeApp[]) : [];
  } catch {
    return [];
  }
}
