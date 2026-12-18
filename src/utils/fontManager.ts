import JSZip from 'jszip';
import { CustomFontAsset, EmojiFontPreset, KeyVisualStyle } from '../types/keyboard';

const FONT_DB_NAME = 'talgol_fonts_db';
const FONT_STORE_NAME = 'fonts';

const fontDataUrlCache = new Map<string, string>();
const loadedCssFontFamilies = new Set<string>();

function openFontDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(FONT_DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(FONT_STORE_NAME)) {
        db.createObjectStore(FONT_STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function saveFontDataToIdb(id: string, dataUrl: string): Promise<void> {
  fontDataUrlCache.set(id, dataUrl);
  try {
    const db = await openFontDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(FONT_STORE_NAME, 'readwrite');
      const req = tx.objectStore(FONT_STORE_NAME).put(dataUrl, id);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    // Keep in memory cache if IDB fails
  }
}

export async function loadFontDataFromIdb(id: string): Promise<string | null> {
  const cached = fontDataUrlCache.get(id);
  if (cached) return cached;
  try {
    const db = await openFontDB();
    const res = await new Promise<string | null>((resolve) => {
      const tx = db.transaction(FONT_STORE_NAME, 'readonly');
      const req = tx.objectStore(FONT_STORE_NAME).get(id);
      req.onsuccess = () => resolve(typeof req.result === 'string' ? req.result : null);
      req.onerror = () => resolve(null);
    });
    if (res) {
      fontDataUrlCache.set(id, res);
    }
    return res;
  } catch {
    return null;
  }
}

export async function deleteFontDataFromIdb(id: string): Promise<void> {
  fontDataUrlCache.delete(id);
  try {
    const db = await openFontDB();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(FONT_STORE_NAME, 'readwrite');
      tx.objectStore(FONT_STORE_NAME).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // ignore
  }
}

function extToFontMeta(ext: string): { format: string; mimeType: string; cssFormat: string } | null {
  switch (ext.toLowerCase()) {
    case 'ttf':
      return { format: 'ttf', mimeType: 'font/ttf', cssFormat: 'truetype' };
    case 'otf':
      return { format: 'otf', mimeType: 'font/otf', cssFormat: 'opentype' };
    case 'woff':
      return { format: 'woff', mimeType: 'font/woff', cssFormat: 'woff' };
    case 'woff2':
      return { format: 'woff2', mimeType: 'font/woff2', cssFormat: 'woff2' };
    default:
      return null;
  }
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const sub = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...sub);
  }
  return btoa(binary);
}

function cleanDisplayFontName(rawFileName: string): string {
  const base = rawFileName.split('/').pop() || rawFileName;
  return base.replace(/\.(ttf|otf|woff2?|zip)$/i, '').replace(/[_-]+/g, ' ').trim() || 'Custom Font';
}

