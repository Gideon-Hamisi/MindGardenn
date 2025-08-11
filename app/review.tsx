import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { generateWeeklyReview } from '~/insights';

export default function WeeklyReviewScreen() {
  const [review, setReview] = useState<any | null>(null);

  useEffect(() => {
    const load = async () => {
      const r = await generateWeeklyReview();
      setReview(r);
    };
    load();
  }, []);

  if (!review) return <View style={styles.container}><Text>Loading...</Text></View>;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Weekly Reflection</Text>
      <Text style={styles.subtitle}>Period: {review.period.start} → {review.period.end}</Text>

      <Text style={[styles.sectionTitle, { marginTop: 12 }]}>Insights</Text>
      {review.insights.map((i: string, idx: number) => (
        <Text key={idx} style={styles.bullet}>• {i}</Text>
      ))}

      <Text style={styles.sectionTitle}>Top Emotions</Text>
      {review.topEmotions.map((e: any) => (
        <Text key={e.name} style={styles.row}>{e.name}: {e.count}</Text>
      ))}

      {review.commonTags?.length ? (
        <>
          <Text style={styles.sectionTitle}>Common Tags</Text>
          {review.commonTags.map((t: any) => (
            <Text key={t.value+':'+t.type} style={styles.row}>{t.type}: {t.value} ({t.count})</Text>
          ))}
        </>
      ) : null}

      <Text style={[styles.sectionTitle, { marginTop: 12 }]}>Gentle Nudge</Text>
      <Text style={styles.row}>{review.nudge}</Text>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 22, fontWeight: '700' },
  subtitle: { color: '#555', marginBottom: 8 },
  sectionTitle: { fontSize: 16, fontWeight: '600', marginTop: 8, marginBottom: 6 },
  bullet: { marginVertical: 4, lineHeight: 20 },
  row: { marginVertical: 2 },
});