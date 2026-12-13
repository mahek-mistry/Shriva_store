import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { COLORS } from '../../constants/colors';
import { FONT_FAMILY } from '../../constants/typography';

export function Button({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  icon = null,
  style,
  textStyle,
  accessibilityLabel,
}) {
  const isOutline = variant === 'outline';
  const isDisabled = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      style={({ pressed }) => [
        styles.base,
        isOutline ? styles.outline : styles.primary,
        pressed && !isDisabled && (isOutline ? styles.outlinePressed : styles.primaryPressed),
        isDisabled && styles.disabled,
        style,
      ]}>
      {loading ? (
        <ActivityIndicator
          size="small"
          color={isOutline ? COLORS.maroon : COLORS.cream}
        />
      ) : (
        <View style={styles.content}>
          {icon ? <View style={styles.iconWrap}>{icon}</View> : null}
          <Text
            style={[
              styles.text,
              isOutline ? styles.outlineText : styles.primaryText,
              textStyle,
            ]}>
            {title}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 48,
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: {
    backgroundColor: COLORS.maroon,
    borderColor: COLORS.maroon,
  },
  primaryPressed: {
    backgroundColor: COLORS.maroonDeep,
    borderColor: COLORS.maroonDeep,
  },
  outline: {
    backgroundColor: 'transparent',
    borderColor: COLORS.maroon,
  },
  outlinePressed: {
    backgroundColor: COLORS.sand,
  },
  disabled: {
    opacity: 0.5,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrap: {
    marginRight: 8,
  },
  text: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 14,
    letterSpacing: 0.35,
  },
  primaryText: {
    color: COLORS.cream,
  },
  outlineText: {
    color: COLORS.maroon,
  },
});

export default Button;
