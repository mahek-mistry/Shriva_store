import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { AppState } from 'react-native';
import { fetchLiveCatalog } from '../services/productService';

const CatalogContext = createContext(null);

export function CatalogProvider({ children }) {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const loadCatalog = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    }
    try {
      const { categories: cats, products: prods } = await fetchLiveCatalog();
      setCategories(cats);
      setProducts(prods);
      setError(null);
    } catch (err) {
      console.warn('Failed to load live Supabase catalog:', err?.message || err);
      setError(err?.message || 'Unable to load jewellery catalogue.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadCatalog(false);
    const sub = AppState.addEventListener('change', state => {
      if (state === 'active') {
        loadCatalog(false);
      }
    });
    return () => sub.remove();
  }, [loadCatalog]);

  const value = useMemo(() => {
    const categoriesBySlug = Object.fromEntries(
      categories.map(c => [c.slug, c]),
    );
    const productsById = Object.fromEntries(products.map(p => [p.id, p]));
    const productsBySlug = Object.fromEntries(
      products.filter(p => p.slug).map(p => [p.slug, p]),
    );

    return {
      categories,
      categoriesBySlug,
      products,
      productsById,
      findProduct: idOrSlug =>
        productsById[idOrSlug] || productsBySlug[idOrSlug] || null,
      loading,
      refreshing,
      error,
      refreshCatalog: () => loadCatalog(true),
    };
  }, [categories, products, loading, refreshing, error, loadCatalog]);

  return (
    <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>
  );
}

export function useCatalog() {
  const ctx = useContext(CatalogContext);
  if (!ctx) {
    throw new Error('useCatalog must be used inside <CatalogProvider>');
  }
  return ctx;
}
