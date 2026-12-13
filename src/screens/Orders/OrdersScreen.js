import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronRight, Package } from 'lucide-react-native';
import EmptyState from '../../components/common/EmptyState';
import Header from '../../components/layout/Header';
import { COLORS } from '../../constants/colors';
import { FONT_FAMILY } from '../../constants/typography';
import { useAuth } from '../../store/authStore';
import { formatDateTime, formatPrice } from '../../utils/format';

export default function OrdersScreen({ navigation }) {
  const { orders } = useAuth();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Header
        showLogo={false}
        showBack
        title="My Orders"
        showSearch={false}
        onBack={() => navigation.goBack()}
        onBagPress={() =>
          navigation.navigate('MainTabs', { screen: 'CartTab' })
        }
      />

      <FlatList
        data={orders}
        keyExtractor={item => item.id || item.orderNumber}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.headerBlock}>
            <Text style={styles.eyebrow}>Booking History</Text>
            <Text style={styles.title}>My Orders</Text>
          </View>
        }
        renderItem={({ item }) => {
          const pieceCount = (item.items || []).reduce(
            (sum, line) => sum + (line.quantity || 1),
            0,
          );
          return (
            <Pressable
              onPress={() =>
                navigation.navigate('OrderDetails', { order: item })
              }
              style={({ pressed }) => [
                styles.card,
                pressed && styles.cardPressed,
              ]}>
              <View style={styles.cardTop}>
                <Text style={styles.orderNum}>{item.orderNumber}</Text>
                <View style={styles.statusPill}>
                  <Text style={styles.statusText}>
                    {String(item.orderStatus || 'pending').toUpperCase()}
                  </Text>
                </View>
              </View>

              <Text style={styles.metaText}>
                {formatDateTime(item.createdAt)} · {pieceCount}{' '}
                {pieceCount === 1 ? 'piece' : 'pieces'}
              </Text>

              <View style={styles.cardBottom}>
                <Text style={styles.totalText}>
                  {formatPrice(item.totalAmount)}
                </Text>
                <View style={styles.detailsRow}>
                  <Text style={styles.detailsLink}>View details</Text>
                  <ChevronRight size={16} color={COLORS.maroon} />
                </View>
              </View>
            </Pressable>
          );
        }}
        ListEmptyComponent={
          <EmptyState
            icon={<Package size={26} color={COLORS.maroon} strokeWidth={1.6} />}
            title="No booking requests yet"
            message="When you submit a jewellery booking request via WhatsApp, it will appear here."
            actionTitle="Explore Collection"
            onAction={() =>
              navigation.navigate('MainTabs', { screen: 'ShopTab' })
            }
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
  card: {
    marginBottom: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: COLORS.white,
    padding: 16,
  },
  cardPressed: {
    backgroundColor: COLORS.sandLight,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderNum: {
    fontFamily: FONT_FAMILY.sansSemiBold,
    fontSize: 15,
    letterSpacing: 0.6,
    color: COLORS.maroon,
  },
  statusPill: {
    borderRadius: 999,
    backgroundColor: COLORS.sand,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  statusText: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 10,
    letterSpacing: 1.2,
    color: COLORS.maroon,
  },
  metaText: {
    marginTop: 6,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 13,
    color: COLORS.muted,
  },
  cardBottom: {
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: COLORS.lineLight,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalText: {
    fontFamily: FONT_FAMILY.sansSemiBold,
    fontSize: 15,
    color: COLORS.ink,
  },
  detailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  detailsLink: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 13,
    color: COLORS.maroon,
  },
});
