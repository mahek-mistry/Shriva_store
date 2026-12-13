import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Minus, Plus } from 'lucide-react-native';
import { COLORS } from '../../constants/colors';
import { CONFIG } from '../../constants/config';
import { FONT_FAMILY } from '../../constants/typography';

export function QuantitySelector({
  value = 1,
  onChange,
  min = 1,
  max = CONFIG.maxQuantityPerItem,
}) {
  const canDecrease = value > min;
  const canIncrease = value < max;

  return (
    <View style={styles.pill}>
      <Pressable
        onPress={() => canDecrease && onChange?.(value - 1)}
        disabled={!canDecrease}
        accessibilityRole="button"
        accessibilityLabel="Decrease quantity"
        style={({ pressed }) => [
          styles.btn,
          styles.leftBtn,
          pressed && canDecrease && styles.pressed,
          !canDecrease && styles.disabled,
        ]}>
        <Minus size={15} color={COLORS.maroon} strokeWidth={1.8} />
      </Pressable>

      <Text style={styles.value}>{value}</Text>

      <Pressable
        onPress={() => canIncrease && onChange?.(value + 1)}
        disabled={!canIncrease}
        accessibilityRole="button"
        accessibilityLabel="Increase quantity"
        style={({ pressed }) => [
          styles.btn,
          styles.rightBtn,
          pressed && canIncrease && styles.pressed,
          !canIncrease && styles.disabled,
        ]}>
        <Plus size={15} color={COLORS.maroon} strokeWidth={1.8} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: COLORS.white,
    alignSelf: 'flex-start',
  },
  btn: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },
  leftBtn: {
    borderTopLeftRadius: 999,
    borderBottomLeftRadius: 999,
  },
  rightBtn: {
    borderTopRightRadius: 999,
    borderBottomRightRadius: 999,
  },
  pressed: {
    backgroundColor: COLORS.sand,
  },
  disabled: {
    opacity: 0.4,
  },
  value: {
    minWidth: 28,
    textAlign: 'center',
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 14,
    color: COLORS.ink,
    fontVariant: ['tabular-nums'],
  },
});

export default QuantitySelector;
