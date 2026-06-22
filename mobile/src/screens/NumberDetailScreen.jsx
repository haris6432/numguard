import { useEffect, useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, ActivityIndicator,
} from 'react-native';
import { api, getStoredUser } from '../lib/api';
import { colors } from '../lib/theme';
import ScoreSeal from '../components/ScoreSeal';
import AdBanner from '../components/AdBanner';

const CATEGORIES = [
  { value: 'scam', label: 'Scam' },
  { value: 'fraud', label: 'Fraud' },
  { value: 'robocall', label: 'Robocall' },
  { value: 'telemarketer', label: 'Telemarketer' },
  { value: 'delivery', label: 'Delivery' },
  { value: 'other', label: 'Other' },
];

export default function NumberDetailScreen({ route }) {
  const { number } = route.params;
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);

  const [category, setCategory] = useState('scam');
  const [comment, setComment] = useState('');
  const [name, setName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitMsg, setSubmitMsg] = useState('');
  const [user, setUser] = useState(null);

  useEffect(() => {
    getStoredUser().then(setUser);
    load();
  }, [number]);

  function load() {
    setLoading(true);
    setError('');
    api.lookup(number)
      .then(setData)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }

  async function handleReport() {
    setSubmitting(true);
    setSubmitMsg('');
    try {
      await api.report({ number, category, comment, name: user ? undefined : name });
      setSubmitMsg('Thank you — your report has been added.');
      setComment('');
      setShowForm(false);
      load();
    } catch (e) {
      setSubmitMsg(e.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.amberDeep} size="large" />
        <Text style={styles.loadingText}>Checking records…</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorTitle}>Couldn't check that number</Text>
        <Text style={styles.errorBody}>{error}</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.summaryCard}>
        <Text style={styles.numberLabel}>Number checked</Text>
        <Text style={styles.numberValue}>{data.masked}</Text>
        {data.found ? (
          <Text style={styles.reportCount}>{data.totalReports} community report{data.totalReports !== 1 ? 's' : ''}</Text>
        ) : (
          <Text style={styles.noReports}>{data.message}</Text>
        )}
        {data.found && (
          <View style={{ marginTop: 16 }}>
            <ScoreSeal score={data.spamScore} label={data.spamLabel} />
          </View>
        )}
      </View>

      {data.found && (
        <View style={styles.chipRow}>
          {Object.entries(data.categories).filter(([, v]) => v > 0).map(([cat, count]) => (
            <View key={cat} style={styles.chip}>
              <Text style={styles.chipText}>{cat} · {count}</Text>
            </View>
          ))}
        </View>
      )}

      {!showForm ? (
        <TouchableOpacity onPress={() => setShowForm(true)} style={styles.reportButton}>
          <Text style={styles.reportButtonText}>This number bothered you? Report it free</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.form}>
          <Text style={styles.label}>What kind of call or message?</Text>
          <View style={styles.categoryGrid}>
            {CATEGORIES.map((c) => (
              <TouchableOpacity
                key={c.value}
                onPress={() => setCategory(c.value)}
                style={category === c.value ? styles.catButtonActive : styles.catButton}
              >
                <Text style={category === c.value ? styles.catTextActive : styles.catText}>{c.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>Details (optional)</Text>
          <TextInput
            value={comment}
            onChangeText={setComment}
            placeholder="What did they say or ask for?"
            multiline
            numberOfLines={3}
            maxLength={500}
            style={styles.textarea}
          />

          {!user && (
            <>
              <Text style={styles.label}>Your name (optional)</Text>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Leave blank to report anonymously"
                style={styles.textInput}
              />
            </>
          )}

          <TouchableOpacity onPress={handleReport} disabled={submitting} style={styles.submitButton}>
            <Text style={styles.submitButtonText}>{submitting ? 'Submitting…' : 'Submit report'}</Text>
          </TouchableOpacity>
          {submitMsg ? <Text style={styles.submitMsg}>{submitMsg}</Text> : null}
        </View>
      )}

      <AdBanner height={80} />

      {data.found && data.reports?.length > 0 && (
        <View style={styles.commentsSection}>
          <Text style={styles.commentsTitle}>What people are saying</Text>
          {data.reports.map((r) => (
            <View key={r.id} style={styles.commentCard}>
              <View style={styles.commentHeader}>
                <Text style={styles.commentCategory}>{r.category}</Text>
                <Text style={styles.commentMeta}>{r.reporterName}</Text>
              </View>
              {r.comment ? <Text style={styles.commentText}>{r.comment}</Text> : null}
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper },
  content: { padding: 20, paddingBottom: 48, gap: 16 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.paper, padding: 24 },
  loadingText: { marginTop: 12, color: colors.textMuted },
  errorTitle: { fontSize: 18, fontWeight: '700', color: colors.ink, marginBottom: 8 },
  errorBody: { color: colors.textMuted, textAlign: 'center' },
  summaryCard: {
    backgroundColor: '#fff', borderWidth: 1, borderColor: colors.line, borderRadius: 16, padding: 24,
  },
  numberLabel: { fontSize: 12, color: colors.textMuted, marginBottom: 6 },
  numberValue: { fontSize: 22, fontWeight: '700', color: colors.ink, marginBottom: 8 },
  reportCount: { fontSize: 14, color: colors.inkSoft, fontWeight: '500' },
  noReports: { fontSize: 14, color: colors.safe, fontWeight: '500' },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    backgroundColor: colors.paperDim, borderWidth: 1, borderColor: colors.line,
    borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6,
  },
  chipText: { fontSize: 12, fontWeight: '600', textTransform: 'capitalize', color: colors.ink },
  reportButton: {
    borderWidth: 2, borderColor: colors.amberDeep, borderStyle: 'dashed',
    borderRadius: 12, padding: 16, alignItems: 'center',
  },
  reportButtonText: { color: colors.amberDeep, fontWeight: '700', fontSize: 14 },
  form: { backgroundColor: '#fff', borderWidth: 1, borderColor: colors.line, borderRadius: 16, padding: 20, gap: 6 },
  label: { fontSize: 13, fontWeight: '700', color: colors.inkSoft, marginTop: 8 },
  categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 4 },
  catButton: { borderWidth: 1, borderColor: colors.line, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8 },
  catButtonActive: { backgroundColor: colors.ink, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8 },
  catText: { fontSize: 13, color: colors.inkSoft, fontWeight: '500' },
  catTextActive: { fontSize: 13, color: colors.paper, fontWeight: '700' },
  textarea: {
    borderWidth: 1, borderColor: colors.line, borderRadius: 10, padding: 12,
    fontSize: 14, minHeight: 80, textAlignVertical: 'top',
  },
  textInput: { borderWidth: 1, borderColor: colors.line, borderRadius: 10, padding: 12, fontSize: 14 },
  submitButton: { backgroundColor: colors.amber, borderRadius: 10, paddingVertical: 14, alignItems: 'center', marginTop: 14 },
  submitButtonText: { fontWeight: '700', fontSize: 15, color: colors.ink },
  submitMsg: { color: colors.safe, fontSize: 13, marginTop: 8 },
  commentsSection: { gap: 10 },
  commentsTitle: { fontSize: 17, fontWeight: '700', color: colors.ink, marginBottom: 4 },
  commentCard: { backgroundColor: '#fff', borderWidth: 1, borderColor: colors.line, borderRadius: 12, padding: 14 },
  commentHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  commentCategory: { fontSize: 11, fontWeight: '700', textTransform: 'uppercase', color: colors.amberDeep },
  commentMeta: { fontSize: 11, color: colors.textMuted },
  commentText: { fontSize: 13, color: colors.inkSoft, lineHeight: 19 },
});
