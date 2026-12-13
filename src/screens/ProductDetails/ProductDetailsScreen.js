import React, { useEffect, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Heart } from 'lucide-react-native';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';
import LoadingState from '../../components/common/LoadingState';
import QuantitySelector from '../../components/common/QuantitySelector';
import Header from '../../components/layout/Header';
import ProductCard from '../../components/products/ProductCard';
import { COLORS } from '../../constants/colors';
import { FONT_FAMILY } from '../../constants/typography';
import { useCart } from '../../store/cartStore';
import { useCatalog } from '../../store/catalogStore';
import { useWishlist } from '../../store/wishlistStore';
import { formatPrice } from '../../utils/format';

export default function ProductDetailsScreen({ navigation, route }) {
  const { productId } = route.params || {};
  const { findProduct, products, categoriesBySlug, loading } = useCatalog();
  const { add } = useCart();
  const { isWishlisted, toggle } = useWishlist();

  const [qty, setQty] = useState(1);
  const [addedBanner, setAddedBanner] = useState(false);

  const product = findProduct(productId);

  useEffect(() => {
    setQty(1);
    setAddedBanner(false);
  }, [productId]);

  if (loading && !product) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <Header
          showLogo={false}
          showBack
          title="Product"
          showSearch={false}
          onBack={() => navigation.goBack()}
          onBagPress={() =>
            navigation.navigate('MainTabs', { screen: 'CartTab' })
          }
        />
        <LoadingState label="Loading product…" />
      </SafeAreaView>
    );
  }

  if (!product) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <Header
          showLogo={false}
          showBack
          title="Not found"
          showSearch={false}
          onBack={() => navigation.goBack()}
          onBagPress={() =>
            navigation.navigate('MainTabs', { screen: 'CartTab' })
          }
        />
        <EmptyState
          title="Piece not found"
          message="This jewellery item could not be found in our active catalogue."
          actionTitle="Back to collection"
          onAction={() => navigation.navigate('MainTabs', { screen: 'ShopTab' })}
        />
      </SafeAreaView>
    );
  }

  const category = categoriesBySlug[product.category] || {
    slug: product.category || 'jewellery',
    name: product.categoryName || 'Jewellery',
  };
  const relatedProducts = products
    .filter(item => item.category === product.category && item.id !== product.id)
    .slice(0, 4);
  const inStock = product.inStock !== false;
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = () => {
    if (!inStock) {
      return;
    }
    add(product.id, qty);
    setAddedBanner(true);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Header
        showLogo={false}
        showBack
        title={category.name}
        showSearch={false}
        onBack={() => navigation.goBack()}
        onBagPress={() =>
          navigation.navigate('MainTabs', { screen: 'CartTab' })
        }
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        {/* Breadcrumb */}
        <View style={styles.breadcrumbRow}>
          <Pressable
            onPress={() =>
              navigation.navigate('MainTabs', { screen: 'ShopTab' })
            }>
            <Text style={styles.breadcrumbLink}>Products</Text>
          </Pressable>
          <Text style={styles.breadcrumbSep}>/</Text>
          <Pressable
            onPress={() =>
              navigation.navigate('CategoryProducts', {
                categorySlug: category.slug,
                categoryName: category.name,
              })
            }>
            <Text style={styles.breadcrumbLink}>{category.name}</Text>
          </Pressable>
        </View>

        {/* Hero Image */}
        <View style={styles.imageWrap}>
          {product.image ? (
            <Image
              source={{ uri: product.image }}
              style={[styles.image, !inStock && styles.imageDimmed]}
              resizeMode="cover"
            />
          ) : null}

          <Pressable
            onPress={() => toggle(product.id)}
            style={styles.wishlistBtn}
            accessibilityLabel={
              wishlisted ? 'Remove from wishlist' : 'Add to wishlist'
            }>
            <Heart
              size={20}
              color={COLORS.maroon}
              fill={wishlisted ? COLORS.maroon : 'transparent'}
              strokeWidth={1.7}
            />
          </Pressable>

          {!inStock ? (
            <View style={styles.outOverlay}>
              <View style={styles.outBadge}>
                <Text style={styles.outBadgeText}>OUT OF STOCK</Text>
              </View>
            </View>
          ) : null}
        </View>

        {/* Product Info */}
        <View style={styles.detailsBlock}>
          <Pressable
            onPress={() =>
              navigation.navigate('CategoryProducts', {
                categorySlug: category.slug,
                categoryName: category.name,
              })
            }>
            <Text style={styles.eyebrow}>{category.name}</Text>
          </Pressable>

          <Text style={styles.title}>{product.name}</Text>

          {product.code ? (
            <Text style={styles.code}>Product code · {product.code}</Text>
          ) : null}

          <View style={styles.priceRow}>
            <Text style={styles.price}>{formatPrice(product.price)}</Text>
            {product.originalPrice != null ? (
              <Text style={styles.originalPrice}>
                {formatPrice(product.originalPrice)}
              </Text>
            ) : null}
            {!inStock ? (
              <View style={styles.statusPill}>
                <Text style={styles.statusPillText}>OUT OF STOCK</Text>
              </View>
            ) : null}
          </View>

          {product.description ? (
            <Text style={styles.description}>{product.description}</Text>
          ) : null}

          {/* Quantity & Add CTA */}
          <View style={styles.ctaRow}>
            {inStock ? (
              <>
                <QuantitySelector value={qty} onChange={setQty} />
                <Button
                  title="Add to Cart"
                  onPress={handleAddToCart}
                  style={styles.addCta}
                />
              </>
            ) : (
              <Button
                title="Currently Unavailable"
                variant="outline"
                disabled
                style={styles.fullBtn}
              />
            )}
          </View>

          {addedBanner && inStock ? (
            <View style={styles.addedPrompt}>
              <Text style={styles.addedPromptText}>Added to your bag. </Text>
              <Pressable
                onPress={() =>
                  navigation.navigate('MainTabs', { screen: 'CartTab' })
                }>
                <Text style={styles.viewBagLink}>View bag</Text>
              </Pressable>
            </View>
          ) : null}

          <Text style={styles.bookingNote}>
            {inStock
              ? "Add this piece to your bag and send a booking request on WhatsApp. We'll confirm availability and details with you directly."
              : 'This piece is currently unavailable. Explore our other designs or contact us on WhatsApp to check when it will be back in stock.'}
          </Text>
        </View>

        {/* Related Products */}
        {relatedProducts.length > 0 ? (
          <View style={styles.relatedSection}>
            <Text style={styles.relatedTitle}>You may also like</Text>
            <View style={styles.relatedGrid}>
              {relatedProducts.map(item => (
                <View key={item.id} style={styles.relatedItem}>
                  <ProductCard
                    product={item}
                    onPress={() =>
                      navigation.push('ProductDetails', { productId: item.id })
                    }
                  />
                </View>
              ))}
            </View>
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.cream,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 36,
  },
  breadcrumbRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingTop: 14,
    paddingBottom: 12,
  },
  breadcrumbLink: {
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 13,
    color: COLORS.muted,
  },
  breadcrumbSep: {
    fontSize: 13,
    color: COLORS.muted,
  },
  imageWrap: {
    width: '100%',
    aspectRatio: 3 / 4,
    borderRadius: 12,
    backgroundColor: COLORS.sand,
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageDimmed: {
    opacity: 0.82,
  },
  wishlistBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(250, 245, 238, 0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.line,
  },
  outOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.scrimLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outBadge: {
    backgroundColor: COLORS.maroonDeep,
    borderWidth: 1,
    borderColor: COLORS.sandTint,
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 8,
  },
  outBadgeText: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 12,
    letterSpacing: 2,
    color: COLORS.cream,
  },
  detailsBlock: {
    paddingTop: 22,
  },
  eyebrow: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 11,
    letterSpacing: 2.2,
    textTransform: 'uppercase',
    color: COLORS.muted,
  },
  title: {
    marginTop: 6,
    fontFamily: FONT_FAMILY.displayRegular,
    fontSize: 34,
    lineHeight: 40,
    color: COLORS.maroon,
  },
  code: {
    marginTop: 10,
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 11,
    letterSpacing: 1.8,
    textTransform: 'uppercase',
    color: COLORS.muted,
  },
  priceRow: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  price: {
    fontFamily: FONT_FAMILY.displayMedium,
    fontSize: 28,
    color: COLORS.maroon,
  },
  originalPrice: {
    fontFamily: FONT_FAMILY.displayRegular,
    fontSize: 20,
    color: COLORS.muted,
    textDecorationLine: 'line-through',
  },
  statusPill: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.maroonBorder,
    backgroundColor: COLORS.maroonSoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  statusPillText: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 10,
    letterSpacing: 1.5,
    color: COLORS.maroon,
  },
  description: {
    marginTop: 14,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.inkSoft,
  },
  ctaRow: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  addCta: {
    flex: 1,
  },
  fullBtn: {
    width: '100%',
  },
  addedPrompt: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  addedPromptText: {
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 14,
    color: COLORS.ink,
  },
  viewBagLink: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 14,
    color: COLORS.maroon,
    textDecorationLine: 'underline',
  },
  bookingNote: {
    marginTop: 18,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 13,
    lineHeight: 20,
    color: COLORS.muted,
  },
  relatedSection: {
    marginTop: 38,
  },
  relatedTitle: {
    fontFamily: FONT_FAMILY.displayRegular,
    fontSize: 28,
    color: COLORS.maroon,
    marginBottom: 16,
  },
  relatedGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 20,
  },
  relatedItem: {
    width: '48%',
  },
});
