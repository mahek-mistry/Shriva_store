import { CONFIG } from '../constants/config';

/**
 * Format numeric price in INR (₹) using Indian locale grouping, matching website `ra()`.
 */
export function formatPrice(value) {
  if (value === '' || value === null || value === undefined) {
    return '';
  }
  const num = Number(value);
  if (Number.isNaN(num)) {
    return '';
  }
  return `₹${num.toLocaleString('en-IN')}`;
}

/**
 * Clamp item quantity between 1 and CONFIG.maxQuantityPerItem (20).
 */
export function clampQuantity(value) {
  const parsed = Math.floor(Number(value) || 1);
  return Math.min(CONFIG.maxQuantityPerItem, Math.max(1, parsed));
}

/**
 * Generate Shriva Jewels booking reference in IST (`SJ-YYMMDD-XXXX`), matching website `O0()`.
 */
export function generateOrderNumber() {
  const istDate = new Date(Date.now() + 19800000)
    .toISOString()
    .slice(2, 10)
    .replace(/-/g, '');
  const alphabet = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i += 1) {
    suffix += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `SJ-${istDate}-${suffix}`;
}

/**
 * Format ISO timestamp into readable Indian date/time.
 */
export function formatDateTime(isoString) {
  if (!isoString) {
    return '';
  }
  try {
    const date = new Date(isoString);
    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return isoString;
  }
}
