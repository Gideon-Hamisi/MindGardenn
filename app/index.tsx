import { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';
import { addEntry } from '~/data/queries';
import EmotionPicker from '~/components/EmotionPicker';
import TagInput from '~/components/TagInput';

export default function HomeScreen() {
  const [primaryEmotion, setPrimaryEmotion] = useState<string>('Calm');
  const [secondaryEmotion, setSecondaryEmotion] = useState<string>('');
  const [intensity, setIntensity] = useState<number>(50);
  const [energy, setEnergy] = useState<number>(50);
  const [bodyText, setBodyText] = useState('');
  const [contextText, setContextText] = useState('');
  const [journalText, setJournalText] = useState('');
  const [tags, setTags] = useState<{ type: string; value: string }[]>([]);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const onSave = async () => {
    setSaving(true);
    try {
      await addEntry({
        mood_primary: primaryEmotion,
        mood_secondary: secondaryEmotion || null,
        intensity_0_100: intensity,
        energy_0_100: energy,
        body_sensation_text: bodyText || null,
        context_text: contextText || null,
        journal_text: journalText || null,
      }, tags);
      setMessage('Saved');
      setBodyText('');
      setContextText('');
      setJournalText('');
      setTags([]);
    } catch (e) {
      setMessage('Error saving');
    } finally {
      setSaving(false);
      setTimeout(() => setMessage(''), 2000);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Daily Check-in</Text>
      <EmotionPicker
        primaryEmotion={primaryEmotion}
        setPrimaryEmotion={setPrimaryEmotion}
        secondaryEmotion={secondaryEmotion}
        setSecondaryEmotion={setSecondaryEmotion}
        intensity={intensity}
        setIntensity={setIntensity}
        energy={energy}
        setEnergy={setEnergy}
      />
      <Text style={styles.label}>Body sensations</Text>
      <TextInput style={styles.input} value={bodyText} onChangeText={setBodyText} placeholder="Where do you feel it?" />
      <Text style={styles.label}>Context</Text>
      <TextInput style={styles.input} value={contextText} onChangeText={setContextText} placeholder="What happened?" />
      <Text style={styles.label}>Journal</Text>
      <TextInput
        style={[styles.input, { height: 100 }]}
        value={journalText}
        onChangeText={setJournalText}
        multiline
        placeholder="Write freely..."
      />
      <TagInput tags={tags} setTags={setTags} />
      <Button title={saving ? 'Saving...' : 'Save entry'} onPress={onSave} disabled={saving} />
      {message ? <Text style={styles.message}>{message}</Text> : null}
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  heading: { fontSize: 22, fontWeight: '600', marginBottom: 12 },
  label: { marginTop: 12, marginBottom: 6, fontWeight: '500' },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 10 },
  message: { marginTop: 8, color: 'green' },
});