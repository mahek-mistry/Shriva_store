import React, { useState } from 'react';
import {
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ChevronRight,
  Edit3,
  Heart,
  Info,
  LogOut,
  MapPin,
  MessageCircle,
  Package,
  User,
} from 'lucide-react-native';
import Button from '../../components/common/Button';
import InputField from '../../components/common/InputField';
import Header from '../../components/layout/Header';
import { COLORS } from '../../constants/colors';
import { CONFIG } from '../../constants/config';
import { FONT_FAMILY } from '../../constants/typography';
import { useAuth } from '../../store/authStore';
import { useWishlist } from '../../store/wishlistStore';
import { normalizeIndianMobile } from '../../utils/validation';

function MenuRow({ icon: Icon, title, subtitle, badge, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.menuRow, pressed && styles.menuPressed]}>
      <View style={styles.menuIconWrap}>
        <Icon size={18} color={COLORS.maroon} strokeWidth={1.7} />
      </View>
      <View style={styles.menuTextCol}>
        <Text style={styles.menuTitle}>{title}</Text>
        {subtitle ? <Text style={styles.menuSub}>{subtitle}</Text> : null}
      </View>
      {badge > 0 ? (
        <View style={styles.menuBadge}>
          <Text style={styles.menuBadgeText}>{badge}</Text>
        </View>
      ) : null}
      <ChevronRight size={18} color={COLORS.muted} />
    </Pressable>
  );
}

