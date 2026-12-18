import test from 'node:test';
import assert from 'node:assert/strict';
import {
  deleteCurrentLine,
  deleteCurrentParagraph,
  moveCursorLineEnd,
  moveCursorLineStart,
  moveCursorPage,
  moveCursorParagraphEnd,
  moveCursorParagraphStart,
} from './textCursorActions';

test('line start and end navigate within current line', () => {
  const sample = 'alpha line\nbeta line\ngamma line';
  assert.equal(moveCursorLineStart(sample, 14), 11);
  assert.equal(moveCursorLineEnd(sample, 14), 20);
  assert.equal(moveCursorLineStart(sample, 2), 0);
  assert.equal(moveCursorLineEnd(sample, 25), sample.length);
});

test('paragraph start and end navigate across blank-line paragraphs', () => {
  const sample = 'First line\nsecond line\n\nPara two a\nPara two b\n\nPara three';
  const insideParaTwo = sample.indexOf('Para two b') + 3;
  assert.equal(moveCursorParagraphStart(sample, insideParaTwo), sample.indexOf('Para two a'));
  assert.equal(moveCursorParagraphEnd(sample, insideParaTwo), sample.indexOf('\n\nPara three'));
  assert.equal(moveCursorParagraphStart(sample, sample.indexOf('Para two a')), 0);
});

test('deleteCurrentLine removes active line cleanly', () => {
  const sample = 'one\ntwo\nthree';
  const res = deleteCurrentLine(sample, 5);
  assert.equal(res.text, 'one\nthree');
  assert.equal(res.cursor, 4);
  assert.equal(res.changed, true);

  const last = deleteCurrentLine(sample, 10);
  assert.equal(last.text, 'one\ntwo');
});

test('deleteCurrentParagraph removes active paragraph cleanly', () => {
  const sample = 'p1 line 1\np1 line 2\n\np2 line 1\np2 line 2\n\np3';
  const res = deleteCurrentParagraph(sample, sample.indexOf('p2 line 1') + 2);
  assert.equal(res.text, 'p1 line 1\np1 line 2\n\np3');
  assert.equal(res.changed, true);
});

test('moveCursorPage moves up and down across multiple lines', () => {
  const sample = ['l0', 'l1', 'l2', 'l3', 'l4', 'l5', 'l6', 'l7'].join('\n');
  const down = moveCursorPage(sample, 0, 'down', 5);
  assert.ok(down > sample.indexOf('l4'));
  const up = moveCursorPage(sample, sample.length, 'up', 5);
  assert.ok(up < sample.indexOf('l3'));
});
