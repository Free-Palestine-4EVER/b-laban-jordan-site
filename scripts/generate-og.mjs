import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const sourcePhoto = path.join(root, 'photos', 'post-12.jpg');
const outDir = path.join(root, 'public');
const outFile = path.join(outDir, 'og.png');

const WIDTH = 1200;
const HEIGHT = 630;
const ACCENT = '#1c4e86';

const svg = `
<svg width="${WIDTH}" height="${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="scrim" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${ACCENT}" stop-opacity="0.55" />
      <stop offset="55%" stop-color="#221f1a" stop-opacity="0.55" />
      <stop offset="100%" stop-color="#221f1a" stop-opacity="0.92" />
    </linearGradient>
  </defs>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#scrim)" />
  <text x="72" y="440" font-family="Arial, sans-serif" font-size="34" font-weight="700" letter-spacing="4" fill="#e68a2e">AMMAN &#183; INSTAGRAM DESSERT BRAND</text>
  <text x="70" y="510" font-family="Arial, sans-serif" font-size="76" font-weight="800" fill="#ffffff">B Laban Jordan</text>
  <text x="72" y="565" font-family="Tahoma, Arial, sans-serif" font-size="40" font-weight="700" fill="#ffffff" opacity="0.9">B.Labanjordan &#8211; &#1576;&#1616; &#1604;&#1576;&#1606; &#1575;&#1604;&#1571;&#1585;&#1583;&#1606;</text>
</svg>
`;

async function main() {
  await mkdir(outDir, { recursive: true });

  const base = await sharp(sourcePhoto)
    .resize(WIDTH, HEIGHT, { fit: 'cover', position: 'attention' })
    .toBuffer();

  await sharp(base)
    .composite([{ input: Buffer.from(svg) }])
    .png()
    .toFile(outFile);

  console.log(`OG image written to ${path.relative(root, outFile)}`);
}

main().catch((err) => {
  console.error('generate-og.mjs failed:', err);
  process.exit(1);
});
