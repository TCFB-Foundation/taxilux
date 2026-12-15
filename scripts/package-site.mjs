import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
if (!process.argv[2]) throw new Error('Usage: node scripts/package-site.mjs <new-output-directory>');
const destination = resolve(process.argv[2]);
const files = [
  'index.html', 'en/index.html', 'style.css', 'fleet.js', 'site.js', 'booking.js', 'images.js',
  'favicon.svg', 'logo-torino-dark.svg', 'logo-torino-light.svg', 'assets/hero-s-class.jpg',
  'assets/drivers/driver-1.jpg', 'assets/drivers/driver-2.jpg', 'assets/drivers/driver-3.jpg', 'assets/drivers/driver-4.jpg',
];
let total = 0;
for (const file of files) {
  const asset = statSync(resolve(root, file));
  if (!asset.isFile() || !asset.size) throw new Error('Missing or empty site asset: ' + file);
  total += asset.size;
}
mkdirSync(destination);
for (const file of files) {
  const output = resolve(destination, file);
  mkdirSync(dirname(output), { recursive: true });
  copyFileSync(resolve(root, file), output);
}
console.log(`Packaged ${files.length} files (${total} bytes) in ${destination}`);
