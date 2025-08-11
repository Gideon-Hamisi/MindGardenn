import { getStatsForPeriod } from '~/data/queries';

const POSITIVE_NUDGES = [
  'Consider a small decompression ritual after social events (walk, breath, music).',
  'Schedule one boundary you can honor this week (say no, leave on time, ask for help).',
  'Try a 2-minute somatic check-in: Where do I feel this? What does it need?',
  'Write one compassionate sentence to yourself and pin it for the week.',
];

export async function generateWeeklyReview() {
  const { entries, tags } = await getStatsForPeriod(7);
  const byEmotion = new Map<string, number>();
  for (const e of entries) {
    if (e.mood_primary) byEmotion.set(e.mood_primary, (byEmotion.get(e.mood_primary) ?? 0) + 1);
  }
  const topEmotions = Array.from(byEmotion.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  const byTag = new Map<string, number>();
  for (const t of tags) {
    const key = `${t.tag_type}:${t.tag_value}`;
    byTag.set(key, (byTag.get(key) ?? 0) + 1);
  }
  const commonTags = Array.from(byTag.entries())
    .map(([key, count]) => {
      const [type, value] = key.split(':');
      return { type, value, count };
    })
    .sort((a, b) => b.count - a.count)
    .slice(0, 7);

  const insights: string[] = [];
  if (topEmotions.length) {
    const top = topEmotions[0];
    insights.push(`You often felt ${top.name} this week. Notice what preceded those moments.`);
  }
  const anxiety = topEmotions.find((e) => /anx/i.test(e.name));
  if (anxiety) insights.push('Anxiety shows up frequently; consider identifying one predictable trigger and a pre-emptive support.');

  const anger = topEmotions.find((e) => /anger|frustrat/i.test(e.name));
  if (anger) insights.push('Anger may point to a boundary or need. Where did you say yes but meant no?');

  const somaticMentions = entries.filter((e: any) => (e.body_sensation_text ?? '').length > 0).length;
  if (somaticMentions >= Math.ceil(entries.length / 3)) insights.push('Great somatic awareness: you tracked body sensations often.');
  else insights.push('Try jotting a quick body sensation next time (tight chest, heavy limbs, warm face).');

  const needsTags = commonTags.filter((t) => t.type === 'need').slice(0, 1);
  if (needsTags.length) insights.push(`A recurring need appears: ${needsTags[0].value}. Plan one small way to meet it this week.`);

  const projections = commonTags.find((t) => t.type === 'person');
  if (projections) insights.push('Notice reactions with certain people. What might be projected? What belongs to you vs. them?');

  while (insights.length > 5) insights.pop();

  const nudge = POSITIVE_NUDGES[Math.floor(Math.random() * POSITIVE_NUDGES.length)];

  const start = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const end = new Date().toISOString().slice(0, 10);

  return {
    period: { start, end },
    insights,
    topEmotions,
    commonTags,
    nudge,
  };
}