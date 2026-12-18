import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const androidPublicAssetsDir = path.join(
  rootDir,
  'android',
  'app',
  'src',
  'main',
  'assets',
  'public'
);

if (!fs.existsSync(distDir)) {
  console.error('Error: dist/ directory not found. Run "npm run build" first.');
  process.exit(1);
}

fs.rmSync(androidPublicAssetsDir, { recursive: true, force: true });
fs.mkdirSync(androidPublicAssetsDir, { recursive: true });
fs.cpSync(distDir, androidPublicAssetsDir, { recursive: true, force: true });

console.log(`Synced TalGol web bundle -> ${path.relative(rootDir, androidPublicAssetsDir)}`);
