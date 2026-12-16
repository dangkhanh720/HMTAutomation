import { DatabaseSync } from 'node:sqlite';
import { readFile, mkdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

export async function localBindings(folder) {
  const mediaDir = join(folder, 'media');
  await mkdir(mediaDir, { recursive: true });
  const sqlite = new DatabaseSync(join(folder, 'projects.sqlite'));
  sqlite.exec(await readFile('drizzle/0000_projects.sql', 'utf8'));
  sqlite.exec(await readFile('drizzle/0001_admin.sql', 'utf8'));
  sqlite.exec(await readFile('drizzle/0002_project_media.sql', 'utf8'));
  const DB = {
    prepare(sql) {
      const statement = sqlite.prepare(sql);
      const bind = (...args) => ({
        all: async () => ({ results: statement.all(...args) }),
        first: async () => statement.get(...args),
        run: () => statement.run(...args)
      });
      return { ...bind(), bind };
    },
    async batch(statements) {
      sqlite.exec('BEGIN');
      try {
        const results = statements.map(statement => statement.run());
        sqlite.exec('COMMIT');
        return results;
      } catch (error) {
        sqlite.exec('ROLLBACK');
        throw error;
      }
    },
  };
  const MEDIA = {
    async put(key, bytes) { await writeFile(join(mediaDir, key), bytes); },
    async head(key) {
      const file = await this.get(key);
      return file && {size: file.size, httpMetadata: file.httpMetadata};
    },
    async get(key, {range} = {}) {
      try {
        const extension = key.split('.').pop();
        const contentType = extension === 'mp4' ? 'video/mp4' : 'image/' + (extension === 'jpg' ? 'jpeg' : extension);
        const bytes = await readFile(join(mediaDir, key));
        return { body: range ? bytes.subarray(range.offset, range.offset + range.length) : bytes, size: bytes.length, httpMetadata: { contentType } };
      } catch (error) {
        if (error.code === 'ENOENT') return null;
        throw error;
      }
    },
    async delete(key) { await rm(join(mediaDir, key), { force: true }); }
  };
  return { DB, MEDIA, ADMIN_EMAIL: 'admin@hmt.local', ADMIN_PASSWORD_PEPPER: 'local-development-only', close: () => sqlite.close() };
}
