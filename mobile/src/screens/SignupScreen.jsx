import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { api, setToken, setStoredUser } from '../lib/api';
import { colors } from '../lib/theme';

export default function SignupScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    setError('');
    setLoading(true);
    try {
      const { token, user } = await api.signup({ name, email, password });
      await setToken(token);
      await setStoredUser(user);
      navigation.navigate('Home');
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.card}>
        <Text style={styles.title}>Create your free account</Text>
        <Text style={styles.subtitle}>
          You don't need an account to search or report numbers — this just lets your
          name appear on your reports and lets you set alerts.
        </Text>

        <Text style={styles.label}>Full name</Text>
        <TextInput value={name} onChangeText={setName} style={styles.input} />

        <Text style={styles.label}>Email</Text>
        <TextInput
          value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address"
          style={styles.input}
        />

        <Text style={styles.label}>Password</Text>
        <TextInput value={password} onChangeText={setPassword} secureTextEntry style={styles.input} />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <TouchableOpacity onPress={handleSubmit} disabled={loading} style={styles.button}>
          <Text style={styles.buttonText}>{loading ? 'Creating account…' : 'Create free account'}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Login')} style={{ marginTop: 18 }}>
          <Text style={styles.footerText}>Already have an account? <Text style={styles.link}>Log in</Text></Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper, padding: 20, justifyContent: 'center' },
  card: { backgroundColor: '#fff', borderWidth: 1, borderColor: colors.line, borderRadius: 16, padding: 28 },
  title: { fontSize: 22, fontWeight: '700', color: colors.ink, marginBottom: 8 },
  subtitle: { fontSize: 13, color: colors.textMuted, lineHeight: 19, marginBottom: 16 },
  label: { fontSize: 13, fontWeight: '700', color: colors.inkSoft, marginTop: 10, marginBottom: 4 },
  input: { borderWidth: 1, borderColor: colors.line, borderRadius: 10, padding: 12, fontSize: 15 },
  error: { color: colors.risk, fontSize: 13, marginTop: 8 },
  button: { backgroundColor: colors.ink, borderRadius: 10, paddingVertical: 14, alignItems: 'center', marginTop: 20 },
  buttonText: { color: colors.paper, fontWeight: '700', fontSize: 15 },
  footerText: { textAlign: 'center', fontSize: 13, color: colors.textMuted },
  link: { color: colors.amberDeep, fontWeight: '700' },
});
