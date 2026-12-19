import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_TASK_MENU_ORDER,
  isTaskMenuOrderCustomized,
  moveTaskMenuItem,
  normalizeTaskMenuOrder,
} from './taskMenuOrder';

describe('taskMenuOrder helpers', () => {
  it('returns default order when saved order is missing or empty', () => {
    assert.deepEqual(normalizeTaskMenuOrder(), DEFAULT_TASK_MENU_ORDER);
    assert.deepEqual(normalizeTaskMenuOrder([]), DEFAULT_TASK_MENU_ORDER);
  });

  it('deduplicates, removes invalid IDs, and appends missing defaults', () => {
    const res = normalizeTaskMenuOrder(['ai', 'unknown', 'numpad', 'ai']);
    assert.equal(res[0], 'ai');
    assert.equal(res[1], 'numpad');
    assert.equal(res.includes('unknown'), false);
    assert.equal(res.length, DEFAULT_TASK_MENU_ORDER.length);
  });

  it('moves an item cleanly to a target index without mutating source', () => {
    const src = ['a', 'b', 'c', 'd'];
    const moved = moveTaskMenuItem(src, 'd', 'b');
    assert.deepEqual(moved, ['a', 'd', 'b', 'c']);
    assert.deepEqual(src, ['a', 'b', 'c', 'd']);
  });

  it('detects customized vs default order accurately', () => {
    assert.equal(isTaskMenuOrderCustomized(DEFAULT_TASK_MENU_ORDER), false);
    const reordered = moveTaskMenuItem(DEFAULT_TASK_MENU_ORDER, 'ai', 'numpad');
    assert.equal(isTaskMenuOrderCustomized(reordered), true);
  });
});
