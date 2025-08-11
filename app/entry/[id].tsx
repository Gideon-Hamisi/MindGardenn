import { useEffect, useState } from 'react';
import { useLocalSearchParams } from 'expo-router';
import { View, Text, StyleSheet } from 'react-native';
import { getEntryWithTags } from '~/data/queries';

export default function EntryDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [entry, setEntry] = useState<any | null>(null);

  useEffect(() => {
    if (!id) return;
    getEntryWithTags(Number(id)).then(setEntry);
  }, [id]);

  if (!entry) return <View style={styles.container}><Text>Loading...</Text></View>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{new Date(entry.created_at).toLocaleString()}</Text>
      <Text style={styles.text}>Emotion: {entry.mood_primary}{entry.mood_secondary ? ` / ${entry.mood_secondary}` : ''}</Text>
      <Text style={styles.text}>Intensity: {entry.intensity_0_100}  Energy: {entry.energy_0_100}</Text>
      {entry.body_sensation_text ? <Text style={styles.text}>Body: {entry.body_sensation_text}</Text> : null}
      {entry.context_text ? <Text style={styles.text}>Context: {entry.context_text}</Text> : null}
      {entry.journal_text ? <Text style={styles.text}>Journal: {entry.journal_text}</Text> : null}
      {entry.tags?.length ? (
        <View style={{ marginTop: 12 }}>
          <Text style={styles.subtitle}>Tags</Text>
          {entry.tags.map((t: any) => (
            <Text key={t.id} style={styles.chip}>{t.tag_type}: {t.tag_value}</Text>
          ))}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  text: { marginVertical: 4 },
  subtitle: { fontWeight: '600', marginBottom: 4 },
  chip: { paddingVertical: 2, color: '#444' },
});