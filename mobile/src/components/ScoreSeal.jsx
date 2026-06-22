import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle, Text as SvgText } from 'react-native-svg';
import { colors, colorForScore } from '../lib/theme';

export default function ScoreSeal({ score, label, size = 120 }) {
  const color = colorForScore(score);
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const dash = (score / 100) * circumference;

  return (
    <View style={styles.wrap}>
      <Svg width={size} height={size} viewBox="0 0 120 120">
        <Circle cx="60" cy="60" r={radius} fill="none" stroke={colors.line} strokeWidth="6" />
        <Circle
          cx="60" cy="60" r={radius} fill="none"
          stroke={color} strokeWidth="6" strokeLinecap="round"
          strokeDasharray={`${dash} ${circumference}`}
          rotation="-90" originX="60" originY="60"
        />
        <SvgText x="60" y="58" textAnchor="middle" fontSize="28" fontWeight="700" fill={colors.ink}>
          {score}
        </SvgText>
        <SvgText x="60" y="76" textAnchor="middle" fontSize="9" fill={colors.textMuted}>
          / 100
        </SvgText>
      </Svg>
      <Text style={[styles.label, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', gap: 8 },
  label: { fontSize: 13, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5, marginTop: 6 },
});
