import {
  STORAGE_KEYS,
  getStoredJson,
  removeStoredKey,
  setStoredJson,
} from '../storage/storage';
import { normalizeIndianMobile } from '../utils/validation';

/**
 * Customer account & address service backed by AsyncStorage.
 * Note: The live https://www.shriva.store/ website does not currently expose
 * customer authentication or address APIs (guest WhatsApp booking only).
 */

export async function getCurrentSessionUser() {
  return getStoredJson(STORAGE_KEYS.AUTH_USER, null);
}

export async function registerLocalUser({ name, email, mobile, password }) {
  const users = (await getStoredJson(STORAGE_KEYS.USERS_DB, [])) || [];
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const duplicate = users.find(
    u => String(u.email || '').toLowerCase() === normalizedEmail,
  );
  if (duplicate) {
    throw new Error('An account with this email already exists.');
  }

  const normalizedMobile =
    normalizeIndianMobile(mobile) || String(mobile || '').trim();
  const newUser = {
    id: `user_${Date.now()}`,
    name: String(name || '').trim(),
    email: normalizedEmail,
    mobile: normalizedMobile,
    password,
    createdAt: new Date().toISOString(),
  };

  await setStoredJson(STORAGE_KEYS.USERS_DB, [...users, newUser]);

  const safeUser = {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email,
    mobile: newUser.mobile,
    createdAt: newUser.createdAt,
  };
  await setStoredJson(STORAGE_KEYS.AUTH_USER, safeUser);
  return safeUser;
}

export async function loginLocalUser({ email, password }) {
  const users = (await getStoredJson(STORAGE_KEYS.USERS_DB, [])) || [];
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const matched = users.find(
    u => String(u.email || '').toLowerCase() === normalizedEmail,
  );

  if (!matched || matched.password !== password) {
    throw new Error('Invalid email or password.');
  }

  const safeUser = {
    id: matched.id,
    name: matched.name,
    email: matched.email,
    mobile: matched.mobile,
    createdAt: matched.createdAt,
  };
  await setStoredJson(STORAGE_KEYS.AUTH_USER, safeUser);
  return safeUser;
}

export async function resetLocalPassword({ email, newPassword }) {
  const users = (await getStoredJson(STORAGE_KEYS.USERS_DB, [])) || [];
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const index = users.findIndex(
    u => String(u.email || '').toLowerCase() === normalizedEmail,
  );
  if (index === -1) {
    throw new Error('No registered account found with this email.');
  }
  const updatedUsers = [...users];
  updatedUsers[index] = { ...updatedUsers[index], password: newPassword };
  await setStoredJson(STORAGE_KEYS.USERS_DB, updatedUsers);
  return true;
}

export async function updateLocalProfile(updates) {
  const current = await getCurrentSessionUser();
  if (!current) {
    throw new Error('Please sign in first.');
  }
  const updatedUser = {
    ...current,
    name: updates.name ? String(updates.name).trim() : current.name,
    mobile: updates.mobile
      ? normalizeIndianMobile(updates.mobile) || String(updates.mobile).trim()
      : current.mobile,
  };

  const users = (await getStoredJson(STORAGE_KEYS.USERS_DB, [])) || [];
  const nextUsers = users.map(u =>
    u.id === current.id
      ? { ...u, name: updatedUser.name, mobile: updatedUser.mobile }
      : u,
  );
  await setStoredJson(STORAGE_KEYS.USERS_DB, nextUsers);
  await setStoredJson(STORAGE_KEYS.AUTH_USER, updatedUser);
  return updatedUser;
}

export async function logoutLocalUser() {
  await removeStoredKey(STORAGE_KEYS.AUTH_USER);
}

export async function getSavedAddresses() {
  const list = await getStoredJson(STORAGE_KEYS.ADDRESSES, []);
  return Array.isArray(list) ? list : [];
}

export async function saveAddressEntry(address) {
  const list = await getSavedAddresses();
  const normalizedMobile =
    normalizeIndianMobile(address.mobile) || String(address.mobile || '').trim();
  const entryId = address.id || `addr_${Date.now()}`;
  const isFirst = list.length === 0;
  const shouldBeDefault = Boolean(address.isDefault) || isFirst;

  let nextList = list.map(item =>
    shouldBeDefault ? { ...item, isDefault: false } : item,
  );

  const nextEntry = {
    id: entryId,
    label: String(address.label || 'Home').trim(),
    fullName: String(address.fullName || '').trim(),
    mobile: normalizedMobile,
    street: String(address.street || '').trim(),
    city: String(address.city || '').trim(),
    state: String(address.state || '').trim(),
    pincode: String(address.pincode || '').trim(),
    isDefault: shouldBeDefault,
  };

  const existingIndex = nextList.findIndex(item => item.id === entryId);
  if (existingIndex >= 0) {
    nextList[existingIndex] = nextEntry;
  } else {
    nextList = [nextEntry, ...nextList];
  }

  await setStoredJson(STORAGE_KEYS.ADDRESSES, nextList);
  return nextList;
}

export async function deleteAddressEntry(addressId) {
  const list = await getSavedAddresses();
  const filtered = list.filter(item => item.id !== addressId);
  if (filtered.length > 0 && !filtered.some(item => item.isDefault)) {
    filtered[0] = { ...filtered[0], isDefault: true };
  }
  await setStoredJson(STORAGE_KEYS.ADDRESSES, filtered);
  return filtered;
}

export async function setDefaultAddressEntry(addressId) {
  const list = await getSavedAddresses();
  const updated = list.map(item => ({
    ...item,
    isDefault: item.id === addressId,
  }));
  await setStoredJson(STORAGE_KEYS.ADDRESSES, updated);
  return updated;
}
