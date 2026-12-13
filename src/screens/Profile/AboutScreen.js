import React from 'react';
import { Linking, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowRight,
  Gem,
  Heart,
  MessageCircle,
  Sparkles,
} from 'lucide-react-native';
import Button from '../../components/common/Button';
import Header from '../../components/layout/Header';
import { COLORS } from '../../constants/colors';
import { CONFIG } from '../../constants/config';
import { FONT_FAMILY } from '../../constants/typography';

const FOUNDERS = [
  { name: 'Princy Dholu', title: 'Co-Founder' },
  { name: 'Dhrumi Mistry', title: 'Co-Founder' },
  { name: 'Aradhana Dholu', title: 'Co-Founder' },
];

const VALUES = [
  {
    icon: Heart,
    title: 'Rooted in Friendship',
    text: 'Shriva Jewels was born from genuine bond and trust. Every decision we make is guided by mutual respect and a shared dream.',
  },
  {
    icon: Gem,
    title: 'Thoughtful Elegance',
    text: 'Every piece in our catalogue is handpicked for quality, comfort, and timeless beauty—made to celebrate individuality every day.',
  },
  {
    icon: MessageCircle,
    title: 'Personal Care',
    text: 'We believe jewellery shopping should feel intimate. We connect with every customer directly on WhatsApp to confirm each request.',
  },
];

