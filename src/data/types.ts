export type Entry = {
  id?: number;
  created_at?: string;
  mood_primary: string | null;
  mood_secondary: string | null;
  intensity_0_100: number | null;
  energy_0_100: number | null;
  body_sensation_text: string | null;
  context_text: string | null;
  journal_text: string | null;
};

export type EntryTag = {
  id?: number;
  entry_id: number;
  tag_type: 'trigger' | 'person' | 'place' | 'need' | 'boundary' | 'archetype';
  tag_value: string;
};

export type Prompt = {
  id?: number;
  slug: string;
  title: string;
  body: string;
  domain: 'somatic' | 'shadow' | 'boundaries' | 'dreams' | 'needs';
};

export type Insight = {
  id?: number;
  kind: 'pattern' | 'nudge' | 'milestone';
  content_json: string;
  created_at: string;
};