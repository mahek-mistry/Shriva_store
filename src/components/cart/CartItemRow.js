import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Trash2 } from 'lucide-react-native';
import { COLORS } from '../../constants/colors';
import { FONT_FAMILY } from '../../constants/typography';
import { useCart } from '../../store/cartStore';
import { formatPrice } from '../../utils/format';
import QuantitySelector from '../common/QuantitySelector';

export function CartItemRow({ line, onProductPress }) {
  const { setQuantity, remove } = useCart();
  const { product, quantity } = line;
  const inStock = product?.inStock !== false;
  const imageUri = product?.thumbnail || product?.image;

  return (
    <View style={[styles.row, !inStock && styles.rowUnavailable]}>
      <Pressable
        onPress={() => onProductPress?.(product)}
        style={styles.thumbWrap}>
        {imageUri ? (
          <Image
            source={{ uri: imageUri }}
            style={styles.thumb}
            resizeMode="cover"
          />
        ) : null}
        {!inStock ? (
          <View style={styles.outBadge}>
            <Text style={styles.outBadgeText}>OUT</Text>
          </View>
        ) : null}
      </Pressable>

      <View style={styles.body}>
        <View style={styles.topRow}>
          <Pressable
            onPress={() => onProductPress?.(product)}
            style={styles.titleCol}>
            <Text numberOfLines={2} style={styles.title}>
              {product.name}
            </Text>
            <Text style={styles.unitPrice}>
              {formatPrice(product.price)} each
            </Text>
            {product.code ? (
              <Text style={styles.code}>Code · {product.code}</Text>
            ) : null}
            {!inStock ? (
              <Text style={styles.unavailableWarn}>
                Item currently out of stock. Please remove to proceed.
              </Text>
            ) : null}
          </Pressable>

          <Text style={styles.lineTotal}>
            {formatPrice(product.price * quantity)}
          </Text>
        </View>

        <View style={styles.actionsRow}>
          {inStock ? (
            <QuantitySelector
              value={quantity}
              onChange={nextQty => setQuantity(product.id, nextQty)}
            />
          ) : (
            <Text style={styles.unavailableLabel}>Unavailable</Text>
          )}

          <Pressable
            onPress={() => remove(product.id)}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={`Remove ${product.name} from bag`}
            style={styles.removeBtn}>
            <Trash2 size={15} color={COLORS.muted} strokeWidth={1.7} />
            <Text style={styles.removeText}>Remove</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 14,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
  },
  rowUnavailable: {
    opacity: 0.78,
  },
  thumbWrap: {
    width: 82,
    height: 110,
    borderRadius: 8,
    backgroundColor: COLORS.sand,
    overflow: 'hidden',
    position: 'relative',
  },
  thumb: {
    width: '100%',
    height: '100%',
  },
  outBadge: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  outBadgeText: {
    fontFamily: FONT_FAMILY.sansSemiBold,
    fontSize: 10,
    color: COLORS.cream,
    letterSpacing: 1.2,
  },
  body: {
    flex: 1,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  titleCol: {
    flex: 1,
  },
  title: {
    fontFamily: FONT_FAMILY.displayMedium,
    fontSize: 19,
    lineHeight: 23,
    color: COLORS.ink,
  },
  unitPrice: {
    marginTop: 2,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 13,
    color: COLORS.muted,
  },
  code: {
    marginTop: 2,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 11,
    color: COLORS.muted,
  },
  unavailableWarn: {
    marginTop: 4,
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 11,
    color: COLORS.danger,
  },
  lineTotal: {
    fontFamily: FONT_FAMILY.sansSemiBold,
    fontSize: 15,
    color: COLORS.maroon,
  },
  actionsRow: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  unavailableLabel: {
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 12,
    color: COLORS.muted,
  },
  removeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 6,
    paddingHorizontal: 8,
  },
  removeText: {
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 13,
    color: COLORS.muted,
  },
});

export default CartItemRow;
