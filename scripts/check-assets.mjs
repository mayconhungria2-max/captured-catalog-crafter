import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

// Read-only integrity check: no network, CDN, credentials or provider account required.
const inventory = JSON.parse(readFileSync('docs/media-inventory.json', 'utf8'));
const publicDir = process.argv[2] ?? 'public';
const paths = new Set();
for (const media of inventory.media) {
  if (!media.path.startsWith('/') || media.path.includes('..')) throw new Error('Invalid media path');
  if (paths.has(media.path)) throw new Error(`Duplicate media: ${media.path}`);
  paths.add(media.path);
  const bytes = readFileSync(join(publicDir, media.path.slice(1)));
  if (bytes.length !== media.bytes) throw new Error(`Wrong size: ${media.path}`);
  if (createHash('sha256').update(bytes).digest('hex') !== media.sha256) throw new Error(`Changed bytes: ${media.path}`);
  if (media.sourcePointer) {
    const original = JSON.parse(readFileSync(media.sourcePointer, 'utf8'));
    if (original.size !== bytes.length) throw new Error(`Original size mismatch: ${media.path}`);
  }
}
function checkSource(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) checkSource(path);
    else if (/\.(tsx?|css)$/.test(entry.name)) {
      const text = readFileSync(path, 'utf8');
      if (text.includes('/__l5e/assets-v1/') || /import .*\.asset\.json/.test(text)) throw new Error(`Hosted asset reference remains: ${path}`);
      for (const match of text.matchAll(/["'](\/images\/[^"']+)["']/g)) {
        if (!paths.has(match[1])) throw new Error(`Unlisted image: ${path}: ${match[1]}`);
      }
    }
  }
}
checkSource('src');
if (inventory.missing.length) throw new Error('Missing originals recorded in inventory');
console.log(`OK: ${paths.size} local files match original sizes and recorded SHA-256; no hosted asset references.`);