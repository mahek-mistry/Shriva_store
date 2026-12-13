import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Heart } from 'lucide-react-native';
import EmptyState from '../../components/common/EmptyState';
import Header from '../../components/layout/Header';
import ProductCard from '../../components/products/ProductCard';
import { COLORS } from '../../constants/colors';
import { FONT_FAMILY } from '../../constants/typography';
import { useWishlist } from '../../store/wishlistStore';

export default function WishlistScreen({ navigation }) {
  const { items, count, clear } = useWishlist();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Header
        showLogo
        onLogoPress={() => navigation.navigate('HomeTab')}
        onSearchPress={() =>
          navigation.navigate('ShopTab', { focusSearch: true })
        }
        onBagPress={() => navigation.navigate('CartTab')}
      />

      <FlatList
        data={items}
        keyExtractor={item => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrap}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.headerRow}>
            <View>
              <Text style={styles.eyebrow}>Saved pieces</Text>
              <Text style={styles.title}>Your Wishlist</Text>
              <Text style={styles.count}>
                {count} {count === 1 ? 'piece' : 'pieces'}
              </Text>
            </View>
            {count > 0 ? (
              <Pressable onPress={clear}>
                <Text style={styles.clearLink}>Clear all</Text>
              </Pressable>
            ) : null}
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.cardWrap}>
            <ProductCard
              product={item}
              onPress={() =>
                navigation.navigate('ProductDetails', { productId: item.id })
              }
            />
          </View>
        )}
        ListEmptyComponent={
          <EmptyState
            icon={<Heart size={26} color={COLORS.maroon} strokeWidth={1.6} />}
            title="Your wishlist is empty"
            message="Tap the heart icon on any Shriva Jewels piece to save your favourites here."
            actionTitle="Explore Collection"
            onAction={() => navigation.navigate('ShopTab')}
          />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.cream,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 28,
    flexGrow: 1,
  },
  headerRow: {
    paddingTop: 18,
    paddingBottom: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  eyebrow: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 11,
    letterSpacing: 2.2,
    textTransform: 'uppercase',
    color: COLORS.muted,
  },
  title: {
    marginTop: 4,
    fontFamily: FONT_FAMILY.displayRegular,
    fontSize: 34,
    color: COLORS.maroon,
  },
  count: {
    marginTop: 2,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 13,
    color: COLORS.muted,
  },
  clearLink: {
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 13,
    color: COLORS.muted,
    textDecorationLine: 'underline',
  },
  columnWrap: {
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  cardWrap: {
    width: '48%',
  },
});