export default function ProfileScreen({ navigation }) {
  const { user, isAuthenticated, addresses, orders, updateProfile, logout } =
    useAuth();
  const { count: wishlistCount } = useWishlist();

  const [editing, setEditing] = useState(false);
  const [nameInput, setNameInput] = useState(user?.name || '');
  const [mobileInput, setMobileInput] = useState(user?.mobile || '');
  const [editError, setEditError] = useState('');
  const [saving, setSaving] = useState(false);

  const startEditing = () => {
    setNameInput(user?.name || '');
    setMobileInput(user?.mobile || '');
    setEditError('');
    setEditing(true);
  };

  const handleSaveProfile = async () => {
    if (nameInput.trim().length < 2) {
      setEditError('Please enter your full name.');
      return;
    }
    if (!normalizeIndianMobile(mobileInput)) {
      setEditError('Enter a valid 10-digit Indian mobile number.');
      return;
    }
    setSaving(true);
    try {
      await updateProfile({ name: nameInput, mobile: mobileInput });
      setEditing(false);
    } catch (err) {
      setEditError(err?.message || 'Unable to update profile.');
    } finally {
      setSaving(false);
    }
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

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.eyebrow}>Account</Text>
        <Text style={styles.pageTitle}>My Profile</Text>

        {/* User Card */}
        {isAuthenticated ? (
          <View style={styles.profileCard}>
            <View style={styles.profileTop}>
              <View style={styles.avatar}>
                <User size={24} color={COLORS.maroon} strokeWidth={1.6} />
              </View>
              <View style={styles.profileInfo}>
                <Text style={styles.userName}>{user.name}</Text>
                <Text style={styles.userMeta}>{user.email}</Text>
                <Text style={styles.userMeta}>+91 {user.mobile}</Text>
              </View>
              <Pressable
                onPress={startEditing}
                style={styles.editIconBtn}
                accessibilityLabel="Edit profile">
                <Edit3 size={18} color={COLORS.maroon} />
              </Pressable>
            </View>

            {editing ? (
              <View style={styles.editForm}>
                <InputField
                  label="Full name"
                  required
                  value={nameInput}
                  onChangeText={v => {
                    setNameInput(v);
                    setEditError('');
                  }}
                />
                <InputField
                  label="Mobile number"
                  required
                  keyboardType="phone-pad"
                  value={mobileInput}
                  onChangeText={v => {
                    setMobileInput(v);
                    setEditError('');
                  }}
                />
                {editError ? (
                  <Text style={styles.editError}>{editError}</Text>
                ) : null}
                <View style={styles.editBtnsRow}>
                  <Button
                    title="Cancel"
                    variant="outline"
                    onPress={() => setEditing(false)}
                    style={styles.halfBtn}
                  />
                  <Button
                    title="Save"
                    loading={saving}
                    onPress={handleSaveProfile}
                    style={styles.halfBtn}
                  />
                </View>
              </View>
            ) : null}
          </View>
        ) : (
          <View style={styles.guestCard}>
            <Text style={styles.guestTitle}>Welcome to Shriva Jewels</Text>
            <Text style={styles.guestText}>
              Sign in or create an account to save your booking details and
              delivery addresses. You can also browse and book via WhatsApp as a
              guest anytime.
            </Text>
            <View style={styles.authBtns}>
              <Button
                title="Sign In"
                onPress={() => navigation.navigate('Login')}
                style={styles.halfBtn}
              />
              <Button
                title="Register"
                variant="outline"
                onPress={() => navigation.navigate('Register')}
                style={styles.halfBtn}
              />
            </View>
          </View>
        )}

        {/* Navigation Menu */}
        <View style={styles.menuCard}>
          <MenuRow
            icon={Package}
            title="My Orders"
            subtitle="View your submitted booking requests"
            badge={orders.length}
            onPress={() => navigation.navigate('MyOrders')}
          />
          <MenuRow
            icon={MapPin}
            title="Address Management"
            subtitle="Save & manage delivery addresses"
            badge={addresses.length}
            onPress={() => navigation.navigate('AddressManagement')}
          />
          <MenuRow
            icon={Heart}
            title="Saved Wishlist"
            subtitle="Your favourited jewellery pieces"
            badge={wishlistCount}
            onPress={() => navigation.navigate('WishlistTab')}
          />
          <MenuRow
            icon={Info}
            title="About Shriva Jewels"
            subtitle="Three Friends, One Dream"
            onPress={() => navigation.navigate('About')}
          />
          <MenuRow
            icon={MessageCircle}
            title="WhatsApp Support"
            subtitle={CONFIG.phoneDisplay}
            onPress={() =>
              Linking.openURL(`https://wa.me/${CONFIG.whatsappNumber}`).catch(
                () => {},
              )
            }
          />
        </View>

        {isAuthenticated ? (
          <Button
            title="Logout"
            variant="outline"
            icon={<LogOut size={16} color={COLORS.maroon} />}
            onPress={logout}
            style={styles.logoutBtn}
          />
        ) : null}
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
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 34,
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
    fontSize: 34,
    color: COLORS.maroon,
  },
  profileCard: {
    marginTop: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: COLORS.white,
    padding: 16,
  },
  profileTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.sand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInfo: {
    flex: 1,
  },
  userName: {
    fontFamily: FONT_FAMILY.displaySemiBold,
    fontSize: 22,
    color: COLORS.maroon,
  },
  userMeta: {
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 13,
    color: COLORS.muted,
    marginTop: 1,
  },
  editIconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.sand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editForm: {
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: COLORS.line,
  },
  editError: {
    marginBottom: 10,
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 12,
    color: COLORS.danger,
  },
  editBtnsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  guestCard: {
    marginTop: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: COLORS.white,
    padding: 18,
  },
  guestTitle: {
    fontFamily: FONT_FAMILY.displayMedium,
    fontSize: 24,
    color: COLORS.maroon,
  },
  guestText: {
    marginTop: 6,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 13,
    lineHeight: 20,
    color: COLORS.muted,
  },
  authBtns: {
    marginTop: 16,
    flexDirection: 'row',
    gap: 10,
  },
  halfBtn: {
    flex: 1,
  },
  menuCard: {
    marginTop: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: COLORS.white,
    overflow: 'hidden',
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lineLight,
  },
  menuPressed: {
    backgroundColor: COLORS.sandLight,
  },
  menuIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.sand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuTextCol: {
    flex: 1,
  },
  menuTitle: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 15,
    color: COLORS.ink,
  },
  menuSub: {
    marginTop: 1,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 12,
    color: COLORS.muted,
  },
  menuBadge: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: COLORS.sand,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  menuBadgeText: {
    fontFamily: FONT_FAMILY.sansSemiBold,
    fontSize: 11,
    color: COLORS.maroon,
  },
  logoutBtn: {
    marginTop: 22,
  },
});
