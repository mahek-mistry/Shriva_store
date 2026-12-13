import React from 'react';
import { Linking, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CheckCircle2, ExternalLink, Share2 } from 'lucide-react-native';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';
import Header from '../../components/layout/Header';
import { COLORS } from '../../constants/colors';
import { FONT_FAMILY } from '../../constants/typography';
import { formatPrice } from '../../utils/format';

export default function BookingSuccessScreen({ navigation, route }) {
  const { order } = route.params || {};

  if (!order) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <Header
          showLogo={false}
          showBack
          title="Booking"
          showSearch={false}
          showBag={false}
          onBack={() => navigation.navigate('MainTabs')}
        />
        <EmptyState
          title="We couldn't load this booking"
          message="Your booking reference could not be found."
          actionTitle="Back to the collection"
          onAction={() => navigation.navigate('MainTabs', { screen: 'ShopTab' })}
        />
      </SafeAreaView>
    );
  }

  const handleOpenWhatsApp = () => {
    if (order.whatsappUrl) {
      Linking.openURL(order.whatsappUrl).catch(() => {});
    }
  };

  const handleShareMessage = () => {
    if (order.whatsappMessage) {
      Share.share({ message: order.whatsappMessage }).catch(() => {});
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Header
        showLogo
        showSearch={false}
        showBag={false}
        onLogoPress={() => navigation.navigate('MainTabs', { screen: 'HomeTab' })}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <CheckCircle2 size={44} color={COLORS.maroon} strokeWidth={1.4} />
        <Text style={styles.title}>Booking request received</Text>
        <Text style={styles.subtitle}>
          Thank you, {order.customer?.name}. We&apos;ll confirm availability with
          you personally on WhatsApp at +91 {order.customer?.mobile}. No payment
          is needed now.
        </Text>

        <View style={styles.refBox}>
          <Text style={styles.refLabel}>Booking reference </Text>
          <Text style={styles.refValue}>{order.orderNumber}</Text>
        </View>

        <View style={styles.itemsCard}>
          {(order.items || []).map((item, idx) => (
            <View
              key={`${item.id || idx}`}
              style={[
                styles.itemRow,
                idx > 0 && styles.itemRowBorder,
              ]}>
              <Text style={styles.itemName}>
                {item.name}{' '}
                <Text style={styles.itemMeta}>
                  {item.code ? `· Code ${item.code} ` : ''}·{' '}
                  {formatPrice(item.unitPrice)} × {item.quantity}
                </Text>
              </Text>
              <Text style={styles.itemTotal}>
                {formatPrice(item.subtotal)}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.subtotalRow}>
          <Text style={styles.subtotalLabel}>Subtotal</Text>
          <Text style={styles.subtotalValue}>
            {formatPrice(order.totalAmount)}
          </Text>
        </View>

        <Text style={styles.statusNote}>
          Status: awaiting availability confirmation. Keep your reference handy
          if you contact us.
        </Text>

        <View style={styles.actions}>
          <Button
            title="Open in WhatsApp"
            icon={<ExternalLink size={16} color={COLORS.cream} />}
            onPress={handleOpenWhatsApp}
          />
          <Button
            title="Share / Copy booking message"
            variant="outline"
            icon={<Share2 size={16} color={COLORS.maroon} />}
            onPress={handleShareMessage}
          />
          <Button
            title="Continue shopping"
            variant="outline"
            onPress={() =>
              navigation.navigate('MainTabs', { screen: 'ShopTab' })
            }
          />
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
    paddingHorizontal: 18,
    paddingTop: 26,
    paddingBottom: 36,
  },
  title: {
    marginTop: 14,
    fontFamily: FONT_FAMILY.displayRegular,
    fontSize: 34,
    lineHeight: 40,
    color: COLORS.maroon,
  },
  subtitle: {
    marginTop: 10,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.inkSoft,
  },
  refBox: {
    marginTop: 20,
    borderRadius: 10,
    backgroundColor: COLORS.sand,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  refLabel: {
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 14,
    color: COLORS.ink,
  },
  refValue: {
    fontFamily: FONT_FAMILY.sansSemiBold,
    fontSize: 15,
    letterSpacing: 1,
    color: COLORS.maroon,
  },
  itemsCard: {
    marginTop: 20,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.line,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    paddingVertical: 12,
  },
  itemRowBorder: {
    borderTopWidth: 1,
    borderTopColor: COLORS.line,
  },
  itemName: {
    flex: 1,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 13,
    color: COLORS.ink,
  },
  itemMeta: {
    color: COLORS.muted,
  },
  itemTotal: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 13,
    color: COLORS.ink,
  },
  subtotalRow: {
    marginTop: 14,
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
  statusNote: {
    marginTop: 10,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 12,
    color: COLORS.muted,
  },
  actions: {
    marginTop: 24,
    gap: 10,
  },
});
