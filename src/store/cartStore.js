import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from 'react';
import { STORAGE_KEYS, getStoredJson, setStoredJson } from '../storage/storage';
import { clampQuantity } from '../utils/format';
import { useCatalog } from './catalogStore';

const CartContext = createContext(null);

function cartReducer(state, action) {
  switch (action.type) {
    case 'hydrate': {
      return Array.isArray(action.items) ? action.items : [];
    }
    case 'add': {
      const qty = clampQuantity(action.quantity ?? 1);
      const product = action.productsById?.[action.id];
      if (!product || product.inStock === false) {
        return state;
      }
      const existing = state.find(item => item.id === action.id);
      if (existing) {
        return state.map(item =>
          item.id === action.id
            ? { ...item, quantity: clampQuantity(item.quantity + qty) }
            : item,
        );
      }
      return [...state, { id: action.id, quantity: qty }];
    }
    case 'setQty': {
      if (action.quantity < 1) {
        return state.filter(item => item.id !== action.id);
      }
      return state.map(item =>
        item.id === action.id
          ? { ...item, quantity: clampQuantity(action.quantity) }
          : item,
      );
    }
    case 'remove':
      return state.filter(item => item.id !== action.id);
    case 'clear':
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const {
    products,
    productsById,
    loading: catalogLoading,
    error: catalogError,
  } = useCatalog();
  const [items, dispatch] = useReducer(cartReducer, []);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let active = true;
    getStoredJson(STORAGE_KEYS.CART, []).then(stored => {
      if (!active) {
        return;
      }
      const valid = Array.isArray(stored)
        ? stored
            .filter(item => typeof item?.id === 'string' && item.id.length > 0)
            .map(item => ({
              id: item.id,
              quantity: clampQuantity(item.quantity),
            }))
        : [];
      dispatch({ type: 'hydrate', items: valid });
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
    const valid = items.filter(item => Boolean(productsById[item.id]));
    setStoredJson(STORAGE_KEYS.CART, valid);
  }, [items, products.length, productsById, hydrated, catalogLoading, catalogError]);

  const value = useMemo(() => {
    const lines = items
      .map(item => ({ ...item, product: productsById[item.id] }))
      .filter(line => Boolean(line.product));

    const hasUnavailable = lines.some(
      line => line.product?.inStock === false,
    );
    const count = lines.reduce((sum, line) => sum + line.quantity, 0);
    const subtotal = lines.reduce(
      (sum, line) => sum + (line.product?.price ?? 0) * line.quantity,
      0,
    );

    return {
      lines,
      hasUnavailable,
      count,
      subtotal,
      add: (id, quantity = 1) =>
        dispatch({ type: 'add', id, quantity, productsById }),
      setQuantity: (id, quantity) =>
        dispatch({ type: 'setQty', id, quantity }),
      remove: id => dispatch({ type: 'remove', id }),
      clear: () => dispatch({ type: 'clear' }),
    };
  }, [items, productsById]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used inside <CartProvider>');
  }
  return ctx;
}
