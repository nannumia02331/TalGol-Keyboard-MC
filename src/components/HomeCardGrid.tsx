import React from 'react';
import {
  HardDrive,
  LayoutGrid,
  Maximize2,
  Paintbrush,
  Palette,
  SlidersHorizontal,
  Smile,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { HomeTab, TalGolState } from '../types/keyboard';

interface HomeCardGridProps {
  state: TalGolState;
  onSelectTab: (tab: HomeTab) => void;
}

export const HomeCardGrid: React.FC<HomeCardGridProps> = ({ state, onSelectTab }) => {
  const activeTheme = state.themes.find((t) => t.id === state.activeThemeId) ?? state.themes[0];
  const mainLayout = state.layouts.find((l) => l.id === state.settings.defaultLayouts.main);

  const quickTabs: Array<{
    id: HomeTab;
    label: string;
    circleBg: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    {
      id: 'talgol_themes',
      label: 'TalGol Themes',
      circleBg: '#E91E63',
      icon: Palette,
    },
    {
      id: 'settings',
      label: 'Settings',
      circleBg: '#007BFF',
      icon: SlidersHorizontal,
    },
    {
      id: 'layout_studio',
      label: 'Layout Studio',
      circleBg: '#00897B',
      icon: LayoutGrid,
    },
    {
      id: 'theme_studio',
      label: 'Theme Studio',
      circleBg: '#FF9800',
      icon: Paintbrush,
    },
    {
      id: 'theme_generator',
      label: 'Theme Generator',
      circleBg: '#6366F1',
      icon: Wand2,
    },
    {
      id: 'size',
      label: 'Size & Sound',
      circleBg: '#10B981',
      icon: Maximize2,
    },
    {
      id: 'effect',
      label: 'Effect',
      circleBg: '#8E24AA',
      icon: Sparkles,
    },
    {
      id: 'backup',
      label: 'Backup',
      circleBg: '#16A34A',
      icon: HardDrive,
    },
    {
      id: 'desk_buddy',
      label: 'Desk Buddy',
      circleBg: '#0EA5E9',
      icon: Smile,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Developer Credit Banner Image & Bengali Tagline */}
      <div className="space-y-2.5 text-center">
        <div className="overflow-hidden rounded-2xl bg-amber-50/45 shadow-sm border border-amber-200">
          <img
            src="/assets/images/nannu_banner.png"
            alt="Developed by Md. Nannu Mia — TalGol Bangla Keyboard Studio"
            className="w-full h-auto block object-contain"
          />
        </div>
        <p className="text-sm sm:text-base font-bold tracking-tight text-teal-800 bg-gradient-to-r from-teal-700 via-indigo-700 to-emerald-700 bg-clip-text text-transparent px-2">
          “কথা জমলে লিখুন অল্প কথায়, বিনা বাঁধায়”
        </p>
      </div>

      {/* 4-Column Circular Quick-Access Workspace Tabs Card */}
      <div className="bg-emerald-50/45 border border-emerald-200 rounded-3xl p-5 sm:p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
              <rect x="3" y="3" width="7.5" height="7.5" rx="1.6" />
              <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.6" />
              <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.6" />
              <rect x="14.5" y="3.5" width="6.5" height="6.5" rx="1.4" transform="rotate(45 17.75 6.75)" />
            </svg>
          </div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            কুইক ফিচার ও শর্টকাট
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-x-2 gap-y-6">
          {quickTabs.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className="group flex flex-col items-center text-center gap-2 focus:outline-none"
              >
                <div
                  style={{ backgroundColor: item.circleBg }}
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center text-white shadow-sm transition-transform duration-150 group-hover:scale-105 group-active:scale-95"
                >
                  <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
                </div>
                <span className="text-[11px] sm:text-xs font-semibold text-slate-800 leading-tight px-0.5">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Workspace Status Header */}
      <div className="bg-sky-50/45 border border-sky-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-teal-700">TalGol Studio</p>
          <h1 className="text-2xl font-bold text-slate-900 mt-0.5 text-balance">
            Customize your keyboard workspace
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Active layout: <span className="font-medium text-slate-800">{mainLayout?.name ?? 'TalGol Bangla'}</span>
            {' · '}
            Theme: <span className="font-medium text-slate-800">{activeTheme?.name}</span>
          </p>
        </div>
        <button
          type="button"
          onClick={() => onSelectTab('layout_studio')}
          className="px-4 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
        >
          Open Layout Editor Studio
        </button>
      </div>
    </div>
  );
};
