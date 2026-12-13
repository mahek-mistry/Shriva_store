import React from 'react';
import { FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LoadingState from '../../components/common/LoadingState';
import Header from '../../components/layout/Header';
import CategoryCard from '../../components/products/CategoryCard';
import { COLORS } from '../../constants/colors';
import { FONT_FAMILY } from '../../constants/typography';
import { useCatalog } from '../../store/catalogStore';

export default function CategoriesScreen({ navigation }) {
  const { categories, products, loading, refreshing, refreshCatalog } =
    useCatalog();

  const countForCategory = slug =>
    products.filter(item => item.category === slug).length;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Header
        showLogo={false}
        showBack
        title="Categories"
        showSearch={false}
        onBack={() => navigation.goBack()}
        onBagPress={() =>
          navigation.navigate('MainTabs', { screen: 'CartTab' })
        }
      />

      <FlatList
        data={categories}
        keyExtractor={item => item.slug}
        numColumns={2}
        columnWrapperStyle={styles.columnWrap}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refreshCatalog}
            tintColor={COLORS.maroon}
            colors={[COLORS.maroon]}
          />
        }
        ListHeaderComponent={
          <View style={styles.headerBlock}>
            <Text style={styles.eyebrow}>Shop by category</Text>
            <Text style={styles.title}>Find Your Piece</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.cardWrap}>
            <CategoryCard
              category={{
                ...item,
                description:
                  item.description ||
                  `${countForCategory(item.slug)} pieces available`,
              }}
              onPress={() =>
                navigation.navigate('CategoryProducts', {
                  categorySlug: item.slug,
                  categoryName: item.name,
                })
              }
            />
          </View>
        )}
        ListEmptyComponent={
          loading ? <LoadingState label="Loading categories…" /> : null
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
  },
  headerBlock: {
    paddingTop: 18,
    paddingBottom: 16,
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
  columnWrap: {
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  cardWrap: {
    width: '48%',
  },
});
