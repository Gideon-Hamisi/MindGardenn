import { executeSql } from './db';
import type { Entry } from './types';

export async function addEntry(entry: Omit<Entry, 'id' | 'created_at'>, tags: { type: string; value: string }[] = []) {
  const createdAt = new Date().toISOString();
  const res = await executeSql(
    `INSERT INTO entries (created_at, mood_primary, mood_secondary, intensity_0_100, energy_0_100, body_sensation_text, context_text, journal_text)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      createdAt,
      entry.mood_primary,
      entry.mood_secondary,
      entry.intensity_0_100,
      entry.energy_0_100,
      entry.body_sensation_text,
      entry.context_text,
      entry.journal_text,
    ]
  );
  const id = res.insertId as number;
  if (tags?.length) {
    for (const t of tags) {
      await executeSql(`INSERT INTO entry_tags (entry_id, tag_type, tag_value) VALUES (?, ?, ?)`, [id, t.type, t.value]);
    }
  }
  return id;
}

export async function listEntries(limit = 50) {
  const res = await executeSql(`SELECT * FROM entries ORDER BY datetime(created_at) DESC LIMIT ?`, [limit]);
  const out: any[] = [];
  for (let i = 0; i < res.rows.length; i++) out.push(res.rows.item(i));
  return out;
}

export async function getEntryWithTags(id: number) {
  const res = await executeSql(`SELECT * FROM entries WHERE id = ?`, [id]);
  const entry = res.rows.length ? res.rows.item(0) : null;
  if (!entry) return null;
  const tagsRes = await executeSql(`SELECT * FROM entry_tags WHERE entry_id = ?`, [id]);
  const tags: any[] = [];
  for (let i = 0; i < tagsRes.rows.length; i++) tags.push(tagsRes.rows.item(i));
  return { ...entry, tags };
}

export async function exportAllData() {
  const entries = await listEntries(10000);
  const resTags = await executeSql(`SELECT * FROM entry_tags`, []);
  const tags: any[] = [];
  for (let i = 0; i < resTags.rows.length; i++) tags.push(resTags.rows.item(i));
  return JSON.stringify({ exported_at: new Date().toISOString(), entries, tags }, null, 2);
}

export async function clearAllData() {
  await executeSql('DELETE FROM entry_tags');
  await executeSql('DELETE FROM entries');
}

export async function countAll() {
  const e = await executeSql('SELECT COUNT(*) as c FROM entries');
  const t = await executeSql('SELECT COUNT(*) as c FROM entry_tags');
  return { entries: e.rows.item(0).c as number, tags: t.rows.item(0).c as number };
}

export async function getStatsForPeriod(days: number) {
  const sinceIso = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
  const entries = await executeSql(`SELECT * FROM entries WHERE datetime(created_at) >= datetime(?) ORDER BY datetime(created_at) ASC`, [sinceIso]);
  const list: any[] = [];
  for (let i = 0; i < entries.rows.length; i++) list.push(entries.rows.item(i));
  const ids = list.map((e) => e.id);
  let tags: any[] = [];
  if (ids.length) {
    const placeholders = ids.map(() => '?').join(',');
    const resTags = await executeSql(`SELECT * FROM entry_tags WHERE entry_id IN (${placeholders})`, ids);
    for (let i = 0; i < resTags.rows.length; i++) tags.push(resTags.rows.item(i));
  }
  return { entries: list, tags };
}