import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../lib/theme';

// IMPORTANT: AdMob requires a native build (it will NOT work inside Expo Go,
// since it's a native module, not pure JS). This component shows a clean
// placeholder so the app looks and works correctly in Expo Go during
// development, and is the one place to wire in the real BannerAd component
// once you have real AdMob unit IDs and create a development/production build
// with `eas build` (see MOBILE_DEPLOYMENT.md).
//
// Once ready, replace the placeholder body below with:
//
//   import { BannerAd, BannerAdSize, TestIds } from 'react-native-google-mobile-ads';
//   <BannerAd unitId={YOUR_AD_UNIT_ID} size={BannerAdSize.BANNER} />
//
// Keep using TestIds during development -- Google can suspend your AdMob
// account if real ad units serve test traffic/clicks during development.

export default function AdBanner({ label = 'Advertisement', height = 60 }) {
  return (
    <View style={[styles.wrap, { minHeight: height }]}>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: '100%',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.line,
    borderRadius: 8,
    backgroundColor: colors.paperDim,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 11,
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});
