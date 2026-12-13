import { COLORS } from './colors';

/**
 * Shriva Jewels typography system matching website fonts:
 * - Display / headings: Cormorant Garamond
 * - Body / UI controls: Jost
 */
export const FONT_FAMILY = {
  displayRegular: 'CormorantGaramond-Regular',
  displayMedium: 'CormorantGaramond-Medium',
  displaySemiBold: 'CormorantGaramond-SemiBold',
  displayItalic: 'CormorantGaramond-Italic',
  sansLight: 'Jost-Light',
  sansRegular: 'Jost-Regular',
  sansMedium: 'Jost-Medium',
  sansSemiBold: 'Jost-SemiBold',
};

export const TYPOGRAPHY = {
  heroTitle: {
    fontFamily: FONT_FAMILY.displayRegular,
    fontSize: 32,
    lineHeight: 38,
    letterSpacing: -0.4,
    color: COLORS.white,
  },
  h1: {
    fontFamily: FONT_FAMILY.displayRegular,
    fontSize: 34,
    lineHeight: 40,
    letterSpacing: -0.3,
    color: COLORS.maroon,
  },
  h2: {
    fontFamily: FONT_FAMILY.displayRegular,
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: -0.2,
    color: COLORS.maroon,
  },
  h3: {
    fontFamily: FONT_FAMILY.displayMedium,
    fontSize: 20,
    lineHeight: 26,
    color: COLORS.maroon,
  },
  eyebrow: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 2.4,
    textTransform: 'uppercase',
    color: COLORS.muted,
  },
  body: {
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.ink,
  },
  bodySmall: {
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.muted,
  },
  caption: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 11,
    lineHeight: 15,
    color: COLORS.muted,
  },
  button: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.4,
  },
};

export default TYPOGRAPHY;
