import './build.mjs';
import { cp, mkdir, writeFile } from 'node:fs/promises';

const site = new URL('https://hmt-automation-cong-nghiep.kh-ng-gian-l-7841.chatgpt.site');
const pages = 'https://dangkhanh720.github.io/HMTAutomation/';
const {default: worker} = await import('../dist/server/index.js');
const emptyProjectStore = {prepare: () => ({all: async () => ({results: []})})};
const rebaseLinks = (html, root) => html
  .replaceAll('href="/#', `href="${root}#`)
  .replaceAll('href="/"', `href="${root}"`)
  .replaceAll('href="/admin"', `href="${root}admin/"`)
  .replaceAll('href="/media/', `href="${root}media/`)
  .replaceAll('src="/media/', `src="${root}media/`)
  .replace('href="/styles.css"', `href="${root}styles.css"`);

const response = await worker.fetch(new Request(site), {DB: emptyProjectStore});
if (!response.ok) throw new Error('Unable to render the public page.');
const markup = rebaseLinks(await response.text(), './')
  .replace('</head>', '<link rel="canonical" href="' + pages + '"><meta name="hmt-project-source" content="' + new URL('/public-projects.json', site) + '"><script type="module" src="./pages-projects.js"></script></head>');

if (!markup.includes('CÔNG TY TỰ ĐỘNG HÓA HMT') || !markup.includes('href="./styles.css"') || !markup.includes('href="./admin/"') || /(?:src|href)="\/(?!\/)/.test(markup)) {
  throw new Error('Invalid GitHub Pages asset or navigation paths.');
}

// Render only the anonymous sign-in screen. The hosted worker owns authentication and project edits.
const adminResponse = await worker.fetch(new Request(new URL('/admin', site)), {});
if (adminResponse.status !== 401) throw new Error('Expected the anonymous Admin sign-in screen.');
const hostedSignIn = new URL('/signin-with-chatgpt?return_to=%2Fadmin', site);
const adminMarkup = rebaseLinks(await adminResponse.text(), '../')
  .replace('href="/signin-with-chatgpt?return_to=%2Fadmin"', `href="${hostedSignIn.href}"`);
if (!adminMarkup.includes(`href="${hostedSignIn.href}"`) || /(?:src|href)="\/(?!\/)/.test(adminMarkup)) {
  throw new Error('Invalid GitHub Pages Admin sign-in link or asset paths.');
}

await mkdir('dist/pages/admin', {recursive: true});
await cp('public/media', 'dist/pages/media', {recursive: true});
await cp('public/styles.css', 'dist/pages/styles.css');
await cp('public/pages-projects.js', 'dist/pages/pages-projects.js');
await writeFile('dist/pages/index.html', markup);
await writeFile('dist/pages/admin/index.html', adminMarkup);
console.log('GitHub Pages is ready in dist/pages.');
