import React from 'react';
import {
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MessageCircle, ShoppingBag } from 'lucide-react-native';
import CartItemRow from '../../components/cart/CartItemRow';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';
import Header from '../../components/layout/Header';
import { COLORS } from '../../constants/colors';
import { FONT_FAMILY } from '../../constants/typography';
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppUrl,
} from '../../services/orderService';
import { useAuth } from '../../store/authStore';
import { useCart } from '../../store/cartStore';
import { formatPrice } from '../../utils/format';

export default function CartScreen({ navigation }) {
  const { lines, subtotal, count, hasUnavailable, clear } = useCart();
  const { user, defaultAddress } = useAuth();

  const handleDirectWhatsApp = () => {
    if (hasUnavailable) {
      return;
    }
    const customer = {
      name: user?.name || defaultAddress?.fullName || '',
      mobile: user?.mobile || defaultAddress?.mobile || '',
      email: user?.email || '',
    };
    const msg = buildWhatsAppBookingMessage({ customer, lines });
    Linking.openURL(buildWhatsAppUrl(msg)).catch(() => {});
  };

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

      {lines.length === 0 ? (
        <View style={styles.emptyWrap}>
          <EmptyState
            icon={
              <ShoppingBag size={26} color={COLORS.maroon} strokeWidth={1.6} />
            }
            title="Your bag is empty"
            message="Add a few pieces and send us a booking request on WhatsApp."
            actionTitle="Continue shopping"
            onAction={() => navigation.navigate('ShopTab')}
          />
        </View>
      ) : (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>Your Bag</Text>
          <Text style={styles.subtitle}>
            {count} {count === 1 ? 'item' : 'items'}
          </Text>

          <View style={styles.listWrap}>
            {lines.map(line => (
              <CartItemRow
                key={line.id}
                line={line}
                onProductPress={product =>
                  navigation.navigate('ProductDetails', {
                    productId: product.id,
                  })
                }
              />
            ))}
          </View>

          <View style={styles.linksRow}>
            <Pressable onPress={() => navigation.navigate('ShopTab')}>
              <Text style={styles.continueLink}>Continue shopping</Text>
            </Pressable>
            <Pressable onPress={clear}>
              <Text style={styles.clearLink}>Clear bag</Text>
            </Pressable>
          </View>

          {/* Booking Summary Card */}
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Booking summary</Text>
            <View style={styles.summaryItems}>
              {lines.map(line => (
                <View key={line.id} style={styles.summaryRow}>
                  <Text style={styles.summaryItemName}>
                    {line.product.name}{' '}
                    <Text style={styles.summaryItemMeta}>
                      {line.product.code ? `· Code ${line.product.code} ` : ''}·{' '}
                      {formatPrice(line.product.price)} × {line.quantity}
                    </Text>
                  </Text>
                  <Text style={styles.summaryItemPrice}>
                    {formatPrice(line.product.price * line.quantity)}
                  </Text>
                </View>
              ))}
            </View>

            <View style={styles.subtotalRow}>
              <Text style={styles.subtotalLabel}>Subtotal</Text>
              <Text style={styles.subtotalValue}>{formatPrice(subtotal)}</Text>
            </View>

            <Text style={styles.note}>
              This is a booking request, not a paid order. No online payment is
              taken — we&apos;ll confirm availability with you personally first.
            </Text>

            {hasUnavailable ? (
              <Text style={styles.warnText}>
                Some items in your bag are currently out of stock. Please remove
                them to proceed.
              </Text>
            ) : null}

            <Button
              title={
                hasUnavailable
                  ? 'Remove Unavailable Items to Book'
                  : 'Proceed to Booking Details'
              }
              disabled={hasUnavailable}
              onPress={() => navigation.navigate('Checkout')}
              style={styles.checkoutBtn}
            />

            {!hasUnavailable ? (
              <Button
                title="Message us on WhatsApp instead"
                variant="outline"
                icon={<MessageCircle size={17} color={COLORS.maroon} />}
                onPress={handleDirectWhatsApp}
                style={styles.waBtn}
              />
            ) : null}
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.cream,
  },
  emptyWrap: {
    flex: 1,
    justifyContent: 'center',
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 34,
  },
  title: {
    fontFamily: FONT_FAMILY.displayRegular,
    fontSize: 38,
    color: COLORS.maroon,
  },
  subtitle: {
    marginTop: 2,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 13,
    color: COLORS.muted,
  },
  listWrap: {
    marginTop: 14,
    borderTopWidth: 1,
    borderTopColor: COLORS.line,
  },
  linksRow: {
    marginTop: 14,
    flexDirection: 'row',
    gap: 20,
  },
  continueLink: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 14,
    color: COLORS.maroon,
    textDecorationLine: 'underline',
  },
  clearLink: {
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 14,
    color: COLORS.muted,
    textDecorationLine: 'underline',
  },
  summaryCard: {
    marginTop: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: COLORS.white,
    padding: 18,
  },
  summaryTitle: {
    fontFamily: FONT_FAMILY.displayMedium,
    fontSize: 24,
    color: COLORS.maroon,
  },
  summaryItems: {
    marginTop: 12,
    gap: 10,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  summaryItemName: {
    flex: 1,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 13,
    color: COLORS.ink,
  },
  summaryItemMeta: {
    color: COLORS.muted,
  },
  summaryItemPrice: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 13,
    color: COLORS.ink,
  },
  subtotalRow: {
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: COLORS.line,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  subtotalLabel: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 15,
    color: COLORS.ink,
  },
  subtotalValue: {
    fontFamily: FONT_FAMILY.sansSemiBold,
    fontSize: 16,
    color: COLORS.maroon,
  },
  note: {
    marginTop: 10,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.muted,
  },
  warnText: {
    marginTop: 12,
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 12,
    color: COLORS.danger,
  },
  checkoutBtn: {
    marginTop: 18,
  },
  waBtn: {
    marginTop: 10,
  },
});
