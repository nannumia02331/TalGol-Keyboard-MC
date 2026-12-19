export type VoiceEngineId =
  | 'google_system'
  | 'web_streaming'
  | 'gemini_voice'
  | 'groq_whisper'
  | 'sarvam_ai'
  | 'elevenlabs_scribe'
  | 'deepgram_nova';

export interface AiProviderChainItem {
  id: string;
  name: string;
  vendor: 'gemini' | 'groq' | 'sarvam' | 'elevenlabs' | 'deepgram' | 'openai' | 'anthropic' | 'deepseek' | 'local';
  enabled: boolean;
  configured: boolean;
  model: string;
  availableModels: string[];
  description: string;
  badgeColor: string;
  endpointMode: 'system' | 'server_proxy' | 'on_device';
}

export interface AiVoiceHubConfig {
  voiceEngine: VoiceEngineId;
  smartFormatting: boolean;
  liveStreaming: boolean;
  voiceLanguage: 'bn-BD' | 'en-US' | 'auto';
  actionTone: 'natural' | 'formal' | 'concise' | 'casual';
  actionProviders: AiProviderChainItem[];
  voiceProviders: AiProviderChainItem[];
}

export interface VoiceEngineMeta {
  id: VoiceEngineId;
  name: string;
  shortLabel: string;
  description: string;
  supportsStreaming: boolean;
  badgeColor: string;
}

export const VOICE_ENGINE_OPTIONS: VoiceEngineMeta[] = [
  {
    id: 'google_system',
    name: 'গুগল স্পিচ (সিস্টেম)',
    shortLabel: 'গুগল স্পিচ',
    description: 'দ্রুত ও নির্ভরযোগ্য সিস্টেম ডিফল্ট ভয়েস রিকগনিশন',
    supportsStreaming: true,
    badgeColor: '#0EA5E9',
  },
  {
    id: 'web_streaming',
    name: 'ওয়েব স্পিচ লাইভ স্ট্রিমিং',
    shortLabel: 'লাইভ স্ট্রিমিং',
    description: 'ব্রাউজারে রিয়েল-টাইম শব্দে শব্দে বাংলা ও ইংরেজি ট্রান্সক্রিপশন',
    supportsStreaming: true,
    badgeColor: '#06B6D4',
  },
  {
    id: 'gemini_voice',
    name: 'Gemini Voice Engine',
    shortLabel: 'Gemini',
    description: 'উন্নত কনটেক্সট বোঝার ক্ষমতাসহ বহুভাষী ভয়েস টাইপিং',
    supportsStreaming: true,
    badgeColor: '#10B981',
  },
  {
    id: 'groq_whisper',
    name: 'Groq Whisper Fast',
    shortLabel: 'Groq Whisper',
    description: 'অত্যন্ত দ্রুত লেটেন্সির Whisper Large স্পিচ-টু-টেক্সট',
    supportsStreaming: false,
    badgeColor: '#F97316',
  },
  {
    id: 'sarvam_ai',
    name: 'Sarvam AI (বাংলা স্পেশাল)',
    shortLabel: 'Sarvam AI',
    description: 'বাংলা ও দক্ষিণ এশীয় উচ্চারণের জন্য অপ্টিমাইজড ভয়েস মডেল',
    supportsStreaming: true,
    badgeColor: '#8B5CF6',
  },
  {
    id: 'elevenlabs_scribe',
    name: 'ElevenLabs Scribe',
    shortLabel: 'ElevenLabs',
    description: 'হাই-অ্যাকিউরেসি স্টুডিও মানের ভয়েস ট্রান্সক্রিপশন',
    supportsStreaming: false,
    badgeColor: '#EC4899',
  },
  {
    id: 'deepgram_nova',
    name: 'Deepgram Nova',
    shortLabel: 'Deepgram',
    description: 'লাইভ স্ট্রিমিং ও নয়েজ রিডাকশন সহ এন্টারপ্রাইজ STT',
    supportsStreaming: true,
    badgeColor: '#3B82F6',
  },
];

