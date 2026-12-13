import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { STORAGE_KEYS, getStoredJson, setStoredJson } from '../storage/storage';
import { useCatalog } from './catalogStore';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const {
    products,
    productsById,
    loading: catalogLoading,
    error: catalogError,
  } = useCatalog();
  const [ids, setIds] = useState([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let active = true;
    getStoredJson(STORAGE_KEYS.WISHLIST, []).then(stored => {
      if (!active) {
        return;
      }
      const valid = Array.isArray(stored)
        ? stored.filter(id => typeof id === 'string' && id.length > 0)
        : [];
      setIds(valid);
      setHydrated(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated || catalogLoading || catalogError || products.length === 0) {
      return;
    }
    const valid = ids.filter(id => Boolean(productsById[id]));
    setStoredJson(STORAGE_KEYS.WISHLIST, valid);
  }, [ids, products.length, productsById, hydrated, catalogLoading, catalogError]);

  const toggle = useCallback(productId => {
    setIds(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [productId, ...prev],
    );
  }, []);

  const add = useCallback(productId => {
    setIds(prev => (prev.includes(productId) ? prev : [productId, ...prev]));
  }, []);

  const remove = useCallback(productId => {
    setIds(prev => prev.filter(id => id !== productId));
  }, []);

  const clear = useCallback(() => setIds([]), []);

  const value = useMemo(() => {
    const items = ids.map(id => productsById[id]).filter(Boolean);
    return {
      wishlistIds: ids,
      items,
      count: items.length,
      isWishlisted: id => ids.includes(id),
      toggle,
      add,
      remove,
      clear,
    };
  }, [ids, productsById, toggle, add, remove, clear]);

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) {
    throw new Error('useWishlist must be used inside <WishlistProvider>');
  }
  return ctx;
}
