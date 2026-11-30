import { describe, expect, it } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { PRODUCTS, CATEGORIES, IMAGES } from '@/lib/catalog';
import inventory from '../../docs/media-inventory.json';

describe('Repository-local original media', () => {
  it('retains all 47 original images and the original customer video', () => {
    const originals = inventory.media.filter(item => 'sourcePointer' in item);
    expect(originals.filter(item => item.contentType.startsWith('image/'))).toHaveLength(47);
    expect(originals.filter(item => item.contentType === 'video/mp4')).toHaveLength(1);
    for (const item of originals) {
      const bytes = readFileSync(`public${item.path}`);
      expect(bytes.length).toBe(item.bytes);
      expect(createHash('sha256').update(bytes).digest('hex')).toBe(item.sha256);
    }
    expect(inventory.missing).toEqual([]);
  });
  it('resolves every product, gallery, variant, category and cover to an included local file', () => {
    const paths = [
      ...Object.values(IMAGES),
      ...PRODUCTS.flatMap(p => [...p.images, ...p.colors.flatMap(c => c.image ? [c.image] : [])]),
      ...CATEGORIES.flatMap(c => c.image ? [c.image] : []),
    ];
    const listed = new Set(inventory.media.map(item => item.path));
    for (const path of paths) {
      expect(path.startsWith('/images/')).toBe(true);
      expect(listed.has(path)).toBe(true);
      expect(existsSync(`public${path}`)).toBe(true);
    }
  });
});