export const DEFAULT_ACTION_PROVIDERS: AiProviderChainItem[] = [
  {
    id: 'action-gemini',
    name: 'Gemini',
    vendor: 'gemini',
    enabled: false,
    configured: false,
    model: 'gemini-2.5-flash',
    availableModels: ['gemini-2.5-flash', 'gemini-2.5-pro'],
    description: 'ব্যাকরণ সংশোধন, অনুবাদ ও দ্রুত রি-রাইটিংয়ের জন্য সার্ভার প্রক্সি',
    badgeColor: '#10B981',
    endpointMode: 'server_proxy',
  },
  {
    id: 'action-groq',
    name: 'Groq',
    vendor: 'groq',
    enabled: false,
    configured: false,
    model: 'llama-3.3-70b-versatile',
    availableModels: ['llama-3.3-70b-versatile', 'llama-3.1-8b-instant'],
    description: 'তাৎক্ষণিক টেক্সট ফরম্যাটিং ও শর্ট রি-রাইট চেইন',
    badgeColor: '#F97316',
    endpointMode: 'server_proxy',
  },
  {
    id: 'action-openai',
    name: 'OpenAI Compatible',
    vendor: 'openai',
    enabled: false,
    configured: false,
    model: 'gpt-4o-mini',
    availableModels: ['gpt-4o-mini', 'gpt-4.1-mini'],
    description: 'বহুমুখী এআই টুল, সামারি ও ইমেইল ড্রাফটিং',
    badgeColor: '#0F172A',
    endpointMode: 'server_proxy',
  },
  {
    id: 'action-anthropic',
    name: 'Anthropic Claude',
    vendor: 'anthropic',
    enabled: false,
    configured: false,
    model: 'claude-3-5-haiku',
    availableModels: ['claude-3-5-haiku', 'claude-3-7-sonnet'],
    description: 'স্বাভাবিক ও পরিশীলিত বাংলা-ইংরেজি লেখা পরিমার্জন',
    badgeColor: '#D97706',
    endpointMode: 'server_proxy',
  },
  {
    id: 'action-deepseek',
    name: 'DeepSeek',
    vendor: 'deepseek',
    enabled: false,
    configured: false,
    model: 'deepseek-chat',
    availableModels: ['deepseek-chat', 'deepseek-reasoner'],
    description: 'লজিক্যাল টেক্সট এনালাইসিস ও বহুভাষিক অনুবাদ',
    badgeColor: '#2563EB',
    endpointMode: 'server_proxy',
  },
  {
    id: 'action-local',
    name: 'লোকাল রুল ইঞ্জিন',
    vendor: 'local',
    enabled: false,
    configured: false,
    model: 'talgol-smart-v1',
    availableModels: ['talgol-smart-v1'],
    description: 'অফলাইন যতিচিহ্ন, দাঁড়ি ও বাক্য বিন্যাস ফরম্যাটিং',
    badgeColor: '#7C3AED',
    endpointMode: 'on_device',
  },
];

