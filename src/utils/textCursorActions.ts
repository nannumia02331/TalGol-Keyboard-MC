export interface TextCursorResult {
  text: string;
  cursor: number;
  changed: boolean;
}

export function getLineBounds(text: string, cursor: number): { start: number; end: number } {
  const safeCursor = Math.max(0, Math.min(text.length, cursor));
  const prevNl = text.lastIndexOf('\n', safeCursor - 1);
  const start = prevNl === -1 ? 0 : prevNl + 1;
  const nextNl = text.indexOf('\n', safeCursor);
  const end = nextNl === -1 ? text.length : nextNl;
  return { start, end };
}

export function getParagraphBounds(text: string, cursor: number): { start: number; end: number } {
  const safeCursor = Math.max(0, Math.min(text.length, cursor));
  const prevBreak = text.lastIndexOf('\n\n', Math.max(0, safeCursor - 1));
  const start = prevBreak === -1 ? 0 : prevBreak + 2;
  const nextBreak = text.indexOf('\n\n', safeCursor);
  const end = nextBreak === -1 ? text.length : nextBreak;
  return { start, end };
}

export function moveCursorLineStart(text: string, cursor: number): number {
  return getLineBounds(text, cursor).start;
}

export function moveCursorLineEnd(text: string, cursor: number): number {
  return getLineBounds(text, cursor).end;
}

export function moveCursorParagraphStart(text: string, cursor: number): number {
  const safeCursor = Math.max(0, Math.min(text.length, cursor));
  let { start } = getParagraphBounds(text, safeCursor);
  if (safeCursor <= start && start > 0) {
    start = getParagraphBounds(text, Math.max(0, start - 3)).start;
  }
  return start;
}

export function moveCursorParagraphEnd(text: string, cursor: number): number {
  const safeCursor = Math.max(0, Math.min(text.length, cursor));
  let { end } = getParagraphBounds(text, safeCursor);
  if (safeCursor >= end && end < text.length) {
    end = getParagraphBounds(text, Math.min(text.length, end + 2)).end;
  }
  return end;
}

export function moveCursorPage(
  text: string,
  cursor: number,
  direction: 'up' | 'down',
  linesPerPage = 5
): number {
  const safeCursor = Math.max(0, Math.min(text.length, cursor));
  if (direction === 'up') {
    let pos = safeCursor;
    for (let i = 0; i < linesPerPage; i++) {
      const { start } = getLineBounds(text, pos);
      if (start === 0) return 0;
      pos = start - 1;
    }
    const targetPos = getLineBounds(text, pos).start;
    return targetPos === safeCursor ? Math.max(0, safeCursor - 120) : targetPos;
  }
  let pos = safeCursor;
  for (let i = 0; i < linesPerPage; i++) {
    const { end } = getLineBounds(text, pos);
    if (end >= text.length) return text.length;
    pos = end + 1;
  }
  const targetPos = getLineBounds(text, pos).end;
  return targetPos === safeCursor ? Math.min(text.length, safeCursor + 120) : targetPos;
}

export function deleteCurrentLine(text: string, cursor: number): TextCursorResult {
  if (!text) return { text, cursor: 0, changed: false };
  const { start, end } = getLineBounds(text, cursor);
  let sliceStart = start;
  let sliceEnd = end;
  if (sliceEnd < text.length && text[sliceEnd] === '\n') {
    sliceEnd += 1;
  } else if (sliceStart > 0 && text[sliceStart - 1] === '\n') {
    sliceStart -= 1;
  }
  const nextText = text.slice(0, sliceStart) + text.slice(sliceEnd);
  return {
    text: nextText,
    cursor: Math.min(sliceStart, nextText.length),
    changed: nextText !== text,
  };
}

export function deleteCurrentParagraph(text: string, cursor: number): TextCursorResult {
  if (!text) return { text, cursor: 0, changed: false };
  const { start, end } = getParagraphBounds(text, cursor);
  let sliceStart = start;
  let sliceEnd = end;
  if (sliceEnd + 1 < text.length && text.slice(sliceEnd, sliceEnd + 2) === '\n\n') {
    sliceEnd += 2;
  } else if (sliceStart >= 2 && text.slice(sliceStart - 2, sliceStart) === '\n\n') {
    sliceStart -= 2;
  }
  const nextText = text.slice(0, sliceStart) + text.slice(sliceEnd);
  return {
    text: nextText,
    cursor: Math.min(sliceStart, nextText.length),
    changed: nextText !== text,
  };
}
