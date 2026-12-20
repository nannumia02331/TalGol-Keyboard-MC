import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  HardDrive,
  Home,
  Keyboard,
  LayoutGrid,
  Maximize2,
  Paintbrush,
  Palette,
  Settings,
  Smile,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { HomeCardGrid } from './components/HomeCardGrid';
import { IntroSetupView } from './components/IntroSetupView';
import { LiveKeyboardEmulator } from './components/LiveKeyboardEmulator';
import { BackupTab } from './components/tabs/BackupTab';
import { DeskBuddyTab } from './components/tabs/DeskBuddyTab';
import { EffectTab } from './components/tabs/EffectTab';
import { LayoutEditorStudioTab } from './components/tabs/LayoutEditorStudioTab';
import { SettingsTab } from './components/tabs/SettingsTab';
import { SizeTab } from './components/tabs/SizeTab';
import { TalGolThemesTab } from './components/tabs/TalGolThemesTab';
import { ThemeEditorStudioTab } from './components/tabs/ThemeEditorStudioTab';
import { ThemeGeneratorTab } from './components/tabs/ThemeGeneratorTab';
import { INITIAL_TALGOL_STATE } from './data/defaultData';
import { HomeTab, TalGolState } from './types/keyboard';
import { getNativeImeConnection, syncConfigToNativeAndroid } from './utils/androidBridge';
import {
  ensurePresetEmojiFontStylesheet,
  registerAndInjectCustomFonts,
} from './utils/fontManager';
import {
  loadTalGolState,
  mergeWithDefaults,
  resetTalGolState,
  saveTalGolState,
} from './utils/storage';
import {
  isMainLanguageLayout,
  loadLastLanguageLayoutId,
  resolvePreferredMainLayoutId,
  saveLastLanguageLayoutId,
} from './utils/languageLayoutSwitch';

const VALID_TABS: HomeTab[] = [
  'home',
  'settings',
  'layout_studio',
  'talgol_themes',
  'theme_studio',
  'theme_generator',
  'size',
  'effect',
  'backup',
  'desk_buddy',
];

function normalizeIncomingTab(rawTab: string | null | undefined): HomeTab | null {
  if (!rawTab) return null;
  if (rawTab === 'theme' || rawTab === 'pandora' || rawTab === 'pandora_animated' || rawTab === 'theme_store') {
    return 'talgol_themes';
  }
  if (rawTab === 'sound') return 'size';
  if (rawTab === 'keyrules') return 'settings';
  return VALID_TABS.includes(rawTab as HomeTab) ? (rawTab as HomeTab) : null;
}

