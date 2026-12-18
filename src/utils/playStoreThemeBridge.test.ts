import test from 'node:test';
import assert from 'node:assert/strict';
import { PLAYSTORE_THEME_PACKS } from '../data/defaultData';
import {
  buildThemeFromInstalledApp,
  parseExternalPlayStoreTheme,
  SAMPLE_THEME_PACKAGES,
} from './playStoreThemeBridge';

test('Play Store Theme Bridge catalog & package support', async (t) => {
  await t.test('exposes at least 12 built-in Play Store theme packs', () => {
    assert.ok(PLAYSTORE_THEME_PACKS.length >= 12);
    const ids = new Set(PLAYSTORE_THEME_PACKS.map((p) => p.packageId));
    assert.equal(ids.size, PLAYSTORE_THEME_PACKS.length);
  });

  await t.test('ships 5 sample APK / XML / JSON packages in TalGol/backup/package', () => {
    assert.equal(SAMPLE_THEME_PACKAGES.length, 5);
    for (const sample of SAMPLE_THEME_PACKAGES) {
      assert.ok(sample.storagePath.startsWith('TalGol/backup/package/'));
      const parsed = parseExternalPlayStoreTheme(sample.content, sample.fileName);
      assert.ok(parsed, `Expected sample ${sample.fileName} to parse cleanly`);
      assert.equal(parsed.source, 'playstore');
    }
  });

  await t.test('parses embedded XML resource colors inside sample APK package', () => {
    const apk = SAMPLE_THEME_PACKAGES.find((s) => s.fileName.endsWith('.apk'));
    assert.ok(apk);
    const parsed = parseExternalPlayStoreTheme(apk.content, apk.fileName);
    assert.ok(parsed);
    assert.equal(parsed.defaultBackground.solidColor, '#0F172A');
    assert.equal(parsed.keyStyle.backgroundColor, '#1D4ED8');
    assert.equal(parsed.accentColor, '#F59E0B');
  });

  await t.test('adapts installed keyboard theme apps cleanly via buildThemeFromInstalledApp', () => {
    const theme = buildThemeFromInstalledApp(
      {
        packageId: 'com.kika.theme.neon.blue',
        appName: 'Kika Neon Blue',
        backgroundColor: '#061224',
        keyColor: '#0E294B',
        textColor: '#E0F2FE',
        accentColor: '#38BDF8',
      },
      true
    );
    assert.equal(theme.source, 'playstore');
    assert.equal(theme.externalPackageId, 'com.kika.theme.neon.blue');
    assert.equal(theme.defaultBackground.solidColor, '#061224');
    assert.equal(theme.keyStyle.backgroundColor, '#0E294B');
    assert.equal(theme.accentColor, '#38BDF8');
  });
});
