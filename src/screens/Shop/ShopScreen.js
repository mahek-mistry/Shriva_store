import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  FlatList,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowUpDown, Search, X } from 'lucide-react-native';
import EmptyState from '../../components/common/EmptyState';
import LoadingState from '../../components/common/LoadingState';
import Header from '../../components/layout/Header';
import ProductCard from '../../components/products/ProductCard';
import { COLORS } from '../../constants/colors';
import { FONT_FAMILY } from '../../constants/typography';
import { useCatalog } from '../../store/catalogStore';

const SORT_OPTIONS = [
  { key: 'catalogue', label: 'Catalogue' },
  { key: 'asc', label: 'Price: Low → High' },
  { key: 'desc', label: 'Price: High → Low' },
];

export default function ShopScreen({ navigation, route }) {
  const { products, categories, loading, refreshing, error, refreshCatalog } =
    useCatalog();

  const paramCategory = route?.params?.categorySlug || null;
  const paramCategoryName = route?.params?.categoryName || null;
  const focusSearch = route?.params?.focusSearch || false;
  const isCategoryRoute = route?.name === 'CategoryProducts';

  const [selectedCategory, setSelectedCategory] = useState(paramCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('catalogue');
  const searchInputRef = useRef(null);

  useEffect(() => {
    setSelectedCategory(paramCategory);
  }, [paramCategory]);

  useEffect(() => {
    if (focusSearch) {
      setTimeout(() => searchInputRef.current?.focus(), 120);
    }
  }, [focusSearch]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = products.filter(item => {
      const catMatch =
        !selectedCategory || item.category === selectedCategory;
      if (!catMatch) {
        return false;
      }
      if (!q) {
        return true;
      }
      return (
        item.name?.toLowerCase().includes(q) ||
        item.code?.toLowerCase().includes(q) ||
        item.categoryName?.toLowerCase().includes(q) ||
        item.category?.toLowerCase().includes(q)
      );
    });

    if (sortBy === 'asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [products, selectedCategory, searchQuery, sortBy]);

  const activeCategoryObj = categories.find(c => c.slug === selectedCategory);
  const screenTitle =
    paramCategoryName || activeCategoryObj?.name || 'All Products';

  const cycleSort = () => {
    const idx = SORT_OPTIONS.findIndex(o => o.key === sortBy);
    const next = SORT_OPTIONS[(idx + 1) % SORT_OPTIONS.length];
    setSortBy(next.key);
  };

  const currentSortLabel =
    SORT_OPTIONS.find(o => o.key === sortBy)?.label || 'Catalogue';

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Header
        showLogo={!isCategoryRoute}
        showBack={isCategoryRoute}
        title={isCategoryRoute ? screenTitle : undefined}
        showSearch={false}
        onBack={() => navigation.goBack()}
        onLogoPress={() => navigation.navigate('HomeTab')}
        onBagPress={() =>
          isCategoryRoute
            ? navigation.navigate('MainTabs', { screen: 'CartTab' })
            : navigation.navigate('CartTab')
        }
      />

      <FlatList
        data={filteredProducts}
        keyExtractor={item => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrap}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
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
            <Text style={styles.eyebrow}>Shriva Jewels</Text>
            <Text style={styles.pageTitle}>{screenTitle}</Text>

            {/* Category filter pills */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.pillsRow}>
              <Pressable
                onPress={() => setSelectedCategory(null)}
                style={[
                  styles.pill,
                  !selectedCategory && styles.pillActive,
                ]}>
                <Text
                  style={[
                    styles.pillText,
                    !selectedCategory && styles.pillTextActive,
                  ]}>
                  All
                </Text>
              </Pressable>
              {categories.map(cat => {
                const active = selectedCategory === cat.slug;
                return (
                  <Pressable
                    key={cat.slug}
                    onPress={() => setSelectedCategory(cat.slug)}
                    style={[styles.pill, active && styles.pillActive]}>
                    <Text
                      style={[
                        styles.pillText,
                        active && styles.pillTextActive,
                      ]}>
                      {cat.name}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>

            {/* Search bar */}
            <View style={styles.searchWrap}>
              <Search size={16} color={COLORS.muted} />
              <TextInput
                ref={searchInputRef}
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Search by name, code or category..."
                placeholderTextColor={COLORS.mutedSoft}
                style={styles.searchInput}
                returnKeyType="search"
              />
              {searchQuery.length > 0 ? (
                <Pressable
                  onPress={() => setSearchQuery('')}
                  hitSlop={8}
                  accessibilityLabel="Clear search">
                  <X size={16} color={COLORS.muted} />
                </Pressable>
              ) : null}
            </View>

            {/* Result count & Sort */}
            <View style={styles.metaRow}>
              <Text style={styles.countText}>
                {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'piece' : 'pieces'}
              </Text>
              <Pressable onPress={cycleSort} style={styles.sortBtn}>
                <ArrowUpDown size={14} color={COLORS.maroon} />
                <Text style={styles.sortText}>{currentSortLabel}</Text>
              </Pressable>
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.cardItem}>
            <ProductCard
              product={item}
              onPress={() =>
                navigation.navigate('ProductDetails', { productId: item.id })
              }
            />
          </View>
        )}
        ListEmptyComponent={
          loading && products.length === 0 ? (
            <LoadingState label="Loading jewellery collection…" />
          ) : error && products.length === 0 ? (
            <EmptyState
              title="Unable to load catalogue"
              message={error}
              actionTitle="Retry"
              onAction={refreshCatalog}
            />
          ) : (
            <EmptyState
              title="No pieces found"
              message={
                searchQuery
                  ? `Nothing matched "${searchQuery}". Try another name or product code.`
                  : 'No pieces available in this category right now.'
              }
              actionTitle={searchQuery ? 'Clear search' : 'View all pieces'}
              onAction={() => {
                setSearchQuery('');
                setSelectedCategory(null);
              }}
            />
          )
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
    paddingBottom: 14,
  },
  eyebrow: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 11,
    letterSpacing: 2.2,
    textTransform: 'uppercase',
    color: COLORS.muted,
  },
  pageTitle: {
    marginTop: 4,
    fontFamily: FONT_FAMILY.displayRegular,
    fontSize: 36,
    lineHeight: 42,
    color: COLORS.maroon,
  },
  pillsRow: {
    paddingTop: 14,
    paddingBottom: 4,
    gap: 8,
  },
  pill: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 15,
    paddingVertical: 8,
    backgroundColor: 'transparent',
  },
  pillActive: {
    borderColor: COLORS.maroon,
    backgroundColor: COLORS.maroon,
  },
  pillText: {
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 13,
    color: COLORS.ink,
  },
  pillTextActive: {
    fontFamily: FONT_FAMILY.sansMedium,
    color: COLORS.cream,
  },
  searchWrap: {
    marginTop: 14,
    height: 46,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: COLORS.white,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 14,
    color: COLORS.ink,
    paddingVertical: 0,
  },
  metaRow: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  countText: {
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 13,
    color: COLORS.muted,
  },
  sortBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 8,
    backgroundColor: COLORS.white,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  sortText: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 12,
    color: COLORS.maroon,
  },
  columnWrap: {
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  cardItem: {
    width: '48%',
  },
});
