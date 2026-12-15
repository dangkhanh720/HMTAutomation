import { cp, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';

const assets = Object.create(null);
assets['/styles.css'] = ['text/css; charset=utf-8', (await readFile('public/styles.css')).toString('base64')];
assets['/media/logo-hm.png'] = ['image/png', (await readFile('public/media/logo-hm.png')).toString('base64')];
for (const name of await readdir('public/media')) {
  if (!name.endsWith('.jpg')) continue;
  assets['/media/' + name] = ['image/jpeg', (await readFile('public/media/' + name)).toString('base64')];
}
const source = await readFile('worker.mjs', 'utf-8');
await mkdir('dist/server', { recursive: true });
await mkdir('dist/.openai', { recursive: true });
await cp('.openai/hosting.json', 'dist/.openai/hosting.json');
await cp('drizzle', 'dist/drizzle', { recursive: true });
await writeFile('dist/server/index.js', 'const ASSETS = Object.assign(Object.create(null), ' + JSON.stringify(assets) + ');\n' + source);
const built = await import('../dist/server/index.js');
if (typeof built.default?.fetch !== 'function') throw new Error('Worker fetch handler is missing.');
console.log('Worker and media built successfully.');
