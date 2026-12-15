import { DatabaseSync } from 'node:sqlite';
import { readFile, mkdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

export async function localBindings(folder) {
  const mediaDir = join(folder, 'media');
  await mkdir(mediaDir, { recursive: true });
  const sqlite = new DatabaseSync(join(folder, 'projects.sqlite'));
  sqlite.exec(await readFile('drizzle/0000_projects.sql', 'utf8'));
  sqlite.exec(await readFile('drizzle/0001_admin.sql', 'utf8'));
  const DB = {
    prepare(sql) {
      const statement = sqlite.prepare(sql);
      const bind = (...args) => ({
        all: async () => ({ results: statement.all(...args) }),
        first: async () => statement.get(...args),
        run: async () => statement.run(...args)
      });
      return { ...bind(), bind };
    }
  };
  const MEDIA = {
    async put(key, bytes) { await writeFile(join(mediaDir, key), bytes); },
    async get(key) {
      try {
        const contentType = key.endsWith('.jpg') ? 'image/jpeg' : 'image/' + key.split('.').pop();
        return { body: await readFile(join(mediaDir, key)), httpMetadata: { contentType } };
      } catch (error) {
        if (error.code === 'ENOENT') return null;
        throw error;
      }
    },
    async delete(key) { await rm(join(mediaDir, key), { force: true }); }
  };
  return { DB, MEDIA, ADMIN_EMAIL: 'admin@hmt.local', ADMIN_PASSWORD_PEPPER: 'local-development-only', close: () => sqlite.close() };
}
