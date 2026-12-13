import React, { useState } from 'react';
import {
  Image,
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
import { validateLoginForm } from '../../utils/validation';

const LOCAL_LOGO = require('../../assets/images/shriva-logo.webp');

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleLogin = async () => {
    const validation = validateLoginForm({ email, password });
    setErrors(validation);
    setAuthError('');
    if (Object.keys(validation).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      await login({ email, password });
      navigation.goBack();
    } catch (err) {
      setAuthError(err?.message || 'Unable to sign in. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Header
        showLogo={false}
        showBack
        title="Sign In"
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
          <Image source={LOCAL_LOGO} style={styles.logo} resizeMode="contain" />
          <Text style={styles.eyebrow}>Shriva Jewels Account</Text>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>
            Sign in to auto-fill your booking details and manage your saved
            addresses.
          </Text>

          <View style={styles.card}>
            <InputField
              label="Email address"
              required
              keyboardType="email-address"
              autoCapitalize="none"
              placeholder="e.g. priya@example.com"
              value={email}
              onChangeText={val => {
                setEmail(val);
                setErrors(prev => ({ ...prev, email: undefined }));
                setAuthError('');
              }}
              error={errors.email}
            />
            <InputField
              label="Password"
              required
              secureTextEntry
              placeholder="Minimum 6 characters"
              value={password}
              onChangeText={val => {
                setPassword(val);
                setErrors(prev => ({ ...prev, password: undefined }));
                setAuthError('');
              }}
              error={errors.password}
            />

            <Pressable
              onPress={() => navigation.navigate('ForgotPassword')}
              style={styles.forgotWrap}>
              <Text style={styles.forgotLink}>Forgot Password?</Text>
            </Pressable>

            {authError ? <Text style={styles.authError}>{authError}</Text> : null}

            <Button
              title="Sign In"
              loading={submitting}
              onPress={handleLogin}
              style={styles.submitBtn}
            />
          </View>

          <View style={styles.footerRow}>
            <Text style={styles.footerText}>New to Shriva Jewels? </Text>
            <Pressable onPress={() => navigation.replace('Register')}>
              <Text style={styles.footerLink}>Create an account</Text>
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
  logo: {
    width: 100,
    height: 54,
    marginBottom: 14,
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
  forgotWrap: {
    alignSelf: 'flex-end',
    marginBottom: 14,
  },
  forgotLink: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 13,
    color: COLORS.maroon,
  },
  authError: {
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
