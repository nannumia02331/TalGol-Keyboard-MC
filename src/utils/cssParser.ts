import React from 'react';

export function parseCustomCss(cssText: string): React.CSSProperties {
  const style: Record<string, string> = {};
  if (!cssText || !cssText.trim()) return style;

  const declarations = cssText.split(';');
  for (const decl of declarations) {
    const colonIdx = decl.indexOf(':');
    if (colonIdx === -1) continue;
    const rawProp = decl.slice(0, colonIdx).trim();
    const rawVal = decl.slice(colonIdx + 1).trim();
    if (!rawProp || !rawVal) continue;
    // Convert kebab-case to camelCase safely
    const camelProp = rawProp.replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase());
    // Disallow url(javascript:...)
    if (/javascript:/i.test(rawVal)) continue;
    style[camelProp] = rawVal;
  }
  return style as React.CSSProperties;
}
