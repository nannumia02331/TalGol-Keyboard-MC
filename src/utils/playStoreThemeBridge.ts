import { KeyboardTheme } from '../types/keyboard';

export interface InstalledKeyboardThemeApp {
  packageId: string;
  appName: string;
  versionName?: string;
  primaryColor?: string;
  accentColor?: string;
  backgroundColor?: string;
  keyColor?: string;
  textColor?: string;
}

export interface SampleThemePackageEntry {
  fileName: string;
  storagePath: string;
  format: 'APK' | 'XML' | 'JSON';
  title: string;
  description: string;
  content: string;
}

export const SAMPLE_THEME_PACKAGES: SampleThemePackageEntry[] = [
  {
    fileName: 'aurora_neon_theme_pack.json',
    storagePath: 'TalGol/backup/package/aurora_neon_theme_pack.json',
    format: 'JSON',
    title: 'Aurora Neon Theme Pack',
    description: 'Play Store compatible JSON theme pack with glossy indigo keys',
    content: JSON.stringify(
      {
        name: 'Aurora Neon Pack',
        packageName: 'com.talgol.sample.aurora.neon',
        keyboardBackground: '#0B1120',
        keyBackground: '#1E293B',
        keyTextColor: '#38BDF8',
        accentColor: '#6366F1',
        cornerRadius: 11,
        glossy: true,
      },
      null,
      2
    ),
  },
  {
    fileName: 'material_ocean_colors.xml',
    storagePath: 'TalGol/backup/package/material_ocean_colors.xml',
    format: 'XML',
    title: 'Material Ocean (colors.xml)',
    description: 'Android resource XML keyboard color palette',
    content: `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="keyboard_bg">#082F49</color>
    <color name="key_bg">#0E7490</color>
    <color name="key_text">#F0F9FF</color>
    <color name="colorAccent">#38BDF8</color>
</resources>
`,
  },
  {
    fileName: 'cyber_glow_theme.xml',
    storagePath: 'TalGol/backup/package/cyber_glow_theme.xml',
    format: 'XML',
    title: 'Cyber Glow Theme XML',
    description: 'High-contrast violet & magenta Android XML theme',
    content: `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="background">#1A0933</color>
    <color name="key_background">#31105E</color>
    <color name="text_color">#FDF4FF</color>
    <color name="accent">#EC4899</color>
</resources>
`,
  },
  {
    fileName: 'kika_royal_sapphire_sample.apk',
    storagePath: 'TalGol/backup/package/kika_royal_sapphire_sample.apk',
    format: 'APK',
    title: 'Kika Royal Sapphire (Sample APK)',
    description: 'Sample external APK theme bridge package for TalGol',
    content: [
      'TALGOL_THEME_APK_BRIDGE_V1',
      '<resources>',
      '  <color name="keyboard_bg">#0F172A</color>',
      '  <color name="key_bg">#1D4ED8</color>',
      '  <color name="key_text">#FFFFFF</color>',
      '  <color name="colorAccent">#F59E0B</color>',
      '</resources>',
    ].join('\n'),
  },
  {
    fileName: 'playstore_emerald_wave.json',
    storagePath: 'TalGol/backup/package/playstore_emerald_wave.json',
    format: 'JSON',
    title: 'Emerald Wave Play Store Pack',
    description: 'Sample Play Store emerald & mint theme JSON package',
    content: JSON.stringify(
      {
        themeName: 'Emerald Wave Bridge',
        packageName: 'com.playstore.theme.emerald.wave',
        backgroundColor: '#022C22',
        keyColor: '#065F46',
        textColor: '#ECFDF5',
        accent: '#10B981',
        cornerRadius: 12,
        glossy: true,
      },
      null,
      2
    ),
  },
];

function extractXmlColor(xml: string, candidates: string[]): string | null {
  for (const name of candidates) {
    const regex = new RegExp(`<color\\s+name=["'][^"']*${name}[^"']*["'][^>]*>([^<]+)<\\/color>`, 'i');
    const match = xml.match(regex);
    if (match?.[1]) {
      const val = match[1].trim();
      if (/^#[0-9a-fA-F]{6,8}$/.test(val)) {
        return val.length === 9 ? `#${val.slice(3)}` : val;
      }
    }
  }
  return null;
}

