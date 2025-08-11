import { View, Text, StyleSheet, TextInput } from 'react-native';

const PRIMARY = [
  'Calm', 'Content', 'Joy', 'Grateful', 'Anxious', 'Sad', 'Angry', 'Lonely', 'Tired', 'Stressed', 'Shame', 'Guilty'
];

type Props = {
  primaryEmotion: string;
  setPrimaryEmotion: (v: string) => void;
  secondaryEmotion: string;
  setSecondaryEmotion: (v: string) => void;
  intensity: number;
  setIntensity: (n: number) => void;
  energy: number;
  setEnergy: (n: number) => void;
};

export default function EmotionPicker({
  primaryEmotion,
  setPrimaryEmotion,
  secondaryEmotion,
  setSecondaryEmotion,
  intensity,
  setIntensity,
  energy,
  setEnergy,
}: Props) {
  return (
    <View>
      <Text style={styles.label}>Primary emotion</Text>
      <TextInput
        style={styles.input}
        value={primaryEmotion}
        onChangeText={setPrimaryEmotion}
        placeholder={`e.g. ${PRIMARY.join(', ')}`}
      />

      <Text style={styles.label}>Secondary emotion (optional)</Text>
      <TextInput style={styles.input} value={secondaryEmotion} onChangeText={setSecondaryEmotion} placeholder="e.g. Worry, Irritation" />

      <Text style={styles.label}>Intensity (0–100)</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={String(intensity)}
        onChangeText={(t) => setIntensity(Number(t) || 0)}
      />

      <Text style={styles.label}>Energy (0–100)</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={String(energy)}
        onChangeText={(t) => setEnergy(Number(t) || 0)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  label: { marginTop: 8, marginBottom: 6, fontWeight: '500' },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 10 },
});