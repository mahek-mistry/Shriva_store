import React from 'react';
import {
  Image,
  Linking,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ExternalLink, Share2 } from 'lucide-react-native';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';
import Header from '../../components/layout/Header';
import { COLORS } from '../../constants/colors';
import { FONT_FAMILY } from '../../constants/typography';
import { formatDateTime, formatPrice } from '../../utils/format';

export default function OrderDetailsScreen({ navigation, route }) {
  const { order } = route.params || {};

  if (!order) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <Header
          showLogo={false}
          showBack
          title="Order Details"
          showSearch={false}
          showBag={false}
          onBack={() => navigation.goBack()}
        />
        <EmptyState
          title="Order not found"
          message="This booking record is unavailable."
          actionTitle="Back to My Orders"
          onAction={() => navigation.goBack()}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Header
        showLogo={false}
        showBack
        title="Order Details"
        showSearch={false}
        showBag={false}
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <View style={styles.refCard}>
          <Text style={styles.eyebrow}>Booking Reference</Text>
          <Text style={styles.refNum}>{order.orderNumber}</Text>
          <Text style={styles.meta}>
            Submitted on {formatDateTime(order.createdAt)} · Status:{' '}
            {order.orderStatus || 'pending'} (WhatsApp confirmation)
          </Text>
        </View>

        {/* Customer Details */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Customer Details</Text>
          <Text style={styles.detailLine}>{order.customer?.name}</Text>
          <Text style={styles.detailLine}>+91 {order.customer?.mobile}</Text>
          {order.customer?.email ? (
            <Text style={styles.detailLine}>{order.customer.email}</Text>
          ) : null}
          {order.customer?.address ? (
            <Text style={styles.detailMuted}>
              {order.customer.address}
              {order.customer.city ? `, ${order.customer.city}` : ''}
              {order.customer.state ? `, ${order.customer.state}` : ''}
              {order.customer.pincode ? ` - ${order.customer.pincode}` : ''}
            </Text>
          ) : null}
          {order.customer?.message ? (
            <Text style={styles.noteLine}>
              Note: {order.customer.message}
            </Text>
          ) : null}
        </View>

        {/* Items */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Requested Jewellery</Text>
          <View style={styles.itemsList}>
            {(order.items || []).map((item, idx) => (
              <View
                key={`${item.id || idx}`}
                style={[styles.itemRow, idx > 0 && styles.itemBorder]}>
                {item.image ? (
                  <Image
                    source={{ uri: item.image }}
                    style={styles.thumb}
                    resizeMode="cover"
                  />
                ) : null}
                <View style={styles.itemBody}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemSub}>
                    {item.code ? `Code ${item.code} · ` : ''}
                    {formatPrice(item.unitPrice)} × {item.quantity}
                  </Text>
                </View>
                <Text style={styles.itemTotal}>
                  {formatPrice(item.subtotal)}
                </Text>
              </View>
            ))}
          </View>

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Grand Total</Text>
            <Text style={styles.totalValue}>
              {formatPrice(order.totalAmount)}
            </Text>
          </View>
        </View>

        {/* Actions */}
        <View style={styles.actions}>
          {order.whatsappUrl ? (
            <Button
              title="Open Booking in WhatsApp"
              icon={<ExternalLink size={16} color={COLORS.cream} />}
              onPress={() => Linking.openURL(order.whatsappUrl).catch(() => {})}
            />
          ) : null}
          {order.whatsappMessage ? (
            <Button
              title="Share / Copy Booking Summary"
              variant="outline"
              icon={<Share2 size={16} color={COLORS.maroon} />}
              onPress={() =>
                Share.share({ message: order.whatsappMessage }).catch(() => {})
              }
            />
          ) : null}
        </View>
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
    padding: 16,
    gap: 16,
    paddingBottom: 34,
  },
  refCard: {
    borderRadius: 12,
    backgroundColor: COLORS.sand,
    padding: 16,
  },
  eyebrow: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 11,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: COLORS.muted,
  },
  refNum: {
    marginTop: 4,
    fontFamily: FONT_FAMILY.displaySemiBold,
    fontSize: 28,
    color: COLORS.maroon,
  },
  meta: {
    marginTop: 4,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 12,
    color: COLORS.inkSoft,
  },
  card: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: COLORS.white,
    padding: 16,
  },
  cardTitle: {
    fontFamily: FONT_FAMILY.displayMedium,
    fontSize: 22,
    color: COLORS.maroon,
    marginBottom: 10,
  },
  detailLine: {
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.ink,
  },
  detailMuted: {
    marginTop: 4,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.muted,
  },
  noteLine: {
    marginTop: 6,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 13,
    color: COLORS.maroon,
  },
  itemsList: {
    gap: 10,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingTop: 10,
  },
  itemBorder: {
    borderTopWidth: 1,
    borderTopColor: COLORS.lineLight,
  },
  thumb: {
    width: 52,
    height: 68,
    borderRadius: 6,
    backgroundColor: COLORS.sand,
  },
  itemBody: {
    flex: 1,
  },
  itemName: {
    fontFamily: FONT_FAMILY.displayMedium,
    fontSize: 17,
    color: COLORS.ink,
  },
  itemSub: {
    marginTop: 2,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 12,
    color: COLORS.muted,
  },
  itemTotal: {
    fontFamily: FONT_FAMILY.sansSemiBold,
    fontSize: 14,
    color: COLORS.maroon,
  },
  totalRow: {
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.line,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  totalLabel: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 15,
    color: COLORS.ink,
  },
  totalValue: {
    fontFamily: FONT_FAMILY.sansSemiBold,
    fontSize: 16,
    color: COLORS.maroon,
  },
  actions: {
    gap: 10,
  },
});
