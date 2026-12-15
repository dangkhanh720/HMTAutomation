import '../scripts/build.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { localBindings } from '../scripts/local-storage.mjs';

const { default: site } = await import('../dist/server/index.js');
const origin = 'https://hmt.test';
const auth = { 'oai-authenticated-user-id': 'owner', 'oai-authenticated-user-email': 'admin@hmt.local' };

test('Trang công khai, xác thực, tạo/sửa và ẩn dự án', async () => {
  const workspace = await mkdtemp(join(tmpdir(), 'hmt-check-'));
  const env = await localBindings(workspace);
  try {
    const fetch = (path, init) => site.fetch(new Request(origin + path, init), env);
    const page = await fetch('/');
    assert.equal(page.status, 200);
    const pageText = await page.text();
    for (const term of ['tel:+84909927854', 'zalo.me/0909927854', 'Lập trình SCADA', 'Delta AS228T']) assert.ok(pageText.includes(term));
    for (const path of ['/styles.css','/media/tu-dieu-khien.jpg','/media/plc-delta.jpg','/media/hmi-siemens.jpg','/media/tu-siemens.jpg']) assert.equal((await fetch(path)).status, 200);
    assert.equal((await fetch('/admin')).status, 401);
    assert.equal((await fetch('/admin', { headers: { ...auth, 'oai-authenticated-user-email': 'guest@example.com' } })).status, 403);
    assert.equal((await fetch('/admin', { headers: auth })).status, 200);

    const form = new FormData();
    for (const [key, value] of Object.entries({title:'Dự án <mới>',category:'Lập trình HMI',summary:'Chi tiết kiểm thử.',alt:'Ảnh mẫu',position:'1',published:'on'})) form.set(key,value);
    form.set('image', new Blob([await readFile('public/media/hmi-siemens.jpg')], { type:'image/jpeg' }), 'hmi.jpg');
    assert.equal((await fetch('/admin/new',{ method:'POST', headers:{origin}, body:form })).status,403);
    assert.equal((await fetch('/admin/new',{ method:'POST', headers:{...auth,origin:'https://khac.test'}, body:form })).status,403);
    const created = await fetch('/admin/new',{ method:'POST', headers:{...auth,origin}, body:form });
    assert.equal(created.status,303);
    const saved = await env.DB.prepare('SELECT * FROM projects').first();
    assert.equal((await fetch(saved.image)).status,200);
    assert.ok((await (await fetch('/')).text()).includes('Dự án &lt;mới&gt;'));
    const gallery = await fetch('/public-projects.json', {headers:{origin:'https://dangkhanh720.github.io'}});
    assert.equal(gallery.headers.get('Access-Control-Allow-Origin'),'https://dangkhanh720.github.io');
    assert.ok((await gallery.json()).some(item=>item.title==='Dự án <mới>' && !('id' in item)));
    form.delete('image');
    form.delete('published');
    form.set('title','Đã chỉnh sửa');
    assert.equal((await fetch('/admin/edit/'+saved.id,{ method:'POST', headers:{...auth,origin}, body:form })).status,303);
    assert.ok((await (await fetch('/admin',{headers:auth})).text()).includes('Đã chỉnh sửa'));
    assert.ok(!(await (await fetch('/')).text()).includes('Đã chỉnh sửa'));
    assert.ok(!(await (await fetch('/public-projects.json')).json()).some(item=>item.title==='Đã chỉnh sửa'));
    assert.equal((await fetch(saved.image)).status,404);
    assert.equal((await fetch(saved.image,{headers:auth})).status,200);
  } finally {
    env.close();
    await rm(workspace,{recursive:true,force:true});
  }
});
