import test from 'node:test';
import assert from 'node:assert/strict';
import {
  generateReplyForTone,
  REPLY_TONES,
  runAiStudioAction,
} from './aiStudioEngine';

test('REPLY_TONES contains all 8 requested tones in exact order', () => {
  assert.deepEqual(
    REPLY_TONES.map((t) => t.id),
    [
      'Friendly',
      'Professional',
      'Formal',
      'Casual',
      'Funny',
      'Emotional',
      'Confident',
      'Polite',
    ]
  );
});

test('generateReplyForTone produces distinct Bengali and English replies across all 8 tones', () => {
  const bnOutputs = REPLY_TONES.map((t) => generateReplyForTone('ধন্যবাদ ভাই', t.id));
  assert.equal(new Set(bnOutputs).size, 8);

  const enOutputs = REPLY_TONES.map((t) => generateReplyForTone('Thank you so much!', t.id));
  assert.equal(new Set(enOutputs).size, 8);
});

test('runAiStudioAction executes correct, translate, rewrite, ideas, caption, and prompt cleanly', () => {
  const corrBn = runAiStudioAction('correct', 'বিনা বাঁধায় লিখুন');
  assert.ok(corrBn.output.includes('বাধায়'));

  const corrEn = runAiStudioAction('spelling', 'teh recieve message');
  assert.ok(corrEn.output.toLowerCase().includes('the receive'));

  const trEn = runAiStudioAction('translate', 'thank you');
  assert.ok(trEn.output.includes('ধন্যবাদ'));

  const trBn = runAiStudioAction('translate', 'শুভ সকাল');
  assert.ok(trBn.output.toLowerCase().includes('good morning'));

  const ideas = runAiStudioAction('ideas', 'বাংলা কিবোর্ড');
  assert.ok(ideas.variants.length >= 3);

  const caption = runAiStudioAction('caption', 'বৃষ্টি ভেজা বিকেল');
  assert.ok(caption.output.includes('#'));

  const reply = runAiStudioAction('reply', 'তুমি কেমন আছো?', { tone: 'Polite' });
  assert.equal(reply.tone, 'Polite');
  assert.ok(reply.output.length > 5);

  const prompt = runAiStudioAction('prompt', 'একটা জন্মদিনের শুভেচ্ছা লিখো');
  assert.ok(prompt.output.includes('জন্মদিন'));
});
