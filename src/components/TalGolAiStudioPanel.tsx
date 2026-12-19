import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUp,
  Award,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronRight,
  Coffee,
  Copy,
  CornerDownLeft,
  FileText,
  Handshake,
  Heart,
  Keyboard,
  Languages,
  Laugh,
  Lightbulb,
  MessageSquareReply,
  Mic,
  RefreshCw,
  Repeat2,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Smile,
  Sparkles,
  SpellCheck2,
  TrendingUp,
  Type,
  Wand2,
  X,
} from 'lucide-react';
import {
  AiStudioAction,
  AiStudioResult,
  generateReplyForTone,
  REPLY_TONES,
  ReplyTone,
  runAiStudioAction,
} from '../utils/aiStudioEngine';

export type AiTypingTarget = 'prompt' | 'chat';

interface TalGolAiStudioPanelProps {
  currentText: string;
  smartFormattingEnabled: boolean;
  promptValue?: string;
  onPromptChange?: (value: string) => void;
  chatValue?: string;
  onChatChange?: (value: string) => void;
  autoRunAction?: AiTypingTarget | null;
  onAutoRunHandled?: () => void;
  onRequestKeyboardTyping?: (target: AiTypingTarget) => void;
  onInsertText: (text: string) => void;
  onReplaceText: (text: string) => void;
  onStartVoiceAi: () => void;
  onOpenEmoji: () => void;
  onToggleSmartFormatting: () => void;
  onOpenAiVoiceHub: () => void;
  onClose: () => void;
}

type StudioView = 'menu' | 'result' | 'reply_tones' | 'chat' | 'more_tools';

interface ChatMessage {
  id: string;
  role: 'user' | 'ai';
  text: string;
}

interface ActionTileConfig {
  id: AiStudioAction;
  label: string;
  testId: string;
  icon: React.ComponentType<{ className?: string }>;
  iconColor: string;
  iconBg: string;
}

const CORE_EDIT_ACTIONS: ActionTileConfig[] = [
  {
    id: 'correct',
    label: 'Correct',
    testId: 'ai-btn-correct',
    icon: CheckCircle2,
    iconColor: 'text-emerald-600',
    iconBg: 'bg-emerald-50',
  },
  {
    id: 'spelling',
    label: 'Spelling',
    testId: 'ai-quick-spelling',
    icon: SpellCheck2,
    iconColor: 'text-sky-600',
    iconBg: 'bg-sky-50',
  },
  {
    id: 'rewrite',
    label: 'Rewrite',
    testId: 'ai-btn-rewrite',
    icon: RefreshCw,
    iconColor: 'text-indigo-600',
    iconBg: 'bg-indigo-50',
  },
  {
    id: 'improve',
    label: 'Improve',
    testId: 'ai-btn-improve',
    icon: TrendingUp,
    iconColor: 'text-teal-600',
    iconBg: 'bg-teal-50',
  },
];

const TRANSFORM_ACTIONS: ActionTileConfig[] = [
  {
    id: 'translate',
    label: 'Translate',
    testId: 'ai-btn-translate',
    icon: Languages,
    iconColor: 'text-blue-600',
    iconBg: 'bg-blue-50',
  },
  {
    id: 'paraphrase',
    label: 'Paraphrase',
    testId: 'ai-btn-paraphrase',
    icon: Repeat2,
    iconColor: 'text-violet-600',
    iconBg: 'bg-violet-50',
  },
  {
    id: 'summarize',
    label: 'Summarize',
    testId: 'ai-btn-summarize',
    icon: FileText,
    iconColor: 'text-amber-600',
    iconBg: 'bg-amber-50',
  },
  {
    id: 'reply',
    label: 'Reply',
    testId: 'ai-btn-reply',
    icon: MessageSquareReply,
    iconColor: 'text-rose-600',
    iconBg: 'bg-rose-50',
  },
];

const TONE_ICON_MAP: Record<ReplyTone, React.ComponentType<{ className?: string }>> = {
  Friendly: Smile,
  Professional: Briefcase,
  Formal: Award,
  Casual: Coffee,
  Funny: Laugh,
  Emotional: Heart,
  Confident: ShieldCheck,
  Polite: Handshake,
};

