import { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

const TYPES = ['trigger', 'person', 'place', 'need', 'boundary', 'archetype'] as const;

type Tag = { type: string; value: string };

type Props = { tags: Tag[]; setTags: (tags: Tag[]) => void };

export default function TagInput({ tags, setTags }: Props) {
  const [type, setType] = useState<string>('trigger');
  const [value, setValue] = useState<string>('');

  const add = () => {
    if (!value.trim()) return;
    setTags([...tags, { type, value: value.trim() }]);
    setValue('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Tags</Text>
      <Text style={{ color: '#666', marginBottom: 6 }}>Types: {TYPES.join(', ')}</Text>
      <TextInput style={styles.input} value={type} onChangeText={setType} placeholder="type (e.g., trigger)" />
      <TextInput style={styles.input} value={value} onChangeText={setValue} placeholder="value (e.g., crowded subway)" />
      <Button title="Add tag" onPress={add} />
      {tags.length ? (
        <View style={{ marginTop: 8 }}>
          {tags.map((t, i) => (
            <Text key={i} style={styles.tag}>{t.type}: {t.value}</Text>
          ))}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 12, marginBottom: 8 },
  label: { marginBottom: 4, fontWeight: '500' },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 10, marginBottom: 8 },
  tag: { color: '#444', paddingVertical: 2 },
});