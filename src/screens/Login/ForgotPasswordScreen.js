import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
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
import { isValidEmail } from '../../utils/validation';

export default function ForgotPasswordScreen({ navigation }) {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleReset = async () => {
    const nextErrors = {};
    if (!isValidEmail(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!newPassword || newPassword.length < 6) {
      nextErrors.newPassword = 'New password must be at least 6 characters.';
    }
    if (newPassword !== confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }
    setErrors(nextErrors);
    setServerError('');
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      await resetPassword({ email, newPassword });
      setSuccess(true);
    } catch (err) {
      setServerError(err?.message || 'Unable to update password.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Header
        showLogo={false}
        showBack
        title="Reset Password"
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
          <Text style={styles.eyebrow}>Account Recovery</Text>
          <Text style={styles.title}>Forgot Password</Text>
          <Text style={styles.subtitle}>
            Enter your registered email address to set a new password.
          </Text>

          <View style={styles.card}>
            <InputField
              label="Registered email"
              required
              keyboardType="email-address"
              autoCapitalize="none"
              placeholder="e.g. priya@example.com"
              value={email}
              onChangeText={val => {
                setEmail(val);
                setErrors(prev => ({ ...prev, email: undefined }));
                setServerError('');
              }}
              error={errors.email}
            />
            <InputField
              label="New password"
              required
              secureTextEntry
              placeholder="Minimum 6 characters"
              value={newPassword}
              onChangeText={val => {
                setNewPassword(val);
                setErrors(prev => ({ ...prev, newPassword: undefined }));
              }}
              error={errors.newPassword}
            />
            <InputField
              label="Confirm new password"
              required
              secureTextEntry
              placeholder="Re-enter new password"
              value={confirmPassword}
              onChangeText={val => {
                setConfirmPassword(val);
                setErrors(prev => ({ ...prev, confirmPassword: undefined }));
              }}
              error={errors.confirmPassword}
            />

            {serverError ? (
              <Text style={styles.errorText}>{serverError}</Text>
            ) : null}

            {success ? (
              <View style={styles.successBox}>
                <Text style={styles.successText}>
                  Password updated successfully. You can now sign in with your
                  new password.
                </Text>
                <Button
                  title="Back to Sign In"
                  onPress={() => navigation.replace('Login')}
                  style={styles.backBtn}
                />
              </View>
            ) : (
              <Button
                title="Update Password"
                loading={submitting}
                onPress={handleReset}
              />
            )}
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
  successBox: {
    gap: 12,
  },
  successText: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 13,
    color: COLORS.success,
    lineHeight: 19,
  },
  backBtn: {
    marginTop: 4,
  },
});
