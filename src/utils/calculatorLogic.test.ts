import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateMathExpression,
  extractTrailingMathExpression,
  formatCalculatorInput,
  getTrailingMathStartIndex,
  isImmediatelyAfterCalcResult,
  shouldSeparateNewCalcInput,
} from './calculatorLogic';

test('extractTrailingMathExpression stops cleanly after finalized "= result"', () => {
  assert.equal(extractTrailingMathExpression('14×23'), '14×23');
  assert.equal(evaluateMathExpression('14×23'), '322');

  // Immediately after pressing "="
  assert.equal(extractTrailingMathExpression('14×23 = 322'), '');
  assert.equal(extractTrailingMathExpression('14×23=322'), '');
  assert.equal(extractTrailingMathExpression('14×23 = 322   '), '');

  // If user somehow typed on the same line after a result, previous result is ignored
  assert.equal(extractTrailingMathExpression('14×23 = 322 5+6'), '5+6');
  assert.equal(extractTrailingMathExpression('14×23=322 5+6'), '5+6');
  assert.equal(evaluateMathExpression(extractTrailingMathExpression('14×23 = 322 5+6')), '11');
});

test('extractTrailingMathExpression stops at newline boundaries', () => {
  const multiline = '14×23 = 322\n5+6';
  assert.equal(extractTrailingMathExpression(multiline), '5+6');
  assert.equal(evaluateMathExpression(extractTrailingMathExpression(multiline)), '11');
  assert.equal(multiline.slice(getTrailingMathStartIndex(multiline)), '5+6');
});

test('shouldSeparateNewCalcInput and formatCalculatorInput start a clean line after "="', () => {
  assert.equal(isImmediatelyAfterCalcResult('14×23 = 322'), true);
  assert.equal(isImmediatelyAfterCalcResult('14×23=322'), true);
  assert.equal(isImmediatelyAfterCalcResult('14×23'), false);

  assert.equal(shouldSeparateNewCalcInput('14×23 = 322', '5', true), true);
  assert.equal(shouldSeparateNewCalcInput('14×23 = 322', '5', false), true);
  assert.equal(shouldSeparateNewCalcInput('14×23', '5', false), false);
  assert.equal(shouldSeparateNewCalcInput('14×23 = 322', '\n', true), false);

  const formatted = formatCalculatorInput('14×23 = 322', '5', true);
  assert.deepEqual(formatted, { text: '\n5', startedFreshLine: true });

  // Full end-to-end simulation: 14×23=322 then 5+6=11
  let doc = '14×23';
  const r1 = evaluateMathExpression(extractTrailingMathExpression(doc));
  assert.equal(r1, '322');
  doc += ` = ${r1}`;
  let justEval = true;

  for (const ch of ['5', '+', '6']) {
    const next = formatCalculatorInput(doc, ch, justEval);
    doc += next.text;
    justEval = false;
  }
  const expr2 = extractTrailingMathExpression(doc);
  assert.equal(expr2, '5+6');
  assert.equal(evaluateMathExpression(expr2), '11');
});

test('evaluateMathExpression handles decimals, percentages, negatives, and parentheses', () => {
  assert.equal(evaluateMathExpression('(10+5)×2'), '30');
  assert.equal(evaluateMathExpression('100÷4'), '25');
  assert.equal(evaluateMathExpression('50%×200'), '100');
  assert.equal(evaluateMathExpression('322'), null);
  assert.equal(evaluateMathExpression('12+'), null);
});
