import AsyncStorage from '@react-native-async-storage/async-storage';

export const STORAGE_KEYS = {
  CART: 'shriva.cart.v1',
  WISHLIST: 'shriva.wishlist.v1',
  AUTH_USER: 'shriva.auth.user.v1',
  USERS_DB: 'shriva.auth.users.v1',
  ADDRESSES: 'shriva.addresses.v1',
  ORDERS: 'shriva.orders.v1',
};

export async function getStoredJson(key, fallback = null) {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (!raw) {
      return fallback;
    }
    return JSON.parse(raw);
  } catch (error) {
    console.warn(`Failed reading AsyncStorage key "${key}":`, error);
    return fallback;
  }
}

export async function setStoredJson(key, value) {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn(`Failed writing AsyncStorage key "${key}":`, error);
    return false;
  }
}

export async function removeStoredKey(key) {
  try {
    await AsyncStorage.removeItem(key);
    return true;
  } catch (error) {
    console.warn(`Failed removing AsyncStorage key "${key}":`, error);
    return false;
  }
}
