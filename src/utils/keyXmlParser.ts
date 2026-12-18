import React from 'react';
import { KeyDesignMode } from '../types/keyboard';
import { parseCustomCss } from './cssParser';

export const DEFAULT_KEY_CSS_TEMPLATE = `background: linear-gradient(145deg, #0f172a, #1e293b);
border: 1.5px solid #38bdf8;
border-radius: 12px;
color: #f8fafc;
box-shadow: 0 3px 0 #0284c7;`;

export const DEFAULT_KEY_XML_TEMPLATE = `<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
  <gradient android:startColor="#0F172A" android:endColor="#1E293B" android:angle="135" />
  <corners android:radius="12dp" />
  <stroke android:width="1.5dp" android:color="#38BDF8" />
  <padding android:left="6dp" android:top="4dp" android:right="6dp" android:bottom="4dp" />
</shape>`;

export const KEY_DESIGN_PRESETS: Array<{
  id: string;
  label: string;
  mode: KeyDesignMode;
  css: string;
  xml: string;
}> = [
  {
    id: 'neon_glass',
    label: 'Neon Cyan Edge',
    mode: 'css',
    css: DEFAULT_KEY_CSS_TEMPLATE,
    xml: DEFAULT_KEY_XML_TEMPLATE,
  },
  {
    id: 'emerald_3d',
    label: 'Emerald 3D Action',
    mode: 'xml',
    css: `background: linear-gradient(180deg, #10b981, #047857);
border: 1px solid #34d399;
border-radius: 14px;
color: #ffffff;
box-shadow: 0 4px 0 #065f46;`,
    xml: `<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
  <gradient android:startColor="#10B981" android:endColor="#047857" android:angle="270" />
  <corners android:radius="14dp" />
  <stroke android:width="1dp" android:color="#34D399" />
</shape>`,
  },
  {
    id: 'pill_amber',
    label: 'Amber Pill Shift',
    mode: 'xml',
    css: `background: linear-gradient(135deg, #f59e0b, #ea580c);
border: 1px solid #fde68a;
border-radius: 999px;
color: #ffffff;
box-shadow: 0 3px 10px rgba(245, 158, 11, 0.35);`,
    xml: `<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
  <gradient android:startColor="#F59E0B" android:endColor="#EA580C" android:angle="135" />
  <corners android:radius="24dp" />
  <stroke android:width="1dp" android:color="#FDE68A" />
</shape>`,
  },
  {
    id: 'obsidian_cyber',
    label: 'Obsidian Purple',
    mode: 'css',
    css: `background: linear-gradient(145deg, #1e1b4b, #312e81);
border: 1.5px solid #a78bfa;
border-radius: 10px;
color: #ede9fe;
box-shadow: 0 3px 0 #4c1d95;`,
    xml: `<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
  <gradient android:startColor="#1E1B4B" android:endColor="#312E81" android:angle="135" />
  <corners android:radius="10dp" />
  <stroke android:width="1.5dp" android:color="#A78BFA" />
</shape>`,
  },
  {
    id: 'liquid_glass_prism',
    label: 'Liquid Glass Prism',
    mode: 'css',
    css: `background: linear-gradient(160deg, rgba(255,255,255,0.68), rgba(186,230,253,0.42));
border: 1.5px solid rgba(255,255,255,0.88);
border-radius: 16px;
color: #0f172a;
box-shadow: 0 6px 18px rgba(15,23,42,0.12), inset 0 2px 3px rgba(255,255,255,0.9);`,
    xml: `<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
  <gradient android:startColor="#E0F2FE" android:endColor="#BAE6FD" android:angle="160" />
  <corners android:radius="16dp" />
  <stroke android:width="1.5dp" android:color="#FFFFFF" />
</shape>`,
  },
  {
    id: 'cobalt_orb_3d',
    label: 'Cobalt Jewel 3D',
    mode: 'css',
    css: `background: radial-gradient(circle at 30% 25%, #60a5fa, #1d4ed8);
border: 1.5px solid rgba(255,255,255,0.75);
border-radius: 18px;
color: #ffffff;
box-shadow: 0 4px 12px rgba(29,78,216,0.35), inset 0 2px 4px rgba(255,255,255,0.65);`,
    xml: `<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
  <gradient android:startColor="#60A5FA" android:endColor="#1D4ED8" android:angle="135" />
  <corners android:radius="18dp" />
  <stroke android:width="1.5dp" android:color="#DBEAFE" />
</shape>`,
  },
  {
    id: 'ruby_gloss_pill',
    label: 'Ruby Glass Pill',
    mode: 'css',
    css: `background: linear-gradient(155deg, #f43f5e, #be123c);
border: 1.5px solid rgba(255,255,255,0.72);
border-radius: 999px;
color: #ffffff;
box-shadow: 0 4px 12px rgba(190,18,60,0.34), inset 0 2px 3px rgba(255,255,255,0.55);`,
    xml: `<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
  <gradient android:startColor="#F43F5E" android:endColor="#BE123C" android:angle="155" />
  <corners android:radius="999dp" />
  <stroke android:width="1.5dp" android:color="#FFE4E6" />
</shape>`,
  },
  {
    id: 'aurora_pearl',
    label: 'Aurora Frosted',
    mode: 'xml',
    css: `background: linear-gradient(135deg, rgba(167,243,208,0.62), rgba(196,181,253,0.58));
border: 1.5px solid rgba(255,255,255,0.85);
border-radius: 14px;
color: #0f172a;
box-shadow: 0 4px 14px rgba(15,23,42,0.1);`,
    xml: `<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
  <gradient android:startColor="#A7F3D0" android:centerColor="#BAE6FD" android:endColor="#C4B5FD" android:angle="135" />
  <corners android:radius="14dp" />
  <stroke android:width="1.5dp" android:color="#FFFFFF" />
</shape>`,
  },
];

