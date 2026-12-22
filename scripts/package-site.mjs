import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
if (!process.argv[2]) throw new Error('Usage: node scripts/package-site.mjs <new-output-directory>');
const destination = resolve(process.argv[2]);
const files = [
  'index.html', 'en/index.html', 'politica.html', 'en/policy.html', 'style.css', 'fleet.js', 'pricing.js', 'site.js', 'booking.js', 'images.js', 'request-flow.js', 'motion.js', 'sky.js', 'trunk.js', 'vendor/rapier/rapier2d-compat.mjs', 'vendor/rapier/LICENSE', 'vendor/rapier/README.md', 'vendor/gsap/gsap.min.js', 'vendor/gsap/ScrollTrigger.min.js', 'vendor/gsap/README.md',
  'manifest.webmanifest', 'en/manifest.webmanifest', 'sw.js',
  'assets/icons/icon-192.png', 'assets/icons/icon-512.png', 'assets/icons/icon-maskable-512.png', 'assets/icons/apple-touch-icon.png',
  'assets/screenshots/home-it.jpg', 'assets/screenshots/request-it.jpg', 'assets/screenshots/wide-it.jpg',
  'assets/screenshots/home-en.jpg', 'assets/screenshots/request-en.jpg', 'assets/screenshots/wide-en.jpg',
  'favicon.svg', 'logo-torino-dark.svg', 'logo-torino-light.svg', 'assets/hero-s-class.jpg',
  'assets/fleet/byd-han.jpg', 'assets/fleet/chevrolet-traverse.jpg', 'assets/fleet/mercedes-sprinter.jpg', 'assets/fleet/volkswagen-crafter.jpg',
  'assets/fonts/barlow-latin-400-normal.woff2', 'assets/fonts/barlow-latin-500-normal.woff2', 'assets/fonts/barlow-latin-600-normal.woff2',
  'assets/fonts/barlow-condensed-latin-600-normal.woff2', 'assets/fonts/barlow-condensed-latin-700-normal.woff2',
  'assets/fonts/OFL-Barlow.txt', 'assets/fonts/OFL-Barlow-Condensed.txt',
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
