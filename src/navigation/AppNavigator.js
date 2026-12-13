import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { COLORS } from '../constants/colors';
import BottomTabNavigator from './BottomTabNavigator';
import CategoriesScreen from '../screens/Categories/CategoriesScreen';
import ShopScreen from '../screens/Shop/ShopScreen';
import ProductDetailsScreen from '../screens/ProductDetails/ProductDetailsScreen';
import CheckoutScreen from '../screens/Checkout/CheckoutScreen';
import BookingSuccessScreen from '../screens/Checkout/BookingSuccessScreen';
import AboutScreen from '../screens/Profile/AboutScreen';
import LoginScreen from '../screens/Login/LoginScreen';
import ForgotPasswordScreen from '../screens/Login/ForgotPasswordScreen';
import RegisterScreen from '../screens/Register/RegisterScreen';
import OrdersScreen from '../screens/Orders/OrdersScreen';
import OrderDetailsScreen from '../screens/Orders/OrderDetailsScreen';
import AddressManagementScreen from '../screens/Profile/AddressManagementScreen';

const Stack = createNativeStackNavigator();

const ShrivaNavTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: COLORS.cream,
    card: COLORS.cream,
    text: COLORS.ink,
    border: COLORS.line,
    primary: COLORS.maroon,
  },
};

export default function AppNavigator() {
  return (
    <NavigationContainer theme={ShrivaNavTheme}>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: COLORS.cream },
          animation: 'slide_from_right',
        }}>
        <Stack.Screen name="MainTabs" component={BottomTabNavigator} />
        <Stack.Screen name="Categories" component={CategoriesScreen} />
        <Stack.Screen name="CategoryProducts" component={ShopScreen} />
        <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
        <Stack.Screen name="Checkout" component={CheckoutScreen} />
        <Stack.Screen name="BookingSuccess" component={BookingSuccessScreen} />
        <Stack.Screen name="About" component={AboutScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
        <Stack.Screen name="MyOrders" component={OrdersScreen} />
        <Stack.Screen name="OrderDetails" component={OrderDetailsScreen} />
        <Stack.Screen
          name="AddressManagement"
          component={AddressManagementScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
