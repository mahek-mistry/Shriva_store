import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { ChevronLeft, Search, ShoppingBag } from 'lucide-react-native';
import { COLORS } from '../../constants/colors';
import { FONT_FAMILY } from '../../constants/typography';
import { useCart } from '../../store/cartStore';

const LOCAL_LOGO = require('../../assets/images/shriva-logo.webp');

export function Header({
  title,
  showLogo = true,
  showBack = false,
  showSearch = true,
  showBag = true,
  onBack,
  onSearchPress,
  onBagPress,
  onLogoPress,
}) {
  const { count } = useCart();

  return (
    <View style={styles.header}>
      <View style={styles.left}>
        {showBack ? (
          <Pressable
            onPress={onBack}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            style={styles.iconBtn}>
            <ChevronLeft size={24} color={COLORS.maroon} strokeWidth={1.7} />
          </Pressable>
        ) : null}

        {showLogo ? (
          <Pressable onPress={onLogoPress} style={styles.logoWrap}>
            <Image
              source={LOCAL_LOGO}
              style={styles.logo}
              resizeMode="contain"
              accessibilityLabel="Shriva Jewels logo"
            />
          </Pressable>
        ) : (
          <Text numberOfLines={1} style={styles.title}>
            {title}
          </Text>
        )}
      </View>

      {showLogo && title ? (
        <Text numberOfLines={1} style={styles.centerTitle}>
          {title}
        </Text>
      ) : null}

      <View style={styles.right}>
        {showSearch && onSearchPress ? (
          <Pressable
            onPress={onSearchPress}
            accessibilityRole="button"
            accessibilityLabel="Search jewellery"
            style={styles.iconBtn}>
            <Search size={20} color={COLORS.maroon} strokeWidth={1.7} />
          </Pressable>
        ) : null}

        {showBag && onBagPress ? (
          <Pressable
            onPress={onBagPress}
            accessibilityRole="button"
            accessibilityLabel={`Your bag, ${count} items`}
            style={styles.iconBtn}>
            <ShoppingBag size={21} color={COLORS.maroon} strokeWidth={1.7} />
            {count > 0 ? (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{count > 99 ? '99+' : count}</Text>
              </View>
            ) : null}
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 60,
    backgroundColor: COLORS.cream,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  logoWrap: {
    paddingVertical: 4,
  },
  logo: {
    width: 88,
    height: 44,
  },
  title: {
    fontFamily: FONT_FAMILY.displaySemiBold,
    fontSize: 22,
    color: COLORS.maroon,
    marginLeft: 4,
  },
  centerTitle: {
    fontFamily: FONT_FAMILY.displayMedium,
    fontSize: 18,
    color: COLORS.maroon,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: 3,
    right: 3,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: COLORS.maroon,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    fontFamily: FONT_FAMILY.sansSemiBold,
    fontSize: 10,
    color: COLORS.cream,
  },
});

export default Header;
