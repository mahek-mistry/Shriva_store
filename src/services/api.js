import { CONFIG } from '../constants/config';

const DEFAULT_HEADERS = {
  apikey: CONFIG.supabasePublishableKey,
  Authorization: `Bearer ${CONFIG.supabasePublishableKey}`,
  'Content-Type': 'application/json',
};

/**
 * Execute a Supabase REST API request against the existing Shriva Jewels backend.
 */
export async function supabaseRequest(path, options = {}) {
  const url = `${CONFIG.supabaseUrl}/rest/v1/${path}`;
  const response = await fetch(url, {
    ...options,
    headers: {
      ...DEFAULT_HEADERS,
      ...(options.headers || {}),
    },
  });

  const text = await response.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }
  }

  if (!response.ok) {
    const message =
      (data && (data.message || data.error_description || data.hint)) ||
      `Supabase request failed (${response.status})`;
    const error = new Error(message);
    error.status = response.status;
    error.payload = data;
    throw error;
  }

  return data;
}

/**
 * Fetch booking status from the website API when a booking token is available.
 */
export async function fetchBookingByReference(bookingReference, token) {
  if (!bookingReference || !token) {
    return null;
  }
  const url = `${CONFIG.websiteUrl}/api/bookings/${encodeURIComponent(
    bookingReference,
  )}?token=${encodeURIComponent(token)}`;
  const response = await fetch(url);
  if (!response.ok) {
    return null;
  }
  const json = await response.json();
  return json?.booking || null;
}
