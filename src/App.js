import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { COLORS } from './constants/colors';
import AppNavigator from './navigation/AppNavigator';
import { AuthProvider } from './store/authStore';
import { CartProvider } from './store/cartStore';
import { CatalogProvider } from './store/catalogStore';
import { WishlistProvider } from './store/wishlistStore';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.cream} />
      <CatalogProvider>
        <AuthProvider>
          <CartProvider>
            <WishlistProvider>
              <AppNavigator />
            </WishlistProvider>
          </CartProvider>
        </AuthProvider>
      </CatalogProvider>
    </SafeAreaProvider>
  );
}
