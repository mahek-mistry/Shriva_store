import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../../constants/colors';
import { FONT_FAMILY } from '../../constants/typography';

export function CategoryCard({ category, onPress, style }) {
  const [imgError, setImgError] = useState(false);
  if (!category) {
    return null;
  }

  const imageUri = imgError
    ? category.image
    : category.thumbnail || category.image;

  return (
    <Pressable
      onPress={() => onPress?.(category)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed, style]}
      accessibilityRole="button"
      accessibilityLabel={`${category.name} collection`}>
      {imageUri ? (
        <Image
          source={{ uri: imageUri }}
          onError={() => {
            if (!imgError && category.image && category.image !== imageUri) {
              setImgError(true);
            }
          }}
          style={styles.image}
          resizeMode="cover"
        />
      ) : null}
      <View style={styles.scrim} />
      <View style={styles.textWrap}>
        <Text numberOfLines={1} style={styles.name}>
          {category.name}
        </Text>
        {category.description ? (
          <Text numberOfLines={2} style={styles.desc}>
            {category.description}
          </Text>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    aspectRatio: 3 / 4,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: COLORS.sand,
    position: 'relative',
  },
  pressed: {
    opacity: 0.92,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  scrim: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '50%',
    backgroundColor: 'rgba(18, 8, 5, 0.56)',
  },
  textWrap: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 12,
  },
  name: {
    fontFamily: FONT_FAMILY.displayMedium,
    fontSize: 22,
    lineHeight: 26,
    color: COLORS.cream,
  },
  desc: {
    marginTop: 2,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 11,
    lineHeight: 15,
    color: 'rgba(250, 245, 238, 0.9)',
  },
});

export default CategoryCard;
