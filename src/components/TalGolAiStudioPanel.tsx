import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  CornerDownLeft,
  RefreshCw,
  Send,
  Sparkles,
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

interface TalGolAiStudioPanelProps {
  currentText: string;
  smartFormattingEnabled: boolean;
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

/** Cute glossy white-and-blue TalGol AI robot mascot SVG matching the reference banner */
const TalGolRobotMascot: React.FC<{ className?: string }> = ({ className = 'w-14 h-12' }) => (
  <svg viewBox="0 0 88 76" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="tgBotBody" x1="16" y1="8" x2="54" y2="66" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#DBEAFE" />
      </linearGradient>
      <linearGradient id="tgBotBlue" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="100%" stopColor="#1D4ED8" />
      </linearGradient>
      <linearGradient id="tgBotCard" x1="30" y1="42" x2="62" y2="70" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#E879F9" />
        <stop offset="100%" stopColor="#7C3AED" />
      </linearGradient>
    </defs>
    {/* Antenna */}
    <path d="M36 9V3" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="36" cy="3" r="2.8" fill="#67E8F9" />
    {/* Headphones */}
    <rect x="6" y="21" width="10" height="19" rx="5" fill="url(#tgBotBlue)" />
    <rect x="56" y="21" width="10" height="19" rx="5" fill="url(#tgBotBlue)" />
    {/* Head */}
    <rect x="13" y="10" width="46" height="35" rx="16" fill="url(#tgBotBody)" stroke="#1E3A8A" strokeWidth="2" />
    {/* Face Visor */}
    <rect x="19" y="17" width="34" height="21" rx="9" fill="#0B1936" />
    {/* Happy glowing eyes */}
    <path d="M25 28c2-4 7-4 9 0" stroke="#67E8F9" strokeWidth="3.2" strokeLinecap="round" />
    <path d="M38 28c2-4 7-4 9 0" stroke="#67E8F9" strokeWidth="3.2" strokeLinecap="round" />
    {/* Body */}
    <rect x="20" y="45" width="32" height="23" rx="10" fill="url(#tgBotBody)" stroke="#1E3A8A" strokeWidth="1.8" />
    {/* Thumbs up hand */}
    <path d="M62 34c0-5 2-10 5-10s4 4 3 8h6c3 0 4 4 3 8l-2 5c-1 2-3 3-6 3h-8c-2 0-3-2-3-4v-6c0-2 1-4 2-4Z" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="1.8" strokeLinejoin="round" />
    {/* Sparkle card */}
    <rect x="30" y="46" width="24" height="22" rx="6" transform="rotate(-8 30 46)" fill="url(#tgBotCard)" stroke="#FFFFFF" strokeWidth="1.6" />
    <path d="M43 51l2 4.5 4.5 2-4.5 2-2 4.5-2-4.5-4.5-2 4.5-2 2-4.5Z" fill="#FFFFFF" />
  </svg>
);

/** Glowing cyan/green AI Circuit Chip SVG */
const AiCircuitChip: React.FC<{ className?: string }> = ({ className = 'w-12 h-11' }) => (
  <svg viewBox="0 0 64 56" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="aiChipBg" x1="16" y1="10" x2="48" y2="46" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#22C55E" />
        <stop offset="55%" stopColor="#06B6D4" />
        <stop offset="100%" stopColor="#1D4ED8" />
      </linearGradient>
    </defs>
    {/* Circuit rays */}
    <path d="M32 3v8M21 5l3 7M43 5l-3 7M32 45v8M21 51l3-7M43 51l-3-7M6 28h10M8 18l8 4M8 38l8-4M58 28H48M56 18l-8 4M56 38l-8-4" stroke="#67E8F9" strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="32" cy="3" r="2.2" fill="#FEF08A" />
    <circle cx="6" cy="28" r="2.2" fill="#67E8F9" />
    <circle cx="58" cy="28" r="2.2" fill="#67E8F9" />
    <circle cx="32" cy="53" r="2.2" fill="#67E8F9" />
    {/* Glowing chip */}
    <rect x="15" y="11" width="34" height="34" rx="9" fill="url(#aiChipBg)" stroke="#E0F2FE" strokeWidth="2.2" />
    <rect x="19" y="15" width="26" height="26" rx="6" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.2" />
    <text x="32" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900" fontFamily="sans-serif">
      AI
    </text>
  </svg>
);

const GlossPillButton: React.FC<{
  label: string;
  gradient: string;
  border: string;
  textColor?: string;
  icon: React.ReactNode;
  onClick: () => void;
  testId?: string;
}> = ({ label, gradient, border, textColor = '#0F172A', icon, onClick, testId }) => (
  <button
    type="button"
    data-testid={testId}
    onClick={onClick}
    style={{
      background: gradient,
      borderColor: border,
      color: textColor,
      boxShadow: `0 3px 0 ${border}55, inset 0 2px 1px rgba(255,255,255,0.72), 0 4px 10px rgba(15,23,42,0.16)`,
    }}
    className="relative h-[32px] px-1.5 rounded-full border-[1.8px] flex items-center justify-center gap-1 font-extrabold text-[10px] leading-none whitespace-nowrap overflow-hidden active:translate-y-0.5 active:shadow-xs transition-transform"
  >
    <span className="pointer-events-none absolute inset-x-1.5 top-0.5 h-2.5 rounded-full bg-white/45 blur-[0.8px]" />
    <span className="relative z-10 shrink-0 text-[13px] flex items-center justify-center">{icon}</span>
    <span className="relative z-10">{label}</span>
  </button>
);

const BottomQuickTile: React.FC<{
  label: string;
  gradient: string;
  border: string;
  icon: React.ReactNode;
  onClick: () => void;
  testId?: string;
}> = ({ label, gradient, border, icon, onClick, testId }) => (
  <button
    type="button"
    data-testid={testId}
    onClick={onClick}
    style={{
      background: gradient,
      borderColor: border,
      boxShadow: `0 2px 0 ${border}55, inset 0 1.5px 1px rgba(255,255,255,0.78), 0 3px 6px rgba(15,23,42,0.14)`,
    }}
    className="relative flex flex-col items-center justify-center gap-0.5 py-1 px-0.5 rounded-[13px] border-[1.8px] text-slate-950 font-extrabold text-[8.5px] leading-tight text-center active:translate-y-0.5 transition-transform min-w-0"
  >
    <span className="pointer-events-none absolute inset-x-1.5 top-0.5 h-2 rounded-full bg-white/45 blur-[0.6px]" />
    <span className="relative z-10 text-[16px] leading-none drop-shadow-xs">{icon}</span>
    <span className="relative z-10 truncate w-full">{label}</span>
  </button>
);

export const TalGolAiStudioPanel: React.FC<TalGolAiStudioPanelProps> = ({
  currentText,
  smartFormattingEnabled,
  onInsertText,
  onReplaceText,
  onStartVoiceAi,
  onOpenEmoji,
  onToggleSmartFormatting,
  onOpenAiVoiceHub,
  onClose,
}) => {
  const [view, setView] = useState<StudioView>('menu');
  const [promptInput, setPromptInput] = useState('');
  const [selectedTone, setSelectedTone] = useState<ReplyTone>('Friendly');
  const [result, setResult] = useState<AiStudioResult | null>(null);
  const [selectedOutput, setSelectedOutput] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'ai',
      text: 'হ্যালো! আমি TalGol AI। যেকোনো প্রশ্ন, অনুবাদ, ক্যাপশন বা রিপ্লাই লিখতে আমাকে বলুন ✨',
    },
  ]);

  const effectiveSourceText = (promptInput.trim() || currentText.trim());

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
      title: `Reply (${tone})`,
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
      // Fallback ignored inside restricted iframes
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  const handlePromptGenerate = () => {
    if (!promptInput.trim()) return;
    const res = runAiStudioAction('prompt', promptInput.trim(), { tone: selectedTone });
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

  return (
    <div
      data-testid="talgol-ai-studio-panel"
      onPointerDown={(e) => e.stopPropagation()}
      className="relative flex flex-col w-full h-full overflow-hidden rounded-[16px] px-1.5 py-1.5 select-none"
      style={{
        background:
          'linear-gradient(180deg, #0077FF 0%, #19B5FF 24%, #C7F0FF 52%, #5EEAD4 78%, #2563EB 100%)',
      }}
    >
      {/* Decorative Sparkles & Corner Leaves */}
      <span className="pointer-events-none absolute top-1 left-14 text-amber-300 text-xs">✦</span>
      <span className="pointer-events-none absolute top-1.5 right-14 text-yellow-200 text-xs">✦</span>
      <span className="pointer-events-none absolute -bottom-2 -left-2 w-7 h-7 rounded-full bg-gradient-to-tr from-green-600 to-lime-300 opacity-90 rotate-12" />
      <span className="pointer-events-none absolute -bottom-2 -right-2 w-7 h-7 rounded-full bg-gradient-to-tl from-green-600 to-lime-300 opacity-90 -rotate-12" />

      {/* Top-right compact Close button */}
      <button
        type="button"
        data-testid="ai-studio-close-btn"
        onClick={onClose}
        aria-label="Close AI Studio"
        className="absolute top-1 right-1 z-30 w-5 h-5 rounded-full bg-white/95 hover:bg-white border border-sky-400 text-slate-900 flex items-center justify-center shadow-sm active:scale-90"
      >
        <X className="w-3 h-3 stroke-[2.6]" />
      </button>

      {/* Top Banner: Robot Mascot + 3D Purple Title + Glowing AI Circuit Chip */}
      <div className="relative z-10 flex items-center justify-between gap-1 px-1 pb-1 shrink-0">
        {view !== 'menu' ? (
          <button
            type="button"
            data-testid="ai-studio-back-btn"
            onClick={() => setView('menu')}
            className="w-7 h-7 rounded-full bg-white/95 border-2 border-blue-500 text-blue-700 flex items-center justify-center shadow-md active:scale-95 shrink-0"
            title="Back to AI Menu"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
        ) : (
          <TalGolRobotMascot className="w-12 h-10 shrink-0 drop-shadow-md" />
        )}

        {/* Center 3D Double Pill Badge: TalGol / AI Studio */}
        <div className="relative flex flex-col items-center shrink-0 pt-0.5">
          <div
            className="px-3.5 py-0.5 rounded-full border-2 border-fuchsia-300 shadow-[0_2px_0_#4C1D95,0_4px_8px_rgba(30,27,75,0.32)] flex items-center gap-0.5 relative"
            style={{
              background: 'linear-gradient(180deg, #C084FC 0%, #7C3AED 55%, #5B21B6 100%)',
            }}
          >
            <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 text-[10px] leading-none drop-shadow">
              👑
            </span>
            <span
              className="text-[14px] font-black tracking-tight text-yellow-300 leading-none"
              style={{ textShadow: '0 1.5px 0 #7C2D12, 0 0 6px rgba(250,204,21,0.5)' }}
            >
              TalGol
            </span>
          </div>
          <div
            className="-mt-1 px-2.5 py-0.5 rounded-full border-[1.8px] border-indigo-200 shadow-[0_2px_0_#312E81]"
            style={{
              background: 'linear-gradient(180deg, #818CF8 0%, #4F46E5 55%, #4338CA 100%)',
            }}
          >
            <span
              className="text-[10px] font-black text-white leading-none tracking-wide"
              style={{ textShadow: '0 1px 0 #1E1B4B' }}
            >
              AI Studio
            </span>
          </div>
        </div>

        <AiCircuitChip className="w-11 h-10 drop-shadow-md shrink-0 mr-2.5" />
      </div>

      {/* ===== VIEW 1: MAIN GLOSSY MENU (EXACT REFERENCE STYLE) ===== */}
      {view === 'menu' && (
        <div className="relative z-10 flex-1 min-h-0 flex flex-col justify-between gap-1">
          {/* 3x3 Glossy Pill Action Grid */}
          <div className="rounded-[15px] bg-white/75 backdrop-blur-md border-[1.8px] border-white/90 p-1 shadow-[0_3px_10px_rgba(14,116,144,0.2)] grid grid-cols-3 gap-1">
            <GlossPillButton
              testId="ai-btn-rewrite"
              label="Rewrite"
              gradient="linear-gradient(180deg, #FF94D3 0%, #FF48B0 55%, #EC1F8E 100%)"
              border="#DB2777"
              icon={<span>📝</span>}
              onClick={() => runAction('rewrite')}
            />
            <GlossPillButton
              testId="ai-btn-correct"
              label="Correct"
              gradient="linear-gradient(180deg, #D9F99D 0%, #65EC2B 55%, #2FC400 100%)"
              border="#15803D"
              icon={<span className="inline-flex w-4 h-4 rounded-full bg-green-600 text-white text-[10px] items-center justify-center border border-white">✓</span>}
              onClick={() => runAction('correct')}
            />
            <GlossPillButton
              testId="ai-btn-translate"
              label="Translate"
              gradient="linear-gradient(180deg, #BAE6FD 0%, #38BDF8 55%, #0284C7 100%)"
              border="#0369A1"
              icon={<span className="text-[8.5px] font-black bg-white/90 text-blue-700 px-0.5 rounded border border-blue-500 leading-tight">A⇄অ</span>}
              onClick={() => runAction('translate')}
            />

            <GlossPillButton
              testId="ai-btn-reply"
              label="Reply"
              gradient="linear-gradient(180deg, #FEF08A 0%, #FACC15 50%, #F59E0B 100%)"
              border="#D97706"
              icon={<span>💬</span>}
              onClick={() => runAction('reply', selectedTone)}
            />
            <GlossPillButton
              testId="ai-btn-summarize"
              label="Summarize"
              gradient="linear-gradient(180deg, #E9D5FF 0%, #A78BFA 55%, #7C3AED 100%)"
              border="#6D28D9"
              icon={<span>📄</span>}
              onClick={() => runAction('summarize')}
            />
            <GlossPillButton
              testId="ai-btn-improve"
              label="Improve"
              gradient="linear-gradient(180deg, #99F6E4 0%, #2DD4BF 55%, #0D9488 100%)"
              border="#0F766E"
              icon={<span>📈</span>}
              onClick={() => runAction('improve')}
            />

            <GlossPillButton
              testId="ai-btn-paraphrase"
              label="Paraphrase"
              gradient="linear-gradient(180deg, #D9F99D 0%, #65EC2B 55%, #2FC400 100%)"
              border="#15803D"
              icon={<span>🔄</span>}
              onClick={() => runAction('paraphrase')}
            />
            <GlossPillButton
              testId="ai-btn-voice-ai"
              label="Voice AI"
              gradient="linear-gradient(180deg, #FF94D3 0%, #FF48B0 55%, #EC1F8E 100%)"
              border="#DB2777"
              icon={<span>🎙️</span>}
              onClick={() => {
                onClose();
                onStartVoiceAi();
              }}
            />
            <GlossPillButton
              testId="ai-btn-ai-chat"
              label="AI Chat"
              gradient="linear-gradient(180deg, #DDD6FE 0%, #A78BFA 55%, #7C3AED 100%)"
              border="#6D28D9"
              icon={<span>💭</span>}
              onClick={() => setView('chat')}
            />
          </div>

          {/* AI Prompt Bar with Purple Header Tab + White Input + Generate Pill */}
          <div className="relative pt-2 shrink-0">
            <span
              className="absolute top-0 left-2 z-20 inline-flex items-center gap-0.5 px-2 py-0 rounded-full border border-fuchsia-300 text-white text-[9px] font-extrabold shadow-sm leading-[14px]"
              style={{ background: 'linear-gradient(180deg, #A855F7 0%, #6D28D9 100%)' }}
            >
              <Sparkles className="w-2.5 h-2.5 text-yellow-300" />
              AI Prompt
            </span>
            <div className="rounded-[15px] bg-white/88 backdrop-blur-md border-[1.8px] border-white px-1 py-1 pt-2 shadow-[0_3px_10px_rgba(37,99,235,0.2)] flex items-center gap-1">
              <div className="flex-1 min-w-0 flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-indigo-300 shadow-inner">
                <span className="text-[11px] shrink-0">✏️</span>
                <input
                  type="text"
                  data-testid="ai-prompt-input"
                  value={promptInput}
                  onChange={(e) => setPromptInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handlePromptGenerate();
                  }}
                  placeholder="আপনার লেখাটি এখানে লিখুন..."
                  className="w-full min-w-0 bg-transparent text-[10.5px] font-semibold text-slate-800 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
              <button
                type="button"
                data-testid="ai-generate-btn"
                onClick={handlePromptGenerate}
                style={{
                  background: 'linear-gradient(180deg, #C084FC 0%, #7C3AED 55%, #4F46E5 100%)',
                  boxShadow: '0 2px 0 #3730A3, inset 0 1px 1px rgba(255,255,255,0.65)',
                }}
                className="px-2 py-1 rounded-full border border-fuchsia-200 text-white text-[10px] font-extrabold flex items-center gap-0.5 shrink-0 whitespace-nowrap active:translate-y-0.5 transition-transform"
              >
                <Wand2 className="w-2.5 h-2.5 text-yellow-200" />
                Generate ✨
              </button>
            </div>
          </div>

          {/* Bottom 5-Tile Quick Row */}
          <div className="rounded-[15px] bg-white/75 backdrop-blur-md border-[1.8px] border-white/90 p-1 shadow-[0_3px_10px_rgba(14,116,144,0.18)] grid grid-cols-5 gap-1 shrink-0">
            <BottomQuickTile
              testId="ai-quick-emoji"
              label="Emoji"
              gradient="linear-gradient(180deg, #ECFCCB 0%, #A3E635 100%)"
              border="#4D7C0F"
              icon={<span>😄</span>}
              onClick={onOpenEmoji}
            />
            <BottomQuickTile
              testId="ai-quick-ideas"
              label="Ideas"
              gradient="linear-gradient(180deg, #FBCFE8 0%, #F472B6 100%)"
              border="#BE185D"
              icon={<span>💡</span>}
              onClick={() => runAction('ideas')}
            />
            <BottomQuickTile
              testId="ai-quick-caption"
              label="Caption"
              gradient="linear-gradient(180deg, #E0F2FE 0%, #38BDF8 100%)"
              border="#0369A1"
              icon={<span className="inline-flex w-4 h-4 rounded bg-white border-[1.6px] border-blue-600 text-blue-700 font-black text-[10px] items-center justify-center">T</span>}
              onClick={() => runAction('caption')}
            />
            <BottomQuickTile
              testId="ai-quick-spelling"
              label="Spelling"
              gradient="linear-gradient(180deg, #DCFCE7 0%, #4ADE80 100%)"
              border="#15803D"
              icon={<span>🔍</span>}
              onClick={() => runAction('spelling')}
            />
            <BottomQuickTile
              testId="ai-quick-more"
              label="More Tools"
              gradient="linear-gradient(180deg, #F3E8FF 0%, #C084FC 100%)"
              border="#6D28D9"
              icon={<span>🛠️</span>}
              onClick={() => setView('more_tools')}
            />
          </div>
        </div>
      )}

      {/* ===== VIEW 2: REPLY TONE STUDIO (ALL 8 TONES) ===== */}
      {view === 'reply_tones' && (
        <div className="relative z-10 flex-1 min-h-0 flex flex-col gap-1 overflow-hidden rounded-[15px] bg-white/94 border-[1.8px] border-white p-1.5 shadow-lg">
          <div className="flex items-center justify-between gap-1 shrink-0">
            <span className="text-[10px] font-black text-indigo-900 flex items-center gap-1 truncate">
              💬 Reply Tone ({selectedTone})
            </span>
            <button
              type="button"
              onClick={() => handleToneSelect(selectedTone)}
              className="px-2 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-[9px] font-bold flex items-center gap-0.5 shrink-0"
            >
              <RefreshCw className="w-2.5 h-2.5" /> Refresh
            </button>
          </div>

          {/* All 8 Tone Switcher Chips */}
          <div data-testid="reply-tone-grid" className="grid grid-cols-4 gap-1 shrink-0">
            {REPLY_TONES.map((t) => {
              const active = selectedTone === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  data-testid={`tone-btn-${t.id.toLowerCase()}`}
                  onClick={() => handleToneSelect(t.id)}
                  style={{
                    background: t.gradient,
                    borderColor: active ? '#0F172A' : t.border,
                    color: t.textColor,
                  }}
                  className={`py-0.5 px-0.5 rounded-lg border-[1.6px] text-[9px] font-extrabold flex flex-col items-center justify-center leading-tight transition-transform active:scale-95 ${
                    active ? 'ring-2 ring-indigo-500 scale-[1.03] shadow-sm' : 'opacity-92'
                  }`}
                >
                  <span className="text-[11px] leading-none">{t.emoji}</span>
                  <span className="truncate w-full text-center mt-0.5">{t.label}</span>
                </button>
              );
            })}
          </div>

          {/* Generated Reply Preview */}
          <div
            data-testid="ai-result-output"
            className="flex-1 min-h-[44px] rounded-xl bg-gradient-to-br from-sky-50 to-indigo-50 border border-indigo-200 px-2 py-1.5 text-[10.5px] font-semibold text-slate-900 leading-snug overflow-y-auto thin-scrollbar"
          >
            {selectedOutput}
          </div>

          {/* Insert / Replace / Copy Buttons */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              data-testid="ai-insert-btn"
              onClick={() => onInsertText(selectedOutput)}
              className="flex-1 py-1 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-[10.5px] font-extrabold shadow-xs flex items-center justify-center gap-1 active:scale-95"
            >
              <CornerDownLeft className="w-3 h-3" /> Insert
            </button>
            <button
              type="button"
              data-testid="ai-replace-btn"
              onClick={() => onReplaceText(selectedOutput)}
              className="flex-1 py-1 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-[10.5px] font-extrabold shadow-xs flex items-center justify-center gap-1 active:scale-95"
            >
              <Wand2 className="w-3 h-3" /> Replace
            </button>
            <button
              type="button"
              onClick={() => handleCopy(selectedOutput)}
              className="px-2 py-1 rounded-full bg-slate-100 border border-slate-300 text-slate-800 text-[10.5px] font-bold flex items-center gap-1"
            >
              {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
            </button>
          </div>
        </div>
      )}

      {/* ===== VIEW 3: ACTION RESULT CARD ===== */}
      {view === 'result' && result && (
        <div className="relative z-10 flex-1 min-h-0 flex flex-col gap-1.5 overflow-y-auto thin-scrollbar rounded-[18px] bg-white/92 border-2 border-white p-2 shadow-lg">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-black text-indigo-900 truncate">
              ✨ {result.title}
            </span>
            <button
              type="button"
              onClick={() => setView('reply_tones')}
              className="px-2 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-[9.5px] font-extrabold"
            >
              8 Tones
            </button>
          </div>

          {result.corrections && result.corrections.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {result.corrections.slice(0, 4).map((c) => (
                <span key={c} className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[9px] font-bold">
                  {c}
                </span>
              ))}
            </div>
          )}

          <div
            data-testid="ai-result-output"
            className="rounded-2xl bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 p-2 text-[11.5px] font-semibold text-slate-900 leading-snug"
          >
            {selectedOutput}
          </div>

          {result.variants.length > 1 && (
            <div className="space-y-1 flex-1 min-h-0 overflow-y-auto">
              {result.variants.map((v, i) => (
                <button
                  key={`${i}-${v.slice(0, 12)}`}
                  type="button"
                  onClick={() => setSelectedOutput(v)}
                  className={`w-full text-left px-2 py-1 rounded-xl border text-[10.5px] font-medium leading-snug transition-colors ${
                    selectedOutput === v
                      ? 'bg-violet-100 border-violet-400 text-violet-950 font-bold'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          )}

          <div className="flex items-center gap-1.5 mt-auto shrink-0 pt-0.5">
            <button
              type="button"
              data-testid="ai-insert-btn"
              onClick={() => onInsertText(selectedOutput)}
              className="flex-1 py-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-[11px] font-extrabold shadow-xs flex items-center justify-center gap-1 active:scale-95"
            >
              <CornerDownLeft className="w-3.5 h-3.5" /> Insert
            </button>
            <button
              type="button"
              data-testid="ai-replace-btn"
              onClick={() => onReplaceText(selectedOutput)}
              className="flex-1 py-1.5 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-[11px] font-extrabold shadow-xs flex items-center justify-center gap-1 active:scale-95"
            >
              <Wand2 className="w-3.5 h-3.5" /> Replace
            </button>
            <button
              type="button"
              onClick={() => handleCopy(selectedOutput)}
              className="px-2.5 py-1.5 rounded-full bg-slate-100 border border-slate-300 text-slate-800 text-[11px] font-bold flex items-center gap-1"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      )}

      {/* ===== VIEW 4: AI CHAT ===== */}
      {view === 'chat' && (
        <div className="relative z-10 flex-1 min-h-0 flex flex-col gap-1.5 rounded-[18px] bg-white/92 border-2 border-white p-2 shadow-lg">
          <div className="flex-1 min-h-0 overflow-y-auto thin-scrollbar space-y-1.5">
            {chatMessages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] px-2.5 py-1.5 rounded-2xl text-[10.5px] font-medium leading-snug ${
                    m.role === 'user'
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white'
                      : 'bg-violet-50 border border-violet-200 text-slate-900'
                  }`}
                >
                  {m.text}
                </div>
                {m.role === 'ai' && (
                  <button
                    type="button"
                    onClick={() => onInsertText(m.text)}
                    className="mt-0.5 text-[9px] font-extrabold text-teal-700 hover:underline px-1"
                  >
                    + Insert
                  </button>
                )}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSendChat();
              }}
              placeholder="প্রশ্ন লিখুন..."
              className="flex-1 min-w-0 px-2.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-[11px] focus:outline-none focus:ring-1 focus:ring-violet-400"
            />
            <button
              type="button"
              onClick={handleSendChat}
              className="w-8 h-8 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white flex items-center justify-center shadow-sm active:scale-90 shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* ===== VIEW 5: MORE TOOLS ===== */}
      {view === 'more_tools' && (
        <div className="relative z-10 flex-1 min-h-0 flex flex-col gap-1.5 overflow-y-auto rounded-[18px] bg-white/92 border-2 border-white p-2.5 shadow-lg">
          <div className="flex items-center justify-between px-2.5 py-2 rounded-xl bg-violet-50 border border-violet-200">
            <div>
              <div className="text-[11px] font-bold text-slate-900">স্মার্ট ভয়েস ফরম্যাটিং</div>
              <div className="text-[9.5px] text-slate-500">দাঁড়ি, কমা ও বাক্য বিন্যাস স্বয়ংক্রিয়ভাবে</div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={smartFormattingEnabled}
              onClick={onToggleSmartFormatting}
              className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors ${
                smartFormattingEnabled ? 'bg-violet-600 border-violet-700' : 'bg-slate-200 border-slate-300'
              }`}
            >
              <span
                className={`inline-block h-4.5 w-4.5 rounded-full bg-white shadow transition-transform ${
                  smartFormattingEnabled ? 'translate-x-[21px]' : 'translate-x-[2px]'
                }`}
              />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setView('reply_tones')}
            className="w-full px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 text-left text-[11px] font-bold text-amber-950 flex items-center justify-between"
          >
            <span>💬 Reply Tone Picker (8 Tones)</span>
            <span>→</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setPromptInput('');
              onClose();
              onOpenAiVoiceHub();
            }}
            className="w-full px-3 py-2 rounded-xl bg-sky-50 border border-sky-200 text-left text-[11px] font-bold text-sky-950 flex items-center justify-between"
          >
            <span>🎙️ এআই ও ভয়েস হাব খুলুন</span>
            <span>→</span>
          </button>
        </div>
      )}
    </div>
  );
};
