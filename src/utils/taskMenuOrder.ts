export const DEFAULT_TASK_MENU_ORDER: string[] = [
  'numpad',
  'edit',
  'clipboard',
  'ai',
  'symbol',
  'calculator',
  'symbol2',
  'numpad2',
  'edit2',
  'themes',
  'settings',
  'layout_studio',
  'theme_generator',
  'size',
  'backup',
  'home',
  'theme_studio',
  'effect',
  'desk_buddy',
];

/** Normalizes any saved Task Menu order against the valid default IDs without duplicates or omissions. */
export function normalizeTaskMenuOrder(saved?: string[]): string[] {
  if (!Array.isArray(saved) || saved.length === 0) {
    return [...DEFAULT_TASK_MENU_ORDER];
  }
  const validSet = new Set(DEFAULT_TASK_MENU_ORDER);
  const seen = new Set<string>();
  const result: string[] = [];
  for (const id of saved) {
    if (typeof id === 'string' && validSet.has(id) && !seen.has(id)) {
      seen.add(id);
      result.push(id);
    }
  }
  for (const id of DEFAULT_TASK_MENU_ORDER) {
    if (!seen.has(id)) {
      seen.add(id);
      result.push(id);
    }
  }
  return result;
}

/** Moves `dragId` to the position of `targetId` cleanly without mutating the source array. */
export function moveTaskMenuItem(order: string[], dragId: string, targetId: string): string[] {
  if (dragId === targetId) return order;
  const fromIdx = order.indexOf(dragId);
  const toIdx = order.indexOf(targetId);
  if (fromIdx === -1 || toIdx === -1) return order;
  const next = [...order];
  const [moved] = next.splice(fromIdx, 1);
  next.splice(toIdx, 0, moved);
  return next;
}

export function isTaskMenuOrderCustomized(order: string[]): boolean {
  if (order.length !== DEFAULT_TASK_MENU_ORDER.length) return true;
  return order.some((id, idx) => id !== DEFAULT_TASK_MENU_ORDER[idx]);
}
