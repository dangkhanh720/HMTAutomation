import './build.mjs';
import { cp, mkdir, writeFile } from 'node:fs/promises';

const site = new URL('https://hmt-automation-cong-nghiep.kh-ng-gian-l-7841.chatgpt.site');
const pages = 'https://dangkhanh720.github.io/HMTAutomation/';
const {default: worker} = await import('../dist/server/index.js');
const emptyProjectStore = {prepare: () => ({all: async () => ({results: []})})};
const response = await worker.fetch(new Request(site), {DB: emptyProjectStore});
if (!response.ok) throw new Error('Unable to render the public page.');
const markup = (await response.text())
  .replaceAll('href="/#', 'href="#')
  .replaceAll('href="/"', 'href="./"')
  .replaceAll('href="/admin"', 'href="' + new URL('/admin', site) + '"')
  .replaceAll('href="/media/', 'href="./media/')
  .replaceAll('src="/media/', 'src="./media/')
  .replace('href="/styles.css"', 'href="./styles.css"')
  .replace('</head>', '<link rel="canonical" href="' + pages + '"><meta name="hmt-project-source" content="' + new URL('/public-projects.json', site) + '"><script type="module" src="./pages-projects.js"></script></head>');

if (!markup.includes('CÔNG TY TỰ ĐỘNG HÓA HMT') || !markup.includes('href="./styles.css"') || !markup.includes('href="' + new URL('/admin', site) + '"') || /(?:src|href)="\/(?!\/)/.test(markup)) {
  throw new Error('Invalid GitHub Pages asset or navigation paths.');
}
await mkdir('dist/pages', {recursive: true});
await cp('public/media', 'dist/pages/media', {recursive: true});
await cp('public/styles.css', 'dist/pages/styles.css');
await cp('public/pages-projects.js', 'dist/pages/pages-projects.js');
await writeFile('dist/pages/index.html', markup);
console.log('GitHub Pages is ready in dist/pages.');
