import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  Easing,
  FlatList,
  Image,
  Linking,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowRight,
  Gem,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Tag,
} from 'lucide-react-native';
import {
  FacebookIcon,
  InstagramIcon,
  PinterestIcon,
} from '../../assets/icons/SocialIcons';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';
import LoadingState from '../../components/common/LoadingState';
import Header from '../../components/layout/Header';
import CategoryCard from '../../components/products/CategoryCard';
import ProductCard from '../../components/products/ProductCard';
import { COLORS } from '../../constants/colors';
import { CONFIG, HERO_SLIDES, MARQUEE_MESSAGES } from '../../constants/config';
import { FONT_FAMILY } from '../../constants/typography';
import { useCatalog } from '../../store/catalogStore';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const LOCAL_LOGO_LIGHT = require('../../assets/images/shriva-logo-light.webp');

const WHY_PILLARS = [
  {
    icon: Gem,
    title: 'Curated designs',
    text: 'Earrings, necklaces, rings, bracelets and anklets in one place.',
  },
  {
    icon: Tag,
    title: 'Clear pricing',
    text: 'Every piece shows its code and price upfront.',
  },
  {
    icon: MessageCircle,
    title: 'Book on WhatsApp',
    text: 'Send your bag as a booking request — no account needed.',
  },
  {
    icon: ShieldCheck,
    title: 'No online payment',
    text: 'We confirm availability with you personally first.',
  },
];

