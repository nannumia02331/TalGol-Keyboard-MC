import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applySmartVoiceFormatting,
  DEFAULT_AI_VOICE_HUB_CONFIG,
  getProviderChainStatusText,
  mergeAiVoiceHubConfig,
  reorderProviderChain,
} from './aiVoiceHub';

test('default provider chains show "কনফিগার করা নেই" and update cleanly when enabled', () => {
  const initialStatus = getProviderChainStatusText(DEFAULT_AI_VOICE_HUB_CONFIG.actionProviders);
  assert.equal(initialStatus.label, 'কনফিগার করা নেই');
  assert.equal(initialStatus.isConfigured, false);

  const voiceInitial = getProviderChainStatusText(DEFAULT_AI_VOICE_HUB_CONFIG.voiceProviders);
  assert.equal(voiceInitial.label, 'কনফিগার করা নেই');
  assert.deepEqual(
    DEFAULT_AI_VOICE_HUB_CONFIG.voiceProviders.map((p) => p.name),
    ['Gemini', 'Groq', 'Sarvam', 'ElevenLabs', 'Deepgram']
  );

  const oneEnabled = DEFAULT_AI_VOICE_HUB_CONFIG.voiceProviders.map((p, idx) =>
    idx === 0 ? { ...p, enabled: true } : p
  );
  assert.equal(getProviderChainStatusText(oneEnabled).label, 'Gemini সক্রিয়');

  const twoEnabled = DEFAULT_AI_VOICE_HUB_CONFIG.voiceProviders.map((p, idx) =>
    idx < 2 ? { ...p, enabled: true } : p
  );
  assert.equal(getProviderChainStatusText(twoEnabled).label, '2টি প্রোভাইডার সক্রিয়');
});

test('reorderProviderChain swaps providers safely and ignores out-of-bounds moves', () => {
  const list = DEFAULT_AI_VOICE_HUB_CONFIG.voiceProviders;
  assert.equal(reorderProviderChain(list, 0, 'up')[0].name, 'Gemini');
  assert.equal(reorderProviderChain(list, list.length - 1, 'down')[0].name, 'Gemini');
  const swapped = reorderProviderChain(list, 2, 'up');
  assert.equal(swapped[1].name, 'Sarvam');
  assert.equal(swapped[2].name, 'Groq');
});

test('applySmartVoiceFormatting adds Bengali punctuation and English capitalization cleanly', () => {
  assert.equal(
    applySmartVoiceFormatting('আজকে আবহাওয়া খুব সুন্দর', 'bn-BD'),
    'আজকে আবহাওয়া খুব সুন্দর।'
  );
  assert.equal(
    applySmartVoiceFormatting('তুমি কেমন আছো', 'bn-BD'),
    'তুমি কেমন আছো?'
  );
  assert.equal(
    applySmartVoiceFormatting('আসলে আমি ভালো আছি', 'bn-BD'),
    'আসলে, আমি ভালো আছি।'
  );
  assert.equal(
    applySmartVoiceFormatting('আমি বাজার যাব কমা তারপর বাসায় আসব দাঁড়ি', 'bn-BD'),
    'আমি বাজার যাব, তারপর বাসায় আসব।'
  );
  assert.equal(
    applySmartVoiceFormatting('hello i am testing voice typing', 'en-US'),
    'Hello I am testing voice typing.'
  );
  assert.equal(
    applySmartVoiceFormatting('how are you today', 'en-US'),
    'How are you today?'
  );
});

test('mergeAiVoiceHubConfig preserves partial user config with safe defaults', () => {
  const merged = mergeAiVoiceHubConfig({ smartFormatting: true, voiceEngine: 'sarvam_ai' });
  assert.equal(merged.smartFormatting, true);
  assert.equal(merged.voiceEngine, 'sarvam_ai');
  assert.equal(merged.liveStreaming, true);
  assert.equal(merged.voiceProviders.length, 5);
});