export async function parseFontUploadFiles(files: FileList | File[]): Promise<CustomFontAsset[]> {
  const list = Array.from(files);
  const imported: CustomFontAsset[] = [];

  for (const file of list) {
    const lower = file.name.toLowerCase();
    if (lower.endsWith('.zip')) {
      const buf = await file.arrayBuffer();
      const zip = await JSZip.loadAsync(buf);
      const entryKeys = Object.keys(zip.files);
      for (const entryPath of entryKeys) {
        const entry = zip.files[entryPath];
        if (entry.dir) continue;
        const baseName = entryPath.split('/').pop() || '';
        if (entryPath.includes('__MACOSX') || baseName.startsWith('._')) continue;
        const extMatch = baseName.match(/\.(ttf|otf|woff2?)$/i);
        if (!extMatch) continue;
        const meta = extToFontMeta(extMatch[1]);
        if (!meta) continue;

        const fontBuf = await entry.async('arraybuffer');
        const b64 = arrayBufferToBase64(fontBuf);
        const dataUrl = `data:${meta.mimeType};base64,${b64}`;
        const id = `font-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        const family = `TalGolFont_${id.replace(/[^a-zA-Z0-9_]/g, '_')}`;
        await saveFontDataToIdb(id, dataUrl);
        imported.push({
          id,
          name: cleanDisplayFontName(baseName),
          family,
          format: meta.format,
          fileName: baseName,
          mimeType: meta.mimeType,
          dataUrl: dataUrl.length <= 48 * 1024 ? dataUrl : undefined,
        });
      }
      continue;
    }

    const extMatch = lower.match(/\.(ttf|otf|woff2?)$/i);
    if (!extMatch) continue;
    const meta = extToFontMeta(extMatch[1]);
    if (!meta) continue;

    const buf = await file.arrayBuffer();
    const b64 = arrayBufferToBase64(buf);
    const dataUrl = `data:${meta.mimeType};base64,${b64}`;
    const id = `font-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const family = `TalGolFont_${id.replace(/[^a-zA-Z0-9_]/g, '_')}`;
    await saveFontDataToIdb(id, dataUrl);
    imported.push({
      id,
      name: cleanDisplayFontName(file.name),
      family,
      format: meta.format,
      fileName: file.name,
      mimeType: meta.mimeType,
      dataUrl: dataUrl.length <= 48 * 1024 ? dataUrl : undefined,
    });
  }

  return imported;
}

export async function registerAndInjectCustomFonts(customFonts: CustomFontAsset[]): Promise<void> {
  if (typeof document === 'undefined' || !customFonts.length) return;
  const cssRules: string[] = [];

  for (const asset of customFonts) {
    let url = asset.dataUrl || fontDataUrlCache.get(asset.id);
    if (!url) {
      url = (await loadFontDataFromIdb(asset.id)) ?? undefined;
    }
    if (!url) continue;
    fontDataUrlCache.set(asset.id, url);

    const fmtMeta = extToFontMeta(asset.format);
    const cssFmt = fmtMeta?.cssFormat ?? 'truetype';
    cssRules.push(
      `@font-face { font-family: '${asset.family}'; src: url('${url}') format('${cssFmt}'); font-weight: 100 900; font-style: normal; font-display: swap; }`
    );

    if (!loadedCssFontFamilies.has(asset.family) && typeof FontFace !== 'undefined') {
      loadedCssFontFamilies.add(asset.family);
      try {
        const ff = new FontFace(asset.family, `url("${url}")`);
        ff.load()
          .then((loaded) => {
            document.fonts.add(loaded);
          })
          .catch(() => {
            loadedCssFontFamilies.delete(asset.family);
          });
      } catch {
        // Fallback to @font-face style tag
      }
    }
  }

  if (cssRules.length > 0) {
    let styleEl = document.getElementById('talgol-custom-fonts-style') as HTMLStyleElement | null;
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'talgol-custom-fonts-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = cssRules.join('\n');
  }
}

export function ensurePresetEmojiFontStylesheet(preset: EmojiFontPreset | undefined): void {
  if (typeof document === 'undefined' || !preset || preset === 'system' || preset === 'custom') return;
  if (preset === 'noto_color' || preset === 'noto_3d') {
    if (!document.getElementById('talgol-noto-emoji-link')) {
      const link = document.createElement('link');
      link.id = 'talgol-noto-emoji-link';
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Noto+Color+Emoji&display=swap';
      document.head.appendChild(link);
    }
  }
  if (preset === 'openmoji') {
    if (!document.getElementById('talgol-openmoji-link')) {
      const link = document.createElement('link');
      link.id = 'talgol-openmoji-link';
      link.rel = 'stylesheet';
      link.href = 'https://cdn.jsdelivr.net/npm/@openmoji/font@15.0.0/OpenMoji-color.css';
      document.head.appendChild(link);
    }
  }
}

export const BUILT_IN_KEY_FONT_OPTIONS: Array<{ label: string; value: string }> = [
  { label: 'Default (System + Bangla)', value: '' },
  { label: 'Plus Jakarta + Hind Siliguri', value: "'Plus Jakarta Sans', 'Hind Siliguri', sans-serif" },
  { label: 'Hind Siliguri (Modern Bangla)', value: "'Hind Siliguri', 'Noto Sans Bengali', sans-serif" },
  { label: 'JetBrains Mono (Code/Tech)', value: "'JetBrains Mono', monospace" },
  { label: 'Georgia Classic Serif', value: "Georgia, 'Noto Serif Bengali', serif" },
  { label: 'Rounded Playful Sans', value: "'Trebuchet MS', 'Nunito', 'Hind Siliguri', sans-serif" },
  { label: 'Typewriter Courier', value: "'Courier New', monospace" },
];

export function resolveKeyFontFamily(
  style: Pick<KeyVisualStyle, 'fontFamily' | 'customFontId'>,
  customFonts: CustomFontAsset[] = []
): string | undefined {
  if (style.customFontId) {
    const asset = customFonts.find((f) => f.id === style.customFontId);
    if (asset) {
      return `'${asset.family}', 'Plus Jakarta Sans', 'Hind Siliguri', sans-serif`;
    }
  }
  if (style.fontFamily && style.fontFamily.trim()) {
    return style.fontFamily;
  }
  return undefined;
}

export function resolveEmojiFontFamily(
  preset: EmojiFontPreset | undefined,
  customEmojiFontId: string | undefined,
  customFonts: CustomFontAsset[] = []
): string {
  if (preset === 'custom' && customEmojiFontId) {
    const asset = customFonts.find((f) => f.id === customEmojiFontId);
    if (asset) {
      return `'${asset.family}', 'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif`;
    }
  }
  switch (preset) {
    case 'noto_color':
    case 'noto_3d':
      return "'Noto Color Emoji', 'Apple Color Emoji', 'Segoe UI Emoji', sans-serif";
    case 'openmoji':
      return "'OpenMojiColor', 'OpenMoji', 'Noto Color Emoji', 'Apple Color Emoji', sans-serif";
    case 'system':
    default:
      return "'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif";
  }
}

export function emojiToHexCodepoints(emoji: string, stripFe0f = true): string {
  const cps: string[] = [];
  for (const ch of Array.from(emoji)) {
    const cp = ch.codePointAt(0);
    if (!cp) continue;
    if (stripFe0f && cp === 0xfe0f) continue;
    cps.push(cp.toString(16));
  }
  return cps.join('-');
}

export function getEmojiSpriteUrl(emoji: string, preset: EmojiFontPreset | undefined): string | null {
  if (!preset || preset === 'system' || preset === 'custom') {
    return null;
  }
  const code = emojiToHexCodepoints(emoji, true);
  if (!code) return null;
  if (preset === 'noto_3d') {
    // Google Noto 3D / Animated Emoji CDN by uniform hex codepoint
    return `https://fonts.gstatic.com/s/e/notoemoji/latest/${code.replace(/-/g, '_')}/512.webp`;
  }
  if (preset === 'openmoji') {
    return `https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji@15.0.0/color/72x72/${code.toUpperCase()}.png`;
  }
  if (preset === 'noto_color') {
    return `https://cdn.jsdelivr.net/gh/googlefonts/noto-emoji@main/png/72/emoji_u${code.replace(/-/g, '_')}.png`;
  }
  return null;
}
