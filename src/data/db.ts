import * as SQLite from 'expo-sqlite';
import promptsSeed from './prompts.json';

let database: SQLite.WebSQLDatabase | null = null;

export function getDb() {
  if (!database) {
    database = SQLite.openDatabase('authentic_journal.db');
  }
  return database;
}

function executeSql(sql: string, params: any[] = []): Promise<SQLite.SQLResultSet> {
  const db = getDb();
  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        sql,
        params,
        (_tx, result) => resolve(result),
        (_tx, err) => {
          reject(err);
          return true;
        }
      );
    });
  });
}

export async function initializeDatabase() {
  await executeSql(`CREATE TABLE IF NOT EXISTS entries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at TEXT NOT NULL,
    mood_primary TEXT,
    mood_secondary TEXT,
    intensity_0_100 INTEGER,
    energy_0_100 INTEGER,
    body_sensation_text TEXT,
    context_text TEXT,
    journal_text TEXT
  );`);

  await executeSql(`CREATE TABLE IF NOT EXISTS entry_tags (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    entry_id INTEGER NOT NULL,
    tag_type TEXT NOT NULL,
    tag_value TEXT NOT NULL,
    FOREIGN KEY(entry_id) REFERENCES entries(id) ON DELETE CASCADE
  );`);

  await executeSql(`CREATE TABLE IF NOT EXISTS prompts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE,
    title TEXT NOT NULL,
    body TEXT NOT NULL,
    domain TEXT NOT NULL
  );`);

  await executeSql(`CREATE TABLE IF NOT EXISTS insights (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    kind TEXT NOT NULL,
    content_json TEXT NOT NULL,
    created_at TEXT NOT NULL
  );`);

  await seedPromptsIfEmpty();
}

async function seedPromptsIfEmpty() {
  const res = await executeSql('SELECT COUNT(*) as count FROM prompts');
  const count = (res.rows.item(0) as any).count as number;
  if (count > 0) return;

  const db = getDb();
  await new Promise<void>((resolve, reject) => {
    db.transaction((tx) => {
      try {
        for (const p of promptsSeed as any[]) {
          tx.executeSql(
            'INSERT OR IGNORE INTO prompts (slug, title, body, domain) VALUES (?, ?, ?, ?)',
            [p.slug, p.title, p.body, p.domain]
          );
        }
        resolve();
      } catch (e) {
        reject(e);
      }
    });
  });
}

export { executeSql };