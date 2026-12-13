import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  deleteAddressEntry,
  getCurrentSessionUser,
  getSavedAddresses,
  loginLocalUser,
  logoutLocalUser,
  registerLocalUser,
  resetLocalPassword,
  saveAddressEntry,
  setDefaultAddressEntry,
  updateLocalProfile,
} from '../services/authService';
import { getSavedOrders } from '../services/orderService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [addresses, setAddresses] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const hydrateAccount = useCallback(async () => {
    try {
      const [sessionUser, savedAddresses, savedOrders] = await Promise.all([
        getCurrentSessionUser(),
        getSavedAddresses(),
        getSavedOrders(),
      ]);
      setUser(sessionUser);
      setAddresses(savedAddresses);
      setOrders(savedOrders);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    hydrateAccount();
  }, [hydrateAccount]);

  const login = useCallback(async credentials => {
    const loggedIn = await loginLocalUser(credentials);
    setUser(loggedIn);
    return loggedIn;
  }, []);

  const register = useCallback(async details => {
    const created = await registerLocalUser(details);
    setUser(created);
    return created;
  }, []);

  const resetPassword = useCallback(async payload => {
    return resetLocalPassword(payload);
  }, []);

  const updateProfile = useCallback(async updates => {
    const updated = await updateLocalProfile(updates);
    setUser(updated);
    return updated;
  }, []);

  const logout = useCallback(async () => {
    await logoutLocalUser();
    setUser(null);
  }, []);

  const saveAddress = useCallback(async address => {
    const next = await saveAddressEntry(address);
    setAddresses(next);
    return next;
  }, []);

  const removeAddress = useCallback(async addressId => {
    const next = await deleteAddressEntry(addressId);
    setAddresses(next);
    return next;
  }, []);

  const setDefaultAddress = useCallback(async addressId => {
    const next = await setDefaultAddressEntry(addressId);
    setAddresses(next);
    return next;
  }, []);

  const refreshOrders = useCallback(async () => {
    const list = await getSavedOrders();
    setOrders(list);
    return list;
  }, []);

  const value = useMemo(() => {
    const defaultAddress =
      addresses.find(addr => addr.isDefault) || addresses[0] || null;
    return {
      user,
      isAuthenticated: Boolean(user),
      addresses,
      defaultAddress,
      orders,
      loading,
      login,
      register,
      resetPassword,
      updateProfile,
      logout,
      saveAddress,
      removeAddress,
      setDefaultAddress,
      refreshOrders,
    };
  }, [
    user,
    addresses,
    orders,
    loading,
    login,
    register,
    resetPassword,
    updateProfile,
    logout,
    saveAddress,
    removeAddress,
    setDefaultAddress,
    refreshOrders,
  ]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside <AuthProvider>');
  }
  return ctx;
}
