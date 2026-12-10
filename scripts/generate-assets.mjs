// One-off asset generation (run with: node scripts/generate-assets.mjs)
//  - public/profile.webp : profile photo, max 1200px wide, quality 80
//  - public/noise.png    : 200x200 grayscale noise tile with 3% opacity baked in
import sharp from "sharp";
import { fileURLToPath } from "node:url";
import path from "node:path";

const pub = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public");

const photo = await sharp(path.join(pub, "profile.jpg"))
  .rotate() // respect EXIF orientation
  .resize({ width: 1200, withoutEnlargement: true })
  .webp({ quality: 80 })
  .toFile(path.join(pub, "profile.webp"));

const SIZE = 200;
const ALPHA = Math.round(0.03 * 255);
const pixels = Buffer.alloc(SIZE * SIZE * 4);
for (let i = 0; i < SIZE * SIZE; i++) {
  const v = Math.floor(Math.random() * 16) * 17; // 16 grey levels keeps the file small
  pixels[i * 4] = v;
  pixels[i * 4 + 1] = v;
  pixels[i * 4 + 2] = v;
  pixels[i * 4 + 3] = ALPHA;
}
const noise = await sharp(pixels, { raw: { width: SIZE, height: SIZE, channels: 4 } })
  .png({ compressionLevel: 9, palette: true, colours: 16 })
  .toFile(path.join(pub, "noise.png"));

process.stdout.write(
  `profile.webp ${photo.width}x${photo.height} ${photo.size} bytes\nnoise.png ${noise.width}x${noise.height} ${noise.size} bytes\n`
);
