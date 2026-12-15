function siteWorker(assets) {
  const phone = '0909 927 854';
  const categories = ['Tủ điện công nghiệp', 'Lập trình PLC', 'Lập trình HMI', 'Lập trình SCADA'];
  const projects = [
    {id:'tu-bom',title:'Tủ điều khiển bơm dùng biến tần',category:categories[0],summary:'Ảnh công trình thể hiện bố trí thiết bị bảo vệ, rơ-le và hai biến tần trong tủ điều khiển.',image:'/media/tu-dieu-khien.jpg',alt:'Tủ điều khiển mở cửa với hai biến tần và dãy cầu đấu',published:1,position:1},
    {id:'plc-delta',title:'Cụm điều khiển PLC Delta AS228T',category:categories[1],summary:'Ảnh cận PLC Delta và các mô-đun mở rộng, với từng nhóm dây tín hiệu được đánh dấu.',image:'/media/plc-delta.jpg',alt:'PLC Delta AS228T và các mô-đun điều khiển trong tủ',published:1,position:2},
    {id:'hmi-siemens',title:'Giao diện vận hành bơm Siemens HMI',category:categories[2],summary:'Màn hình hiển thị trạng thái bơm, chế độ vận hành và thông số điều khiển tại chỗ.',image:'/media/hmi-siemens.jpg',alt:'Màn hình Siemens SIMATIC HMI hiển thị trạng thái bơm',published:1,position:3}
  ];
  const services = [
    ['Sửa chữa tủ điện', 'Kiểm tra lỗi tủ điều khiển, khoanh vùng sự cố và đề xuất phương án xử lý tại công trình.', 'panel'],
    ['Lập trình PLC', 'Viết mới hoặc chỉnh sửa chương trình điều khiển theo trình tự vận hành của máy.', 'chip'],
    ['Lập trình HMI', 'Thiết kế giao diện thao tác, hiển thị trạng thái thiết bị và cảnh báo cho người vận hành.', 'screen'],
    ['Lập trình SCADA', 'Xây dựng hệ thống theo dõi nhiều thiết bị, hiển thị thông số và quản lý cảnh báo tập trung.', 'trend']
  ];
  const icons = {
    panel:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6m-6 4h6m-6 4h2m4 0h.01"/>',
    chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 3v3m6-3v3m-6 12v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3m-12-3h6"/>',
    screen:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4M7 12l3-3 3 3 4-4"/>',
    trend:'<path d="M4 4v16h16M7 15l4-4 3 2 5-6"/><circle cx="19" cy="7" r="1"/>',
    phone:'<path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-1.5 2a13 13 0 0 1-7.5-7.5L9 8 7 3z"/>',
    chat:'<path d="M20 15a3 3 0 0 1-3 3h-6l-5 3v-3a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3zM7 9h9m-9 4h7"/>',
    pin:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0z"/><circle cx="12" cy="10" r="2"/>'
  };
  const maps = 'https://www.google.com/maps/place/HMT+Automation/data=!4m2!3m1!1s0x0:0x2195f581f9a4b21c';
  const pagesOrigin = 'https://dangkhanh720.github.io';
  const escape = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const icon = name => `<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24">${icons[name]}</svg></span>`;
  const call = mode => `<a class="action ${mode}" href="tel:+84909927854">${icon('phone')}<span>Gọi ${phone}</span></a>`;
  const zalo = mode => `<a class="action ${mode}" href="https://zalo.me/0909927854" target="_blank" rel="noopener noreferrer">${icon('chat')}<span>Nhắn Zalo</span></a>`;
  const header = `<a class="skip" href="#main">Đến nội dung</a><header class="top"><div class="wrap topbar"><a class="brand" href="/"><img class="monogram" src="/media/logo-hm.png" alt="" width="43" height="43"><span>CÔNG TY TỰ ĐỘNG HÓA HMT</span></a><nav class="nav" aria-label="Điều hướng"><a href="/#dich-vu">Dịch vụ</a><a href="/#cong-trinh">Công trình</a><a href="/#lien-he">Liên hệ</a></nav>${call('dark')}</div></header>`;
  const footer = `<footer class="footer"><div class="wrap footer-row"><small>CÔNG TY TỰ ĐỘNG HÓA HMT · Tự động hóa công nghiệp</small><small><a href="${maps}" target="_blank" rel="noopener noreferrer">Google Maps</a> · <a href="/admin">Quản trị</a></small></div></footer>`;
  const page = (title, body, status = 200, admin = false) => new Response(`<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(title)}</title><meta name="description" content="CÔNG TY TỰ ĐỘNG HÓA HMT sửa chữa tủ điện công nghiệp và lập trình PLC, HMI, SCADA. Liên hệ 0909 927 854.">${admin ? '<meta name="robots" content="noindex,nofollow">' : ''}<link rel="icon" type="image/png" href="/media/logo-hm.png"><link rel="stylesheet" href="/styles.css"></head><body>${header}${body}${footer}</body></html>`,
    {status,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':admin?'private, no-store':'no-cache','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin','Content-Security-Policy':"default-src 'none'; style-src 'self'; img-src 'self'; base-uri 'none'; form-action 'self'"}});

  async function list(db) {
    const {results} = await db.prepare('SELECT * FROM projects').all();
    const merged = new Map(projects.map(project => [project.id,project]));
    for (const stored of results) merged.set(stored.id,stored);
    return [...merged.values()].sort((a,b)=>a.position-b.position || a.title.localeCompare(b.title,'vi'));
  }
  function homepage(entries) {
    return page('CÔNG TY TỰ ĐỘNG HÓA HMT | Sửa chữa tủ điện, lập trình PLC, HMI và SCADA',`<main id="main">
<section class="hero"><div class="wrap hero-inner"><div class="hero-copy"><p class="eyebrow">Dịch vụ kỹ thuật cho nhà máy</p><h1>Tự động hóa<br><em>công nghiệp</em></h1><p class="lead">Sửa chữa tủ điện và lập trình PLC, HMI, SCADA cho nhà máy và xưởng sản xuất.</p><div class="actions">${call('primary')}${zalo('secondary')}</div><p class="locality">${icon('pin')}<span>Hóc Môn · Vĩnh Lộc · Đức Hòa</span></p></div><figure class="hero-figure"><img src="/media/tu-siemens.jpg" width="1088" height="1450" fetchpriority="high" alt="Bên trong tủ điện công nghiệp có PLC Siemens và các dãy cầu đấu"><figcaption>Tủ điều khiển công nghiệp</figcaption></figure></div></section>
<section class="section" id="dich-vu"><div class="wrap"><div class="section-heading"><h2>Dịch vụ kỹ thuật</h2><p>Chọn hạng mục anh cần hỗ trợ, từ xử lý sự cố tại tủ điện đến giám sát hệ thống.</p></div><div class="services">${services.map(([name,desc,mark])=>`<article class="service">${icon(mark)}<h3>${name}</h3><p>${desc}</p></article>`).join('')}</div></div></section>
<section class="work section" id="cong-trinh"><div class="wrap"><div class="section-heading"><h2>Hình ảnh công trình</h2><p>Tủ điều khiển, PLC và giao diện vận hành tại hiện trường.</p></div>${entries.length?`<div class="projects">${entries.map(item=>`<article class="project"><img src="${escape(item.image)}" alt="${escape(item.alt)}" width="640" height="480" loading="lazy" decoding="async"><div class="caption"><span class="tag">${escape(item.category)}</span><h3>${escape(item.title)}</h3><p>${escape(item.summary)}</p></div></article>`).join('')}</div>`:'<p>Hình ảnh công trình đang được cập nhật.</p>'}</div></section>
<section class="contact section" id="lien-he"><div class="wrap contact-row"><div><h2>Trao đổi yêu cầu kỹ thuật</h2><p>Gửi ảnh tủ điện, mã thiết bị và mô tả sự cố qua Zalo để HMT nắm yêu cầu.</p></div><div class="actions">${call('primary')}${zalo('secondary')}</div></div></section>
</main>`);
  }
  const adminPage = (heading, body, status=200) => page(`${heading} | CÔNG TY TỰ ĐỘNG HÓA HMT`,`<main id="main" class="wrap admin-shell"><h1>${heading}</h1>${body}</main>`,status,true);
  const setupOwner = (req,env) => {
    const email = req.headers.get('oai-authenticated-user-email')?.trim().toLowerCase();
    const id = req.headers.get('oai-authenticated-user-id');
    return Boolean(id && email && env.ADMIN_EMAIL && email === env.ADMIN_EMAIL.trim().toLowerCase());
  };
  const failure = text => new Response(text,{status:404,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
  const sessionCookie = '__Host-hmt-admin';
  const sessionSeconds = 8 * 60 * 60;
  const encoder = new TextEncoder();
  const hex = bytes => Array.from(new Uint8Array(bytes), byte => byte.toString(16).padStart(2, '0')).join('');
  const digest = async value => hex(await crypto.subtle.digest('SHA-256', encoder.encode(value)));
  const credential = env => env.DB.prepare('SELECT salt, password_hash FROM admin_credential WHERE id=1').first();
  const noStore = (status, message) => new Response(message, {status, headers:{'Cache-Control':'no-store'}});

  async function passwordHash(password, salt, pepper) {
    if (!pepper) throw new Error('Admin password secret is missing.');
    const secret = await crypto.subtle.importKey('raw', encoder.encode(pepper), {name:'HMAC', hash:'SHA-256'}, false, ['sign']);
    const input = await crypto.subtle.sign('HMAC', secret, encoder.encode(password));
    const key = await crypto.subtle.importKey('raw', input, 'PBKDF2', false, ['deriveBits']);
    // Cloudflare Workers limits each PBKDF2 operation to 100,000 iterations.
    return hex(await crypto.subtle.deriveBits({name:'PBKDF2', hash:'SHA-256', iterations:100_000, salt:encoder.encode(salt)}, key, 256));
  }

  function matchesHash(actual, expected) {
    let difference = 0;
    for (let i = 0; i < actual.length; i++) difference |= actual.charCodeAt(i) ^ expected.charCodeAt(i);
    return difference === 0;
  }

  async function sessionHash(req) {
    const cookie = req.headers.get('Cookie')?.match(/(?:^|;\s*)__Host-hmt-admin=([a-f0-9]{64})(?:;|$)/);
    return cookie ? digest(cookie[1]) : null;
  }

  async function adminUser(req, env) {
    const hash = await sessionHash(req);
    return Boolean(hash && await env.DB.prepare('SELECT token_hash FROM admin_sessions WHERE token_hash=? AND expires_at>?').bind(hash, Date.now()).first());
  }

  function redirectAdmin(location, token = '', age = 0) {
    return new Response(null, {status:303, headers:{Location:location, 'Cache-Control':'no-store',
      'Set-Cookie':`${sessionCookie}=${token}; Path=/; Max-Age=${age}; Secure; HttpOnly; SameSite=Lax`}});
  }

  async function startSession(env, location) {
    const now = Date.now();
    const token = hex(crypto.getRandomValues(new Uint8Array(32)));
    await env.DB.prepare('DELETE FROM admin_sessions WHERE expires_at<=?').bind(now).run();
    await env.DB.prepare('INSERT INTO admin_sessions (token_hash,expires_at) VALUES (?,?)').bind(await digest(token), now + sessionSeconds * 1000).run();
    return redirectAdmin(location, token, sessionSeconds);
  }

  function loginPage(enabled, error = '', status = 401) {
    return adminPage('Đăng nhập Admin', `${error ? `<p class="notice error" role="alert">${escape(error)}</p>` : ''}${enabled ? `<form class="form" action="/admin/login" method="post">
<label>Tên đăng nhập<input name="username" autocomplete="username" autocapitalize="none" value="Admin" required maxlength="32"></label>
<label>Mật khẩu<input type="password" name="password" autocomplete="current-password" minlength="15" maxlength="256" required></label>
<div class="actions"><button class="action dark" type="submit">Đăng nhập</button></div></form>` : '<p>Chủ website cần đặt mật khẩu trước khi sử dụng tài khoản Admin.</p><div class="actions"><a class="action dark" href="/admin/setup">Đặt mật khẩu lần đầu</a></div>'}`, status);
  }

  function setupPage(error = '', status = 200) {
    return adminPage('Đặt mật khẩu Admin', `<p>Tên đăng nhập là <strong>Admin</strong>.</p>${error ? `<p class="notice error" role="alert">${escape(error)}</p>` : ''}<form class="form" action="/admin/setup" method="post">
<label>Mật khẩu mới<input type="password" name="password" autocomplete="new-password" minlength="15" maxlength="256" required><small>Dùng ít nhất 15 ký tự.</small></label>
<label>Nhập lại mật khẩu<input type="password" name="confirm" autocomplete="new-password" minlength="15" maxlength="256" required></label>
<div class="actions"><button class="action dark" type="submit">Lưu mật khẩu</button></div></form>`, status);
  }

  async function handleAuth(req, url, env) {
    if (req.method !== 'GET' && req.method !== 'POST') return noStore(405, 'Phương thức không được hỗ trợ.');
    if (req.method === 'POST' && req.headers.get('Origin') !== url.origin) return noStore(403, 'Yêu cầu không hợp lệ.');
    if (url.pathname === '/admin/logout') {
      if (req.method !== 'POST') return noStore(405, 'Phương thức không được hỗ trợ.');
      const hash = await sessionHash(req);
      if (hash) await env.DB.prepare('DELETE FROM admin_sessions WHERE token_hash=?').bind(hash).run();
      return redirectAdmin('/admin');
    }

    const stored = await credential(env);
    const setup = url.pathname === '/admin/setup';
    if (setup && stored) return noStore(404, 'Không tìm thấy trang.');
    if (setup && !setupOwner(req, env)) {
      if (req.method !== 'GET' || req.headers.has('oai-authenticated-user-id')) return noStore(403, 'Chỉ chủ website được đặt mật khẩu lần đầu.');
      return adminPage('Xác nhận chủ website', '<p>Xác nhận tài khoản chủ website để đặt mật khẩu lần đầu.</p><div class="actions"><a class="action dark" href="/signin-with-chatgpt?return_to=%2Fadmin%2Fsetup" target="_top">Xác nhận chủ website</a></div>', 401);
    }
    if (req.method === 'GET') return setup ? setupPage() : loginPage(Boolean(stored));
    if (!setup && !stored) return loginPage(false);
    if (Number(req.headers.get('Content-Length')) > 4096) return noStore(413, 'Biểu mẫu quá lớn.');
    let fields;
    try { fields = await req.formData(); } catch { return noStore(400, 'Biểu mẫu không hợp lệ.'); }
    const password = fields.get('password');
    if (typeof password !== 'string' || [...password].length < 15 || password.length > 256) {
      return setup ? setupPage('Mật khẩu cần ít nhất 15 ký tự.', 400) : loginPage(true, 'Tên đăng nhập hoặc mật khẩu không đúng.');
    }

    if (setup) {
      if (password !== fields.get('confirm')) return setupPage('Hai mật khẩu chưa khớp.', 400);
      const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
      const created = await env.DB.prepare('INSERT INTO admin_credential (id,salt,password_hash) VALUES (1,?,?) ON CONFLICT DO NOTHING RETURNING id')
        .bind(salt, await passwordHash(password, salt, env.ADMIN_PASSWORD_PEPPER)).first();
      return created ? startSession(env, '/admin') : noStore(409, 'Mật khẩu Admin đã được thiết lập.');
    }

    const now = Date.now();
    const window = 15 * 60 * 1000;
    const bucket = await digest(`${req.headers.get('CF-Connecting-IP') || 'unknown'}:${Math.floor(now / window)}`);
    await env.DB.prepare('DELETE FROM admin_login_attempts WHERE expires_at<=?').bind(now).run();
    const attempt = await env.DB.prepare('INSERT INTO admin_login_attempts (bucket,expires_at,attempts) VALUES (?,?,1) ON CONFLICT(bucket) DO UPDATE SET attempts=attempts+1 WHERE attempts<8 RETURNING attempts')
      .bind(bucket, (Math.floor(now / window) + 1) * window).first();
    if (!attempt) return loginPage(true, 'Anh đã thử đăng nhập quá nhiều lần. Vui lòng thử lại sau.', 429);

    const actual = await passwordHash(password, stored.salt, env.ADMIN_PASSWORD_PEPPER);
    if (fields.get('username') !== 'Admin' || !matchesHash(actual, stored.password_hash)) return loginPage(true, 'Tên đăng nhập hoặc mật khẩu không đúng.');
    await env.DB.prepare('DELETE FROM admin_login_attempts WHERE bucket=?').bind(bucket).run();
    return startSession(env, '/admin');
  }
  function adminList(entries, saved) {
    return adminPage('Quản lý công trình',`${saved?'<p class="notice" role="status">Đã lưu công trình.</p>':''}<p>Thêm ảnh và mô tả, hoặc chỉnh lại thứ tự hiển thị trên trang khách hàng.</p><div class="actions"><a class="action dark" href="/admin/new">Thêm công trình</a><a class="action light" href="/#cong-trinh">Xem trang khách hàng</a><form method="post" action="/admin/logout"><button class="action light" type="submit">Đăng xuất</button></form></div><div class="admin-list">${entries.map(p=>`<article class="admin-row"><img src="${escape(p.image)}" alt="" width="72" height="56"><div><strong>${escape(p.title)}</strong><small>${escape(p.category)} · ${p.published?'Đang hiển thị':'Bản nháp'} · Thứ tự ${p.position}</small></div><a class="action light" href="/admin/edit/${encodeURIComponent(p.id)}" aria-label="Chỉnh sửa ${escape(p.title)}">Chỉnh sửa</a></article>`).join('')}</div>`);
  }
  function form(item, existing, error = '', image = '') {
    return adminPage(existing?'Chỉnh sửa công trình':'Thêm công trình',`<p><a href="/admin">Quay về danh sách</a></p>${error?`<p class="notice error" role="alert">${escape(error)}</p>`:''}
<form class="form" method="post" enctype="multipart/form-data" action="${existing?`/admin/edit/${encodeURIComponent(item.id)}`:'/admin/new'}">
<label>Tên công trình<input name="title" required maxlength="110" value="${escape(item.title)}"></label>
<label>Dịch vụ<select name="category">${categories.map(name=>`<option${name===item.category?' selected':''}>${escape(name)}</option>`).join('')}</select></label>
<label>Mô tả<textarea name="summary" required maxlength="550">${escape(item.summary)}</textarea><small>Nêu yêu cầu, phần việc đã thực hiện và kết quả nếu đã xác nhận.</small></label>
${image?`<img class="admin-preview" src="${escape(image)}" alt="Ảnh hiện tại">`:''}
<label>${existing?'Thay ảnh':'Ảnh công trình'}<input name="image" type="file" accept="image/jpeg,image/png,image/webp"${existing?'':' required'}><small>JPG, PNG hoặc WebP. Tối đa 4 MB.</small></label>
<label>Mô tả ảnh cho người dùng trình đọc màn hình<input name="alt" maxlength="160" value="${escape(item.alt)}"></label>
<label>Thứ tự hiển thị<input type="number" name="position" min="1" max="999" step="1" required value="${escape(item.position)}"><small>Số nhỏ xuất hiện trước.</small></label>
<label class="check"><input name="published" type="checkbox" ${item.published?'checked':''}> Hiển thị trên website</label>
<div class="actions"><button class="action dark" type="submit">Lưu công trình</button><a class="action light" href="/admin">Hủy</a></div></form>`,error?400:200);
  }
  function fileType(bytes) {
    if (bytes.length >= 8 && bytes[0]===255 && bytes[1]===216 && bytes[2]===255) return ['jpg','image/jpeg'];
    if (bytes.length >= 8 && '137,80,78,71,13,10,26,10'===bytes.slice(0,8).join(',')) return ['png','image/png'];
    if (bytes.length >= 16 && String.fromCharCode(...bytes.slice(0,4))==='RIFF' && String.fromCharCode(...bytes.slice(8,12))==='WEBP') return ['webp','image/webp'];
    return null;
  }
  async function handleAdmin(req,url,env) {
    if (['/admin/login', '/admin/logout', '/admin/setup'].includes(url.pathname)) return handleAuth(req, url, env);
    if (!await adminUser(req,env)) {
      if (req.method !== 'GET') return noStore(403, 'Không có quyền quản trị.');
      return loginPage(Boolean(await credential(env)));
    }
    if (url.pathname === '/admin' && req.method==='GET') return adminList(await list(env.DB),url.searchParams.get('saved')==='1');
    const edit = /^\/admin\/edit\/([a-z0-9-]{1,64})$/.exec(url.pathname);
    if (!edit && url.pathname!=='/admin/new') return failure('Không tìm thấy trang.');
    const records = await list(env.DB);
    const original = edit ? records.find(p=>p.id===edit[1]) : null;
    if(edit && !original) return failure('Không tìm thấy công trình.');
    if(req.method==='GET') return form(original??{category:categories[0],position:Math.min(999,Math.max(0,...records.map(p=>p.position))+1),published:1},Boolean(edit),'',original?.image);
    if(req.method!=='POST') return new Response(null,{status:405});
    if(req.headers.get('Origin')!==url.origin) return new Response('Yêu cầu không hợp lệ.',{status:403});
    if(Number(req.headers.get('Content-Length'))>4_300_000) return adminPage('Tệp quá lớn','<p>Vui lòng chọn ảnh dung lượng tối đa 4 MB.</p><p><a href="/admin">Về danh sách</a></p>',413);
    let payload;
    try { payload = await req.formData(); } catch { return new Response('Dữ liệu biểu mẫu không hợp lệ.',{status:400}); }
    const field = name => String(payload.get(name)??'').trim();
    const item={id:original?.id??crypto.randomUUID(),title:field('title'),category:field('category'),summary:field('summary'),alt:field('alt'),image:original?.image??'',position:Number(field('position')),published:payload.get('published')==='on'?1:0};
    const reject = error => form(item,Boolean(edit),error,original?.image);
    if (!item.title || item.title.length>110 || !item.summary || item.summary.length>550 || item.alt.length>160 || !categories.includes(item.category) || !Number.isInteger(item.position) || item.position<1 || item.position>999) return reject('Vui lòng kiểm tra tên, mô tả, dịch vụ và thứ tự.');
    const file=payload.get('image');
    let uploadedKey;
    if (file && typeof file==='object' && file.size>0) {
      if (file.size>4_194_304) return reject('Ảnh vượt quá 4 MB.');
      const bytes=new Uint8Array(await file.arrayBuffer());
      const type=fileType(bytes);
      if (!type || file.type!==type[1]) return reject('Vui lòng chọn tệp JPG, PNG hoặc WebP hợp lệ.');
      uploadedKey=`${crypto.randomUUID()}.${type[0]}`;
      await env.MEDIA.put(uploadedKey,bytes,{httpMetadata:{contentType:type[1]}});
      item.image=`/uploads/${uploadedKey}`;
    }
    if(!item.image)return reject('Vui lòng chọn ảnh công trình.');
    try {
      await env.DB.prepare('INSERT INTO projects (id,title,category,summary,image,alt,published,position) VALUES (?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET title=excluded.title,category=excluded.category,summary=excluded.summary,image=excluded.image,alt=excluded.alt,published=excluded.published,position=excluded.position')
        .bind(item.id,item.title,item.category,item.summary,item.image,item.alt||item.title,item.published,item.position).run();
    } catch(error) {
      if(uploadedKey) await env.MEDIA.delete(uploadedKey).catch(()=>{});
      throw error;
    }
    return new Response(null,{status:303,headers:{Location:'/admin?saved=1','Cache-Control':'no-store'}});
  }
  return {async fetch(req,env) {
    const url=new URL(req.url);
    try {
      if(url.pathname==='/admin' || url.pathname.startsWith('/admin/'))return await handleAdmin(req,url,env);
      if(req.method!=='GET' && req.method!=='HEAD')return new Response(null,{status:405});
      if(url.pathname==='/public-projects.json') {
        const entries=(await list(env.DB)).filter(p=>p.published);
        return Response.json(entries.map(({title,category,summary,image,alt})=>({title,category,summary,image,alt})),{
          headers:{'Access-Control-Allow-Origin':pagesOrigin,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}
        });
      }
      if(url.pathname==='/') return homepage((await list(env.DB)).filter(p=>p.published));
      const asset=assets[url.pathname];
      if(asset) return new Response(Uint8Array.from(atob(asset[1]),c=>c.charCodeAt(0)),{headers:{'Content-Type':asset[0],'Cache-Control':'public,max-age=3600','X-Content-Type-Options':'nosniff'}});
      const uploaded=/^\/uploads\/([a-f0-9-]{36}\.(?:jpg|png|webp))$/.exec(url.pathname);
      if(uploaded) {
        const visible=await env.DB.prepare('SELECT id FROM projects WHERE image=? AND published=1 LIMIT 1').bind(url.pathname).first();
        if (!visible && !await adminUser(req,env)) return failure('Không tìm thấy ảnh.');
        const file=await env.MEDIA.get(uploaded[1]);
        if(!file)return failure('Không tìm thấy ảnh.');
        return new Response(file.body,{headers:{'Content-Type':file.httpMetadata.contentType,'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}});
      }
      return failure('Không tìm thấy trang.');
    } catch (error) {
      console.error('HMT request failed',error);
      return page('Không thể tải trang', '<main class="wrap section" id="main"><h1>Không thể tải trang</h1><p>Vui lòng thử lại sau.</p></main>',500,true);
    }
  }};
}

export default siteWorker(ASSETS);