export function buildThemeFromInstalledApp(
  app: InstalledKeyboardThemeApp,
  autoAdapt = true
): KeyboardTheme {
  const pkg = app.packageId.trim() || 'com.external.keyboard.theme';
  let hash = 0;
  for (let i = 0; i < pkg.length; i++) {
    hash = (hash * 31 + pkg.charCodeAt(i)) % 360;
  }
  const hue = Math.abs(hash);
  const bg = app.backgroundColor || `hsl(${hue}, 34%, 13%)`;
  const keyBg = app.keyColor || `hsl(${hue}, 26%, 24%)`;
  const textColor = app.textColor || '#F8FAFC';
  const accent = app.accentColor || app.primaryColor || `hsl(${hue}, 70%, 50%)`;

  return {
    id: `ps-app-${pkg.replace(/[^a-zA-Z0-9_-]+/g, '-')}`,
    name: app.appName ? `${app.appName} (Installed)` : `${pkg.split('.').pop() || 'Theme'} (Play Store)`,
    source: 'playstore',
    externalPackageId: pkg,
    isFavorite: false,
    defaultBackground: {
      type: app.backgroundColor ? 'solid' : 'gradient',
      solidColor: bg,
      gradientFrom: bg,
      gradientTo: app.backgroundColor || `hsl(${(hue + 28) % 360}, 40%, 10%)`,
      gradientAngle: 145,
    },
    perLayoutBackgrounds: {},
    perKeyStyles: {},
    keyStyle: {
      backgroundColor: keyBg,
      textColor,
      cornerRadius: autoAdapt ? 10 : 8,
      fontSize: 16,
      shadowColor: '#020617',
      shadowRadius: 4,
      textShadowColor: '#000000',
      textShadowRadius: 0,
      glossy: autoAdapt,
      keyDepth3dPx: autoAdapt ? 3 : 0,
      keyDepthColor: `hsl(${hue}, 30%, 14%)`,
      customCss: '',
    },
    specialKeyBgColor: accent,
    specialKeyTextColor: '#FFFFFF',
    accentColor: accent,
    suggestionBar: {
      backgroundColor: bg,
      textColor,
      animation: autoAdapt ? 'shimmer' : 'none',
      iconStyle: autoAdapt ? 'duotone' : 'minimal',
      mediaType: 'none',
    },
  };
}

