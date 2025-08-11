import { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Link } from 'expo-router';
import { listEntries } from '~/data/queries';

export default function HistoryScreen() {
  const [entries, setEntries] = useState<any[]>([]);

  useEffect(() => {
    const load = async () => {
      const rows = await listEntries(100);
      setEntries(rows);
    };
    const unsub = setInterval(load, 1000);
    load();
    return () => clearInterval(unsub);
  }, []);

  return (
    <View style={styles.container}>
      <FlatList
        data={entries}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <Link href={{ pathname: '/entry/[id]', params: { id: String(item.id) } }} asChild>
            <TouchableOpacity style={styles.row}>
              <Text style={styles.title}>{new Date(item.created_at).toLocaleString()}</Text>
              <Text style={styles.subtitle}>{item.mood_primary} {item.intensity_0_100 != null ? `(${item.intensity_0_100})` : ''}</Text>
            </TouchableOpacity>
          </Link>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  row: { paddingVertical: 12, borderBottomWidth: 1, borderColor: '#eee' },
  title: { fontSize: 16, fontWeight: '600' },
  subtitle: { color: '#555' },
});