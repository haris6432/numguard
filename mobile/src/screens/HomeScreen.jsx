import { useEffect, useState, useCallback } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { api } from '../lib/api';
import { colors, categoryColor } from '../lib/theme';
import AdBanner from '../components/AdBanner';

export default function HomeScreen({ navigation }) {
  const [value, setValue] = useState('');
  const [error, setError] = useState('');
  const [recent, setRecent] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadRecent = useCallback(() => {
    api.recent().then((d) => setRecent(d.recent)).catch(() => {});
  }, []);

  useFocusEffect(useCallback(() => { loadRecent(); }, [loadRecent]));

  function handleSearch() {
    const trimmed = value.trim();
    if (!trimmed) {
      setError('Enter a number to check first.');
      return;
    }
    setError('');
    navigation.navigate('NumberDetail', { number: trimmed });
  }

  async function onRefresh() {
    setRefreshing(true);
    await loadRecent();
    setRefreshing(false);
  }

  return (
    <ScrollView
      style={styles.screen}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>FREE · NO LOGIN NEEDED</Text>
        <Text style={styles.headline}>Who's calling?</Text>
        <Text style={styles.subhead}>
          Check any number for spam and scam reports shared by the community, before you answer.
        </Text>

        <View style={styles.searchRow}>
          <TextInput
            value={value}
            onChangeText={setValue}
            placeholder="03XXXXXXXXX"
            placeholderTextColor="#8A92A6"
            keyboardType="phone-pad"
            style={styles.input}
          />
        </View>
        <TouchableOpacity onPress={handleSearch} style={styles.searchButton}>
          <Text style={styles.searchButtonText}>Check number</Text>
        </TouchableOpacity>
        {error ? <Text style={styles.errorText}>{error}</Text> : null}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Reported just now</Text>
        {recent.length === 0 ? (
          <Text style={styles.emptyText}>No reports yet today. Be the first to flag a number.</Text>
        ) : (
          <View style={styles.list}>
            {recent.slice(0, 10).map((r, i) => (
              <View key={i} style={styles.row}>
                <Text style={styles.rowNumber}>{r.masked}</Text>
                <Text style={[styles.rowCategory, { color: categoryColor(r.category) }]}>{r.category}</Text>
              </View>
            ))}
          </View>
        )}
      </View>

      <View style={styles.adSection}>
        <AdBanner height={90} />
      </View>

      <TouchableOpacity onPress={() => navigation.navigate('TopReported')} style={styles.linkCard}>
        <Text style={styles.linkCardText}>See most reported numbers →</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper },
  hero: { backgroundColor: colors.ink, padding: 28, paddingTop: 40, paddingBottom: 36 },
  eyebrow: { color: colors.amber, fontSize: 12, fontWeight: '700', letterSpacing: 1, marginBottom: 14 },
  headline: { color: colors.paper, fontSize: 32, fontWeight: '700', marginBottom: 10 },
  subhead: { color: '#C9CFDB', fontSize: 15, lineHeight: 22, marginBottom: 24 },
  searchRow: { marginBottom: 10 },
  input: {
    backgroundColor: '#fff', borderRadius: 10, paddingHorizontal: 16, paddingVertical: 14,
    fontSize: 17, color: colors.ink,
  },
  searchButton: {
    backgroundColor: colors.amber, borderRadius: 10, paddingVertical: 14, alignItems: 'center',
  },
  searchButtonText: { fontWeight: '700', fontSize: 15, color: colors.ink },
  errorText: { color: colors.amber, fontSize: 13, marginTop: 10 },
  section: { padding: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: colors.ink, marginBottom: 14 },
  emptyText: { color: colors.textMuted, fontSize: 14 },
  list: { borderWidth: 1, borderColor: colors.line, borderRadius: 10, overflow: 'hidden' },
  row: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    padding: 14, borderBottomWidth: 1, borderBottomColor: colors.line, backgroundColor: '#fff',
  },
  rowNumber: { fontSize: 14, fontWeight: '600', color: colors.ink },
  rowCategory: { fontSize: 12, fontWeight: '700', textTransform: 'uppercase' },
  adSection: { paddingHorizontal: 20, marginBottom: 12 },
  linkCard: {
    margin: 20, marginTop: 0, padding: 16, borderRadius: 10,
    borderWidth: 1, borderColor: colors.line, alignItems: 'center', backgroundColor: '#fff',
  },
  linkCardText: { color: colors.amberDeep, fontWeight: '700', fontSize: 14 },
});
