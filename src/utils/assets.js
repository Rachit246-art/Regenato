const assetModules = import.meta.glob('/src/assets/**/*', {
  eager: true,
  import: 'default',
});

/**
 * Resolve a relative asset path like "products/400X373px_0001_SP01N.webp"
 * or "logos/new_logo4.webp" to its Vite-bundled URL.
 */
export function getAsset(relPath) {
  if (!relPath) return '';
  if (relPath.startsWith('http://') || relPath.startsWith('https://') || relPath.startsWith('/')) {
    return relPath;
  }
  const key = `/src/assets/${relPath.replace(/^\/+/, '')}`;
  return assetModules[key] || '';
}

