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
  .replaceAll('href="/cong-trinh/', `href="${site.origin}/cong-trinh/`)
  .replace('</head>', '<link rel="canonical" href="' + pages + '"><meta name="hmt-project-source" content="' + new URL('/public-projects.json', site) + '"><script type="module" src="./pages-projects.js"></script></head>');

if (!markup.includes('CÔNG TY TỰ ĐỘNG HÓA HMT') || !markup.includes('href="./styles.css"') || !markup.includes('href="./admin/"') || /(?:src|href)="\/(?!\/)/.test(markup)) {
  throw new Error('Invalid GitHub Pages asset or navigation paths.');
}

const hostedAdmin = new URL('/admin', site);
const adminMarkup = `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>Đăng nhập Admin | CÔNG TY TỰ ĐỘNG HÓA HMT</title>
<link rel="stylesheet" href="../styles.css"><link rel="icon" href="../media/logo-hm.png"></head>
<body><header class="top"><div class="wrap topbar"><a class="brand" href="../"><img class="monogram" src="../media/logo-hm.png" alt="" width="43" height="43"><span>CÔNG TY TỰ ĐỘNG HÓA HMT</span></a></div></header>
<main class="wrap admin-shell"><h1>Đăng nhập Admin</h1><p>Dùng tài khoản Admin để thêm và chỉnh sửa công trình.</p>
<div class="actions"><a class="action dark" href="${hostedAdmin}">Mở trang đăng nhập</a><a class="action light" href="../">Về trang chủ</a></div></main></body></html>`;

await mkdir('dist/pages/admin', {recursive: true});
await cp('public/media', 'dist/pages/media', {recursive: true});
await cp('public/styles.css', 'dist/pages/styles.css');
await cp('public/pages-projects.js', 'dist/pages/pages-projects.js');
await writeFile('dist/pages/index.html', markup);
await writeFile('dist/pages/admin/index.html', adminMarkup);
console.log('GitHub Pages is ready in dist/pages.');
