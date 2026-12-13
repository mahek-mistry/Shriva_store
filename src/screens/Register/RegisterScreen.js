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
import Button from '../../components/common/Button';
import InputField from '../../components/common/InputField';
import Header from '../../components/layout/Header';
import { COLORS } from '../../constants/colors';
import { FONT_FAMILY } from '../../constants/typography';
import { useAuth } from '../../store/authStore';
import { validateRegisterForm } from '../../utils/validation';

export default function RegisterScreen({ navigation }) {
  const { register } = useAuth();
  const [form, setForm] = useState({
    name: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const updateField = field => val => {
    setForm(prev => ({ ...prev, [field]: val }));
    setErrors(prev => ({ ...prev, [field]: undefined }));
    setServerError('');
  };

  const handleRegister = async () => {
    const validation = validateRegisterForm(form);
    setErrors(validation);
    setServerError('');
    if (Object.keys(validation).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      await register(form);
      navigation.goBack();
    } catch (err) {
      setServerError(err?.message || 'Unable to register. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Header
        showLogo={false}
        showBack
        title="Create Account"
        showSearch={false}
        showBag={false}
        onBack={() => navigation.goBack()}
      />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled">
          <Text style={styles.eyebrow}>Join Shriva Jewels</Text>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>
            Save your contact details and delivery addresses for faster
            WhatsApp booking requests.
          </Text>

          <View style={styles.card}>
            <InputField
              label="Full name"
              required
              placeholder="e.g. Priya Sharma"
              value={form.name}
              onChangeText={updateField('name')}
              error={errors.name}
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
              label="Mobile number"
              required
              keyboardType="phone-pad"
              placeholder="e.g. 98983 84604"
              value={form.mobile}
              onChangeText={updateField('mobile')}
              error={errors.mobile}
            />
            <InputField
              label="Password"
              required
              secureTextEntry
              placeholder="Minimum 6 characters"
              value={form.password}
              onChangeText={updateField('password')}
              error={errors.password}
            />
            <InputField
              label="Confirm password"
              required
              secureTextEntry
              placeholder="Re-enter password"
              value={form.confirmPassword}
              onChangeText={updateField('confirmPassword')}
              error={errors.confirmPassword}
            />

            {serverError ? (
              <Text style={styles.errorText}>{serverError}</Text>
            ) : null}

            <Button
              title="Create Account"
              loading={submitting}
              onPress={handleRegister}
              style={styles.submitBtn}
            />
          </View>

          <View style={styles.footerRow}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <Pressable onPress={() => navigation.replace('Login')}>
              <Text style={styles.footerLink}>Sign In</Text>
            </Pressable>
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
    paddingHorizontal: 18,
    paddingTop: 22,
    paddingBottom: 34,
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
  subtitle: {
    marginTop: 6,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 13,
    lineHeight: 20,
    color: COLORS.muted,
  },
  card: {
    marginTop: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: COLORS.white,
    padding: 18,
  },
  errorText: {
    marginBottom: 12,
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 13,
    color: COLORS.danger,
    textAlign: 'center',
  },
  submitBtn: {
    marginTop: 4,
  },
  footerRow: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  footerText: {
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 14,
    color: COLORS.muted,
  },
  footerLink: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 14,
    color: COLORS.maroon,
    textDecorationLine: 'underline',
  },
});
