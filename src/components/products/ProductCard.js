import React, { useEffect, useRef, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Heart } from 'lucide-react-native';
import { COLORS } from '../../constants/colors';
import { FONT_FAMILY } from '../../constants/typography';
import { useCart } from '../../store/cartStore';
import { useWishlist } from '../../store/wishlistStore';
import { formatPrice } from '../../utils/format';

export function ProductCard({ product, onPress, style }) {
  const { add } = useCart();
  const { isWishlisted, toggle } = useWishlist();
  const [justAdded, setJustAdded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  if (!product) {
    return null;
  }

  const inStock = product.inStock !== false;
  const wishlisted = isWishlisted(product.id);
  const imageUri = imgError ? product.image : product.thumbnail || product.image;

  const handleAdd = () => {
    if (!inStock) {
      return;
    }
    add(product.id, 1);
    setJustAdded(true);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <View style={[styles.card, style]}>
      <Pressable
        onPress={() => onPress?.(product)}
        style={styles.imageContainer}
        accessibilityLabel={`${product.name}, view details`}>
        {imageUri ? (
          <Image
            source={{ uri: imageUri }}
            onError={() => {
              if (!imgError && product.image && product.image !== imageUri) {
                setImgError(true);
              }
            }}
            style={[styles.image, !inStock && styles.imageOutOfStock]}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.imagePlaceholder} />
        )}

        <Pressable
          onPress={() => toggle(product.id)}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={
            wishlisted ? 'Remove from wishlist' : 'Add to wishlist'
          }
          style={styles.wishlistBtn}>
          <Heart
            size={16}
            color={COLORS.maroon}
            fill={wishlisted ? COLORS.maroon : 'transparent'}
            strokeWidth={1.7}
          />
        </Pressable>

        {!inStock ? (
          <View style={styles.outOfStockOverlay}>
            <View style={styles.outOfStockPill}>
              <Text style={styles.outOfStockText}>OUT OF STOCK</Text>
            </View>
          </View>
        ) : null}
      </Pressable>

      <Pressable onPress={() => onPress?.(product)} style={styles.meta}>
        <Text numberOfLines={2} style={styles.name}>
          {product.name}
        </Text>
        <View style={styles.priceRow}>
          <Text style={styles.price}>{formatPrice(product.price)}</Text>
          {product.originalPrice != null ? (
            <Text style={styles.originalPrice}>
              {formatPrice(product.originalPrice)}
            </Text>
          ) : null}
        </View>
      </Pressable>

      <Pressable
        onPress={handleAdd}
        disabled={!inStock}
        accessibilityRole="button"
        accessibilityLabel={
          inStock
            ? `Add ${product.name} to cart`
            : `${product.name} is currently unavailable`
        }
        style={({ pressed }) => [
          styles.addBtn,
          justAdded && styles.addedBtn,
          !inStock && styles.disabledBtn,
          pressed && inStock && styles.pressedBtn,
        ]}>
        <Text
          style={[
            styles.addBtnText,
            justAdded && styles.addedBtnText,
            !inStock && styles.disabledBtnText,
          ]}>
          {!inStock
            ? 'Currently Unavailable'
            : justAdded
            ? 'Added ✓'
            : 'Add to Cart'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 3 / 4,
    borderRadius: 10,
    backgroundColor: COLORS.sand,
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageOutOfStock: {
    opacity: 0.78,
  },
  imagePlaceholder: {
    flex: 1,
    backgroundColor: COLORS.sand,
  },
  wishlistBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(250, 245, 238, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.lineLight,
  },
  outOfStockOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.scrimLight,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
  },
  outOfStockPill: {
    backgroundColor: COLORS.maroonDeep,
    borderColor: COLORS.sandTint,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  outOfStockText: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 10,
    letterSpacing: 1.8,
    color: COLORS.cream,
  },
  meta: {
    marginTop: 10,
    minHeight: 62,
  },
  name: {
    fontFamily: FONT_FAMILY.displayMedium,
    fontSize: 17,
    lineHeight: 22,
    color: COLORS.ink,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
    marginTop: 4,
  },
  price: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 14,
    color: COLORS.maroon,
  },
  originalPrice: {
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 12,
    color: COLORS.muted,
    textDecorationLine: 'line-through',
  },
  addBtn: {
    marginTop: 10,
    height: 40,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.maroon,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  addedBtn: {
    backgroundColor: COLORS.maroon,
  },
  pressedBtn: {
    backgroundColor: COLORS.sand,
  },
  disabledBtn: {
    borderColor: COLORS.line,
    opacity: 0.65,
  },
  addBtnText: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 13,
    color: COLORS.maroon,
  },
  addedBtnText: {
    color: COLORS.cream,
  },
  disabledBtnText: {
    color: COLORS.muted,
    fontSize: 12,
  },
});

export default ProductCard;
