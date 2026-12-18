import React, { useEffect, useState } from 'react';
import { Check, ChevronsRight, Home, Keyboard, Settings2 } from 'lucide-react';
import {
  checkNativeImeStatus,
  openNativeImePicker,
  openNativeInputSettings,
} from '../utils/androidBridge';

interface IntroSetupViewProps {
  imeEnabled: boolean;
  imeSelected: boolean;
  onEnableIme: () => void;
  onSelectIme: () => void;
  onSyncNativeStatus?: (enabled: boolean, selected: boolean) => void;
  onContinue: () => void;
}

export const IntroSetupView: React.FC<IntroSetupViewProps> = ({
  imeEnabled,
  imeSelected,
  onEnableIme,
  onSelectIme,
  onSyncNativeStatus,
  onContinue,
}) => {
  const [showAndroidSettingsSheet, setShowAndroidSettingsSheet] = useState(false);
  const [showInputPickerSheet, setShowInputPickerSheet] = useState(false);
  const [unlockHint, setUnlockHint] = useState<string | null>(null);

  useEffect(() => {
    const syncNativeStatus = () => {
      const status = checkNativeImeStatus();
      if (!status) return;
      const effectiveEnabled = status.enabled || status.selected;
      if (onSyncNativeStatus) {
        if (effectiveEnabled !== imeEnabled || status.selected !== imeSelected) {
          onSyncNativeStatus(effectiveEnabled, status.selected);
        }
      } else {
        if (effectiveEnabled && !imeEnabled) onEnableIme();
        if (status.selected && !imeSelected) onSelectIme();
      }
    };

    syncNativeStatus();
    window.addEventListener('focus', syncNativeStatus);
    window.addEventListener('pageshow', syncNativeStatus);
    document.addEventListener('visibilitychange', syncNativeStatus);
    const pollTimer = window.setInterval(syncNativeStatus, 350);

    return () => {
      window.removeEventListener('focus', syncNativeStatus);
      window.removeEventListener('pageshow', syncNativeStatus);
      document.removeEventListener('visibilitychange', syncNativeStatus);
      window.clearInterval(pollTimer);
    };
  }, [imeEnabled, imeSelected, onEnableIme, onSelectIme, onSyncNativeStatus]);

  useEffect(() => {
    if (!unlockHint) return;
    const t = window.setTimeout(() => setUnlockHint(null), 2600);
    return () => window.clearTimeout(t);
  }, [unlockHint]);

  const handleStep1Click = () => {
    if (openNativeInputSettings()) {
      return;
    }
    setShowAndroidSettingsSheet(true);
  };

  const handleStep2Click = () => {
    if (!imeEnabled) {
      setUnlockHint('প্রথমে ধাপ ১ থেকে TalGol Keyboard Enable করুন।');
      return;
    }
    if (openNativeImePicker()) {
      [350, 800, 1500, 2500].forEach((ms) => {
        window.setTimeout(() => {
          const status = checkNativeImeStatus();
          if (status?.selected) {
            if (onSyncNativeStatus) {
              onSyncNativeStatus(true, true);
            } else {
              onSelectIme();
            }
          }
        }, ms);
      });
      return;
    }
    setShowInputPickerSheet(true);
  };

  const bothReady = imeEnabled && imeSelected;

  const handleOpenHomeClick = () => {
    if (!bothReady) {
      setUnlockHint('Step 1 ও Step 2 সম্পন্ন করুন অথবা "Skip to Studio" চাপুন।');
      return;
    }
    onContinue();
  };

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center p-3 sm:p-6 relative overflow-x-hidden"
      style={{
        background:
          'radial-gradient(circle at 50% 0%, #0EA5E9 0%, #0B2559 42%, #071330 100%)',
      }}
    >
      {/* Main Studio Opening Card */}
      <div className="relative w-full max-w-[440px] rounded-[30px] overflow-hidden border border-cyan-300/25 bg-gradient-to-b from-[#0E295C]/95 via-[#0A1E46]/98 to-[#071430] shadow-[0_24px_60px_rgba(2,6,23,0.65)] flex flex-col">
        {/* Top Hero Image Stage */}
        <div className="relative pt-4 px-3 pb-2 flex flex-col items-center bg-gradient-to-b from-cyan-400/20 via-blue-500/10 to-transparent">
          <div className="relative w-full flex items-center justify-center">
            <div
              className="pointer-events-none absolute inset-x-6 top-4 bottom-2 rounded-full blur-2xl opacity-55"
              style={{
                background:
                  'radial-gradient(circle, rgba(34,211,238,0.65) 0%, rgba(59,130,246,0.25) 60%, transparent 100%)',
              }}
              aria-hidden="true"
            />
            <img
              src="/assets/images/opening_hero_boy.png"
              alt="TalGol Keyboard Studio"
              referrerPolicy="no-referrer"
              className="relative z-10 w-full max-w-[390px] h-auto object-contain drop-shadow-[0_12px_22px_rgba(2,6,23,0.6)] select-none"
              draggable={false}
            />
          </div>

          <div className="mt-1.5 text-center">
            <p className="text-xs font-semibold tracking-wide text-cyan-200/90">
              সাজিয়ে নিন আপনার স্বপ্নের বাংলা ও ইংরেজি কিবোর্ড
            </p>
          </div>
        </div>

        {/* Setup Options & 3D Pressable Buttons */}
        <div className="p-4 sm:p-5 space-y-3.5">
          {/* Option 1: Enable TalGol in Android Setting */}
          <button
            type="button"
            onClick={handleStep1Click}
            className={`group relative w-full text-left rounded-2xl p-3.5 transition-all duration-100 select-none focus:outline-none border-t-2 active:translate-y-[4px] ${
              imeEnabled
                ? 'bg-gradient-to-b from-emerald-400 via-emerald-500 to-emerald-600 border-emerald-200/90 text-white shadow-[0_6px_0_#065F46,0_12px_22px_rgba(5,150,105,0.38)] active:shadow-[0_2px_0_#065F46]'
                : 'bg-gradient-to-b from-sky-400 via-blue-500 to-blue-600 border-sky-200/90 text-white shadow-[0_6px_0_#1E3A8A,0_12px_22px_rgba(37,99,235,0.38)] active:shadow-[0_2px_0_#1E3A8A] hover:brightness-105'
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border-t border-white/50 shadow-[0_3px_0_rgba(0,0,0,0.28)] ${
                    imeEnabled
                      ? 'bg-emerald-700/60 text-white'
                      : 'bg-blue-800/55 text-cyan-100'
                  }`}
                >
                  {imeEnabled ? (
                    <Check className="w-5 h-5 stroke-[3]" />
                  ) : (
                    <Settings2 className="w-5 h-5" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-extrabold leading-snug tracking-tight drop-shadow-xs">
                    1. Enable TalGol in Android Setting
                  </div>
                  <div className="text-[11px] font-medium text-white/85 mt-0.5 truncate">
                    {imeEnabled
                      ? 'TalGol কিবোর্ড সিস্টেম সেটিংসে চালু হয়েছে'
                      : 'অ্যান্ড্রয়েড সেটিংস থেকে TalGol কিবোর্ড অন করুন'}
                  </div>
                </div>
              </div>

              <span
                className={`px-2.5 py-1 rounded-xl text-[11px] font-black shrink-0 border border-white/40 shadow-inner whitespace-nowrap ${
                  imeEnabled
                    ? 'bg-white text-emerald-700'
                    : 'bg-slate-950/30 text-white'
                }`}
              >
                {imeEnabled ? 'Enabled ✓' : 'Enable'}
              </span>
            </div>
          </button>

          {/* Option 2: Select TalGol as Default Keyboard */}
          <button
            type="button"
            onClick={handleStep2Click}
            className={`group relative w-full text-left rounded-2xl p-3.5 transition-all duration-100 select-none focus:outline-none border-t-2 active:translate-y-[4px] ${
              imeSelected
                ? 'bg-gradient-to-b from-emerald-400 via-emerald-500 to-emerald-600 border-emerald-200/90 text-white shadow-[0_6px_0_#065F46,0_12px_22px_rgba(5,150,105,0.38)] active:shadow-[0_2px_0_#065F46]'
                : imeEnabled
                ? 'bg-gradient-to-b from-indigo-400 via-indigo-500 to-violet-600 border-indigo-200/90 text-white shadow-[0_6px_0_#3730A3,0_12px_22px_rgba(79,70,229,0.4)] active:shadow-[0_2px_0_#3730A3] hover:brightness-105'
                : 'bg-gradient-to-b from-slate-600 via-slate-700 to-slate-800 border-slate-400/50 text-slate-200 shadow-[0_6px_0_#0F172A,0_10px_18px_rgba(2,6,23,0.35)] active:shadow-[0_2px_0_#0F172A]'
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border-t border-white/50 shadow-[0_3px_0_rgba(0,0,0,0.28)] ${
                    imeSelected
                      ? 'bg-emerald-700/60 text-white'
                      : imeEnabled
                      ? 'bg-indigo-900/55 text-indigo-100'
                      : 'bg-slate-900/60 text-slate-300'
                  }`}
                >
                  {imeSelected ? (
                    <Check className="w-5 h-5 stroke-[3]" />
                  ) : (
                    <Keyboard className="w-5 h-5" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-extrabold leading-snug tracking-tight drop-shadow-xs">
                    2. Select TalGol as Default Keyboard
                  </div>
                  <div className="text-[11px] font-medium text-white/80 mt-0.5 truncate">
                    {imeSelected
                      ? 'TalGol ডিফল্ট কিবোর্ড হিসেবে সেট হয়েছে'
                      : imeEnabled
                      ? 'ডিফল্ট ইনপুট হিসেবে TalGol নির্বাচন করুন'
                      : 'ধাপ ১ সম্পন্ন করে আনলক করুন'}
                  </div>
                </div>
              </div>

              <span
                className={`px-2.5 py-1 rounded-xl text-[11px] font-black shrink-0 border border-white/40 whitespace-nowrap ${
                  imeSelected
                    ? 'bg-white text-emerald-700'
                    : imeEnabled
                    ? 'bg-slate-950/30 text-white'
                    : 'bg-slate-950/35 text-slate-300'
                }`}
              >
                {imeSelected ? 'Active ✓' : 'Select'}
              </span>
            </div>
          </button>

          {unlockHint && (
            <div className="rounded-xl bg-amber-500/20 border border-amber-300/50 text-amber-100 text-xs font-semibold px-3.5 py-2 text-center shadow-md">
              {unlockHint}
            </div>
          )}

          {/* Bottom 3D Action Row: Skip to Studio + Open TalGol Home */}
          <div className="pt-2 space-y-2.5">
            <button
              type="button"
              onClick={onContinue}
              className="w-full min-h-[28px] px-2 py-1 rounded-xl bg-gradient-to-b from-slate-100 via-slate-200 to-slate-300 text-slate-800 border-t-2 border-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-[0_5px_0_#64748B,0_10px_18px_rgba(2,6,23,0.3)] active:translate-y-[3px] active:shadow-[0_2px_0_#64748B] hover:brightness-105 transition-all duration-100 select-none"
            >
              <ChevronsRight className="w-4 h-4 text-indigo-600 stroke-[2.6]" />
              <span>Skip to Studio</span>
            </button>

            <button
              type="button"
              onClick={handleOpenHomeClick}
              className={`w-full min-h-[52px] px-5 py-3 rounded-2xl font-black text-sm sm:text-base flex items-center justify-center gap-2.5 border-t-2 transition-all duration-100 select-none active:translate-y-[4px] ${
                bothReady
                  ? 'bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-500 border-white/90 text-slate-950 shadow-[0_6px_0_#047857,0_16px_30px_rgba(16,185,129,0.45)] active:shadow-[0_2px_0_#047857] animate-talgol-3d-cta'
                  : 'bg-gradient-to-r from-cyan-500 via-blue-600 to-fuchsia-600 border-cyan-200/80 text-white shadow-[0_6px_0_#1E3A8A,0_14px_26px_rgba(14,165,233,0.35)] active:shadow-[0_2px_0_#1E3A8A] hover:brightness-110'
              }`}
            >
              <Home className="w-5 h-5 stroke-[2.5]" />
              <span>Open TalGol Home</span>
            </button>
          </div>
        </div>
      </div>

      {/* Simulated Android Settings Sheet for Step 1 */}
      {showAndroidSettingsSheet && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl border border-slate-200 p-6 shadow-xl">
            <div className="w-10 h-1 bg-slate-200 rounded-full mx-auto mb-4 sm:hidden" />
            <h3 className="text-lg font-bold text-slate-900">
              Android Manage On-Screen Keyboards
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Settings · System · Languages &amp; Input · On-screen keyboard
            </p>

            <div className="mt-5 divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden">
              <div className="p-4 flex items-center justify-between bg-slate-50">
                <div>
                  <div className="text-sm font-semibold text-slate-900">TalGol Keyboard</div>
                  <div className="text-xs text-slate-500">Bengali &amp; English Custom IME</div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onEnableIme();
                    setShowAndroidSettingsSheet(false);
                  }}
                  className={`w-12 h-7 rounded-full p-1 transition-colors flex items-center ${
                    imeEnabled ? 'bg-teal-600 justify-end' : 'bg-slate-300 justify-start'
                  }`}
                  aria-label="Toggle TalGol Keyboard"
                >
                  <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
                </button>
              </div>
              <div className="p-4 flex items-center justify-between opacity-60">
                <div>
                  <div className="text-sm font-medium text-slate-700">System Default Keyboard</div>
                  <div className="text-xs text-slate-500">Multilingual input</div>
                </div>
                <div className="w-12 h-7 rounded-full bg-teal-600/50 p-1 flex items-center justify-end">
                  <span className="w-5 h-5 rounded-full bg-white block" />
                </div>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAndroidSettingsSheet(false)}
                className="px-2 py-0.5 text-xs font-medium text-slate-600 hover:text-slate-900 rounded-lg"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!imeEnabled) onEnableIme();
                  setShowAndroidSettingsSheet(false);
                }}
                className="px-2 py-0.5 text-xs font-semibold bg-slate-900 text-white rounded-lg hover:bg-slate-800"
              >
                Enable &amp; Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Simulated Android Input Method Picker for Step 2 */}
      {showInputPickerSheet && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl border border-slate-200 p-6 shadow-xl">
            <div className="w-10 h-1 bg-slate-200 rounded-full mx-auto mb-4 sm:hidden" />
            <h3 className="text-lg font-bold text-slate-900">Choose Input Method</h3>
            <p className="text-xs text-slate-500 mt-1">
              Select which keyboard handles your text input
            </p>

            <div className="mt-5 space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  onSelectIme();
                  setShowInputPickerSheet(false);
                }}
                className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition-colors ${
                  imeSelected
                    ? 'border-teal-600 bg-teal-50/70'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div>
                  <div className="text-sm font-semibold text-slate-900">TalGol Keyboard</div>
                  <div className="text-xs text-slate-500">TalGol বাংলা / English QWERTY</div>
                </div>
                <span
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    imeSelected ? 'border-teal-600' : 'border-slate-300'
                  }`}
                >
                  {imeSelected && <span className="w-2.5 h-2.5 rounded-full bg-teal-600" />}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setShowInputPickerSheet(false)}
                className="w-full p-4 rounded-2xl border border-slate-200 text-left flex items-center justify-between hover:bg-slate-50"
              >
                <div>
                  <div className="text-sm font-medium text-slate-700">System Default Keyboard</div>
                  <div className="text-xs text-slate-500">Standard system IME</div>
                </div>
                <span className="w-5 h-5 rounded-full border-2 border-slate-300" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