export default function App() {
  const isImeMode =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('mode') === 'ime';

  const [state, setState] = useState<TalGolState>(INITIAL_TALGOL_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [activeTab, setActiveTab] = useState<HomeTab>('home');
  const [activePreviewLayoutId, setActivePreviewLayoutId] = useState<string>(() =>
    resolvePreferredMainLayoutId(
      INITIAL_TALGOL_STATE.layouts,
      loadLastLanguageLayoutId(),
      INITIAL_TALGOL_STATE.settings.defaultLayouts.main
    )
  );
  const [selectedKeyForSizing, setSelectedKeyForSizing] = useState<string | null>(null);
  const [mobileShowPreview, setMobileShowPreview] = useState(false);
  const [isDesktopLg, setIsDesktopLg] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );
  const savedScrollYRef = useRef(0);
  const savedScrollTabRef = useRef<HomeTab>('home');
  const prevMobileShowPreviewRef = useRef(false);
  const hasHydratedOnceRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 1024px)');
    setIsDesktopLg(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsDesktopLg(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useLayoutEffect(() => {
    const wasPreview = prevMobileShowPreviewRef.current;
    prevMobileShowPreviewRef.current = mobileShowPreview;
    if (wasPreview && !mobileShowPreview && savedScrollTabRef.current === activeTab) {
      const targetY = savedScrollYRef.current;
      window.scrollTo(0, targetY);
      requestAnimationFrame(() => {
        window.scrollTo(0, targetY);
        requestAnimationFrame(() => {
          window.scrollTo(0, targetY);
        });
      });
    }
  }, [mobileShowPreview, activeTab]);

  useEffect(() => {
    const hydrateState = async () => {
      let loaded = await loadTalGolState();
      if (isImeMode) {
        const rawNative = getNativeImeConnection()?.getSavedConfig?.();
        if (rawNative) {
          try {
            const parsed = JSON.parse(rawNative) as Partial<TalGolState>;
            if (parsed.layouts && parsed.themes && parsed.settings) {
              loaded = mergeWithDefaults({ ...loaded, ...parsed });
            }
          } catch {
            // fallback to loaded state
          }
        }
      }
      setState(loaded);
      const preferredMainId = resolvePreferredMainLayoutId(
        loaded.layouts,
        loadLastLanguageLayoutId(),
        loaded.settings.defaultLayouts.main
      );
      const isInitialHydrate = !hasHydratedOnceRef.current;
      hasHydratedOnceRef.current = true;
      setActivePreviewLayoutId((curr) => {
        if (isInitialHydrate) return preferredMainId;
        if (isImeMode && curr && loaded.layouts.some((l) => l.id === curr)) return curr;
        return preferredMainId;
      });

      const urlTab =
        typeof window !== 'undefined'
          ? new URLSearchParams(window.location.search).get('tab')
          : null;
      const nativeTab = !isImeMode ? window.TalGolNativeIME?.consumePendingOpenTab?.() : '';
      const resolvedTab = normalizeIncomingTab(nativeTab || urlTab);

      if (resolvedTab) {
        setActiveTab(resolvedTab);
        setShowIntro(false);
        setMobileShowPreview(false);
      } else {
        const alreadyDone =
          loaded.settings.skipIntro ||
          (loaded.settings.imeEnabledInAndroid && loaded.settings.imeSelectedAsActive);
        setShowIntro(!alreadyDone);
      }
      setHydrated(true);
    };

    hydrateState();

    if (!isImeMode) {
      window.__talgolOpenTab = (tab: string) => {
        const resolved = normalizeIncomingTab(tab);
        if (resolved) {
          setShowIntro(false);
          setActiveTab(resolved);
          setMobileShowPreview(false);
        }
      };
      const onHostResume = () => {
        const nativeTab = window.TalGolNativeIME?.consumePendingOpenTab?.();
        const resolved = normalizeIncomingTab(nativeTab);
        if (resolved) {
          setShowIntro(false);
          setActiveTab(resolved);
          setMobileShowPreview(false);
        }
      };
      window.addEventListener('focus', onHostResume);
      return () => {
        delete window.__talgolOpenTab;
        window.removeEventListener('focus', onHostResume);
      };
    }

    const onRefresh = () => {
      hydrateState();
    };
    window.addEventListener('focus', onRefresh);
    document.addEventListener('visibilitychange', onRefresh);
    return () => {
      window.removeEventListener('focus', onRefresh);
      document.removeEventListener('visibilitychange', onRefresh);
    };
  }, [isImeMode]);

  const latestStateRef = useRef<TalGolState>(state);
  latestStateRef.current = state;

  useEffect(() => {
    if (!hydrated) return;
    const timer = window.setTimeout(() => {
      saveTalGolState(state);
      syncConfigToNativeAndroid(state);
    }, 350);

    const flushSave = () => {
      saveTalGolState(latestStateRef.current);
      syncConfigToNativeAndroid(latestStateRef.current);
    };
    window.addEventListener('pagehide', flushSave);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('pagehide', flushSave);
    };
  }, [state, hydrated]);

  useEffect(() => {
    registerAndInjectCustomFonts(state.customFonts ?? []);
  }, [state.customFonts]);

  useEffect(() => {
    ensurePresetEmojiFontStylesheet(state.settings.emojiFontPreset);
  }, [state.settings.emojiFontPreset]);

  const handleChangeActivePreviewLayout = useCallback((layoutId: string) => {
    setActivePreviewLayoutId(layoutId);
    const matched = latestStateRef.current.layouts.find((l) => l.id === layoutId);
    if (matched && isMainLanguageLayout(matched)) {
      saveLastLanguageLayoutId(matched.id);
    }
  }, []);

  const handleResetAll = async () => {
    const fresh = await resetTalGolState();
    saveLastLanguageLayoutId(fresh.settings.defaultLayouts.main);
    setState(fresh);
    setActivePreviewLayoutId(fresh.settings.defaultLayouts.main);
    setShowIntro(true);
    setActiveTab('home');
  };

  if (isImeMode) {
    return (
      <div className="min-h-screen bg-transparent flex flex-col justify-end">
        <LiveKeyboardEmulator
          state={state}
          activePreviewLayoutId={activePreviewLayoutId}
          onChangeActivePreviewLayout={handleChangeActivePreviewLayout}
          onNavigateTab={(tab) => {
            const conn = getNativeImeConnection();
            if (conn?.openAppTab) {
              conn.openAppTab(tab);
            } else if (conn?.openAppHome) {
              conn.openAppHome();
            } else if (typeof window !== 'undefined') {
              window.location.href = `${window.location.pathname}?tab=${tab}`;
            }
          }}
          onUpdateState={setState}
          imeOnlyMode
        />
      </div>
    );
  }

  if (showIntro) {
    return (
      <IntroSetupView
        imeEnabled={state.settings.imeEnabledInAndroid}
        imeSelected={state.settings.imeSelectedAsActive}
        onEnableIme={() =>
          setState((prev) => ({
            ...prev,
            settings: { ...prev.settings, imeEnabledInAndroid: true },
          }))
        }
        onSelectIme={() =>
          setState((prev) => ({
            ...prev,
            settings: { ...prev.settings, imeSelectedAsActive: true },
          }))
        }
        onSyncNativeStatus={(enabled, selected) =>
          setState((prev) => ({
            ...prev,
            settings: {
              ...prev.settings,
              imeEnabledInAndroid: enabled,
              imeSelectedAsActive: selected,
            },
          }))
        }
        onContinue={() => {
          setState((prev) => ({
            ...prev,
            settings: { ...prev.settings, skipIntro: true },
          }));
          setShowIntro(false);
        }}
      />
    );
  }

  const navItems: Array<{
    id: HomeTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'layout_studio', label: 'Layout Editor Studio', icon: LayoutGrid },
    { id: 'talgol_themes', label: 'TalGol Themes', icon: Palette },
    { id: 'theme_studio', label: 'Theme Editor Studio', icon: Paintbrush },
    { id: 'theme_generator', label: 'Theme Generator', icon: Wand2 },
    { id: 'size', label: 'Size & Sound', icon: Maximize2 },
    { id: 'effect', label: 'Effect', icon: Sparkles },
    { id: 'backup', label: 'Backup', icon: HardDrive },
    { id: 'desk_buddy', label: 'Desk Buddy', icon: Smile },
  ];

  const isEdgeToEdgeStudio = activeTab === 'layout_studio' || activeTab === 'theme_studio';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Vibrant Reference-Matched Top Header & Tabs */}
      <header className="sticky top-0 z-30 bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 text-white border-b border-blue-300/40 shadow-[0_6px_22px_rgba(37,99,235,0.28)] px-4 sm:px-6 h-14 flex items-center justify-between gap-6">
        <button
          type="button"
          onClick={() => setActiveTab('home')}
          className="inline-flex items-center gap-2 text-base sm:text-lg font-extrabold tracking-tight whitespace-nowrap shrink-0"
        >
          <span className="w-8 h-8 rounded-xl bg-white/20 border border-white/40 flex items-center justify-center shadow-xs">
            <Keyboard className="w-4 h-4 text-yellow-300" />
          </span>
          <span className="text-white">TalGol</span>
          <span className="text-yellow-300">Keyboard</span>
        </button>

        <nav className="hidden lg:flex items-center gap-1.5 text-sm font-semibold overflow-x-auto no-scrollbar py-1">
          {navItems.slice(0, 6).map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`whitespace-nowrap shrink-0 px-2 py-0.5 rounded-xl transition-colors ${
                  active
                    ? 'bg-white text-indigo-700 font-bold shadow-[0_3px_10px_rgba(30,58,138,0.28)]'
                    : 'text-sky-100/95 hover:text-white hover:bg-white/15'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              const currentY =
                window.scrollY ||
                document.documentElement.scrollTop ||
                document.body.scrollTop ||
                0;
              if (!mobileShowPreview) {
                savedScrollYRef.current = currentY;
                savedScrollTabRef.current = activeTab;
                window.setTimeout(() => {
                  window.dispatchEvent(new CustomEvent('talgol:preview-show-transition'));
                }, 16);
              }
              setMobileShowPreview((p) => !p);
            }}
            className="lg:hidden px-2 py-0.5 rounded-xl bg-white text-indigo-800 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-[0_3px_10px_rgba(30,58,138,0.25)] hover:bg-sky-50 transition-colors"
          >
            <Keyboard className="w-3.5 h-3.5 text-indigo-600" />
            {mobileShowPreview ? 'Hide Keyboard' : 'Test Keyboard'}
          </button>
          <button
            type="button"
            onClick={() => setShowIntro(true)}
            className="hidden lg:inline-flex px-2 py-0.5 rounded-xl bg-white text-indigo-800 text-xs font-bold hover:bg-sky-50 transition-colors whitespace-nowrap shrink-0 shadow-[0_3px_10px_rgba(30,58,138,0.25)]"
          >
            IME Setup
          </button>
        </div>
      </header>

      {/* Main Studio Workspace */}
      <main
        className={
          isEdgeToEdgeStudio
            ? 'flex-1 w-full m-0 p-0 pb-20 lg:pb-0'
            : 'flex-1 max-w-7xl w-full mx-auto px-2.5 sm:px-6 py-5 sm:py-6 pb-24 lg:pb-10'
        }
      >
        {/* Sub-Navigation Tab Strip on Studio Workspace */}
        <div
          className={`flex items-center justify-between gap-3 ${
            isEdgeToEdgeStudio ? 'mb-1.5 px-1.5 pt-1' : 'mb-6'
          }`}
        >
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5 w-full">
            {activeTab !== 'home' && (
              <button
                type="button"
                onClick={() => setActiveTab('home')}
                className="px-2 py-0.5 rounded-xl bg-white border border-indigo-200 hover:bg-indigo-50 text-xs font-bold text-indigo-800 flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-[0_2px_8px_rgba(59,130,246,0.12)] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-indigo-600" />
                Home
              </button>
            )}
            <div className="flex items-center gap-1.5 bg-gradient-to-r from-sky-100/85 via-indigo-100/85 to-purple-100/85 border border-indigo-200/80 p-1 rounded-2xl shadow-[0_3px_12px_rgba(59,130,246,0.1)]">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`px-2 py-0.5 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white shadow-[0_4px_12px_rgba(79,70,229,0.34)] border border-indigo-300/60'
                        : 'bg-white/95 text-indigo-950 hover:bg-white border border-indigo-200/60 shadow-xs'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${active ? 'text-yellow-300' : 'text-indigo-600'}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div
          className={`grid grid-cols-1 lg:grid-cols-12 items-start ${
            isEdgeToEdgeStudio ? 'gap-2 lg:gap-4' : 'gap-6'
          }`}
        >
          {/* Configuration / Home Column */}
          <div className={`lg:col-span-7 ${mobileShowPreview ? 'hidden lg:block' : 'block'}`}>
            {activeTab === 'home' && (
              <HomeCardGrid state={state} onSelectTab={(tab) => setActiveTab(tab)} />
            )}
            {activeTab === 'settings' && (
              <SettingsTab
                state={state}
                activePreviewLayoutId={activePreviewLayoutId}
                onUpdateState={setState}
                onOpenIntroWizard={() => setShowIntro(true)}
                onResetAll={handleResetAll}
              />
            )}
            {activeTab === 'layout_studio' && (
              <LayoutEditorStudioTab
                state={state}
                activePreviewLayoutId={activePreviewLayoutId}
                onSelectPreviewLayout={handleChangeActivePreviewLayout}
                onSelectKeyForSizing={setSelectedKeyForSizing}
                onUpdateState={setState}
              />
            )}
            {activeTab === 'talgol_themes' && (
              <TalGolThemesTab
                state={state}
                activePreviewLayoutId={activePreviewLayoutId}
                onUpdateState={setState}
                onNavigateTab={(tab) => setActiveTab(tab)}
              />
            )}
            {activeTab === 'theme_studio' && (
              <ThemeEditorStudioTab
                state={state}
                activePreviewLayoutId={activePreviewLayoutId}
                onSelectPreviewLayout={handleChangeActivePreviewLayout}
                onUpdateState={setState}
              />
            )}
            {activeTab === 'theme_generator' && (
              <ThemeGeneratorTab
                state={state}
                activePreviewLayoutId={activePreviewLayoutId}
                onSelectPreviewLayout={handleChangeActivePreviewLayout}
                onUpdateState={setState}
                onBackHome={() => setActiveTab('home')}
              />
            )}
            {activeTab === 'size' && (
              <SizeTab
                state={state}
                activePreviewLayoutId={activePreviewLayoutId}
                onSelectPreviewLayout={handleChangeActivePreviewLayout}
                selectedKeyId={selectedKeyForSizing}
                onSelectKeyId={setSelectedKeyForSizing}
                onUpdateState={setState}
              />
            )}
            {activeTab === 'effect' && (
              <EffectTab
                state={state}
                activePreviewLayoutId={activePreviewLayoutId}
                onSelectPreviewLayout={handleChangeActivePreviewLayout}
                onUpdateState={setState}
              />
            )}
            {activeTab === 'backup' && (
              <BackupTab state={state} onUpdateState={setState} />
            )}
            {activeTab === 'desk_buddy' && (
              <DeskBuddyTab state={state} onUpdateState={setState} />
            )}
          </div>

          {/* Live Keyboard & Suggestion Bar Column (only mount on desktop lg or when mobile preview is open) */}
          {(isDesktopLg || mobileShowPreview) && (
            <div className={`lg:col-span-5 lg:sticky lg:top-16 self-start ${mobileShowPreview ? 'block' : 'hidden lg:block'}`}>
              <LiveKeyboardEmulator
                state={state}
                activePreviewLayoutId={activePreviewLayoutId}
                onChangeActivePreviewLayout={handleChangeActivePreviewLayout}
                onNavigateTab={(tab) => {
                  setActiveTab(tab);
                  setMobileShowPreview(false);
                }}
                onUpdateState={setState}
                selectedKeyForSizing={
                  activeTab === 'size' || activeTab === 'layout_studio' ? selectedKeyForSizing : null
                }
                onSelectKeyForSizing={(id) => setSelectedKeyForSizing(id)}
              />
            </div>
          )}
        </div>
      </main>

      {/* Mobile Bottom Thumb Navigation Bar */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 rounded-t-[22px] bg-gradient-to-b from-white/98 to-indigo-50/98 border-t border-indigo-200/85 shadow-[0_-8px_26px_rgba(59,130,246,0.14)] flex items-center overflow-x-auto no-scrollbar gap-1.5 px-2.5 h-16">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id && !mobileShowPreview;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveTab(item.id);
                setMobileShowPreview(false);
              }}
              className={`shrink-0 min-w-[78px] px-2.5 py-1 flex flex-col items-center justify-center min-h-[48px] rounded-2xl transition-colors ${
                active
                  ? 'bg-gradient-to-b from-indigo-100 via-violet-100 to-blue-100 text-indigo-700 border border-indigo-200/85 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_3px_10px_rgba(99,102,241,0.18)] font-bold'
                  : 'text-slate-500 hover:text-indigo-800'
              }`}
            >
              <Icon className={`w-5 h-5 shrink-0 ${active ? 'text-indigo-600' : 'text-slate-500'}`} />
              <span className={`text-[10px] mt-1 whitespace-nowrap ${active ? 'font-bold text-indigo-800' : 'font-medium'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