export default function HomeScreen({ navigation }) {
  const { categories, products, loading, refreshing, error, refreshCatalog } =
    useCatalog();
  const [activeSlide, setActiveSlide] = useState(0);
  const heroListRef = useRef(null);
  const marqueeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide(prev => {
        const next = (prev + 1) % HERO_SLIDES.length;
        heroListRef.current?.scrollToIndex({ index: next, animated: true });
        return next;
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    marqueeAnim.setValue(0);
    const loop = Animated.loop(
      Animated.timing(marqueeAnim, {
        toValue: 1,
        duration: 24000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [marqueeAnim]);

  const featuredProducts = products.filter(p => p.isFeatured);
  const displayFeatured =
    featuredProducts.length > 0 ? featuredProducts : products.slice(0, 8);
  const storyProduct =
    products.find(p => p.isFeatured && p.image) ||
    products.find(p => p.image) ||
    null;
  const igProducts = products.filter(p => p.image).slice(0, 6);

  const marqueeTranslateX = marqueeAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -1100],
  });

  const openUrl = url => {
    Linking.openURL(url).catch(() => {});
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
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refreshCatalog}
            tintColor={COLORS.maroon}
            colors={[COLORS.maroon]}
          />
        }>
        {/* Hero Carousel */}
        <View style={styles.heroWrap}>
          <FlatList
            ref={heroListRef}
            data={HERO_SLIDES}
            keyExtractor={item => item.id}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            getItemLayout={(_, index) => ({
              length: SCREEN_WIDTH,
              offset: SCREEN_WIDTH * index,
              index,
            })}
            onScrollToIndexFailed={() => {}}
            onMomentumScrollEnd={e => {
              const idx = Math.round(
                e.nativeEvent.contentOffset.x / SCREEN_WIDTH,
              );
              setActiveSlide(idx);
            }}
            renderItem={({ item }) => (
              <View style={styles.heroSlide}>
                <Image
                  source={{ uri: item.image }}
                  style={styles.heroImage}
                  resizeMode="cover"
                />
                <View style={styles.heroOverlay} />
                <View style={styles.heroContent}>
                  {item.eyebrow ? (
                    <Text style={styles.heroEyebrow}>{item.eyebrow}</Text>
                  ) : null}
                  <Text style={styles.heroTitle}>{item.title}</Text>
                  <Text style={styles.heroSubtitle}>{item.subtitle}</Text>
                  <Pressable
                    onPress={() => navigation.navigate('ShopTab')}
                    style={styles.heroCta}>
                    <Text style={styles.heroCtaText}>{item.ctaText}</Text>
                    <ArrowRight size={14} color={COLORS.maroon} />
                  </Pressable>
                </View>
              </View>
            )}
          />
          <View style={styles.dotsRow}>
            {HERO_SLIDES.map((slide, idx) => (
              <Pressable
                key={slide.id}
                onPress={() => {
                  setActiveSlide(idx);
                  heroListRef.current?.scrollToIndex({
                    index: idx,
                    animated: true,
                  });
                }}
                style={[
                  styles.dot,
                  idx === activeSlide ? styles.dotActive : styles.dotInactive,
                ]}
              />
            ))}
          </View>
        </View>

        {/* Festive Marquee Banner */}
        <View style={styles.marqueeBar}>
          <Animated.View
            style={[
              styles.marqueeTrack,
              { transform: [{ translateX: marqueeTranslateX }] },
            ]}>
            {[...MARQUEE_MESSAGES, ...MARQUEE_MESSAGES].map((msg, idx) => (
              <View key={`${idx}-${msg.slice(0, 8)}`} style={styles.marqueeItem}>
                <Text style={styles.marqueeText}>{msg}</Text>
                <Text style={styles.marqueeStar}>✦</Text>
              </View>
            ))}
          </Animated.View>
        </View>

        {/* Shop by Category */}
        <View style={styles.section}>
          <Text style={styles.eyebrowCenter}>Shop by category</Text>
          <Text style={styles.sectionTitleCenter}>Find Your Piece</Text>
          {loading && categories.length === 0 ? (
            <LoadingState label="Loading collections…" />
          ) : error && categories.length === 0 ? (
            <EmptyState
              title="Could not load collections"
              message={error}
              actionTitle="Retry"
              onAction={refreshCatalog}
            />
          ) : (
            <>
              <View style={styles.gridTwoCol}>
                {categories.map(cat => (
                  <View key={cat.slug} style={styles.gridHalfItem}>
                    <CategoryCard
                      category={cat}
                      onPress={() =>
                        navigation.navigate('CategoryProducts', {
                          categorySlug: cat.slug,
                          categoryName: cat.name,
                        })
                      }
                    />
                  </View>
                ))}
              </View>
              <Pressable
                onPress={() => navigation.navigate('Categories')}
                style={styles.centerLinkWrap}>
                <Text style={styles.underlineLink}>Browse all categories</Text>
              </Pressable>
            </>
          )}
        </View>

        {/* Featured Jewellery */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <View>
              <Text style={styles.eyebrow}>Handpicked</Text>
              <Text style={styles.sectionTitle}>Featured Jewellery</Text>
            </View>
            <Pressable onPress={() => navigation.navigate('ShopTab')}>
              <Text style={styles.underlineLink}>
                View all {products.length} pieces
              </Text>
            </Pressable>
          </View>

          {loading && products.length === 0 ? (
            <LoadingState label="Loading featured jewellery…" />
          ) : error && products.length === 0 ? (
            <EmptyState
              title="Could not load jewellery"
              message={error}
              actionTitle="Retry"
              onAction={refreshCatalog}
            />
          ) : (
            <View style={styles.gridTwoCol}>
              {displayFeatured.map(prod => (
                <View key={prod.id} style={styles.gridHalfItem}>
                  <ProductCard
                    product={prod}
                    onPress={() =>
                      navigation.navigate('ProductDetails', {
                        productId: prod.id,
                      })
                    }
                  />
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Our Story Section */}
        <View style={styles.storySection}>
          {storyProduct?.image ? (
            <Image
              source={{ uri: storyProduct.image }}
              style={styles.storyImage}
              resizeMode="cover"
            />
          ) : null}
          <Text style={styles.eyebrow}>Our story</Text>
          <Text style={styles.storyTitle}>Made to make you feel special</Text>
          <Text style={styles.storyBody}>
            Shriva Jewels brings together delicate everyday pieces and
            eye-catching statement styles — from dainty pendants and charm
            anklets to stone-set rings and ear cuffs. Every piece is chosen to
            help you express your style, whatever the moment.
          </Text>
          <View style={styles.storyActions}>
            <Button
              title="Discover the collection"
              onPress={() => navigation.navigate('ShopTab')}
              style={styles.storyBtn}
            />
            <Button
              title="About Shriva Jewels"
              variant="outline"
              onPress={() => navigation.navigate('About')}
              style={styles.storyBtn}
            />
          </View>
        </View>

        {/* Why Shriva Jewels */}
        <View style={styles.section}>
          <Text style={styles.eyebrowCenter}>Why Shriva Jewels</Text>
          <Text style={styles.sectionTitleCenter}>
            Simple, personal shopping
          </Text>
          <View style={styles.whyGrid}>
            {WHY_PILLARS.map(({ icon: Icon, title, text }) => (
              <View key={title} style={styles.whyCard}>
                <View style={styles.whyIconCircle}>
                  <Icon size={22} color={COLORS.maroon} strokeWidth={1.6} />
                </View>
                <Text style={styles.whyTitle}>{title}</Text>
                <Text style={styles.whyText}>{text}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Follow Along (@shriva._jewels) */}
        {igProducts.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.eyebrowCenter}>Follow along</Text>
            <Text style={styles.sectionTitleCenter}>
              {CONFIG.instagramHandle}
            </Text>
            <View style={styles.igGrid}>
              {igProducts.map(item => (
                <Pressable
                  key={item.id}
                  onPress={() => openUrl(CONFIG.instagramUrl)}
                  style={styles.igCell}>
                  <Image
                    source={{ uri: item.thumbnail || item.image }}
                    style={styles.igImage}
                    resizeMode="cover"
                  />
                </Pressable>
              ))}
            </View>
            <Button
              title="Follow on Instagram"
              variant="outline"
              icon={<InstagramIcon size={17} color={COLORS.maroon} />}
              onPress={() => openUrl(CONFIG.instagramUrl)}
              style={styles.igBtn}
            />
          </View>
        ) : null}

        {/* Brand Footer */}
        <View style={styles.footer}>
          <Image
            source={LOCAL_LOGO_LIGHT}
            style={styles.footerLogo}
            resizeMode="contain"
          />
          <Text style={styles.footerTagline}>
            Jewellery that speaks your style. Browse, add to your bag and send
            us a booking request on WhatsApp.
          </Text>

          <Text style={styles.footerHeading}>CONTACT US</Text>
          <Pressable
            onPress={() => openUrl(`tel:${CONFIG.phoneRaw}`)}
            style={styles.footerRow}>
            <Phone size={15} color={COLORS.cream} />
            <Text style={styles.footerLink}>{CONFIG.phoneDisplay}</Text>
          </Pressable>
          <Pressable
            onPress={() => openUrl(`mailto:${CONFIG.email}`)}
            style={styles.footerRow}>
            <Mail size={15} color={COLORS.cream} />
            <Text style={styles.footerLink}>{CONFIG.email}</Text>
          </Pressable>
          <Pressable
            onPress={() => openUrl(`https://wa.me/${CONFIG.whatsappNumber}`)}
            style={styles.footerRow}>
            <MessageCircle size={15} color={COLORS.cream} />
            <Text style={styles.footerLink}>WhatsApp Booking</Text>
          </Pressable>

          <Text style={[styles.footerHeading, styles.followHeading]}>
            FOLLOW US
          </Text>
          <View style={styles.socialRow}>
            <Pressable
              onPress={() => openUrl(CONFIG.instagramUrl)}
              style={styles.socialCircle}
              accessibilityLabel="Instagram">
              <InstagramIcon size={17} color={COLORS.cream} />
            </Pressable>
            <Pressable
              onPress={() => openUrl(CONFIG.facebookUrl)}
              style={styles.socialCircle}
              accessibilityLabel="Facebook">
              <FacebookIcon size={17} color={COLORS.cream} />
            </Pressable>
            <Pressable
              onPress={() => openUrl(CONFIG.pinterestUrl)}
              style={styles.socialCircle}
              accessibilityLabel="Pinterest">
              <PinterestIcon size={16} color={COLORS.cream} />
            </Pressable>
          </View>

          <View style={styles.footerBottom}>
            <Text style={styles.copyright}>© 2026 Shriva Jewels</Text>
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
  scrollContent: {
    paddingBottom: 0,
  },
  heroWrap: {
    position: 'relative',
    backgroundColor: COLORS.stoneDark,
  },
  heroSlide: {
    width: SCREEN_WIDTH,
    height: 390,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(20, 7, 4, 0.48)',
  },
  heroContent: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 36,
  },
  heroEyebrow: {
    fontFamily: FONT_FAMILY.sansSemiBold,
    fontSize: 10,
    letterSpacing: 2.2,
    textTransform: 'uppercase',
    color: COLORS.heroGold,
    marginBottom: 6,
  },
  heroTitle: {
    fontFamily: FONT_FAMILY.displayRegular,
    fontSize: 30,
    lineHeight: 36,
    color: COLORS.white,
  },
  heroSubtitle: {
    marginTop: 6,
    fontFamily: FONT_FAMILY.sansLight,
    fontSize: 13,
    lineHeight: 19,
    color: 'rgba(250, 245, 238, 0.92)',
    maxWidth: 290,
  },
  heroCta: {
    marginTop: 14,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.cream,
    borderRadius: 999,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  heroCtaText: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 11,
    letterSpacing: 1.6,
    textTransform: 'uppercase',
    color: COLORS.maroon,
  },
  dotsRow: {
    position: 'absolute',
    bottom: 12,
    alignSelf: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  dot: {
    height: 4,
    borderRadius: 2,
  },
  dotActive: {
    width: 24,
    backgroundColor: COLORS.cream,
  },
  dotInactive: {
    width: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.45)',
  },
  marqueeBar: {
    backgroundColor: COLORS.marqueeBg,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.marqueeBorder,
    paddingVertical: 10,
    overflow: 'hidden',
  },
  marqueeTrack: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  marqueeItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  marqueeText: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 11,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    color: COLORS.marqueeText,
    marginHorizontal: 14,
  },
  marqueeStar: {
    color: 'rgba(241, 230, 213, 0.5)',
    fontSize: 11,
  },
  section: {
    paddingHorizontal: 16,
    paddingTop: 34,
  },
  eyebrow: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 11,
    letterSpacing: 2.2,
    textTransform: 'uppercase',
    color: COLORS.muted,
  },
  eyebrowCenter: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 11,
    letterSpacing: 2.2,
    textTransform: 'uppercase',
    color: COLORS.muted,
    textAlign: 'center',
  },
  sectionTitle: {
    marginTop: 4,
    fontFamily: FONT_FAMILY.displayRegular,
    fontSize: 30,
    lineHeight: 36,
    color: COLORS.maroon,
  },
  sectionTitleCenter: {
    marginTop: 4,
    fontFamily: FONT_FAMILY.displayRegular,
    fontSize: 32,
    lineHeight: 38,
    color: COLORS.maroon,
    textAlign: 'center',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 18,
  },
  underlineLink: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 13,
    color: COLORS.maroon,
    textDecorationLine: 'underline',
  },
  centerLinkWrap: {
    marginTop: 18,
    alignItems: 'center',
  },
  gridTwoCol: {
    marginTop: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 20,
  },
  gridHalfItem: {
    width: '48%',
  },
  storySection: {
    marginTop: 38,
    backgroundColor: COLORS.sand,
    paddingHorizontal: 16,
    paddingVertical: 32,
  },
  storyImage: {
    width: '100%',
    aspectRatio: 4 / 5,
    borderRadius: 10,
    marginBottom: 20,
  },
  storyTitle: {
    marginTop: 6,
    fontFamily: FONT_FAMILY.displayRegular,
    fontSize: 32,
    lineHeight: 38,
    color: COLORS.maroon,
  },
  storyBody: {
    marginTop: 12,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.inkSoft,
  },
  storyActions: {
    marginTop: 20,
    gap: 10,
  },
  storyBtn: {
    alignSelf: 'flex-start',
    paddingHorizontal: 26,
  },
  whyGrid: {
    marginTop: 20,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 20,
  },
  whyCard: {
    width: '48%',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  whyIconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.sand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  whyTitle: {
    marginTop: 10,
    fontFamily: FONT_FAMILY.displayMedium,
    fontSize: 20,
    color: COLORS.maroon,
    textAlign: 'center',
  },
  whyText: {
    marginTop: 4,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.muted,
    textAlign: 'center',
  },
  igGrid: {
    marginTop: 18,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 8,
  },
  igCell: {
    width: '32%',
    aspectRatio: 1,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: COLORS.sand,
  },
  igImage: {
    width: '100%',
    height: '100%',
  },
  igBtn: {
    marginTop: 20,
    alignSelf: 'center',
  },
  footer: {
    marginTop: 40,
    backgroundColor: COLORS.maroon,
    paddingHorizontal: 20,
    paddingTop: 34,
    paddingBottom: 24,
  },
  footerLogo: {
    width: 112,
    height: 64,
  },
  footerTagline: {
    marginTop: 14,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 13,
    lineHeight: 20,
    color: 'rgba(250, 245, 238, 0.82)',
  },
  footerHeading: {
    marginTop: 22,
    marginBottom: 10,
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 11,
    letterSpacing: 2,
    color: COLORS.cream,
  },
  followHeading: {
    marginTop: 20,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 5,
  },
  footerLink: {
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 13,
    color: 'rgba(250, 245, 238, 0.88)',
  },
  socialRow: {
    flexDirection: 'row',
    gap: 10,
  },
  socialCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(250, 245, 238, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerBottom: {
    marginTop: 26,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(250, 245, 238, 0.2)',
  },
  copyright: {
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 12,
    color: 'rgba(250, 245, 238, 0.72)',
  },
});
