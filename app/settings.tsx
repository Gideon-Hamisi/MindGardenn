import { useEffect, useState } from 'react';
import { View, Text, Button, ScrollView, StyleSheet, Platform } from 'react-native';
import { exportAllData, clearAllData, countAll } from '~/data/queries';

export default function SettingsScreen() {
  const [json, setJson] = useState<string>('');
  const [counts, setCounts] = useState<{ entries: number; tags: number } | null>(null);

  useEffect(() => { countAll().then(setCounts); }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Privacy & Safety</Text>
      <Text style={styles.text}>This app is educational and not a substitute for therapy. If you are in immediate danger, contact local emergency services.</Text>
      <Text style={styles.text}>Crisis resources (select your country):
        US: 988, UK: 116 123 (Samaritans), AU: 13 11 14 (Lifeline)
      </Text>

      <Text style={styles.section}>Data</Text>
      <Text style={styles.text}>Entries: {counts?.entries ?? 0}  Tags: {counts?.tags ?? 0}</Text>
      <Button title="Export JSON" onPress={async () => setJson(await exportAllData())} />
      <View style={{ height: 8 }} />
      <Button color="#b91c1c" title="Clear all data" onPress={async () => { await clearAllData(); setJson(''); setCounts(await countAll()); }} />

      {json ? (
        <>
          <Text style={styles.section}>Export</Text>
          <Text selectable style={styles.mono}>{json}</Text>
        </>
      ) : null}

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 8 },
  section: { fontSize: 16, fontWeight: '600', marginTop: 12, marginBottom: 6 },
  text: { marginVertical: 4, color: '#333' },
  mono: { fontFamily: Platform.select({ ios: 'Menlo', android: 'monospace' }), fontSize: 12, backgroundColor: '#f5f5f5', padding: 10, borderRadius: 8 }
});