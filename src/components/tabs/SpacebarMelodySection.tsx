import React, { useMemo, useState } from 'react';
import { Music2, Play, Sparkles, Volume2 } from 'lucide-react';
import {
  buildSpacebarWordMelody,
  mergeSpacebarMelodyConfig,
  SPACEBAR_MELODY_STYLES,
  SpacebarMelodyConfig,
} from '../../utils/spacebarMelody';
import { playSpacebarWordMelody } from '../../utils/soundEngine';

interface SpacebarMelodySectionProps {
  config?: Partial<SpacebarMelodyConfig>;
  onUpdateConfig: (next: SpacebarMelodyConfig) => void;
}

export const SpacebarMelodySection: React.FC<SpacebarMelodySectionProps> = ({
  config,
  onUpdateConfig,
}) => {
  const cfg = useMemo(() => mergeSpacebarMelodyConfig(config), [config]);
  const [sampleWord, setSampleWord] = useState('বাংলা');
  const [playingIdx, setPlayingIdx] = useState<number | null>(null);

  const previewNotes = useMemo(
    () => buildSpacebarWordMelody(sampleWord, cfg.tempoMs, 16),
    [sampleWord, cfg.tempoMs]
  );

  const handleUpdate = (patch: Partial<SpacebarMelodyConfig>) => {
    onUpdateConfig({ ...cfg, ...patch });
  };

  const handlePlayPreview = (wordOverride?: string, styleOverride?: SpacebarMelodyConfig['style']) => {
    const wordToPlay = (wordOverride ?? sampleWord).trim() || 'hello';
    const nextCfg: SpacebarMelodyConfig = {
      ...cfg,
      ...(styleOverride ? { style: styleOverride } : {}),
    };
    const count = playSpacebarWordMelody(wordToPlay, nextCfg, undefined, true);
    if (count > 0) {
      const notes = buildSpacebarWordMelody(wordToPlay, nextCfg.tempoMs, 16);
      notes.forEach((n, idx) => {
        window.setTimeout(() => setPlayingIdx(idx), n.delayMs);
      });
      window.setTimeout(
        () => setPlayingIdx(null),
        notes[notes.length - 1].delayMs + 280
      );
    }
  };

  return (
    <div data-testid="spacebar-melody-section" className="space-y-4">
      {/* Enable toggle banner */}
      <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-gradient-to-r from-indigo-50/90 to-fuchsia-50/70 border border-indigo-200/80">
        <div className="min-w-0">
          <div className="text-xs sm:text-sm font-bold text-slate-900">
            Spacebar চাপলেই টাইপ করা প্রতিটি Key অনুযায়ী মিউজিক বাজবে
          </div>
          <div className="text-[11px] text-slate-600 mt-0.5">
            যতটি অক্ষর/কি টাইপ করবেন ঠিক ততটি সুরেলা নোট পরপর বেজে উঠবে।
          </div>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={cfg.enabled}
          data-testid="spacebar-melody-toggle"
          onClick={() => {
            const nextEnabled = !cfg.enabled;
            handleUpdate({ enabled: nextEnabled });
            if (nextEnabled) {
              handlePlayPreview(sampleWord, cfg.style);
            }
          }}
          className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors ${
            cfg.enabled
              ? 'bg-indigo-600 border-indigo-700'
              : 'bg-slate-200 border-slate-300'
          }`}
        >
          <span
            className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${
              cfg.enabled ? 'translate-x-[23px]' : 'translate-x-[3px]'
            }`}
          />
        </button>
      </div>

      {/* Instrument Style Grid */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
            <Music2 className="w-3.5 h-3.5 text-indigo-600" />
            Music Instrument Style
          </span>
          <span className="text-[11px] font-semibold text-indigo-600">
            {SPACEBAR_MELODY_STYLES.find((s) => s.id === cfg.style)?.label}
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {SPACEBAR_MELODY_STYLES.map((style) => {
            const active = cfg.style === style.id;
            return (
              <button
                key={style.id}
                type="button"
                data-testid={`melody-style-${style.id}`}
                onClick={() => {
                  handleUpdate({ style: style.id, enabled: true });
                  handlePlayPreview(sampleWord, style.id);
                }}
                className={`p-2.5 rounded-xl border text-left transition-all active:scale-[0.98] ${
                  active
                    ? 'bg-indigo-600 border-indigo-700 text-white shadow-sm'
                    : 'bg-white border-slate-200 hover:border-indigo-300 text-slate-900'
                }`}
              >
                <div className="text-xs font-bold leading-tight">{style.label}</div>
                <div
                  className={`text-[10.5px] mt-0.5 leading-snug ${
                    active ? 'text-indigo-100' : 'text-slate-500'
                  }`}
                >
                  {style.subtitle}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tempo & Volume Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50/90 border border-slate-200/80 rounded-xl p-3">
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-700">
            <span>Note Speed (Tempo)</span>
            <span className="text-indigo-700 font-bold">{cfg.tempoMs}ms</span>
          </div>
          <input
            type="range"
            min={45}
            max={145}
            value={cfg.tempoMs}
            onChange={(e) => handleUpdate({ tempoMs: Number(e.target.value) })}
            className="w-full accent-indigo-600"
          />
          <div className="flex justify-between text-[10px] text-slate-400">
            <span>Fast</span>
            <span>Relaxed</span>
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-700">
            <span className="flex items-center gap-1">
              <Volume2 className="w-3.5 h-3.5 text-indigo-600" />
              Melody Volume
            </span>
            <span className="text-indigo-700 font-bold">{cfg.volume}%</span>
          </div>
          <input
            type="range"
            min={10}
            max={100}
            value={cfg.volume}
            onChange={(e) => handleUpdate({ volume: Number(e.target.value) })}
            className="w-full accent-fuchsia-600"
          />
        </div>
      </div>

      {/* Interactive Word Melody Tester */}
      <div className="rounded-xl border border-indigo-200/80 bg-white p-3 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-fuchsia-600" />
            Test Any Word Melody
          </span>
          <span className="text-[10.5px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md">
            {previewNotes.length} notes
          </span>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={sampleWord}
            onChange={(e) => setSampleWord(e.target.value)}
            placeholder="যেমন: বাংলা বা hello"
            className="flex-1 min-w-0 h-9 px-3 rounded-lg border border-slate-200 text-xs font-semibold text-slate-900 focus:outline-none focus:border-indigo-500"
          />
          <button
            type="button"
            data-testid="spacebar-melody-preview-btn"
            onClick={() => handlePlayPreview()}
            className="h-9 px-3.5 rounded-lg bg-gradient-to-r from-indigo-600 to-fuchsia-600 hover:brightness-110 text-white text-xs font-bold flex items-center gap-1.5 shrink-0 active:scale-95 transition-all"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Play</span>
          </button>
        </div>

        {previewNotes.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
            {previewNotes.map((n, idx) => (
              <span
                key={`${idx}-${n.char}`}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg border text-[11px] font-bold transition-all ${
                  playingIdx === idx
                    ? 'bg-indigo-600 border-indigo-700 text-white scale-110 shadow-sm'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <span>{n.char}</span>
                <span
                  className={`text-[9.5px] font-semibold ${
                    playingIdx === idx ? 'text-indigo-100' : 'text-slate-400'
                  }`}
                >
                  {Math.round(n.freq)}Hz
                </span>
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