export const DEFAULT_VOICE_PROVIDERS: AiProviderChainItem[] = [
  {
    id: 'voice-gemini',
    name: 'Gemini',
    vendor: 'gemini',
    enabled: false,
    configured: false,
    model: 'gemini-2.5-flash-audio',
    availableModels: ['gemini-2.5-flash-audio', 'gemini-2.5-pro-audio'],
    description: 'বাংলা ও ইংরেজি মিশ্র কথাবার্তা স্মার্টভাবে শনাক্ত করে',
    badgeColor: '#10B981',
    endpointMode: 'server_proxy',
  },
  {
    id: 'voice-groq',
    name: 'Groq',
    vendor: 'groq',
    enabled: false,
    configured: false,
    model: 'whisper-large-v3-turbo',
    availableModels: ['whisper-large-v3-turbo', 'whisper-large-v3'],
    description: 'অতি দ্রুত Whisper স্পিচ-টু-টেক্সট ফলব্যাক',
    badgeColor: '#F97316',
    endpointMode: 'server_proxy',
  },
  {
    id: 'voice-sarvam',
    name: 'Sarvam',
    vendor: 'sarvam',
    enabled: false,
    configured: false,
    model: 'saarika-v2',
    availableModels: ['saarika-v2', 'saarika-flash'],
    description: 'বাংলা ও আঞ্চলিক উচ্চারণে উচ্চ নির্ভুলতা',
    badgeColor: '#8B5CF6',
    endpointMode: 'server_proxy',
  },
  {
    id: 'voice-elevenlabs',
    name: 'ElevenLabs',
    vendor: 'elevenlabs',
    enabled: false,
    configured: false,
    model: 'scribe-v1',
    availableModels: ['scribe-v1', 'scribe-v1-experimental'],
    description: 'নয়েজযুক্ত পরিবেশেও স্পষ্ট ভয়েস ডিকটেশন',
    badgeColor: '#EC4899',
    endpointMode: 'server_proxy',
  },
  {
    id: 'voice-deepgram',
    name: 'Deepgram',
    vendor: 'deepgram',
    enabled: false,
    configured: false,
    model: 'nova-3',
    availableModels: ['nova-3', 'nova-2-general'],
    description: 'কম লেটেন্সির লাইভ স্ট্রিমিং ট্রান্সক্রিপশন',
    badgeColor: '#0EA5E9',
    endpointMode: 'server_proxy',
  },
];

export const DEFAULT_AI_VOICE_HUB_CONFIG: AiVoiceHubConfig = {
  voiceEngine: 'google_system',
  smartFormatting: false,
  liveStreaming: true,
  voiceLanguage: 'bn-BD',
  actionTone: 'natural',
  actionProviders: DEFAULT_ACTION_PROVIDERS,
  voiceProviders: DEFAULT_VOICE_PROVIDERS,
};

export function mergeAiVoiceHubConfig(partial?: Partial<AiVoiceHubConfig>): AiVoiceHubConfig {
  if (!partial) {
    return {
      ...DEFAULT_AI_VOICE_HUB_CONFIG,
      actionProviders: DEFAULT_ACTION_PROVIDERS.map((p) => ({ ...p })),
      voiceProviders: DEFAULT_VOICE_PROVIDERS.map((p) => ({ ...p })),
    };
  }
  return {
    voiceEngine: partial.voiceEngine ?? DEFAULT_AI_VOICE_HUB_CONFIG.voiceEngine,
    smartFormatting: partial.smartFormatting ?? DEFAULT_AI_VOICE_HUB_CONFIG.smartFormatting,
    liveStreaming: partial.liveStreaming ?? DEFAULT_AI_VOICE_HUB_CONFIG.liveStreaming,
    voiceLanguage: partial.voiceLanguage ?? DEFAULT_AI_VOICE_HUB_CONFIG.voiceLanguage,
    actionTone: partial.actionTone ?? DEFAULT_AI_VOICE_HUB_CONFIG.actionTone,
    actionProviders:
      partial.actionProviders && partial.actionProviders.length > 0
        ? partial.actionProviders
        : DEFAULT_ACTION_PROVIDERS.map((p) => ({ ...p })),
    voiceProviders:
      partial.voiceProviders && partial.voiceProviders.length > 0
        ? partial.voiceProviders
        : DEFAULT_VOICE_PROVIDERS.map((p) => ({ ...p })),
  };
}

export function getVoiceEngineMeta(engineId: VoiceEngineId): VoiceEngineMeta {
  return VOICE_ENGINE_OPTIONS.find((e) => e.id === engineId) ?? VOICE_ENGINE_OPTIONS[0];
}

export function getProviderChainStatusText(providers: AiProviderChainItem[]): {
  label: string;
  isConfigured: boolean;
  activeCount: number;
} {
  const active = providers.filter((p) => p.enabled || p.configured);
  if (active.length === 0) {
    return {
      label: 'কনফিগার করা নেই',
      isConfigured: false,
      activeCount: 0,
    };
  }
  if (active.length === 1) {
    return {
      label: `${active[0].name} সক্রিয়`,
      isConfigured: true,
      activeCount: 1,
    };
  }
  return {
    label: `${active.length}টি প্রোভাইডার সক্রিয়`,
    isConfigured: true,
    activeCount: active.length,
  };
}