function extractAttr(tagText: string, attrName: string): string | null {
  const re = new RegExp(`(?:android:)?${attrName}\\s*=\\s*["']([^"']+)["']`, 'i');
  const m = tagText.match(re);
  return m ? m[1].trim() : null;
}

function parseAndroidDimen(raw: string | null): string | undefined {
  if (!raw) return undefined;
  const cleaned = raw.trim();
  if (/^\d+(\.\d+)?(dp|dip|px|sp|pt|rem|em|%)$/i.test(cleaned)) {
    return cleaned.replace(/(dp|dip|sp)$/i, 'px');
  }
  if (/^\d+(\.\d+)?$/.test(cleaned)) {
    return `${cleaned}px`;
  }
  return undefined;
}

export function parseKeyXml(xmlText: string): React.CSSProperties {
  const style: React.CSSProperties = {};
  if (!xmlText || !xmlText.trim()) return style;

  const shapeTag = xmlText.match(/<shape\b([^>]*)>/i);
  if (shapeTag) {
    const shapeType = extractAttr(shapeTag[1], 'shape');
    if (shapeType === 'oval') {
      style.borderRadius = '9999px';
    }
  }

  const solidTag = xmlText.match(/<solid\b([^>]*)\/?\s*>/i);
  if (solidTag) {
    const color = extractAttr(solidTag[1], 'color');
    if (color && !/javascript:/i.test(color)) {
      style.backgroundColor = color;
    }
  }

  const gradientTag = xmlText.match(/<gradient\b([^>]*)\/?\s*>/i);
  if (gradientTag) {
    const startColor = extractAttr(gradientTag[1], 'startColor');
    const centerColor = extractAttr(gradientTag[1], 'centerColor');
    const endColor = extractAttr(gradientTag[1], 'endColor');
    const angleRaw = extractAttr(gradientTag[1], 'angle');
    const angle = angleRaw && !Number.isNaN(Number(angleRaw)) ? Number(angleRaw) : 135;
    const stops = [startColor, centerColor, endColor].filter(
      (c): c is string => Boolean(c) && !/javascript:/i.test(c!)
    );
    if (stops.length >= 2) {
      style.background = `linear-gradient(${angle}deg, ${stops.join(', ')})`;
    } else if (stops.length === 1) {
      style.backgroundColor = stops[0];
    }
  }

  const cornersTag = xmlText.match(/<corners\b([^>]*)\/?\s*>/i);
  if (cornersTag) {
    const radius = parseAndroidDimen(extractAttr(cornersTag[1], 'radius'));
    const tl = parseAndroidDimen(extractAttr(cornersTag[1], 'topLeftRadius'));
    const tr = parseAndroidDimen(extractAttr(cornersTag[1], 'topRightRadius'));
    const br = parseAndroidDimen(extractAttr(cornersTag[1], 'bottomRightRadius'));
    const bl = parseAndroidDimen(extractAttr(cornersTag[1], 'bottomLeftRadius'));
    if (tl || tr || br || bl) {
      style.borderRadius = `${tl || radius || '8px'} ${tr || radius || '8px'} ${
        br || radius || '8px'
      } ${bl || radius || '8px'}`;
    } else if (radius) {
      style.borderRadius = radius;
    }
  }

  const strokeTag = xmlText.match(/<stroke\b([^>]*)\/?\s*>/i);
  if (strokeTag) {
    const width = parseAndroidDimen(extractAttr(strokeTag[1], 'width')) || '1px';
    const color = extractAttr(strokeTag[1], 'color') || 'rgba(255,255,255,0.35)';
    const dashWidth = extractAttr(strokeTag[1], 'dashWidth');
    if (!/javascript:/i.test(color)) {
      style.border = `${width} ${dashWidth ? 'dashed' : 'solid'} ${color}`;
    }
  }

  const paddingTag = xmlText.match(/<padding\b([^>]*)\/?\s*>/i);
  if (paddingTag) {
    const left = parseAndroidDimen(extractAttr(paddingTag[1], 'left'));
    const top = parseAndroidDimen(extractAttr(paddingTag[1], 'top'));
    const right = parseAndroidDimen(extractAttr(paddingTag[1], 'right'));
    const bottom = parseAndroidDimen(extractAttr(paddingTag[1], 'bottom'));
    if (left) style.paddingLeft = left;
    if (top) style.paddingTop = top;
    if (right) style.paddingRight = right;
    if (bottom) style.paddingBottom = bottom;
  }

  const textTag = xmlText.match(/<text\b([^>]*)\/?\s*>/i);
  if (textTag) {
    const color = extractAttr(textTag[1], 'color');
    const size = parseAndroidDimen(extractAttr(textTag[1], 'size'));
    if (color && !/javascript:/i.test(color)) style.color = color;
    if (size) style.fontSize = size;
  }

  return style;
}

export function resolveKeyCustomDesignStyle(
  designMode: KeyDesignMode | undefined,
  customCss: string | undefined,
  customXml: string | undefined
): React.CSSProperties {
  if (designMode === 'xml') {
    return parseKeyXml(customXml || '');
  }
  return parseCustomCss(customCss || '');
}
