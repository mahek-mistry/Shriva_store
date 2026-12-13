import React, { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Linking,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';
import InputField from '../../components/common/InputField';
import Header from '../../components/layout/Header';
import { COLORS } from '../../constants/colors';
import { FONT_FAMILY } from '../../constants/typography';
import { createBookingOrder } from '../../services/orderService';
import { useAuth } from '../../store/authStore';
import { useCart } from '../../store/cartStore';
import { formatPrice } from '../../utils/format';
import { validateBookingForm } from '../../utils/validation';

export default function CheckoutScreen({ navigation }) {
  const { lines, subtotal, hasUnavailable, clear } = useCart();
  const { user, defaultAddress, refreshOrders } = useAuth();

  const [form, setForm] = useState({
    name: '',
    mobile: '',
    email: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setForm(prev => ({
      ...prev,
      name: prev.name || defaultAddress?.fullName || user?.name || '',
      mobile: prev.mobile || defaultAddress?.mobile || user?.mobile || '',
      email: prev.email || user?.email || '',
      address: prev.address || defaultAddress?.street || '',
      city: prev.city || defaultAddress?.city || '',
      state: prev.state || defaultAddress?.state || '',
      pincode: prev.pincode || defaultAddress?.pincode || '',
    }));
  }, [user, defaultAddress]);

  const updateField = field => value => {
    setForm(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: undefined }));
    setSubmitError('');
  };

  const handleSubmit = async () => {
    const validationErrors = validateBookingForm(form);
    setErrors(validationErrors);
    setSubmitError('');

    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    if (lines.length === 0 || hasUnavailable || submitting) {
      return;
    }

    setSubmitting(true);
    try {
      const orderRecord = await createBookingOrder({ customer: form, lines });
      await refreshOrders();
      clear();
      Linking.openURL(orderRecord.whatsappUrl).catch(() => {});
      navigation.replace('BookingSuccess', { order: orderRecord });
    } catch (err) {
      console.error('Failed to save booking order to Supabase:', err);
      setSubmitError(
        err?.message || "We couldn't save your order right now. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (lines.length === 0) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <Header
          showLogo={false}
          showBack
          title="Booking Checkout"
          showSearch={false}
          showBag={false}
          onBack={() => navigation.goBack()}
        />
        <EmptyState
          title="Your bag is empty"
          message="Add jewellery pieces to your bag before requesting a booking."
          actionTitle="Browse Collection"
          onAction={() => navigation.navigate('MainTabs', { screen: 'ShopTab' })}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Header
        showLogo={false}
        showBack
        title="Booking Checkout"
        showSearch={false}
        showBag={false}
        onBack={() => navigation.goBack()}
      />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          {/* Order Summary */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Booking summary</Text>
            <View style={styles.itemsList}>
              {lines.map(line => (
                <View key={line.id} style={styles.summaryRow}>
                  <Text style={styles.summaryItem}>
                    {line.product.name}{' '}
                    <Text style={styles.mutedText}>
                      {line.product.code ? `· Code ${line.product.code} ` : ''}·{' '}
                      {formatPrice(line.product.price)} × {line.quantity}
                    </Text>
                  </Text>
                  <Text style={styles.summaryAmount}>
                    {formatPrice(line.product.price * line.quantity)}
                  </Text>
                </View>
              ))}
            </View>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Subtotal</Text>
              <Text style={styles.totalValue}>{formatPrice(subtotal)}</Text>
            </View>
            <Text style={styles.disclaimer}>
              This is a booking request, not a paid order. No online payment is
              taken — we&apos;ll confirm availability with you personally first.
            </Text>
          </View>

          {/* Customer Details Form */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Your details</Text>

            <InputField
              label="Full name"
              required
              placeholder="e.g. Priya Sharma"
              value={form.name}
              onChangeText={updateField('name')}
              error={errors.name}
            />
            <InputField
              label="Mobile number"
              required
              keyboardType="phone-pad"
              placeholder="e.g. 98983 84604"
              value={form.mobile}
              onChangeText={updateField('mobile')}
              error={errors.mobile}
            />
            <InputField
              label="Email address"
              required
              keyboardType="email-address"
              autoCapitalize="none"
              placeholder="e.g. priya@example.com"
              value={form.email}
              onChangeText={updateField('email')}
              error={errors.email}
            />
            <InputField
              label="Complete address"
              optional
              multiline
              maxLength={300}
              placeholder="Flat / House no., building, street, area"
              value={form.address}
              onChangeText={updateField('address')}
            />

            <View style={styles.twoCol}>
              <InputField
                label="City"
                optional
                placeholder="e.g. Surat"
                value={form.city}
                onChangeText={updateField('city')}
                style={styles.halfCol}
              />
              <InputField
                label="State"
                optional
                placeholder="e.g. Gujarat"
                value={form.state}
                onChangeText={updateField('state')}
                style={styles.halfCol}
              />
            </View>

            <InputField
              label="PIN code"
              optional
              keyboardType="number-pad"
              maxLength={6}
              placeholder="e.g. 395007"
              value={form.pincode}
              onChangeText={updateField('pincode')}
              error={errors.pincode}
            />
            <InputField
              label="Additional message"
              optional
              multiline
              maxLength={500}
              placeholder="Any special requests or instructions..."
              value={form.message}
              onChangeText={updateField('message')}
            />

            {submitError ? (
              <Text style={styles.submitError}>{submitError}</Text>
            ) : null}

            <Button
              title={
                submitting
                  ? 'Saving Order…'
                  : hasUnavailable
                  ? 'Remove Unavailable Items to Book'
                  : 'Request for Booking'
              }
              loading={submitting}
              disabled={submitting || hasUnavailable}
              onPress={handleSubmit}
              style={styles.submitBtn}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.cream,
  },
  flex: {
    flex: 1,
  },
  content: {
    padding: 16,
    gap: 18,
    paddingBottom: 34,
  },
  card: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: COLORS.white,
    padding: 18,
  },
  cardTitle: {
    fontFamily: FONT_FAMILY.displayMedium,
    fontSize: 24,
    color: COLORS.maroon,
    marginBottom: 14,
  },
  itemsList: {
    gap: 10,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  summaryItem: {
    flex: 1,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 13,
    color: COLORS.ink,
  },
  mutedText: {
    color: COLORS.muted,
  },
  summaryAmount: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 13,
    color: COLORS.ink,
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
  disclaimer: {
    marginTop: 10,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.muted,
  },
  twoCol: {
    flexDirection: 'row',
    gap: 12,
  },
  halfCol: {
    flex: 1,
  },
  submitError: {
    marginBottom: 12,
    textAlign: 'center',
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 13,
    color: COLORS.danger,
  },
  submitBtn: {
    marginTop: 4,
  },
});