export function parseExternalPlayStoreTheme(
  rawContent: string,
  fileName: string
): KeyboardTheme | null {
  const baseName =
    fileName.replace(/\.(json|xml|apk|zip|txt)$/i, '').replace(/[_-]+/g, ' ').trim() ||
    'Play Store Theme';

  // 1. Try JSON theme format (Gboard / Kika / Facemoji / TalGol compatible JSON)
  try {
    const parsed = JSON.parse(rawContent) as Record<string, unknown>;
    if (parsed && typeof parsed === 'object') {
      const collectLayoutRefs = (obj: Record<string, unknown>): string[] => {
        const refs: string[] = [];
        for (const field of ['applicableLayouts', 'applicableLayoutNames', 'layoutNames', 'layouts']) {
          const val = obj[field];
          if (Array.isArray(val)) {
            for (const entry of val) {
              if (typeof entry === 'string' && entry.trim()) refs.push(entry.trim());
              else if (entry && typeof entry === 'object') {
                const rec = entry as Record<string, unknown>;
                if (typeof rec.id === 'string' && rec.id.trim()) refs.push(rec.id.trim());
                if (typeof rec.name === 'string' && rec.name.trim()) refs.push(rec.name.trim());
              }
            }
          } else if (typeof val === 'string' && val.trim()) {
            refs.push(val.trim());
          }
        }
        for (const singleField of ['layoutId', 'layoutName']) {
          if (typeof obj[singleField] === 'string' && (obj[singleField] as string).trim()) {
            refs.push((obj[singleField] as string).trim());
          }
        }
        return Array.from(new Set(refs));
      };

      const extractedLayoutRefs = collectLayoutRefs(parsed);

      if (parsed.keyStyle && parsed.defaultBackground) {
        const t = parsed as unknown as KeyboardTheme;
        return {
          ...t,
          id: `ps-import-${Date.now()}`,
          name: t.name || baseName,
          source: 'playstore',
          perKeyStyles: t.perKeyStyles ?? {},
          applicableLayouts:
            extractedLayoutRefs.length > 0 ? extractedLayoutRefs : t.applicableLayouts,
        };
      }

      // Generic Play Store theme JSON key mapping
      const bg = String(
        parsed.keyboardBackground ||
          parsed.backgroundColor ||
          parsed.background_color ||
          parsed.bgColor ||
          '#0F172A'
      );
      const keyBg = String(
        parsed.keyBackground || parsed.keyColor || parsed.key_bg || '#1E293B'
      );
      const keyText = String(
        parsed.keyTextColor || parsed.textColor || parsed.key_text || '#F8FAFC'
      );
      const accent = String(parsed.accentColor || parsed.accent || '#0D9488');
      const radius = Number(parsed.cornerRadius ?? parsed.keyRadius ?? 9);

      return {
        id: `ps-import-${Date.now()}`,
        name: String(parsed.name || parsed.themeName || baseName),
        source: 'playstore',
        externalPackageId: parsed.packageName ? String(parsed.packageName) : undefined,
        isFavorite: false,
        applicableLayouts: extractedLayoutRefs.length > 0 ? extractedLayoutRefs : undefined,
        defaultBackground: {
          type: 'solid',
          solidColor: bg,
          gradientFrom: bg,
          gradientTo: bg,
          gradientAngle: 180,
        },
        perLayoutBackgrounds: {},
        perKeyStyles: {},
        keyStyle: {
          backgroundColor: keyBg,
          textColor: keyText,
          cornerRadius: Number.isFinite(radius) ? radius : 9,
          fontSize: 16,
          shadowColor: '#020617',
          shadowRadius: 4,
          textShadowColor: '#000000',
          textShadowRadius: 0,
          glossy: Boolean(parsed.glossy),
          customCss: '',
        },
        specialKeyBgColor: accent,
        specialKeyTextColor: '#FFFFFF',
        accentColor: accent,
        suggestionBar: {
          backgroundColor: bg,
          textColor: keyText,
          animation: 'none',
          iconStyle: 'minimal',
          mediaType: 'none',
        },
      };
    }
  } catch {
    // Not JSON, check Android XML / APK manifest text below
  }

  // 2. Android colors.xml / theme XML resource parser (also handles XML embedded inside sample .apk)
  if (rawContent.includes('<color') || rawContent.includes('<resources')) {
    const bg = extractXmlColor(rawContent, ['keyboard_bg', 'background', 'bg_color', 'primary_dark']) || '#111827';
    const keyBg = extractXmlColor(rawContent, ['key_bg', 'key_background', 'button_bg', 'surface']) || '#1F2937';
    const keyText = extractXmlColor(rawContent, ['key_text', 'text_color', 'foreground']) || '#F9FAFB';
    const accent = extractXmlColor(rawContent, ['accent', 'colorAccent', 'highlight']) || '#0D9488';

    return {
      id: `ps-xml-${Date.now()}`,
      name: baseName,
      source: 'playstore',
      externalPackageId: `external.xml.${baseName.toLowerCase().replace(/\s+/g, '.')}`,
      isFavorite: false,
      defaultBackground: {
        type: 'solid',
        solidColor: bg,
        gradientFrom: bg,
        gradientTo: bg,
        gradientAngle: 180,
      },
      perLayoutBackgrounds: {},
      perKeyStyles: {},
      keyStyle: {
        backgroundColor: keyBg,
        textColor: keyText,
        cornerRadius: 9,
        fontSize: 16,
        shadowColor: '#000000',
        shadowRadius: 4,
        textShadowColor: '#000000',
        textShadowRadius: 0,
        glossy: fileName.toLowerCase().endsWith('.apk'),
        customCss: '',
      },
      specialKeyBgColor: accent,
      specialKeyTextColor: '#FFFFFF',
      accentColor: accent,
      suggestionBar: {
        backgroundColor: bg,
        textColor: keyText,
        animation: 'none',
        iconStyle: 'minimal',
        mediaType: 'none',
      },
    };
  }

  // 3. Binary/APK package fallback adapter based on package filename/bytes
  if (fileName.toLowerCase().endsWith('.apk') || fileName.toLowerCase().endsWith('.zip')) {
    let hash = 0;
    for (let i = 0; i < Math.min(rawContent.length, 400); i++) {
      hash = (hash * 31 + rawContent.charCodeAt(i)) % 360;
    }
    const hue = Math.abs(hash);
    return {
      id: `ps-apk-${Date.now()}`,
      name: `${baseName} (APK Bridge)`,
      source: 'playstore',
      externalPackageId: `apk.bridge.${baseName.toLowerCase().replace(/\s+/g, '.')}`,
      isFavorite: false,
      defaultBackground: {
        type: 'gradient',
        solidColor: `hsl(${hue}, 38%, 14%)`,
        gradientFrom: `hsl(${hue}, 42%, 16%)`,
        gradientTo: `hsl(${(hue + 35) % 360}, 45%, 10%)`,
        gradientAngle: 145,
      },
      perLayoutBackgrounds: {},
      perKeyStyles: {},
      keyStyle: {
        backgroundColor: `hsl(${hue}, 28%, 24%)`,
        textColor: '#F8FAFC',
        cornerRadius: 10,
        fontSize: 16,
        shadowColor: '#020617',
        shadowRadius: 4,
        textShadowColor: '#000000',
        textShadowRadius: 0,
        glossy: true,
        keyDepth3dPx: 3,
        keyDepthColor: `hsl(${hue}, 32%, 14%)`,
        customCss: '',
      },
      specialKeyBgColor: `hsl(${hue}, 65%, 42%)`,
      specialKeyTextColor: '#FFFFFF',
      accentColor: `hsl(${hue}, 72%, 52%)`,
      suggestionBar: {
        backgroundColor: `hsl(${hue}, 38%, 11%)`,
        textColor: '#F1F5F9',
        animation: 'shimmer',
        iconStyle: 'duotone',
        mediaType: 'none',
      },
    };
  }

  return null;
}