const ActionGridTile: React.FC<{
  item: ActionTileConfig;
  onClick: () => void;
}> = ({ item, onClick }) => {
  const Icon = item.icon;
  return (
    <button
      type="button"
      data-testid={item.testId}
      onClick={onClick}
      className="group h-[58px] px-1 rounded-2xl bg-white border border-slate-200/85 hover:border-indigo-300 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:shadow-[0_4px_12px_rgba(79,70,229,0.09)] flex flex-col items-center justify-center gap-1.5 transition-all duration-150 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 min-w-0"
    >
      <span
        className={`w-7 h-7 rounded-xl ${item.iconBg} flex items-center justify-center transition-transform duration-150 group-hover:scale-105`}
      >
        <Icon className={`w-4 h-4 ${item.iconColor} stroke-[2.1]`} />
      </span>
      <span className="text-[10.5px] font-semibold text-slate-800 tracking-tight leading-none whitespace-nowrap">
        {item.label}
      </span>
    </button>
  );
};

export const TalGolAiStudioPanel: React.FC<TalGolAiStudioPanelProps> = ({
  currentText,
  smartFormattingEnabled,
  promptValue,
  onPromptChange,
  chatValue,
  onChatChange,
  autoRunAction,
  onAutoRunHandled,
  onRequestKeyboardTyping,
  onInsertText,
  onReplaceText,
  onStartVoiceAi,
  onOpenEmoji,
  onToggleSmartFormatting,
  onOpenAiVoiceHub,
  onClose,
}) => {
  const [view, setView] = useState<StudioView>('menu');
  const [internalPrompt, setInternalPrompt] = useState('');
  const [selectedTone, setSelectedTone] = useState<ReplyTone>('Friendly');
  const [result, setResult] = useState<AiStudioResult | null>(null);
  const [selectedOutput, setSelectedOutput] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [internalChat, setInternalChat] = useState('');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'ai',
      text: 'হ্যালো! আমি TalGol AI। অনুবাদ, রিপ্লাই, ক্যাপশন বা যেকোনো প্রশ্নের উত্তর দিতে প্রস্তুত।',
    },
  ]);

  const promptInputRef = useRef<HTMLInputElement | null>(null);
  const chatInputRef = useRef<HTMLInputElement | null>(null);

  const promptInput = promptValue !== undefined ? promptValue : internalPrompt;
  const setPromptInput = (val: string) => {
    if (onPromptChange) onPromptChange(val);
    else setInternalPrompt(val);
  };

  const chatInput = chatValue !== undefined ? chatValue : internalChat;
  const setChatInput = (val: string) => {
    if (onChatChange) onChatChange(val);
    else setInternalChat(val);
  };

  const effectiveSourceText = promptInput.trim() || currentText.trim();

  const runAction = (action: AiStudioAction, overrideTone?: ReplyTone) => {
    const toneToUse = overrideTone ?? selectedTone;
    if (action === 'reply') {
      const res = runAiStudioAction('reply', effectiveSourceText, { tone: toneToUse });
      setResult(res);
      setSelectedOutput(res.output);
      setView('reply_tones');
      return;
    }
    const res = runAiStudioAction(action, effectiveSourceText, { tone: toneToUse });
    setResult(res);
    setSelectedOutput(res.output);
    setView('result');
  };

  const handleToneSelect = (tone: ReplyTone) => {
    setSelectedTone(tone);
    const replyText = generateReplyForTone(effectiveSourceText, tone);
    setSelectedOutput(replyText);
    setResult((prev) => ({
      action: 'reply',
      title: `Reply · ${tone}`,
      output: replyText,
      variants: [
        replyText,
        generateReplyForTone(effectiveSourceText, tone === 'Friendly' ? 'Polite' : 'Friendly'),
      ],
      tone,
      language: prev?.language ?? 'bn',
    }));
  };

  const handleCopy = async (txt: string) => {
    if (!txt) return;
    try {
      await navigator.clipboard.writeText(txt);
    } catch {
      // Clipboard API may be blocked inside restricted frames
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  const handlePromptGenerate = () => {
    const trimmed = promptInput.trim();
    if (!trimmed) {
      if (currentText.trim()) {
        runAction('improve');
      }
      return;
    }
    const res = runAiStudioAction('prompt', trimmed, { tone: selectedTone });
    setResult(res);
    setSelectedOutput(res.output);
    setView('result');
  };

  const handleSendChat = () => {
    const msg = chatInput.trim();
    if (!msg) return;
    const userMsg: ChatMessage = { id: `u-${Date.now()}`, role: 'user', text: msg };
    const aiReply = runAiStudioAction('ai_chat', msg, { tone: selectedTone });
    const aiMsg: ChatMessage = { id: `a-${Date.now() + 1}`, role: 'ai', text: aiReply.output };
    setChatMessages((prev) => [...prev, userMsg, aiMsg]);
    setChatInput('');
  };

  useEffect(() => {
    if (!autoRunAction) return;
    if (autoRunAction === 'prompt') {
      handlePromptGenerate();
    } else if (autoRunAction === 'chat') {
      setView('chat');
      const msg = chatInput.trim();
      if (msg) {
        const userMsg: ChatMessage = { id: `u-${Date.now()}`, role: 'user', text: msg };
        const aiReply = runAiStudioAction('ai_chat', msg, { tone: selectedTone });
        const aiMsg: ChatMessage = { id: `a-${Date.now() + 1}`, role: 'ai', text: aiReply.output };
        setChatMessages((prev) => [...prev, userMsg, aiMsg]);
        setChatInput('');
      }
    }
    onAutoRunHandled?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoRunAction]);

  const activeNavTab: 'tools' | 'reply' | 'chat' =
    view === 'reply_tones' ? 'reply' : view === 'chat' ? 'chat' : 'tools';

  const headerTitle =
    view === 'result' && result
      ? result.title
      : view === 'more_tools'
      ? 'More Tools'
      : 'TalGol AI';

  return (
    <div
      data-testid="talgol-ai-studio-panel"
      onPointerDown={(e) => e.stopPropagation()}
      className="relative flex flex-col w-full h-full overflow-hidden p-2.5 text-slate-900"
      style={{
        background: 'linear-gradient(180deg, #F8FAFC 0%, #EEF2F7 100%)',
      }}
    >
      {/* Top Header: Clean Brand / Back + Segmented Mode Switcher + Close */}
      <div className="flex items-center justify-between gap-2 pb-2 shrink-0">
        <div className="flex items-center gap-1.5 min-w-0">
          {view === 'result' || view === 'more_tools' ? (
            <button
              type="button"
              data-testid="ai-studio-back-btn"
              onClick={() => setView('menu')}
              aria-label="Back to AI tools"
              className="w-7 h-7 rounded-lg bg-white border border-slate-200/90 text-slate-700 hover:bg-slate-50 flex items-center justify-center shadow-[0_1px_2px_rgba(15,23,42,0.04)] active:scale-95 shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
          ) : (
            <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white flex items-center justify-center shadow-xs shrink-0">
              <Sparkles className="w-3.5 h-3.5" />
            </span>
          )}
          <span className="text-[12px] font-bold tracking-tight text-slate-900 truncate whitespace-nowrap pr-1">
            {headerTitle}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {/* Segmented Top Switcher: Tools / Reply / Chat */}
          <div className="flex items-center p-0.5 rounded-lg bg-slate-200/75 border border-slate-200/80">
            <button
              type="button"
              onClick={() => setView('menu')}
              className={`px-2 py-1 rounded-md text-[10px] font-semibold leading-none whitespace-nowrap transition-all ${
                activeNavTab === 'tools'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tools
            </button>
            <button
              type="button"
              onClick={() => runAction('reply', selectedTone)}
              className={`px-2 py-1 rounded-md text-[10px] font-semibold leading-none whitespace-nowrap transition-all ${
                activeNavTab === 'reply'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Reply
            </button>
            <button
              type="button"
              data-testid="ai-btn-ai-chat"
              onClick={() => setView('chat')}
              className={`px-2 py-1 rounded-md text-[10px] font-semibold leading-none whitespace-nowrap transition-all ${
                activeNavTab === 'chat'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Chat
            </button>
          </div>

          <button
            type="button"
            data-testid="ai-studio-close-btn"
            onClick={onClose}
            aria-label="Close AI Studio"
            className="w-7 h-7 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 flex items-center justify-center transition-colors active:scale-95 shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ===== VIEW 1: REDESIGNED MAIN TOOLS WORKSPACE ===== */}
      {view === 'menu' && (
        <div className="flex-1 min-h-0 flex flex-col justify-between gap-2">
          {/* Primary Command / Prompt Bar */}
          <div className="flex items-center gap-1 pl-3 pr-1 py-1 rounded-xl bg-white border border-slate-200/90 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all shrink-0">
            <input
              ref={promptInputRef}
              type="text"
              data-testid="ai-prompt-input"
              value={promptInput}
              onChange={(e) => setPromptInput(e.target.value)}
              onPointerDown={(e) => e.stopPropagation()}
              onMouseDown={(e) => e.stopPropagation()}
              onTouchStart={(e) => e.stopPropagation()}
              onClick={() => promptInputRef.current?.focus()}
              onKeyDown={(e) => {
                e.stopPropagation();
                if (e.key === 'Enter') handlePromptGenerate();
              }}
              onKeyUp={(e) => e.stopPropagation()}
              placeholder="আপনার লেখা বা নির্দেশ লিখুন..."
              className="flex-1 min-w-0 bg-transparent text-[11.5px] font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none select-text touch-auto pointer-events-auto"
            />
            {onRequestKeyboardTyping && (
              <button
                type="button"
                data-testid="ai-open-kbd-btn"
                onClick={() => onRequestKeyboardTyping('prompt')}
                aria-label="Type with TalGol Keyboard"
                title="TalGol কিবোর্ড দিয়ে লিখুন"
                className="w-7 h-7 rounded-lg text-indigo-600 hover:bg-indigo-50 flex items-center justify-center shrink-0 active:scale-95 transition-all"
              >
                <Keyboard className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              data-testid="ai-generate-btn"
              onClick={handlePromptGenerate}
              aria-label="Generate"
              className="h-7 px-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[10.5px] font-semibold flex items-center gap-1 whitespace-nowrap shrink-0 active:scale-95 transition-all"
            >
              <span>Run</span>
              <ArrowUp className="w-3 h-3 stroke-[2.5]" />
            </button>
          </div>

          {/* Reordered Tool Matrix: Row 1 (Core Editing) + Row 2 (Transform & Reply) */}
          <div className="flex flex-col gap-1.5 shrink-0">
            <div className="grid grid-cols-4 gap-1.5">
              {CORE_EDIT_ACTIONS.map((item) => (
                <ActionGridTile
                  key={item.id}
                  item={item}
                  onClick={() => runAction(item.id)}
                />
              ))}
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {TRANSFORM_ACTIONS.map((item) => (
                <ActionGridTile
                  key={item.id}
                  item={item}
                  onClick={() =>
                    item.id === 'reply' ? runAction('reply', selectedTone) : runAction(item.id)
                  }
                />
              ))}
            </div>
          </div>

          {/* Bottom Utility Dock (Hairline divider, thumb-zone shortcuts) */}
          <div className="pt-1.5 border-t border-slate-200/80 grid grid-cols-5 gap-1 shrink-0">
            <button
              type="button"
              data-testid="ai-btn-voice-ai"
              onClick={() => {
                onClose();
                onStartVoiceAi();
              }}
              className="h-8 rounded-lg text-slate-600 hover:text-indigo-700 hover:bg-white/90 flex items-center justify-center gap-1 text-[10px] font-semibold whitespace-nowrap transition-colors active:scale-95"
            >
              <Mic className="w-3.5 h-3.5 text-slate-500" />
              <span>Voice</span>
            </button>
            <button
              type="button"
              data-testid="ai-quick-caption"
              onClick={() => runAction('caption')}
              className="h-8 rounded-lg text-slate-600 hover:text-indigo-700 hover:bg-white/90 flex items-center justify-center gap-1 text-[10px] font-semibold whitespace-nowrap transition-colors active:scale-95"
            >
              <Type className="w-3.5 h-3.5 text-slate-500" />
              <span>Caption</span>
            </button>
            <button
              type="button"
              data-testid="ai-quick-ideas"
              onClick={() => runAction('ideas')}
              className="h-8 rounded-lg text-slate-600 hover:text-indigo-700 hover:bg-white/90 flex items-center justify-center gap-1 text-[10px] font-semibold whitespace-nowrap transition-colors active:scale-95"
            >
              <Lightbulb className="w-3.5 h-3.5 text-slate-500" />
              <span>Ideas</span>
            </button>
            <button
              type="button"
              data-testid="ai-quick-emoji"
              onClick={onOpenEmoji}
              className="h-8 rounded-lg text-slate-600 hover:text-indigo-700 hover:bg-white/90 flex items-center justify-center gap-1 text-[10px] font-semibold whitespace-nowrap transition-colors active:scale-95"
            >
              <Smile className="w-3.5 h-3.5 text-slate-500" />
              <span>Emoji</span>
            </button>
            <button
              type="button"
              data-testid="ai-quick-more"
              onClick={() => setView('more_tools')}
              className="h-8 rounded-lg text-slate-600 hover:text-indigo-700 hover:bg-white/90 flex items-center justify-center gap-1 text-[10px] font-semibold whitespace-nowrap transition-colors active:scale-95"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500" />
              <span>More</span>
            </button>
          </div>
        </div>
      )}

      {/* ===== VIEW 2: REPLY STUDIO (8 TONES) ===== */}
      {view === 'reply_tones' && (
        <div className="flex-1 min-h-0 flex flex-col gap-2 overflow-hidden">
          <div className="flex items-center justify-between px-0.5 shrink-0">
            <span className="text-[10.5px] font-medium text-slate-500">
              Select tone · <span className="font-semibold text-slate-900">{selectedTone}</span>
            </span>
            <button
              type="button"
              onClick={() => handleToneSelect(selectedTone)}
              className="text-[10px] font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 whitespace-nowrap"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Regenerate</span>
            </button>
          </div>

          {/* Refined 4×2 Tone Grid */}
          <div data-testid="reply-tone-grid" className="grid grid-cols-4 gap-1.5 shrink-0">
            {REPLY_TONES.map((t) => {
              const active = selectedTone === t.id;
              const ToneIcon = TONE_ICON_MAP[t.id];
              return (
                <button
                  key={t.id}
                  type="button"
                  data-testid={`tone-btn-${t.id.toLowerCase()}`}
                  onClick={() => handleToneSelect(t.id)}
                  className={`h-[42px] px-1 rounded-xl border text-[9.5px] font-semibold flex flex-col items-center justify-center gap-1 leading-none whitespace-nowrap transition-all duration-150 active:scale-[0.96] ${
                    active
                      ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs'
                      : 'bg-white border-slate-200/85 text-slate-700 hover:border-indigo-300 hover:text-slate-900'
                  }`}
                >
                  <ToneIcon
                    className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-indigo-100' : 'text-slate-500'}`}
                  />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>

          {/* Reply Output Card */}
          <div
            data-testid="ai-result-output"
            className="flex-1 min-h-[54px] rounded-xl bg-white border border-slate-200/90 px-3 py-2 text-[11.5px] font-medium text-slate-900 leading-relaxed overflow-y-auto thin-scrollbar shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
          >
            {selectedOutput}
          </div>

          {/* Action Bar */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              data-testid="ai-insert-btn"
              onClick={() => onInsertText(selectedOutput)}
              className="flex-1 h-8 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-semibold flex items-center justify-center gap-1.5 active:scale-[0.98] transition-all"
            >
              <CornerDownLeft className="w-3.5 h-3.5" />
              <span>Insert</span>
            </button>
            <button
              type="button"
              data-testid="ai-replace-btn"
              onClick={() => onReplaceText(selectedOutput)}
              className="flex-1 h-8 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-semibold flex items-center justify-center gap-1.5 active:scale-[0.98] transition-all"
            >
              <Wand2 className="w-3.5 h-3.5" />
              <span>Replace</span>
            </button>
            <button
              type="button"
              onClick={() => handleCopy(selectedOutput)}
              aria-label="Copy output"
              className="w-9 h-8 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 flex items-center justify-center active:scale-95 transition-all shrink-0"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      )}

      {/* ===== VIEW 3: ACTION RESULT ===== */}
      {view === 'result' && result && (
        <div className="flex-1 min-h-0 flex flex-col gap-2 overflow-hidden">
          {result.corrections && result.corrections.length > 0 && (
            <div className="text-[10px] font-medium text-emerald-700 truncate shrink-0 px-0.5">
              {result.corrections.slice(0, 3).join(' · ')}
            </div>
          )}

          {result.variants.length > 1 ? (
            <div
              data-testid="ai-result-output"
              className="flex-1 min-h-0 overflow-y-auto thin-scrollbar space-y-1.5"
            >
              {result.variants.map((v, i) => {
                const isSelected = selectedOutput === v;
                return (
                  <button
                    key={`${i}-${v.slice(0, 12)}`}
                    type="button"
                    onClick={() => setSelectedOutput(v)}
                    className={`w-full text-left px-3 py-2 rounded-xl border text-[11px] leading-snug transition-all flex items-start gap-2 ${
                      isSelected
                        ? 'bg-indigo-50/90 border-indigo-400 text-indigo-950 font-semibold shadow-[0_1px_3px_rgba(79,70,229,0.12)]'
                        : 'bg-white border-slate-200/85 text-slate-700 hover:border-indigo-200 hover:bg-slate-50 font-medium'
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-3.5 h-3.5 rounded-full border shrink-0 flex items-center justify-center ${
                        isSelected ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-300 bg-white'
                      }`}
                    >
                      {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                    </span>
                    <span className="min-w-0 flex-1">{v}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div
              data-testid="ai-result-output"
              className="flex-1 min-h-[60px] rounded-xl bg-white border border-slate-200/90 px-3 py-2.5 text-[11.5px] font-medium text-slate-900 leading-relaxed shadow-[0_1px_2px_rgba(15,23,42,0.04)] overflow-y-auto thin-scrollbar"
            >
              {selectedOutput}
            </div>
          )}

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              data-testid="ai-insert-btn"
              onClick={() => onInsertText(selectedOutput)}
              className="flex-1 h-8 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-semibold flex items-center justify-center gap-1.5 active:scale-[0.98] transition-all"
            >
              <CornerDownLeft className="w-3.5 h-3.5" />
              <span>Insert</span>
            </button>
            <button
              type="button"
              data-testid="ai-replace-btn"
              onClick={() => onReplaceText(selectedOutput)}
              className="flex-1 h-8 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-semibold flex items-center justify-center gap-1.5 active:scale-[0.98] transition-all"
            >
              <Wand2 className="w-3.5 h-3.5" />
              <span>Replace</span>
            </button>
            <button
              type="button"
              onClick={() => handleCopy(selectedOutput)}
              aria-label="Copy output"
              className="w-9 h-8 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 flex items-center justify-center active:scale-95 transition-all shrink-0"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      )}

      {/* ===== VIEW 4: AI CHAT ===== */}
      {view === 'chat' && (
        <div className="flex-1 min-h-0 flex flex-col gap-2">
          <div className="flex-1 min-h-0 overflow-y-auto thin-scrollbar space-y-2 pr-0.5">
            {chatMessages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] px-3 py-1.5 rounded-2xl text-[11px] leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-indigo-600 text-white font-medium'
                      : 'bg-white border border-slate-200/85 text-slate-800 font-medium shadow-[0_1px_2px_rgba(15,23,42,0.03)]'
                  }`}
                >
                  {m.text}
                </div>
                {m.role === 'ai' && (
                  <button
                    type="button"
                    onClick={() => onInsertText(m.text)}
                    className="mt-0.5 text-[9.5px] font-semibold text-indigo-600 hover:underline px-1"
                  >
                    Insert into text
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="flex items-center gap-1 pl-3 pr-1 py-1 rounded-xl bg-white border border-slate-200/90 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100 shrink-0">
            <input
              ref={chatInputRef}
              type="text"
              data-testid="ai-chat-input"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onPointerDown={(e) => e.stopPropagation()}
              onMouseDown={(e) => e.stopPropagation()}
              onTouchStart={(e) => e.stopPropagation()}
              onClick={() => chatInputRef.current?.focus()}
              onKeyDown={(e) => {
                e.stopPropagation();
                if (e.key === 'Enter') handleSendChat();
              }}
              onKeyUp={(e) => e.stopPropagation()}
              placeholder="যেকোনো প্রশ্ন লিখুন..."
              className="flex-1 min-w-0 bg-transparent text-[11px] font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none select-text touch-auto pointer-events-auto"
            />
            {onRequestKeyboardTyping && (
              <button
                type="button"
                data-testid="ai-open-chat-kbd-btn"
                onClick={() => onRequestKeyboardTyping('chat')}
                aria-label="Type chat with TalGol Keyboard"
                title="TalGol কিবোর্ড দিয়ে লিখুন"
                className="w-7 h-7 rounded-lg text-indigo-600 hover:bg-indigo-50 flex items-center justify-center shrink-0 active:scale-95 transition-all"
              >
                <Keyboard className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={handleSendChat}
              aria-label="Send message"
              className="w-7 h-7 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center active:scale-95 transition-all shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* ===== VIEW 5: MORE TOOLS ===== */}
      {view === 'more_tools' && (
        <div className="flex-1 min-h-0 flex flex-col gap-1.5 overflow-y-auto thin-scrollbar">
          <div className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl bg-white border border-slate-200/85 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
            <div className="min-w-0">
              <div className="text-[11.5px] font-semibold text-slate-900">স্মার্ট ভয়েস ফরম্যাটিং</div>
              <div className="text-[10px] text-slate-500 truncate">দাঁড়ি, কমা ও বাক্য বিন্যাস স্বয়ংক্রিয়ভাবে</div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={smartFormattingEnabled}
              onClick={onToggleSmartFormatting}
              className={`relative inline-flex h-6 w-10 shrink-0 items-center rounded-full border transition-colors ${
                smartFormattingEnabled
                  ? 'bg-indigo-600 border-indigo-600'
                  : 'bg-slate-200 border-slate-300'
              }`}
            >
              <span
                className={`inline-block h-4.5 w-4.5 rounded-full bg-white shadow transition-transform ${
                  smartFormattingEnabled ? 'translate-x-[18px]' : 'translate-x-[2px]'
                }`}
              />
            </button>
          </div>

          <button
            type="button"
            onClick={() => runAction('reply', selectedTone)}
            className="w-full px-3 py-2.5 rounded-xl bg-white border border-slate-200/85 hover:border-indigo-300 text-left flex items-center justify-between transition-colors shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                <MessageSquareReply className="w-4 h-4" />
              </span>
              <div>
                <div className="text-[11.5px] font-semibold text-slate-900">Reply Tone Picker</div>
                <div className="text-[10px] text-slate-500">Friendly · Professional · Polite ও আরও ৫টি</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => {
              setPromptInput('');
              onClose();
              onOpenAiVoiceHub();
            }}
            className="w-full px-3 py-2.5 rounded-xl bg-white border border-slate-200/85 hover:border-indigo-300 text-left flex items-center justify-between transition-colors shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                <Mic className="w-4 h-4" />
              </span>
              <div>
                <div className="text-[11.5px] font-semibold text-slate-900">এআই ও ভয়েস হাব</div>
                <div className="text-[10px] text-slate-500">স্পিচ ইঞ্জিন ও প্রোভাইডার কনফিগার করুন</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
          </button>
        </div>
      )}
    </div>
  );
};