export default function AboutScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Header
        showLogo={false}
        showBack
        title="About Us"
        showSearch={false}
        onBack={() => navigation.goBack()}
        onBagPress={() =>
          navigation.navigate('MainTabs', { screen: 'CartTab' })
        }
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        {/* Hero Banner */}
        <View style={styles.heroBanner}>
          <Text style={styles.eyebrowCenter}>SHRIVA JEWELS</Text>
          <Text style={styles.heroTitle}>Three Friends, One Dream</Text>
          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <View style={styles.diamond} />
            <View style={styles.dividerLine} />
          </View>
          <Text style={styles.heroSubtitle}>
            A journey born from friendship, creativity, and a shared passion for
            timeless jewellery that speaks your style.
          </Text>
        </View>

        {/* Founders */}
        <View style={styles.section}>
          <View style={styles.foundersList}>
            {FOUNDERS.map(founder => (
              <View key={founder.name} style={styles.founderCard}>
                <View style={styles.sparkleBadge}>
                  <Sparkles size={18} color={COLORS.maroon} strokeWidth={1.6} />
                </View>
                <Text style={styles.founderName}>{founder.name}</Text>
                <Text style={styles.founderTitle}>{founder.title}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Our Story Card */}
        <View style={styles.section}>
          <View style={styles.storyCard}>
            <Text style={styles.eyebrow}>OUR STORY</Text>
            <Text style={styles.storyTitle}>
              Crafted With Meaning & Passion
            </Text>
            <View style={styles.dividerLeft}>
              <View style={styles.dividerLine} />
              <View style={styles.diamond} />
              <View style={styles.dividerLineLong} />
            </View>

            <Text style={styles.storyPara}>
              We are three friends who turned our shared passion into something
              meaningful. What started with a friendship and a dream grew into{' '}
              <Text style={styles.boldMaroon}>Shriva Jewels</Text>—a brand
              created to celebrate beauty, individuality, and the little details
              that make every moment special.
            </Text>
            <Text style={styles.storyPara}>
              As the founders of Shriva Jewels, we bring together creativity,
              trust, and dedication to curate jewellery that helps every woman
              express her unique style. Every piece we share reflects our love
              for elegance, thoughtful details, and timeless beauty.
            </Text>

            <View style={styles.quoteBox}>
              <Text style={styles.quoteText}>
                “This is more than a business to us; it&apos;s a journey we are
                building together, one beautiful piece at a time.”
              </Text>
            </View>

            <View style={styles.signOff}>
              <Text style={styles.withLove}>With love,</Text>
              <Text style={styles.signNames}>
                Princy Dholu, Dhrumi Mistry &amp; Aradhana Dholu
              </Text>
              <Text style={styles.signRole}>CO-FOUNDERS, SHRIVA JEWELS</Text>
            </View>

            <View style={styles.storyActions}>
              <Button
                title="Explore Our Collection"
                icon={<ArrowRight size={16} color={COLORS.cream} />}
                onPress={() =>
                  navigation.navigate('MainTabs', { screen: 'ShopTab' })
                }
              />
              <Button
                title="Say Hello on WhatsApp"
                variant="outline"
                icon={<MessageCircle size={16} color={COLORS.maroon} />}
                onPress={() =>
                  Linking.openURL(
                    `https://wa.me/${CONFIG.whatsappNumber}`,
                  ).catch(() => {})
                }
              />
            </View>
          </View>
        </View>

        {/* Values */}
        <View style={styles.valuesSection}>
          <Text style={styles.eyebrowCenter}>WHAT WE STAND FOR</Text>
          <Text style={styles.valuesHeading}>
            Crafted With Passion & Heart
          </Text>
          <Text style={styles.valuesSub}>
            Every design, packaging touch, and conversation carries our personal
            commitment to you.
          </Text>

          <View style={styles.valuesList}>
            {VALUES.map(({ icon: Icon, title, text }) => (
              <View key={title} style={styles.valueCard}>
                <View style={styles.valueIconCircle}>
                  <Icon size={20} color={COLORS.maroon} strokeWidth={1.6} />
                </View>
                <Text style={styles.valueTitle}>{title}</Text>
                <Text style={styles.valueText}>{text}</Text>
              </View>
            ))}
          </View>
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
    paddingBottom: 30,
  },
  heroBanner: {
    backgroundColor: COLORS.sandLight,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
    paddingHorizontal: 20,
    paddingVertical: 32,
    alignItems: 'center',
  },
  eyebrowCenter: {
    fontFamily: FONT_FAMILY.sansSemiBold,
    fontSize: 11,
    letterSpacing: 2.6,
    color: COLORS.maroon,
    textAlign: 'center',
  },
  eyebrow: {
    fontFamily: FONT_FAMILY.sansSemiBold,
    fontSize: 11,
    letterSpacing: 2.6,
    color: COLORS.maroon,
  },
  heroTitle: {
    marginTop: 8,
    fontFamily: FONT_FAMILY.displayRegular,
    fontSize: 36,
    lineHeight: 42,
    color: COLORS.maroon,
    textAlign: 'center',
  },
  dividerRow: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dividerLeft: {
    marginTop: 12,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dividerLine: {
    width: 44,
    height: 1,
    backgroundColor: COLORS.amber,
  },
  dividerLineLong: {
    width: 72,
    height: 1,
    backgroundColor: COLORS.amberLight,
  },
  diamond: {
    width: 6,
    height: 6,
    backgroundColor: COLORS.amberDark,
    transform: [{ rotate: '45deg' }],
  },
  heroSubtitle: {
    marginTop: 14,
    maxWidth: 320,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.inkSoft,
    textAlign: 'center',
  },
  section: {
    paddingHorizontal: 16,
    paddingTop: 22,
  },
  foundersList: {
    gap: 12,
  },
  founderCard: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.amberLight,
    backgroundColor: COLORS.whiteGlass,
    padding: 18,
    alignItems: 'center',
  },
  sparkleBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.sand,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  founderName: {
    fontFamily: FONT_FAMILY.displaySemiBold,
    fontSize: 22,
    color: COLORS.maroon,
  },
  founderTitle: {
    marginTop: 2,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 11,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: COLORS.muted,
  },
  storyCard: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.amberLight,
    backgroundColor: COLORS.white,
    padding: 20,
  },
  storyTitle: {
    marginTop: 6,
    fontFamily: FONT_FAMILY.displayRegular,
    fontSize: 28,
    lineHeight: 34,
    color: COLORS.maroon,
  },
  storyPara: {
    marginBottom: 14,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.inkSoft,
  },
  boldMaroon: {
    fontFamily: FONT_FAMILY.sansSemiBold,
    color: COLORS.maroon,
  },
  quoteBox: {
    borderLeftWidth: 2,
    borderLeftColor: COLORS.maroon,
    backgroundColor: COLORS.sandLight,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    marginVertical: 6,
  },
  quoteText: {
    fontFamily: FONT_FAMILY.displayItalic,
    fontSize: 19,
    lineHeight: 26,
    color: COLORS.maroon,
  },
  signOff: {
    marginTop: 14,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: COLORS.lineLight,
  },
  withLove: {
    fontFamily: FONT_FAMILY.displayItalic,
    fontSize: 17,
    color: COLORS.maroon,
  },
  signNames: {
    marginTop: 2,
    fontFamily: FONT_FAMILY.displayMedium,
    fontSize: 18,
    color: COLORS.ink,
  },
  signRole: {
    marginTop: 2,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 11,
    letterSpacing: 1.5,
    color: COLORS.muted,
  },
  storyActions: {
    marginTop: 20,
    gap: 10,
  },
  valuesSection: {
    marginTop: 28,
    borderTopWidth: 1,
    borderTopColor: COLORS.line,
    backgroundColor: COLORS.sandLight,
    paddingHorizontal: 16,
    paddingVertical: 28,
  },
  valuesHeading: {
    marginTop: 6,
    fontFamily: FONT_FAMILY.displayRegular,
    fontSize: 28,
    color: COLORS.maroon,
    textAlign: 'center',
  },
  valuesSub: {
    marginTop: 6,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 13,
    lineHeight: 20,
    color: COLORS.muted,
    textAlign: 'center',
  },
  valuesList: {
    marginTop: 20,
    gap: 14,
  },
  valueCard: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: COLORS.white,
    padding: 18,
  },
  valueIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.sand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  valueTitle: {
    marginTop: 12,
    fontFamily: FONT_FAMILY.displayMedium,
    fontSize: 22,
    color: COLORS.maroon,
  },
  valueText: {
    marginTop: 6,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 13,
    lineHeight: 20,
    color: COLORS.muted,
  },
});