export function reorderProviderChain(
  providers: AiProviderChainItem[],
  index: number,
  direction: 'up' | 'down'
): AiProviderChainItem[] {
  const target = direction === 'up' ? index - 1 : index + 1;
  if (target < 0 || target >= providers.length) return providers;
  const next = [...providers];
  const [moved] = next.splice(index, 1);
  next.splice(target, 0, moved);
  return next;
}

const BENGALI_CHAR_RE = /[\u0980-\u09FF]/;
const BENGALI_QUESTION_RE = /(?:^|\s)(কি|কী|কেন|কখন|কোথায়|কোথায়|কে|কাকে|কার|কোনটি|কোন|কেমন|কত|কতটুকু|পারবেন|যাবে কি|আছে কি|হবে কি)(?=\s|$)/;
const ENGLISH_QUESTION_START_RE = /^(what|when|where|who|whom|whose|why|how|which|can|could|would|should|will|do|does|did|is|are|was|were|have|has)\b/i;

/**
 * Pure smart voice formatting helper for Bengali & English dictation.
 * Normalizes whitespace, replaces spoken punctuation words, capitalizes English
 * sentences, and appends '।', '?', or '.' cleanly at sentence end.
 */
export function applySmartVoiceFormatting(
  rawText: string,
  lang: 'bn-BD' | 'en-US' | 'auto' = 'auto'
): string {
  let s = rawText.replace(/\s+/g, ' ').trim();
  if (!s) return '';

  // Replace spoken punctuation keywords (Unicode-safe boundaries for Bengali)
  s = s
    .replace(/\s*(দাঁড়ি|দাড়ি|dari)(?=\s|$)/giu, '।')
    .replace(/\s*(কমা|comma)(?=\s|$)/giu, ',')
    .replace(/\s*(প্রশ্নবোধক|question mark)(?=\s|$)/giu, '?')
    .replace(/\s*(বিস্ময়চিহ্ন|বিস্ময়চিহ্ন|exclamation mark)(?=\s|$)/giu, '!');

  // Clean spacing around punctuation
  s = s
    .replace(/\s+([,।?!.;:])/g, '$1')
    .replace(/([,।?!.;:])(?=[^\s])/g, '$1 ')
    .replace(/\s+/g, ' ')
    .trim();

  const isBengali =
    lang === 'bn-BD' || (lang === 'auto' && BENGALI_CHAR_RE.test(s));

  if (isBengali) {
    // Convert plain trailing full stop to Bengali dari if mostly Bengali
    if (s.endsWith('.') && BENGALI_CHAR_RE.test(s)) {
      s = s.slice(0, -1) + '।';
    }
    // Add natural comma after introductory Bengali connectors when missing
    s = s.replace(/^(আসলে|তবে|কিন্তু|যদিও|অতএব|তাই|দেখো|শোনো)\s+/u, '$1, ');
    // Append ending punctuation if missing
    if (!/[।?!.;:]$/.test(s)) {
      if (BENGALI_QUESTION_RE.test(s)) {
        s = `${s}?`;
      } else {
        s = `${s}।`;
      }
    }
    return s;
  }

  // English formatting: capitalize sentence starts + standalone 'i'
  s = s.replace(/\bi\b/g, 'I');
  s = s.charAt(0).toUpperCase() + s.slice(1);
  s = s.replace(/([.?!]\s+)([a-z])/g, (_, sep: string, ch: string) => `${sep}${ch.toUpperCase()}`);

  if (!/[.?!;:]$/.test(s)) {
    if (ENGLISH_QUESTION_START_RE.test(s)) {
      s = `${s}?`;
    } else {
      s = `${s}.`;
    }
  }
  return s;
}
