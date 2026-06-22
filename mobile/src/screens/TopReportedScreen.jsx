import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { api } from '../lib/api';
import { colors, colorForScore } from '../lib/theme';
import AdBanner from '../components/AdBanner';

export default function TopReportedScreen({ navigation }) {
  const [numbers, setNumbers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.topReported().then((d) => setNumbers(d.numbers)).finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.amberDeep} size="large" />
      </View>
    );
  }

  return (
    <FlatList
      style={styles.screen}
      data={numbers}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={
        <View style={styles.headerSection}>
          <Text style={styles.title}>Most reported numbers</Text>
          <Text style={styles.subtitle}>Flagged most often by the community.</Text>
        </View>
      }
      ListEmptyComponent={<Text style={styles.emptyText}>No reports yet.</Text>}
      renderItem={({ item, index }) => (
        <TouchableOpacity
          style={styles.row}
          onPress={() => navigation.navigate('NumberDetail', { number: item.number })}
        >
          <Text style={styles.rank}>{index + 1}</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.number}>{item.masked}</Text>
            <Text style={[styles.label, { color: colorForScore(item.spamScore) }]}>{item.spamLabel}</Text>
          </View>
          <Text style={styles.count}>{item.totalReports} reports</Text>
        </TouchableOpacity>
      )}
      ListFooterComponent={
        <View style={styles.adWrap}><AdBanner height={90} /></View>
      }
    />
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.paper },
  headerSection: { padding: 20, paddingBottom: 8 },
  title: { fontSize: 24, fontWeight: '700', color: colors.ink, marginBottom: 4 },
  subtitle: { fontSize: 14, color: colors.textMuted, marginBottom: 12 },
  emptyText: { padding: 20, color: colors.textMuted },
  row: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    paddingHorizontal: 20, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: colors.line, backgroundColor: '#fff',
  },
  rank: { fontSize: 14, color: colors.textMuted, width: 22 },
  number: { fontSize: 15, fontWeight: '700', color: colors.ink },
  label: { fontSize: 11, fontWeight: '700', textTransform: 'uppercase', marginTop: 2 },
  count: { fontSize: 12, color: colors.textMuted },
  adWrap: { padding: 20 },
});
