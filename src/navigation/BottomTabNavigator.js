import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Gem, Heart, Home, ShoppingBag, User } from 'lucide-react-native';
import { COLORS } from '../constants/colors';
import { FONT_FAMILY } from '../constants/typography';
import { useCart } from '../store/cartStore';
import { useWishlist } from '../store/wishlistStore';
import HomeScreen from '../screens/Home/HomeScreen';
import ShopScreen from '../screens/Shop/ShopScreen';
import WishlistScreen from '../screens/Wishlist/WishlistScreen';
import CartScreen from '../screens/Cart/CartScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';

const Tab = createBottomTabNavigator();

function TabIconWithBadge({ icon: Icon, color, size, badgeCount }) {
  return (
    <View style={styles.iconWrap}>
      <Icon size={size} color={color} strokeWidth={1.7} />
      {badgeCount > 0 ? (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {badgeCount > 99 ? '99+' : badgeCount}
          </Text>
        </View>
      ) : null}
    </View>
  );
}

const renderHomeIcon = ({ color, size }) => (
  <Home size={size - 2} color={color} strokeWidth={1.7} />
);
const renderShopIcon = ({ color, size }) => (
  <Gem size={size - 2} color={color} strokeWidth={1.7} />
);
const renderAccountIcon = ({ color, size }) => (
  <User size={size - 2} color={color} strokeWidth={1.7} />
);
const makeBadgeIcon = (Icon, badgeCount) => ({ color, size }) => (
  <TabIconWithBadge
    icon={Icon}
    color={color}
    size={size - 2}
    badgeCount={badgeCount}
  />
);

export default function BottomTabNavigator() {
  const insets = useSafeAreaInsets();
  const { count: cartCount } = useCart();
  const { count: wishlistCount } = useWishlist();

  const bottomPad = Math.max(insets.bottom, Platform.OS === 'android' ? 8 : 6);
  const renderWishlistIcon = React.useMemo(
    () => makeBadgeIcon(Heart, wishlistCount),
    [wishlistCount],
  );
  const renderCartIcon = React.useMemo(
    () => makeBadgeIcon(ShoppingBag, cartCount),
    [cartCount],
  );

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.maroon,
        tabBarInactiveTintColor: COLORS.muted,
        tabBarStyle: {
          backgroundColor: COLORS.cream,
          borderTopWidth: 1,
          borderTopColor: COLORS.line,
          height: 58 + bottomPad,
          paddingTop: 6,
          paddingBottom: bottomPad,
          elevation: 8,
        },
        tabBarLabelStyle: {
          fontFamily: FONT_FAMILY.sansMedium,
          fontSize: 11,
          marginTop: 2,
        },
      }}>
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: renderHomeIcon,
        }}
      />
      <Tab.Screen
        name="ShopTab"
        component={ShopScreen}
        options={{
          tabBarLabel: 'Shop',
          tabBarIcon: renderShopIcon,
        }}
      />
      <Tab.Screen
        name="WishlistTab"
        component={WishlistScreen}
        options={{
          tabBarLabel: 'Wishlist',
          tabBarIcon: renderWishlistIcon,
        }}
      />
      <Tab.Screen
        name="CartTab"
        component={CartScreen}
        options={{
          tabBarLabel: 'Cart',
          tabBarIcon: renderCartIcon,
        }}
      />
      <Tab.Screen
        name="AccountTab"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Account',
          tabBarIcon: renderAccountIcon,
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  iconWrap: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: -5,
    right: -10,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: COLORS.maroon,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    fontFamily: FONT_FAMILY.sansSemiBold,
    fontSize: 9,
    color: COLORS.cream,
  },
});
