import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Check, Edit2, MapPin, Plus, Trash2 } from 'lucide-react-native';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';
import InputField from '../../components/common/InputField';
import Header from '../../components/layout/Header';
import { COLORS } from '../../constants/colors';
import { FONT_FAMILY } from '../../constants/typography';
import { useAuth } from '../../store/authStore';
import { validateAddressForm } from '../../utils/validation';

const INITIAL_FORM = {
  id: null,
  label: 'Home',
  fullName: '',
  mobile: '',
  street: '',
  city: '',
  state: '',
  pincode: '',
  isDefault: true,
};

export default function AddressManagementScreen({ navigation }) {
  const {
    addresses,
    user,
    saveAddress,
    removeAddress,
    setDefaultAddress,
  } = useAuth();

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const openAddForm = () => {
    setForm({
      ...INITIAL_FORM,
      fullName: user?.name || '',
      mobile: user?.mobile || '',
      isDefault: addresses.length === 0,
    });
    setErrors({});
    setShowForm(true);
  };

  const openEditForm = addr => {
    setForm({ ...addr });
    setErrors({});
    setShowForm(true);
  };

  const updateField = field => val => {
    setForm(prev => ({ ...prev, [field]: val }));
    setErrors(prev => ({ ...prev, [field]: undefined }));
  };

  const handleSave = async () => {
    const validation = validateAddressForm(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      return;
    }

    setSaving(true);
    try {
      await saveAddress(form);
      setShowForm(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Header
        showLogo={false}
        showBack
        title="Saved Addresses"
        showSearch={false}
        showBag={false}
        onBack={() => navigation.goBack()}
      />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View style={styles.topRow}>
            <View>
              <Text style={styles.eyebrow}>Delivery Details</Text>
              <Text style={styles.title}>Addresses</Text>
            </View>
            {!showForm ? (
              <Button
                title="Add New"
                icon={<Plus size={16} color={COLORS.cream} />}
                onPress={openAddForm}
                style={styles.addBtn}
              />
            ) : null}
          </View>

          {showForm ? (
            <View style={styles.formCard}>
              <Text style={styles.formTitle}>
                {form.id ? 'Edit Address' : 'New Address'}
              </Text>

              <View style={styles.labelPills}>
                {['Home', 'Work', 'Other'].map(tag => (
                  <Pressable
                    key={tag}
                    onPress={() => updateField('label')(tag)}
                    style={[
                      styles.labelPill,
                      form.label === tag && styles.labelPillActive,
                    ]}>
                    <Text
                      style={[
                        styles.labelPillText,
                        form.label === tag && styles.labelPillTextActive,
                      ]}>
                      {tag}
                    </Text>
                  </Pressable>
                ))}
              </View>

              <InputField
                label="Recipient full name"
                required
                placeholder="e.g. Priya Sharma"
                value={form.fullName}
                onChangeText={updateField('fullName')}
                error={errors.fullName}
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
                label="Complete address"
                required
                multiline
                placeholder="Flat / House no., building, street, area"
                value={form.street}
                onChangeText={updateField('street')}
                error={errors.street}
              />

              <View style={styles.twoCol}>
                <InputField
                  label="City"
                  required
                  placeholder="e.g. Surat"
                  value={form.city}
                  onChangeText={updateField('city')}
                  error={errors.city}
                  style={styles.halfCol}
                />
                <InputField
                  label="State"
                  required
                  placeholder="e.g. Gujarat"
                  value={form.state}
                  onChangeText={updateField('state')}
                  error={errors.state}
                  style={styles.halfCol}
                />
              </View>

              <InputField
                label="PIN code"
                required
                keyboardType="number-pad"
                maxLength={6}
                placeholder="e.g. 395007"
                value={form.pincode}
                onChangeText={updateField('pincode')}
                error={errors.pincode}
              />

              <Pressable
                onPress={() =>
                  setForm(prev => ({ ...prev, isDefault: !prev.isDefault }))
                }
                style={styles.checkboxRow}>
                <View
                  style={[
                    styles.checkbox,
                    form.isDefault && styles.checkboxChecked,
                  ]}>
                  {form.isDefault ? (
                    <Check size={13} color={COLORS.cream} strokeWidth={2.5} />
                  ) : null}
                </View>
                <Text style={styles.checkboxLabel}>
                  Use as default booking address
                </Text>
              </Pressable>

              <View style={styles.formActions}>
                <Button
                  title="Cancel"
                  variant="outline"
                  onPress={() => setShowForm(false)}
                  style={styles.halfCol}
                />
                <Button
                  title="Save Address"
                  loading={saving}
                  onPress={handleSave}
                  style={styles.halfCol}
                />
              </View>
            </View>
          ) : null}

          {addresses.length === 0 && !showForm ? (
            <EmptyState
              icon={<MapPin size={26} color={COLORS.maroon} strokeWidth={1.6} />}
              title="No saved addresses"
              message="Save an address to automatically pre-fill your booking requests."
              actionTitle="Add Address"
              onAction={openAddForm}
            />
          ) : (
            <View style={styles.list}>
              {addresses.map(addr => (
                <View key={addr.id} style={styles.addrCard}>
                  <View style={styles.addrHeader}>
                    <View style={styles.tagRow}>
                      <View style={styles.tagBadge}>
                        <Text style={styles.tagText}>{addr.label}</Text>
                      </View>
                      {addr.isDefault ? (
                        <View style={styles.defaultBadge}>
                          <Text style={styles.defaultText}>DEFAULT</Text>
                        </View>
                      ) : null}
                    </View>
                    <View style={styles.addrIcons}>
                      <Pressable
                        onPress={() => openEditForm(addr)}
                        hitSlop={8}
                        style={styles.smallIconBtn}>
                        <Edit2 size={16} color={COLORS.maroon} />
                      </Pressable>
                      <Pressable
                        onPress={() => removeAddress(addr.id)}
                        hitSlop={8}
                        style={styles.smallIconBtn}>
                        <Trash2 size={16} color={COLORS.muted} />
                      </Pressable>
                    </View>
                  </View>

                  <Text style={styles.addrName}>{addr.fullName}</Text>
                  <Text style={styles.addrLine}>{addr.street}</Text>
                  <Text style={styles.addrLine}>
                    {addr.city}, {addr.state} — {addr.pincode}
                  </Text>
                  <Text style={styles.addrPhone}>+91 {addr.mobile}</Text>

                  {!addr.isDefault ? (
                    <Pressable
                      onPress={() => setDefaultAddress(addr.id)}
                      style={styles.setDefaultBtn}>
                      <Text style={styles.setDefaultText}>Set as Default</Text>
                    </Pressable>
                  ) : null}
                </View>
              ))}
            </View>
          )}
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
    paddingBottom: 34,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 18,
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
  addBtn: {
    height: 40,
    paddingHorizontal: 16,
  },
  formCard: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: COLORS.white,
    padding: 18,
    marginBottom: 20,
  },
  formTitle: {
    fontFamily: FONT_FAMILY.displayMedium,
    fontSize: 24,
    color: COLORS.maroon,
    marginBottom: 12,
  },
  labelPills: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  labelPill: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  labelPillActive: {
    borderColor: COLORS.maroon,
    backgroundColor: COLORS.maroon,
  },
  labelPillText: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 12,
    color: COLORS.ink,
  },
  labelPillTextActive: {
    color: COLORS.cream,
  },
  twoCol: {
    flexDirection: 'row',
    gap: 10,
  },
  halfCol: {
    flex: 1,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: COLORS.maroon,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: COLORS.maroon,
  },
  checkboxLabel: {
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 13,
    color: COLORS.ink,
  },
  formActions: {
    flexDirection: 'row',
    gap: 10,
  },
  list: {
    gap: 14,
  },
  addrCard: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: COLORS.white,
    padding: 16,
  },
  addrHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  tagRow: {
    flexDirection: 'row',
    gap: 8,
  },
  tagBadge: {
    borderRadius: 999,
    backgroundColor: COLORS.sand,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  tagText: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 11,
    color: COLORS.maroon,
  },
  defaultBadge: {
    borderRadius: 999,
    backgroundColor: COLORS.maroon,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  defaultText: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 10,
    letterSpacing: 1,
    color: COLORS.cream,
  },
  addrIcons: {
    flexDirection: 'row',
    gap: 12,
  },
  smallIconBtn: {
    padding: 4,
  },
  addrName: {
    fontFamily: FONT_FAMILY.displaySemiBold,
    fontSize: 19,
    color: COLORS.ink,
  },
  addrLine: {
    marginTop: 2,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.muted,
  },
  addrPhone: {
    marginTop: 4,
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 13,
    color: COLORS.ink,
  },
  setDefaultBtn: {
    marginTop: 10,
    alignSelf: 'flex-start',
  },
  setDefaultText: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 12,
    color: COLORS.maroon,
    textDecorationLine: 'underline',
  },
});
