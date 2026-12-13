import { CONFIG } from '../constants/config';

/**
 * Resolve product/category image URL matching the website `Ki(src, width)` logic:
 * - Cloudinary URLs get `f_auto,q_auto,w_<width>` optimization
 * - Relative `images/...` or `brand/...` paths convert `.png`/`.jpg`/`.jpeg` -> `.webp`
 *   and resolve against https://www.shriva.store (using /400w/ for grid thumbnails).
 */
export function resolveImageUrl(rawUrl, width) {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return '';
  }
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return '';
  }

  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('data:')
  ) {
    if (
      trimmed.includes('res.cloudinary.com/') &&
      trimmed.includes('/image/upload/')
    ) {
      const transform = width ? `f_auto,q_auto,w_${width}` : 'f_auto,q_auto';
      return trimmed.replace('/image/upload/', `/image/upload/${transform}/`);
    }
    return trimmed;
  }

  const normalizedPath = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  if (
    normalizedPath.startsWith('/images/') ||
    normalizedPath.startsWith('/brand/')
  ) {
    let webpPath = normalizedPath.replace(/\.(png|jpe?g)$/i, '.webp');
    if (
      width &&
      width <= 400 &&
      webpPath.startsWith('/images/products/') &&
      !webpPath.startsWith('/images/products/400w/')
    ) {
      webpPath = webpPath.replace('/images/products/', '/images/products/400w/');
    }
    // Encode spaces in filenames like "Delicate Gold Hexagon Pendant Necklace.webp"
    const encodedPath = webpPath
      .split('/')
      .map(segment => encodeURIComponent(decodeURIComponent(segment)))
      .join('/');
    return `${CONFIG.websiteUrl}${encodedPath}`;
  }

  return `${CONFIG.websiteUrl}${normalizedPath}`;
}
