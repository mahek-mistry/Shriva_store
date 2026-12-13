import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../../constants/colors';
import { FONT_FAMILY } from '../../constants/typography';

export function LoadingState({ label = 'Loading…' }) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={COLORS.maroon} />
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 64,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    marginTop: 14,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 14,
    color: COLORS.muted,
  },
});

export default LoadingState;
